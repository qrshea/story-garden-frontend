// 云函数入口文件
const cloud = require('wx-server-sdk')

// 初始化云开发环境
cloud.init({
  env: 'cloud1-2gxgjdy85ec066d8'
})

const db = cloud.database()

// 云函数入口函数
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()
  const { childName, parentPhone } = event
  
  try {
    // 参数验证
    if (!childName || !parentPhone) {
      return {
        success: false,
        message: '缺少必要参数',
        error: 'childName 和 parentPhone 不能为空'
      }
    }

    // 查找匹配的孩子
    const childResult = await db.collection('children').where({
      name: childName,
      parentPhone: parentPhone
    }).get()

    if (childResult.data.length === 0) {
      return {
        success: false,
        message: '未找到匹配的孩子',
        error: '请检查孩子姓名和手机号是否正确'
      }
    }

    const child = childResult.data[0]

    // 检查孩子是否已被其他家长绑定
    if (child.isBound && child.boundParentId && child.boundParentId !== wxContext.OPENID) {
      return {
        success: false,
        message: '该孩子已被其他家长绑定',
        error: '一个孩子只能绑定一个家长账号'
      }
    }

    // 查找或创建家长用户记录
    let parentUser = await db.collection('users').where({
      openId: wxContext.OPENID,
      role: 'parent'
    }).get()

    let parentUserId = null

    if (parentUser.data.length === 0) {
      // 创建新的家长用户
      const createResult = await db.collection('users').add({
        data: {
          openId: wxContext.OPENID,
          phone: parentPhone,
          name: `家长(${childName})`,
          role: 'parent',
          status: 'active',
          createdAt: new Date(),
          updatedAt: new Date()
        }
      })
      parentUserId = createResult._id
    } else {
      parentUserId = parentUser.data[0]._id
    }

    // 更新孩子记录，标记为已绑定
    await db.collection('children').doc(child._id).update({
      data: {
        isBound: true,
        boundParentId: wxContext.OPENID,
        boundParentUserId: parentUserId,
        boundAt: new Date(),
        updatedAt: new Date()
      }
    })

    // 创建绑定关系记录
    await db.collection('userChildBindings').add({
      data: {
        parentOpenId: wxContext.OPENID,
        parentUserId: parentUserId,
        childId: child._id,
        childName: child.name,
        bindAt: new Date(),
        status: 'active'
      }
    })

    return {
      success: true,
      message: '绑定成功',
      data: {
        childId: child._id,
        childName: child.name,
        parentUserId: parentUserId,
        bindAt: new Date()
      },
      openid: wxContext.OPENID,
      appid: wxContext.APPID,
      unionid: wxContext.UNIONID,
    }

  } catch (error) {
    console.error('绑定用户到孩子失败:', error)
    return {
      success: false,
      message: '绑定失败',
      error: error.message,
      openid: wxContext.OPENID,
      appid: wxContext.APPID,
      unionid: wxContext.UNIONID,
    }
  }
}

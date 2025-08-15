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
  const { childId, page = 1, pageSize = 20, startDate, endDate } = event
  
  try {
    // 获取用户信息
    const userResult = await db.collection('users').where({
      openId: wxContext.OPENID
    }).get()

    if (userResult.data.length === 0) {
      return {
        success: false,
        message: '用户未找到',
        error: '请先完成用户注册'
      }
    }

    const user = userResult.data[0]
    let allowedChildIds = []

    // 根据用户角色确定可访问的孩子ID
    if (user.role === 'parent') {
      // 家长只能看到自己绑定的孩子
      const bindingResult = await db.collection('userChildBindings').where({
        parentOpenId: wxContext.OPENID,
        status: 'active'
      }).get()

      allowedChildIds = bindingResult.data.map(binding => binding.childId)
      
      // 如果没有绑定任何孩子，返回空结果
      if (allowedChildIds.length === 0) {
        return {
          success: true,
          message: '您还没有绑定任何孩子',
          data: {
            records: [],
            total: 0,
            page: page,
            pageSize: pageSize
          }
        }
      }

      // 如果指定了childId，验证是否有权限访问
      if (childId && !allowedChildIds.includes(childId)) {
        return {
          success: false,
          message: '无权限访问该孩子的记录',
          error: '您只能查看自己绑定孩子的记录'
        }
      }

    } else if (user.role === 'teacher') {
      // 老师只能看到自己班级的孩子
      const teacherResult = await db.collection('teachers').where({
        openId: wxContext.OPENID
      }).get()

      if (teacherResult.data.length === 0) {
        return {
          success: false,
          message: '教师信息未找到',
          error: '请先完善教师信息'
        }
      }

      const teacher = teacherResult.data[0]
      
      if (!teacher.classId) {
        return {
          success: false,
          message: '您还没有分配班级',
          error: '请联系管理员分配班级'
        }
      }

      // 获取该班级的所有孩子
      const childrenResult = await db.collection('children').where({
        classId: teacher.classId
      }).get()

      allowedChildIds = childrenResult.data.map(child => child._id)

      // 如果指定了childId，验证是否在该班级
      if (childId && !allowedChildIds.includes(childId)) {
        return {
          success: false,
          message: '无权限访问该孩子的记录',
          error: '您只能查看自己班级孩子的记录'
        }
      }

    } else {
      return {
        success: false,
        message: '用户角色无效',
        error: '不支持的用户角色'
      }
    }

    // 构建查询条件
    let query = db.collection('records')
    
    // 如果指定了childId，只查询该孩子的记录
    if (childId) {
      query = query.where({
        childId: childId
      })
    } else {
      // 否则查询所有有权限的孩子记录
      query = query.where({
        childId: db.command.in(allowedChildIds)
      })
    }

    // 添加日期范围筛选
    if (startDate && endDate) {
      query = query.where({
        date: db.command.gte(startDate).and(db.command.lte(endDate))
      })
    }

    // 获取总数
    const countResult = await query.count()
    const total = countResult.total

    // 分页查询
    const skip = (page - 1) * pageSize
    const recordsResult = await query
      .orderBy('createdAt', 'desc')
      .skip(skip)
      .limit(pageSize)
      .get()

    // 获取相关的孩子信息
    const childIds = [...new Set(recordsResult.data.map(record => record.childId))]
    const childrenResult = await db.collection('children').where({
      _id: db.command.in(childIds)
    }).get()

    const childrenMap = {}
    childrenResult.data.forEach(child => {
      childrenMap[child._id] = child
    })

    // 组装返回数据
    const records = recordsResult.data.map(record => ({
      ...record,
      childInfo: childrenMap[record.childId] || {}
    }))

    return {
      success: true,
      message: '获取记录成功',
      data: {
        records: records,
        total: total,
        page: page,
        pageSize: pageSize,
        totalPages: Math.ceil(total / pageSize)
      },
      openid: wxContext.OPENID,
      appid: wxContext.APPID,
      unionid: wxContext.UNIONID,
    }

  } catch (error) {
    console.error('获取孩子记录失败:', error)
    return {
      success: false,
      message: '获取记录失败',
      error: error.message,
      openid: wxContext.OPENID,
      appid: wxContext.APPID,
      unionid: wxContext.UNIONID,
    }
  }
}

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
  const { 
    childId, 
    content, 
    imageUrls = [], 
    videoUrls = [], 
    recordType = 'daily',
    activityType,
    mood,
    weather,
    temperature
  } = event
  
  try {
    // 参数验证
    if (!childId) {
      return {
        success: false,
        message: '缺少必要参数',
        error: 'childId 不能为空'
      }
    }

    // 验证用户身份和权限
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

    if (user.role !== 'teacher') {
      return {
        success: false,
        message: '权限不足',
        error: '只有教师可以上传成长记录'
      }
    }

    // 获取教师信息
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

    // 验证孩子是否在该教师的班级
    const childResult = await db.collection('children').where({
      _id: childId
    }).get()

    if (childResult.data.length === 0) {
      return {
        success: false,
        message: '孩子信息未找到',
        error: '请检查孩子ID是否正确'
      }
    }

    const child = childResult.data[0]

    if (child.classId !== teacher.classId) {
      return {
        success: false,
        message: '权限不足',
        error: '您只能为班级内的孩子上传记录'
      }
    }

    // 处理图片和视频URL
    let processedImageUrls = []
    let processedVideoUrls = []

    // 如果有图片，上传到云存储
    if (imageUrls && imageUrls.length > 0) {
      for (const imageUrl of imageUrls) {
        try {
          // 这里可以添加图片压缩、水印等处理逻辑
          // 暂时直接使用传入的URL
          processedImageUrls.push(imageUrl)
        } catch (error) {
          console.error('处理图片失败:', error)
          // 继续处理其他图片
        }
      }
    }

    // 如果有视频，处理视频URL
    if (videoUrls && videoUrls.length > 0) {
      for (const videoUrl of videoUrls) {
        try {
          // 这里可以添加视频压缩、格式转换等处理逻辑
          // 暂时直接使用传入的URL
          processedVideoUrls.push(videoUrl)
        } catch (error) {
          console.error('处理视频失败:', error)
          // 继续处理其他视频
        }
      }
    }

    // 创建成长记录
    const recordData = {
      childId: childId,
      teacherId: teacher._id,
      teacherName: teacher.name,
      content: content || '',
      imageUrls: processedImageUrls,
      videoUrls: processedVideoUrls,
      recordType: recordType, // daily, weekly, monthly, special
      activityType: activityType || '',
      mood: mood || '',
      weather: weather || '',
      temperature: temperature || '',
      date: new Date().toISOString().split('T')[0],
      classId: child.classId,
      className: child.className,
      status: 'active',
      createdAt: new Date(),
      updatedAt: new Date()
    }

    // 保存到数据库
    const recordResult = await db.collection('records').add({
      data: recordData
    })

    if (!recordResult._id) {
      throw new Error('保存记录失败')
    }

    // 更新孩子的最后记录时间
    await db.collection('children').doc(childId).update({
      data: {
        lastRecordAt: new Date(),
        updatedAt: new Date()
      }
    })

    // 创建通知记录（可选）
    if (child.boundParentId) {
      await db.collection('notifications').add({
        data: {
          type: 'newRecord',
          title: '新的成长记录',
          content: `${child.name}有了新的成长记录`,
          parentId: child.boundParentId,
          childId: childId,
          recordId: recordResult._id,
          isRead: false,
          createdAt: new Date()
        }
      })
    }

    return {
      success: true,
      message: '成长记录上传成功',
      data: {
        recordId: recordResult._id,
        childName: child.name,
        uploadTime: new Date(),
        imageCount: processedImageUrls.length,
        videoCount: processedVideoUrls.length
      },
      openid: wxContext.OPENID,
      appid: wxContext.APPID,
      unionid: wxContext.UNIONID,
    }

  } catch (error) {
    console.error('上传媒体记录失败:', error)
    return {
      success: false,
      message: '上传失败',
      error: error.message,
      openid: wxContext.OPENID,
      appid: wxContext.APPID,
      unionid: wxContext.UNIONID,
    }
  }
}

Page({
  data: {
    
  },
  // 跳转到教师注册页
  goToTeacher() {
    wx.navigateTo({
      url: '/pages/teacher/register/register'
    })
  },
  // 跳转到家长注册页
  goToParent() {
    wx.navigateTo({
      url: '/pages/parent/register/register'
    })
  }
}) 
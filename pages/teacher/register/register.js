Page({
  data: {
    phone: ''
  },
  // 输入手机号
  inputPhone(e) {
    this.setData({
      phone: e.detail.value
    })
  },
  // 提交注册
  submitRegister() {
    if (!this.data.phone) {
      wx.showToast({
        title: '请输入手机号',
        icon: 'none'
      })
      return
    }
    // 直接进入教师首页
    wx.redirectTo({
      url: '/pages/teacher/index/index'
    })
  }
}) 
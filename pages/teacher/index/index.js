// pages/teacher/index/index.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    classList: [] // 班级列表
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    // 获取班级列表数据
    this.getClassList()
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  },

  // 获取班级列表
  getClassList() {
    // 模拟数据
    this.setData({
      classList: [
        { id: '1', name: '小一班', childrenCount: 20 },
        { id: '2', name: '小二班', childrenCount: 18 }
      ]
    })
  },

  // 跳转到班级详情
  goToClass(e) {
    const classId = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/teacher/class/class?id=${classId}`
    })
  },

  // 创建新班级
  createClass() {
    wx.navigateTo({
      url: '/pages/teacher/add-class/add-class'
    })
  }
})
// pages/parent/records/records.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    childrenList: [],
    showDetail: false,
    currentChild: {},
    records: [],
    monthlyReports: []
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {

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
    // 读取本地已绑定孩子列表
    const childrenList = wx.getStorageSync('bindChildren') || [];
    this.setData({ childrenList });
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

  // 跳转到孩子成长详情页
  goToChild(e) {
    const childId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/parent/child-records/child-records?childId=${childId}`
    });
  },

  // 返回孩子列表
  backToList() {
    this.setData({ showDetail: false });
  }
})
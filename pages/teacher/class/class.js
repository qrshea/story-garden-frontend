// pages/teacher/class/class.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    classId: '',
    className: '',
    childrenList: [],
    // 班级信息
    classInfo: {
      name: '',
      headTeacher: '',
      teachers: [],
      nurseTeachers: [],
      slogan: '',
      grade: '小', // 班级年级
      number: '一班' // 班级编号
    },
    // 年级选项
    gradeOptions: ['小', '中', '大']
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    const { id } = options
    this.setData({ classId: id })
    this.getClassInfo()
    this.getChildrenList()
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

  // 获取班级信息
  getClassInfo() {
    // TODO: 调用获取班级信息接口
    this.setData({
      className: '小一班',
      classInfo: {
        name: '小一班',
        headTeacher: '张老师',
        teachers: ['李老师', '王老师'],
        nurseTeachers: ['刘老师'],
        slogan: '快乐成长，健康成长',
        grade: '小',
        number: '一班'
      }
    })
  },

  // 获取孩子列表
  getChildrenList() {
    // 模拟数据
    this.setData({
      childrenList: [
        { id: '1', name: '小明', gender: '男' },
        { id: '2', name: '小红', gender: '女' }
      ]
    })
  },

  // 跳转到孩子详情
  goToChild(e) {
    const childId = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/teacher/child/index?id=${childId}&classId=${this.data.classId}`
    })
  },

  // 添加孩子
  addChild() {
    wx.navigateTo({
      url: `/pages/teacher/add-child/add-child?classId=${this.data.classId}`
    })
  },

  // 管理班级
  manageClass() {
    wx.showActionSheet({
      itemList: ['编辑班级信息', '升级班级', '解散班级'],
      success: (res) => {
        switch (res.tapIndex) {
          case 0: // 编辑班级信息
            this.editClassInfo()
            break
          case 1: // 升级班级
            this.upgradeClass()
            break
          case 2: // 解散班级
            this.dismissClass()
            break
        }
      }
    })
  },

  // 编辑班级信息
  editClassInfo() {
    wx.navigateTo({
      url: `/pages/teacher/edit-class/edit-class?id=${this.data.classId}`
    })
  },

  // 升级班级
  upgradeClass() {
    const { grade, number } = this.data.classInfo
    const currentIndex = this.data.gradeOptions.indexOf(grade)
    
    if (currentIndex === this.data.gradeOptions.length - 1) {
      wx.showModal({
        title: '提示',
        content: '该班级已达到最高年级，是否要解散班级？',
        success: (res) => {
          if (res.confirm) {
            this.dismissClass()
          }
        }
      })
      return
    }

    const nextGrade = this.data.gradeOptions[currentIndex + 1]
    const newClassName = `${nextGrade}${number}` // 例如：小一班 -> 中一班

    wx.showModal({
      title: '升级班级',
      content: `确定要将班级从${grade}${number}升级到${nextGrade}${number}吗？`,
      success: (res) => {
        if (res.confirm) {
          // TODO: 调用升级班级接口
          wx.showLoading({
            title: '升级中...'
          })
          
          // 模拟API调用
          setTimeout(() => {
            // 更新本地数据
            this.setData({
              'classInfo.grade': nextGrade,
              'classInfo.name': newClassName,
              className: newClassName
            })

            // 更新班级列表中的显示
            const pages = getCurrentPages()
            const prevPage = pages[pages.length - 2]
            if (prevPage && prevPage.getClassList) {
              prevPage.getClassList()
            }

            wx.hideLoading()
            wx.showToast({
              title: '升级成功',
              icon: 'success'
            })
          }, 1500)
        }
      }
    })
  },

  // 解散班级
  dismissClass() {
    wx.showModal({
      title: '解散班级',
      content: '解散班级后，所有孩子信息将被归档，确定要解散吗？',
      success: (res) => {
        if (res.confirm) {
          // TODO: 调用解散班级接口
          wx.showLoading({
            title: '解散中...'
          })
          
          setTimeout(() => {
            wx.hideLoading()
            wx.showToast({
              title: '解散成功',
              icon: 'success',
              duration: 2000,
              success: () => {
                // 返回上一页并刷新
                setTimeout(() => {
                  const pages = getCurrentPages()
                  const prevPage = pages[pages.length - 2]
                  prevPage.getClassList() // 刷新班级列表
                  wx.navigateBack()
                }, 2000)
              }
            })
          }, 1500)
        }
      }
    })
  },

  // 跳转到孩子个人信息页
  goToProfile(e) {
    const childId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/teacher/child/profile?id=${childId}&classId=${this.data.classId}`
    });
  },
})
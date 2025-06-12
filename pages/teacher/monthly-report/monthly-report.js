Page({
  data: {
    childId: '',
    classId: '',
    childInfo: null,
    currentMonth: '',
    summary: '',
    selectedImages: [],
    selectedVideos: [],
    monthlyReports: []
  },

  onLoad(options) {
    const { childId, classId } = options
    this.setData({ 
      childId: childId,
      classId: classId,
      currentMonth: this.getCurrentMonth()
    })
    this.getChildInfo()
    this.getMonthlyReports()
  },

  // 获取当前月份
  getCurrentMonth() {
    const date = new Date()
    const year = date.getFullYear()
    const month = date.getMonth() + 1
    return `${year}-${month.toString().padStart(2, '0')}`
  },

  // 获取孩子信息
  getChildInfo() {
    // 模拟数据
    this.setData({
      childInfo: {
        id: this.data.childId,
        name: '小明',
        gender: '男',
        age: '4岁',
        avatar: '/assets/images/default-avatar.png'
      }
    })
  },

  // 获取月度报告列表
  getMonthlyReports() {
    // 模拟数据
    this.setData({
      monthlyReports: [
        {
          id: '1',
          month: '2024-03',
          title: '3月成长报告',
          summary: '这个月小明在艺术创作方面有了很大进步，特别是在绘画和手工方面表现出色。社交能力也有所提升，能够主动与其他小朋友互动。',
          images: ['/assets/images/monthly1.jpg', '/assets/images/monthly2.jpg', '/assets/images/monthly3.jpg'],
          videos: ['/assets/videos/monthly1.mp4'],
          createdAt: '2024-03-31'
        }
      ]
    })
  },

  // 选择图片
  chooseImage() {
    wx.chooseMedia({
      count: 9,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        this.setData({
          selectedImages: [...this.data.selectedImages, ...res.tempFiles.map(file => file.tempFilePath)]
        })
      }
    })
  },

  // 选择视频
  chooseVideo() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['video'],
      sourceType: ['album', 'camera'],
      maxDuration: 60,
      success: (res) => {
        this.setData({
          selectedVideos: [...this.data.selectedVideos, ...res.tempFiles.map(file => file.tempFilePath)]
        })
      }
    })
  },

  // 删除图片
  deleteImage(e) {
    const index = e.currentTarget.dataset.index
    const images = [...this.data.selectedImages]
    images.splice(index, 1)
    this.setData({ selectedImages: images })
  },

  // 删除视频
  deleteVideo(e) {
    const index = e.currentTarget.dataset.index
    const videos = [...this.data.selectedVideos]
    videos.splice(index, 1)
    this.setData({ selectedVideos: videos })
  },

  // 输入总结
  inputSummary(e) {
    this.setData({
      summary: e.detail.value
    })
  },

  // 提交月度报告
  submitReport() {
    if (!this.data.summary) {
      wx.showToast({
        title: '请输入月度总结',
        icon: 'none'
      })
      return
    }

    // TODO: 调用提交接口
    wx.showLoading({
      title: '提交中...'
    })

    // 模拟提交
    setTimeout(() => {
      wx.hideLoading()
      wx.showToast({
        title: '提交成功',
        icon: 'success'
      })
      setTimeout(() => {
        wx.navigateBack()
      }, 1500)
    }, 1000)
  }
}) 
Page({
  data: {
    formData: {
      content: '',
      images: [],
      videos: []
    }
  },

  onInput(e) {
    this.setData({
      'formData.content': e.detail.value
    });
  },

  chooseImage() {
    const remain = 9 - this.data.formData.images.length;
    wx.chooseMedia({
      count: remain,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        this.setData({
          'formData.images': [...this.data.formData.images, ...res.tempFiles.map(f => f.tempFilePath)]
        });
      }
    });
  },

  chooseVideo() {
    const remain = 2 - this.data.formData.videos.length;
    wx.chooseMedia({
      count: remain,
      mediaType: ['video'],
      sourceType: ['album', 'camera'],
      maxDuration: 60,
      success: (res) => {
        this.setData({
          'formData.videos': [...this.data.formData.videos, ...res.tempFiles.map(f => f.tempFilePath)]
        });
      }
    });
  },

  deleteImage(e) {
    const idx = e.currentTarget.dataset.index;
    const images = [...this.data.formData.images];
    images.splice(idx, 1);
    this.setData({ 'formData.images': images });
  },

  deleteVideo(e) {
    const idx = e.currentTarget.dataset.index;
    const videos = [...this.data.formData.videos];
    videos.splice(idx, 1);
    this.setData({ 'formData.videos': videos });
  },

  submitForm() {
    const { content, images, videos } = this.data.formData;
    if (!content && images.length === 0 && videos.length === 0) {
      wx.showToast({
        title: '请填写内容或上传图片/视频',
        icon: 'none'
      });
      return;
    }
    // mock保存
    const record = {
      childId: this.options.childId || '',
      teacherId: 't001',
      content,
      imageUrls: images,
      videoUrls: videos,
      createdAt: new Date().toISOString()
    };
    // 模拟保存
    console.log('保存成长记录：', record);
    wx.showToast({
      title: '记录已提交',
      icon: 'success',
      duration: 2000
    });
    // 可选：清空表单或返回上一页
    setTimeout(() => {
      wx.navigateBack();
    }, 1200);
  }
}); 
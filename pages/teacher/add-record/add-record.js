const { database, COLLECTIONS } = require('../../../utils/database.js');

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

  async submitForm() {
    const { content, images, videos } = this.data.formData;
    if (!content && images.length === 0 && videos.length === 0) {
      wx.showToast({
        title: '请填写内容或上传图片/视频',
        icon: 'none'
      });
      return;
    }

    wx.showLoading({
      title: '正在保存...',
      mask: true
    });

    try {
      // 准备记录数据
      const recordData = {
        childId: this.options.childId || '',
        teacherId: 't001', // 这里应该从用户登录信息获取
        content: content,
        imageUrls: images,
        videoUrls: videos,
        date: new Date().toISOString().split('T')[0], // 当前日期
        type: 'daily' // 记录类型：日常记录
      };

      // 保存到云数据库
      const result = await database.add(COLLECTIONS.RECORDS, recordData);
      
      if (result.success) {
        wx.hideLoading();
        wx.showToast({
          title: '记录已保存',
          icon: 'success',
          duration: 2000
        });
        
        // 清空表单并返回上一页
        setTimeout(() => {
          wx.navigateBack();
        }, 1200);
      } else {
        throw new Error(result.error);
      }
    } catch (error) {
      console.error('保存记录失败:', error);
      wx.hideLoading();
      wx.showToast({
        title: '保存失败，请重试',
        icon: 'error',
        duration: 2000
      });
    }
  }
}); 
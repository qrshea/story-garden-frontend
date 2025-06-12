Page({
  data: {
    childId: '',
    classId: '',
    childInfo: null,
    recordsByYear: {},
    showEditSummary: false,
    editingSummary: '',
    editingYear: '',
    editingMonth: ''
  },

  onLoad(options) {
    const { id, classId } = options;
    this.setData({ 
      childId: id,
      classId: classId
    });
    this.getChildInfo();
    this.getRecords();
  },

  // 获取孩子信息
  getChildInfo() {
    // 模拟数据
    this.setData({
      childInfo: {
        name: '小明',
        className: '小一班',
        avatar: '/images/avatar.png'
      }
    });
  },

  // 获取成长记录
  getRecords() {
    // 模拟获取数据
    const mockData = {
      '2025': {
        '03': {
          summary: '本月孩子在绘画和表达方面有明显进步。',
          days: [
            {
              date: '2025-03-20',
              visibleComment: '完成了两幅拼图',
              imageUrls: ['/images/record1.jpg', '/images/record2.jpg']
            },
            {
              date: '2025-03-19',
              visibleComment: '参与户外活动，获得第一名',
              imageUrls: ['/images/record3.jpg']
            }
          ]
        },
        '02': {
          summary: '本月孩子在社交能力上有很大提升。',
          days: [
            {
              date: '2025-02-28',
              visibleComment: '主动帮助其他小朋友',
              imageUrls: ['/images/record4.jpg']
            }
          ]
        }
      }
    };

    // 处理数据，添加展开状态
    const recordsByYear = {};
    Object.keys(mockData).forEach(year => {
      recordsByYear[year] = {
        expanded: false,
        months: {}
      };
      
      Object.keys(mockData[year]).forEach(month => {
        recordsByYear[year].months[month] = {
          expanded: false,
          summary: mockData[year][month].summary,
          days: mockData[year][month].days
        };
      });
    });

    this.setData({ recordsByYear });
  },

  // 切换年份展开状态
  toggleYear(e) {
    const year = e.currentTarget.dataset.year;
    const recordsByYear = this.data.recordsByYear;
    recordsByYear[year].expanded = !recordsByYear[year].expanded;
    this.setData({ recordsByYear });
  },

  // 切换月份展开状态
  toggleMonth(e) {
    const { year, month } = e.currentTarget.dataset;
    const recordsByYear = this.data.recordsByYear;
    recordsByYear[year].months[month].expanded = !recordsByYear[year].months[month].expanded;
    this.setData({ recordsByYear });
  },

  // 编辑月度总结
  editSummary(e) {
    const { year, month } = e.currentTarget.dataset;
    const summary = this.data.recordsByYear[year].months[month].summary;
    this.setData({
      showEditSummary: true,
      editingSummary: summary,
      editingYear: year,
      editingMonth: month
    });
  },

  // 输入月度总结
  inputSummary(e) {
    this.setData({
      editingSummary: e.detail.value
    });
  },

  // 取消编辑
  cancelEdit() {
    this.setData({
      showEditSummary: false,
      editingSummary: '',
      editingYear: '',
      editingMonth: ''
    });
  },

  // 确认编辑
  confirmEdit() {
    const { editingYear, editingMonth, editingSummary } = this.data;
    const recordsByYear = this.data.recordsByYear;
    recordsByYear[editingYear].months[editingMonth].summary = editingSummary;
    this.setData({
      recordsByYear,
      showEditSummary: false,
      editingSummary: '',
      editingYear: '',
      editingMonth: ''
    });
  },

  // 跳转到个人信息页
  goToProfile() {
    wx.navigateTo({
      url: `/pages/teacher/child/profile/profile?id=${this.data.childId}&classId=${this.data.classId}`
    });
  },

  // 添加记录
  addRecord() {
    wx.navigateTo({
      url: `/pages/teacher/add-record/add-record?childId=${this.data.childId}&classId=${this.data.classId}`
    });
  },

  // 预览图片
  previewImage(e) {
    const { urls, current } = e.currentTarget.dataset;
    wx.previewImage({
      urls,
      current
    });
  },

  // 选择头像
  chooseAvatar() {
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempFilePath = res.tempFilePaths[0];
        // TODO: 上传图片到服务器
        this.setData({
          'childInfo.avatar': tempFilePath
        });
        wx.showToast({
          title: '头像已更新',
          icon: 'success',
          duration: 1500
        });
      }
    });
  }
}); 
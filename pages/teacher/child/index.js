const { records: recordsDB, children: childrenDB } = require('../../../utils/database.js');

Page({
  data: {
    childId: '',
    childInfo: {},
    recordsByYear: {},
    showEditSummary: false,
    editingSummary: '',
    editingYear: '',
    editingMonth: ''
  },

  onLoad(options) {
    this.setData({
      childId: options.childId || ''
    });
    this.getChildInfo();
    this.getRecords();
  },

  // 获取儿童信息
  async getChildInfo() {
    try {
      const result = await childrenDB.getById(this.data.childId);
      if (result.success) {
        this.setData({
          childInfo: result.data
        });
      }
    } catch (error) {
      console.error('获取儿童信息失败:', error);
    }
  },

  // 获取成长记录
  async getRecords() {
    try {
      wx.showLoading({
        title: '加载中...',
        mask: true
      });

      // 获取该儿童的所有记录
      const result = await recordsDB.getByChildId(this.data.childId);
      
      if (result.success) {
        // 按年月组织数据
        const recordsByYear = this.organizeRecordsByYear(result.data);
        this.setData({ recordsByYear });
      }

      wx.hideLoading();
    } catch (error) {
      console.error('获取记录失败:', error);
      wx.hideLoading();
      wx.showToast({
        title: '加载失败',
        icon: 'error'
      });
    }
  },

  // 按年月组织记录数据
  organizeRecordsByYear(records) {
    const recordsByYear = {};
    
    records.forEach(record => {
      const date = new Date(record.date);
      const year = date.getFullYear().toString();
      const month = (date.getMonth() + 1).toString().padStart(2, '0');
      
      if (!recordsByYear[year]) {
        recordsByYear[year] = {
          expanded: false,
          months: {}
        };
      }
      
      if (!recordsByYear[year].months[month]) {
        recordsByYear[year].months[month] = {
          expanded: false,
          summary: this.generateMonthlySummary(records, year, month),
          days: []
        };
      }
      
      // 添加当天的记录
      recordsByYear[year].months[month].days.push({
        date: record.date,
        visibleComment: record.content,
        imageUrls: record.imageUrls || [],
        recordId: record._id
      });
    });

    // 为每个月份添加展开状态
    Object.keys(recordsByYear).forEach(year => {
      Object.keys(recordsByYear[year].months).forEach(month => {
        recordsByYear[year].months[month].expanded = false;
      });
    });

    return recordsByYear;
  },

  // 生成月度总结
  generateMonthlySummary(records, year, month) {
    const monthRecords = records.filter(record => {
      const recordDate = new Date(record.date);
      return recordDate.getFullYear().toString() === year && 
             (recordDate.getMonth() + 1).toString().padStart(2, '0') === month;
    });

    if (monthRecords.length === 0) {
      return '本月暂无记录';
    }

    // 简单的总结生成逻辑
    const activities = monthRecords.map(r => r.content).join('、');
    return `本月记录了${monthRecords.length}条成长记录，包括：${activities}`;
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

  // 保存月度总结
  async saveSummary() {
    const { editingSummary, editingYear, editingMonth } = this.data;
    
    if (!editingSummary.trim()) {
      wx.showToast({
        title: '请输入总结内容',
        icon: 'none'
      });
      return;
    }

    try {
      wx.showLoading({
        title: '保存中...',
        mask: true
      });

      // 这里可以保存月度总结到数据库
      // 暂时只更新本地数据
      const recordsByYear = this.data.recordsByYear;
      recordsByYear[editingYear].months[editingMonth].summary = editingSummary;
      
      this.setData({ 
        recordsByYear,
        showEditSummary: false,
        editingSummary: '',
        editingYear: '',
        editingMonth: ''
      });

      wx.hideLoading();
      wx.showToast({
        title: '保存成功',
        icon: 'success'
      });
    } catch (error) {
      console.error('保存总结失败:', error);
      wx.hideLoading();
      wx.showToast({
        title: '保存失败',
        icon: 'error'
      });
    }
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
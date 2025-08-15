const { children: childrenDB, records: recordsDB } = require('../../../utils/database.js');

Page({
  data: {
    currentChild: {},
    records: [],
    monthlyReports: []
  },

  onLoad(options) {
    const childId = options.childId;
    if (childId) {
      this.getChildInfo(childId);
      this.getChildRecords(childId);
    }
  },

  // 获取孩子信息
  async getChildInfo(childId) {
    try {
      wx.showLoading({
        title: '加载中...',
        mask: true
      });

      const result = await childrenDB.getById(childId);
      if (result.success) {
        this.setData({
          currentChild: result.data
        });
      } else {
        wx.showToast({
          title: '获取孩子信息失败',
          icon: 'error'
        });
      }

      wx.hideLoading();
    } catch (error) {
      console.error('获取孩子信息失败:', error);
      wx.hideLoading();
      wx.showToast({
        title: '获取孩子信息失败',
        icon: 'error'
      });
    }
  },

  // 获取孩子的成长记录
  async getChildRecords(childId) {
    try {
      wx.showLoading({
        title: '加载记录中...',
        mask: true
      });

      // 获取该孩子的所有记录
      const result = await recordsDB.getByChildId(childId);
      
      if (result.success) {
        // 按日期排序
        const sortedRecords = result.data.sort((a, b) => new Date(b.date) - new Date(a.date));
        
        this.setData({
          records: sortedRecords
        });
      } else {
        wx.showToast({
          title: '获取记录失败',
          icon: 'error'
        });
      }

      wx.hideLoading();
    } catch (error) {
      console.error('获取孩子记录失败:', error);
      wx.hideLoading();
      wx.showToast({
        title: '获取记录失败',
        icon: 'error'
      });
    }
  },

  // 返回列表
  backToList() {
    wx.navigateBack();
  },

  // 刷新数据
  onPullDownRefresh() {
    const childId = this.data.currentChild._id;
    if (childId) {
      this.getChildRecords(childId).then(() => {
        wx.stopPullDownRefresh();
      });
    } else {
      wx.stopPullDownRefresh();
    }
  }
}); 
// pages/parent/register/register.js
const { children: childrenDB, users: usersDB } = require('../../../utils/database.js');

Page({
  data: {
    childName: '',
    parentPhone: '',
    // 家长已绑定孩子
    bindChildren: []
  },

  onLoad(options) {
    this.loadBindChildren();
  },

  // 加载已绑定的孩子
  async loadBindChildren() {
    try {
      // 这里应该根据当前登录的家长ID来获取绑定的孩子
      // 暂时使用本地存储作为示例
      const bindChildren = wx.getStorageSync('bindChildren') || [];
      this.setData({ bindChildren });
    } catch (error) {
      console.error('加载绑定孩子失败:', error);
    }
  },

  onInputChildName(e) {
    this.setData({ childName: e.detail.value });
  },

  onInputParentPhone(e) {
    this.setData({ parentPhone: e.detail.value });
  },

  // 绑定孩子
  async bindChild() {
    const { childName, parentPhone } = this.data;
    if (!childName || !parentPhone) {
      wx.showToast({ title: '请填写完整信息', icon: 'none' });
      return;
    }

    wx.showLoading({
      title: '绑定中...',
      mask: true
    });

    try {
      // 先查找是否已存在该孩子
      const existingChild = await this.findChildByName(childName);
      
      if (existingChild) {
        // 如果孩子已存在，更新家长信息
        await this.updateChildParent(existingChild._id, parentPhone);
      } else {
        // 如果孩子不存在，创建新的孩子记录
        await this.createNewChild(childName, parentPhone);
      }

      wx.hideLoading();
      wx.showToast({ title: '绑定成功', icon: 'success' });
      
      // 重新加载绑定列表
      this.loadBindChildren();
      
      // 清空输入框
      this.setData({
        childName: '',
        parentPhone: ''
      });

    } catch (error) {
      console.error('绑定失败:', error);
      wx.hideLoading();
      wx.showToast({ 
        title: '绑定失败，请重试', 
        icon: 'error' 
      });
    }
  },

  // 根据姓名查找孩子
  async findChildByName(name) {
    try {
      const result = await childrenDB.query(COLLECTIONS.CHILDREN, {
        where: { name: name }
      });
      
      if (result.success && result.data.length > 0) {
        return result.data[0];
      }
      return null;
    } catch (error) {
      console.error('查找孩子失败:', error);
      return null;
    }
  },

  // 更新孩子的家长信息
  async updateChildParent(childId, parentPhone) {
    try {
      const result = await childrenDB.update(COLLECTIONS.CHILDREN, childId, {
        parentPhone: parentPhone,
        updatedAt: new Date()
      });
      
      if (!result.success) {
        throw new Error(result.error);
      }
    } catch (error) {
      console.error('更新孩子家长信息失败:', error);
      throw error;
    }
  },

  // 创建新的孩子记录
  async createNewChild(name, parentPhone) {
    try {
      const childData = {
        name: name,
        parentPhone: parentPhone,
        gender: '未知',
        birthday: '',
        avatar: '/images/avatar.png',
        classId: '',
        className: '',
        guardianName: '',
        emergencyName: '',
        emergencyPhone: '',
        allergy: '无',
        medicalHistory: '无',
        status: 'active'
      };

      const result = await childrenDB.add(COLLECTIONS.CHILDREN, childData);
      
      if (!result.success) {
        throw new Error(result.error);
      }

      // 同时创建用户记录
      const userData = {
        openId: '', // 这里应该从微信登录获取
        phone: parentPhone,
        name: `家长(${name})`,
        role: 'parent',
        childId: result.data._id,
        status: 'active'
      };

      await usersDB.add(COLLECTIONS.USERS, userData);

    } catch (error) {
      console.error('创建孩子记录失败:', error);
      throw error;
    }
  },

  // 解绑孩子
  async unbindChild(e) {
    const childId = e.currentTarget.dataset.id;
    
    wx.showModal({
      title: '确认解绑',
      content: '确定要解绑这个孩子吗？',
      success: async (res) => {
        if (res.confirm) {
          try {
            wx.showLoading({
              title: '解绑中...',
              mask: true
            });

            // 从本地存储中移除
            let bindChildren = wx.getStorageSync('bindChildren') || [];
            bindChildren = bindChildren.filter(child => child.id !== childId);
            wx.setStorageSync('bindChildren', bindChildren);
            
            this.setData({ bindChildren });
            
            wx.hideLoading();
            wx.showToast({
              title: '解绑成功',
              icon: 'success'
            });
          } catch (error) {
            console.error('解绑失败:', error);
            wx.hideLoading();
            wx.showToast({
              title: '解绑失败',
              icon: 'error'
            });
          }
        }
      }
    });
  }
});
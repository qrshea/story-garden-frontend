Page({
  data: {
    childId: '',
    classId: '',
    childInfo: {
      name: '',
      gender: '',
      birthday: '',
      guardianName: '',
      guardianPhone: '',
      emergencyName: '',
      emergencyPhone: '',
      allergy: '',
      medicalHistory: ''
    }
  },

  onLoad(options) {
    const { id, classId } = options
    this.setData({ 
      childId: id,
      classId: classId
    })
    this.getChildInfo()
  },

  // 获取孩子信息
  getChildInfo() {
    // TODO: 调用获取孩子信息接口
    // 模拟数据
    this.setData({
      childInfo: {
        name: '小明',
        gender: '男',
        birthday: '2018-06-15',
        guardianName: '张爸爸',
        guardianPhone: '13800138000',
        emergencyName: '张妈妈',
        emergencyPhone: '13900139000',
        allergy: '无',
        medicalHistory: '无'
      }
    })
  },

  // 编辑信息
  editInfo() {
    wx.navigateTo({
      url: `/pages/teacher/add-child/add-child?mode=edit&id=${this.data.childId}&classId=${this.data.classId}`
    })
  }
}) 
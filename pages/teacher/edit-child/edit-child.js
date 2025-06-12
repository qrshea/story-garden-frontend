Page({
  data: {
    childId: '',
    classId: '',
    formData: {
      name: '',
      gender: '男',
      birthday: '',
      avatar: '',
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
      formData: {
        name: '小明',
        gender: '男',
        birthday: '2018-06-15',
        avatar: '/images/default-avatar.png',
        guardianName: '张爸爸',
        guardianPhone: '13800138000',
        emergencyName: '张妈妈',
        emergencyPhone: '13900139000',
        allergy: '无',
        medicalHistory: '无'
      }
    })
  },

  // 选择头像
  chooseAvatar() {
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempFilePath = res.tempFilePaths[0]
        // TODO: 上传图片到服务器
        this.setData({
          'formData.avatar': tempFilePath
        })
      }
    })
  },

  // 输入框内容变化
  onInput(e) {
    const { field } = e.currentTarget.dataset
    const { value } = e.detail
    this.setData({
      [`formData.${field}`]: value
    })
  },

  // 性别选择
  onGenderChange(e) {
    this.setData({
      'formData.gender': e.detail.value
    })
  },

  // 出生日期选择
  onBirthdayChange(e) {
    this.setData({
      'formData.birthday': e.detail.value
    })
  },

  // 表单验证
  validateForm() {
    const { formData } = this.data
    if (!formData.name) {
      wx.showToast({
        title: '请输入姓名',
        icon: 'none'
      })
      return false
    }
    if (!formData.birthday) {
      wx.showToast({
        title: '请选择出生日期',
        icon: 'none'
      })
      return false
    }
    if (!formData.guardianName) {
      wx.showToast({
        title: '请输入监护人姓名',
        icon: 'none'
      })
      return false
    }
    if (!formData.guardianPhone || !/^1\d{10}$/.test(formData.guardianPhone)) {
      wx.showToast({
        title: '请输入正确的监护人电话',
        icon: 'none'
      })
      return false
    }
    if (!formData.emergencyName) {
      wx.showToast({
        title: '请输入紧急联系人姓名',
        icon: 'none'
      })
      return false
    }
    if (!formData.emergencyPhone || !/^1\d{10}$/.test(formData.emergencyPhone)) {
      wx.showToast({
        title: '请输入正确的紧急联系人电话',
        icon: 'none'
      })
      return false
    }
    return true
  },

  // 提交表单
  submitForm() {
    if (!this.validateForm()) return

    wx.showLoading({
      title: '保存中...'
    })

    // TODO: 调用保存接口
    setTimeout(() => {
      wx.hideLoading()
      wx.showToast({
        title: '保存成功',
        icon: 'success',
        duration: 2000,
        success: () => {
          // 返回上一页并刷新
          setTimeout(() => {
            const pages = getCurrentPages()
            const prevPage = pages[pages.length - 2]
            prevPage.getChildInfo() // 刷新孩子信息
            wx.navigateBack()
          }, 2000)
        }
      })
    }, 1500)
  }
}) 
Page({
  data: {
    mode: 'add', // 'add' 或 'edit'
    childId: '',
    classId: '',
    // 表单数据
    formData: {
      name: '',
      gender: '男',
      birthday: '',
      avatar: '',
      guardianName: '',
      guardianPhone: '',
      guardianRelation: '父亲',
      emergencyName: '',
      emergencyPhone: '',
      emergencyRelation: '母亲',
      allergy: '',
      medicalHistory: ''
    },
    // 性别选项
    genderOptions: ['男', '女'],
    // 关系选项
    relationOptions: ['父亲', '母亲', '爷爷', '奶奶', '外公', '外婆', '其他'],
    // 日期选择器配置
    datePickerConfig: {
      start: '2015-01-01',
      end: '2024-12-31'
    }
  },

  onLoad(options) {
    const { mode = 'add', id, classId } = options
    this.setData({ 
      mode,
      childId: id,
      classId: classId
    })

    // 设置导航栏标题
    wx.setNavigationBarTitle({
      title: mode === 'edit' ? '编辑孩子信息' : '添加孩子'
    })

    if (mode === 'edit') {
      this.getChildInfo()
    }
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
        guardianRelation: '父亲',
        emergencyName: '张妈妈',
        emergencyPhone: '13900139000',
        emergencyRelation: '母亲',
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

  // 选择性别
  bindGenderChange(e) {
    this.setData({
      'formData.gender': this.data.genderOptions[e.detail.value]
    })
  },

  // 选择生日
  bindBirthdayChange(e) {
    this.setData({
      'formData.birthday': e.detail.value
    })
  },

  // 选择监护人关系
  bindGuardianRelationChange(e) {
    this.setData({
      'formData.guardianRelation': this.data.relationOptions[e.detail.value]
    })
  },

  // 选择紧急联系人关系
  bindEmergencyRelationChange(e) {
    this.setData({
      'formData.emergencyRelation': this.data.relationOptions[e.detail.value]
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
      title: this.data.mode === 'edit' ? '保存中...' : '添加中...'
    })

    // TODO: 调用保存接口
    setTimeout(() => {
      wx.hideLoading()
      wx.showToast({
        title: this.data.mode === 'edit' ? '保存成功' : '添加成功',
        icon: 'success',
        duration: 2000,
        success: () => {
          // 返回上一页并刷新
          setTimeout(() => {
            const pages = getCurrentPages()
            const prevPage = pages[pages.length - 2]
            if (this.data.mode === 'edit') {
              prevPage.getChildInfo() // 刷新孩子信息
            } else {
              prevPage.getChildrenList() // 刷新孩子列表
            }
            wx.navigateBack()
          }, 2000)
        }
      })
    }, 1500)
  }
}) 
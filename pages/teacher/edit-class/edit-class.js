Page({
  data: {
    classId: '',
    formData: {
      name: '', // 班级名称
      headTeacher: '', // 班主任
      teachers: [''], // 配班老师列表
      nurseTeachers: [''], // 保育老师列表
      slogan: '', // 班级口号
      grade: '小班' // 班级年级
    },
    // 年级选项
    gradeOptions: ['小班', '中班', '大班']
  },

  onLoad(options) {
    const { id } = options
    this.setData({ classId: id })
    this.getClassInfo()
  },

  // 获取班级信息
  getClassInfo() {
    // TODO: 调用获取班级信息接口
    // 模拟数据
    this.setData({
      formData: {
        name: '小一班',
        headTeacher: '张老师',
        teachers: ['李老师', '王老师'],
        nurseTeachers: ['刘老师'],
        slogan: '快乐成长，健康成长',
        grade: '小班'
      }
    })
  },

  // 输入框内容变化处理
  onInput(e) {
    const { field } = e.currentTarget.dataset;
    const { value } = e.detail;
    this.setData({
      [`formData.${field}`]: value
    });
  },

  // 选择年级
  bindGradeChange(e) {
    this.setData({
      'formData.grade': this.data.gradeOptions[e.detail.value]
    })
  },

  // 添加配班老师
  addTeacher() {
    const teachers = this.data.formData.teachers;
    teachers.push('');
    this.setData({
      'formData.teachers': teachers
    });
  },

  // 添加保育老师
  addNurseTeacher() {
    const nurseTeachers = this.data.formData.nurseTeachers;
    nurseTeachers.push('');
    this.setData({
      'formData.nurseTeachers': nurseTeachers
    });
  },

  // 删除配班老师
  removeTeacher(e) {
    const { index } = e.currentTarget.dataset;
    const teachers = this.data.formData.teachers;
    if (teachers.length > 1) {
      teachers.splice(index, 1);
      this.setData({
        'formData.teachers': teachers
      });
    }
  },

  // 删除保育老师
  removeNurseTeacher(e) {
    const { index } = e.currentTarget.dataset;
    const nurseTeachers = this.data.formData.nurseTeachers;
    if (nurseTeachers.length > 1) {
      nurseTeachers.splice(index, 1);
      this.setData({
        'formData.nurseTeachers': nurseTeachers
      });
    }
  },

  // 表单验证
  validateForm() {
    const { name, headTeacher, teachers, nurseTeachers } = this.data.formData;
    
    if (!name.trim()) {
      wx.showToast({
        title: '请输入班级名称',
        icon: 'none'
      });
      return false;
    }

    if (!headTeacher.trim()) {
      wx.showToast({
        title: '请输入班主任姓名',
        icon: 'none'
      });
      return false;
    }

    // 验证配班老师
    for (let i = 0; i < teachers.length; i++) {
      if (!teachers[i].trim()) {
        wx.showToast({
          title: `请输入第${i + 1}位配班老师姓名`,
          icon: 'none'
        });
        return false;
      }
    }

    // 验证保育老师
    for (let i = 0; i < nurseTeachers.length; i++) {
      if (!nurseTeachers[i].trim()) {
        wx.showToast({
          title: `请输入第${i + 1}位保育老师姓名`,
          icon: 'none'
        });
        return false;
      }
    }

    return true;
  },

  // 提交表单
  submitForm() {
    if (!this.validateForm()) {
      return;
    }

    // 过滤掉空字符串
    const formData = {
      ...this.data.formData,
      teachers: this.data.formData.teachers.filter(t => t.trim()),
      nurseTeachers: this.data.formData.nurseTeachers.filter(t => t.trim())
    };

    // TODO: 调用后端API更新班级信息
    console.log('提交的班级数据：', formData);

    // 模拟API调用
    wx.showLoading({
      title: '保存中...'
    });

    setTimeout(() => {
      wx.hideLoading();
      wx.showToast({
        title: '保存成功',
        icon: 'success',
        duration: 2000,
        success: () => {
          // 返回上一页并刷新
          setTimeout(() => {
            const pages = getCurrentPages();
            const prevPage = pages[pages.length - 2];
            prevPage.getClassInfo(); // 刷新班级信息
            wx.navigateBack();
          }, 2000);
        }
      });
    }, 1500);
  }
}); 
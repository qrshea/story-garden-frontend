Page({
  data: {
    formData: {
      className: '', // 班级名称
      headTeacher: '', // 班主任
      teachers: [''], // 配班老师列表
      nurseTeachers: [''], // 保育老师列表
      slogan: '' // 班级口号
    }
  },

  // 输入框内容变化处理
  onInput(e) {
    const { field } = e.currentTarget.dataset;
    const { value } = e.detail;
    this.setData({
      [`formData.${field}`]: value
    });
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
    const { className, headTeacher, teachers, nurseTeachers } = this.data.formData;
    
    if (!className.trim()) {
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

    // TODO: 调用后端API创建班级
    console.log('提交的班级数据：', formData);

    // 模拟API调用
    wx.showLoading({
      title: '创建中...'
    });

    setTimeout(() => {
      wx.hideLoading();
      wx.showToast({
        title: '创建成功',
        icon: 'success',
        duration: 2000,
        success: () => {
          // 返回上一页并刷新
          setTimeout(() => {
            const pages = getCurrentPages();
            const prevPage = pages[pages.length - 2];
            prevPage.getClassList(); // 刷新班级列表
            wx.navigateBack();
          }, 2000);
        }
      });
    }, 1500);
  }
}); 
// pages/init-db/init-db.js
Page({
  data: {
    isInitializing: false,
    initResult: null,
    collections: ['schools', 'teachers', 'children', 'records', 'users']
  },

  onLoad() {
    // 页面加载时的逻辑
  },

  // 初始化数据库集合
  async initCollections() {
    this.setData({
      isInitializing: true,
      initResult: null
    })

    try {
      wx.showLoading({
        title: '正在创建集合...',
        mask: true
      })

      // 调用云函数
      const result = await wx.cloud.callFunction({
        name: 'initCollections'
      })

      console.log('云函数调用结果:', result)

      if (result.result && result.result.success) {
        this.setData({
          initResult: result.result
        })

        wx.hideLoading()
        wx.showToast({
          title: '集合创建成功！',
          icon: 'success',
          duration: 2000
        })

        // 显示详细结果
        this.showInitResult(result.result)
      } else {
        throw new Error(result.result?.message || '云函数执行失败')
      }

    } catch (error) {
      console.error('初始化失败:', error)
      
      wx.hideLoading()
      wx.showToast({
        title: '创建失败，请重试',
        icon: 'error',
        duration: 2000
      })

      this.setData({
        initResult: {
          success: false,
          message: error.message || '未知错误'
        }
      })
    } finally {
      this.setData({
        isInitializing: false
      })
    }
  },

  // 显示初始化结果
  showInitResult(result) {
    let message = '数据库集合初始化完成！\n\n'
    
    if (result.results && result.results.length > 0) {
      result.results.forEach(item => {
        const status = item.status === 'created' ? '✅ 创建成功' : 
                      item.status === 'exists' ? '⚠️ 已存在' : 
                      '❌ 创建失败'
        message += `${item.collection}: ${status}\n`
      })
    }

    wx.showModal({
      title: '初始化结果',
      content: message,
      showCancel: false,
      confirmText: '确定'
    })
  },

  // 查看云开发控制台
  openCloudConsole() {
    wx.showModal({
      title: '提示',
      content: '请在微信开发者工具中点击左侧"云开发"按钮，然后选择"数据库"查看已创建的集合。',
      showCancel: false,
      confirmText: '知道了'
    })
  },

  // 复制环境ID
  copyEnvId() {
    wx.setClipboardData({
      data: 'cloud1-2gxgjdy85ec066d8',
      success: () => {
        wx.showToast({
          title: '环境ID已复制',
          icon: 'success'
        })
      }
    })
  }
})

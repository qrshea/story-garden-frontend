// app.js
App({
  onLaunch: function () {
    // 初始化云开发
    if (!wx.cloud) {
      console.error('请使用 2.2.3 或以上的基础库以使用云能力');
    } else {
      wx.cloud.init({
        env: 'cloud1-2gxgjdy85ec066d8',
        traceUser: true,
      });
      console.log('云开发初始化成功');
    }
  },
  
  globalData: {
    userInfo: null
  }
});

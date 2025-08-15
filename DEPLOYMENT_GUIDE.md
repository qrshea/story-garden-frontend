# 🚀 云函数部署指南

## 📋 概述
本指南将帮助您部署故事花园小程序的核心云函数，包括用户绑定、记录获取和媒体上传功能。

**💡 注意：数据库集合已手动创建完成，无需运行initDatabase云函数**

## 🗄️ 云函数列表

### 1. bindUserToChild - 家长与孩子绑定
- **功能**: 家长输入孩子姓名和手机号进行匹配绑定
- **权限**: 防止重复绑定，一个孩子只能绑定一个家长
- **用途**: 家长注册后绑定自己的孩子

### 2. getChildRecords - 获取成长记录
- **功能**: 根据用户角色获取相应的成长记录
- **权限**: 家长只能看自己孩子的记录，教师只能看班级内孩子的记录
- **用途**: 展示成长记录列表

### 3. uploadMediaRecord - 上传媒体记录
- **功能**: 教师上传图片/视频并生成成长记录
- **权限**: 只有教师可以上传，只能为班级内孩子上传
- **用途**: 教师记录孩子的日常表现

## 🛠️ 部署步骤

### 第一步：安装依赖
```bash
# 运行部署脚本（推荐）
chmod +x deploy-cloudfunctions.sh
./deploy-cloudfunctions.sh

# 或者手动安装每个云函数
cd cloudfunctions/bindUserToChild && npm install
cd ../getChildRecords && npm install
cd ../uploadMediaRecord && npm install
```

### 第二步：部署云函数
在微信开发者工具中：

1. **bindUserToChild 云函数**
   - 右键点击 `cloudfunctions/bindUserToChild` 文件夹
   - 选择 "上传并部署：云端安装依赖"
   - 等待部署完成

2. **getChildRecords 云函数**
   - 右键点击 `cloudfunctions/getChildRecords` 文件夹
   - 选择 "上传并部署：云端安装依赖"
   - 等待部署完成

3. **uploadMediaRecord 云函数**
   - 右键点击 `cloudfunctions/uploadMediaRecord` 文件夹
   - 选择 "上传并部署：云端安装依赖"
   - 等待部署完成

## 🔐 权限控制说明

### 家长权限
- ✅ 可以绑定自己的孩子
- ✅ 可以查看自己绑定孩子的记录
- ❌ 无法查看其他孩子的信息
- ❌ 无法修改或删除记录

### 教师权限
- ✅ 可以查看班级内孩子的记录
- ✅ 可以为班级内孩子上传记录
- ❌ 无法查看其他班级的信息
- ❌ 无法修改其他教师的记录

### 数据安全
- 所有操作都验证用户身份（openId）
- 防止越权访问和跨班级操作
- 自动记录操作日志和时间戳

## 📊 数据库集合结构

### schools (学校)
```javascript
{
  _id: "学校ID",
  name: "学校名称",
  address: "学校地址",
  phone: "联系电话",
  principal: "校长姓名",
  status: "active",
  createdAt: "创建时间",
  updatedAt: "更新时间"
}
```

### teachers (教师)
```javascript
{
  _id: "教师ID",
  openId: "微信openId",
  name: "教师姓名",
  phone: "联系电话",
  schoolId: "学校ID",
  classId: "班级ID",
  className: "班级名称",
  avatar: "头像URL",
  status: "active",
  createdAt: "创建时间",
  updatedAt: "更新时间"
}
```

### children (儿童)
```javascript
{
  _id: "儿童ID",
  name: "儿童姓名",
  gender: "性别",
  birthday: "生日",
  classId: "班级ID",
  className: "班级名称",
  parentPhone: "家长电话",
  guardianName: "监护人姓名",
  emergencyPhone: "紧急联系电话",
  allergy: "过敏史",
  medicalHistory: "病史",
  isBound: false,
  boundParentId: "绑定家长openId",
  status: "active",
  createdAt: "创建时间",
  updatedAt: "更新时间"
}
```

### records (成长记录)
```javascript
{
  _id: "记录ID",
  childId: "儿童ID",
  teacherId: "教师ID",
  teacherName: "教师姓名",
  content: "记录内容",
  imageUrls: ["图片URL数组"],
  videoUrls: ["视频URL数组"],
  recordType: "记录类型",
  activityType: "活动类型",
  mood: "心情",
  weather: "天气",
  temperature: "温度",
  date: "记录日期",
  classId: "班级ID",
  className: "班级名称",
  status: "active",
  createdAt: "创建时间",
  updatedAt: "更新时间"
}
```

### users (用户)
```javascript
{
  _id: "用户ID",
  openId: "微信openId",
  phone: "手机号",
  name: "用户姓名",
  role: "角色(parent/teacher)",
  childId: "关联儿童ID",
  status: "active",
  createdAt: "创建时间",
  updatedAt: "更新时间"
}
```

### userChildBindings (用户孩子绑定)
```javascript
{
  _id: "绑定ID",
  parentOpenId: "家长openId",
  parentUserId: "家长用户ID",
  childId: "儿童ID",
  childName: "儿童姓名",
  bindAt: "绑定时间",
  status: "active"
}
```

### notifications (通知)
```javascript
{
  _id: "通知ID",
  type: "通知类型",
  title: "通知标题",
  content: "通知内容",
  parentId: "家长openId",
  childId: "儿童ID",
  recordId: "记录ID",
  isRead: false,
  createdAt: "创建时间"
}
```

## 🧪 测试云函数

### 测试 bindUserToChild
```javascript
// 测试参数
{
  "childName": "小明",
  "parentPhone": "13800000001"
}
```

### 测试 getChildRecords
```javascript
// 测试参数
{
  "page": 1,
  "pageSize": 10
}
```

### 测试 uploadMediaRecord
```javascript
// 测试参数
{
  "childId": "child_id",
  "content": "今天表现很棒",
  "imageUrls": ["image1.jpg"],
  "recordType": "daily"
}
```

## ⚠️ 注意事项

1. **环境ID**: 确保云函数中的环境ID `cloud1-2gxgjdy85ec066d8` 正确
2. **权限设置**: 在云开发控制台中设置合适的数据库权限
3. **依赖版本**: 使用 `wx-server-sdk` 2.6.3 版本
4. **超时设置**: `uploadMediaRecord` 设置了30秒超时，适合媒体上传
5. **错误处理**: 所有云函数都包含完整的错误处理

## 🆘 故障排除

### 常见问题
1. **云函数部署失败**: 检查网络连接和云开发配额
2. **数据库权限错误**: 检查集合权限设置
3. **依赖安装失败**: 检查Node.js版本和网络连接
4. **超时错误**: 检查云函数超时设置

### 调试方法
1. 查看云函数日志
2. 检查数据库权限
3. 验证环境ID配置
4. 测试云函数参数

## 📞 技术支持

如遇到问题，请按以下顺序检查：
1. 云函数是否正确部署
2. 数据库集合是否存在
3. 权限设置是否正确
4. 控制台错误日志
5. 网络连接是否正常

---

**🎉 恭喜！您的云函数部署完成，现在可以享受完整的权限控制和数据安全功能了！**

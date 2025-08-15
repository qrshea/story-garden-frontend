# 云函数使用说明

## 概述
本项目包含三个核心云函数，用于实现家长与孩子的绑定、记录获取和媒体上传功能，并包含完整的权限控制。

## 云函数列表

### 1. bindUserToChild - 家长与孩子绑定
**功能**: 家长输入孩子姓名和手机号后，系统匹配并建立绑定关系

**参数**:
```javascript
{
  childName: "小明",      // 孩子姓名
  parentPhone: "13800000001"  // 家长手机号
}
```

**返回**:
```javascript
{
  success: true,
  message: "绑定成功",
  data: {
    childId: "child_id",
    childName: "小明",
    parentUserId: "parent_user_id",
    bindAt: "2024-01-01T00:00:00.000Z"
  }
}
```

**权限控制**: 
- 一个孩子只能绑定一个家长账号
- 防止重复绑定

### 2. getChildRecords - 获取孩子成长记录
**功能**: 根据用户角色和权限获取相应的成长记录

**参数**:
```javascript
{
  childId: "child_id",     // 可选，指定孩子ID
  page: 1,                 // 页码，默认1
  pageSize: 20,            // 每页数量，默认20
  startDate: "2024-01-01", // 可选，开始日期
  endDate: "2024-01-31"    // 可选，结束日期
}
```

**返回**:
```javascript
{
  success: true,
  message: "获取记录成功",
  data: {
    records: [...],         // 记录数组
    total: 100,             // 总记录数
    page: 1,                // 当前页码
    pageSize: 20,           // 每页数量
    totalPages: 5           // 总页数
  }
}
```

**权限控制**:
- **家长**: 只能看到自己绑定孩子的记录
- **教师**: 只能看到自己班级孩子的记录

### 3. uploadMediaRecord - 上传媒体成长记录
**功能**: 教师上传图片/视频并生成成长记录

**参数**:
```javascript
{
  childId: "child_id",           // 孩子ID
  content: "今天表现很棒",        // 记录内容
  imageUrls: ["url1", "url2"],   // 图片URL数组
  videoUrls: ["video1"],         // 视频URL数组
  recordType: "daily",           // 记录类型：daily/weekly/monthly/special
  activityType: "绘画",          // 活动类型
  mood: "开心",                  // 心情
  weather: "晴天",               // 天气
  temperature: "25°C"            // 温度
}
```

**返回**:
```javascript
{
  success: true,
  message: "成长记录上传成功",
  data: {
    recordId: "record_id",
    childName: "小明",
    uploadTime: "2024-01-01T00:00:00.000Z",
    imageCount: 2,
    videoCount: 1
  }
}
```

**权限控制**:
- 只有教师可以上传记录
- 只能为班级内的孩子上传记录

## 部署步骤

### 1. 安装依赖
```bash
# 为每个云函数安装依赖
cd cloudfunctions/bindUserToChild && npm install
cd ../getChildRecords && npm install
cd ../uploadMediaRecord && npm install
```

### 2. 部署云函数
在微信开发者工具中：
1. 右键点击每个云函数文件夹
2. 选择 "上传并部署：云端安装依赖"
3. 等待部署完成

### 3. 测试云函数
部署完成后，可以在云开发控制台中测试：
1. 点击左侧 "云开发"
2. 选择 "云函数"
3. 找到对应函数并点击 "测试"

## 数据库集合要求

### 必需集合
- `users` - 用户信息
- `children` - 孩子信息
- `teachers` - 教师信息
- `records` - 成长记录
- `userChildBindings` - 用户孩子绑定关系

### 可选集合
- `notifications` - 通知消息
- `schools` - 学校信息

## 权限控制说明

### 家长权限
- 只能绑定自己的孩子
- 只能查看自己绑定孩子的记录
- 无法修改或删除记录

### 教师权限
- 只能查看自己班级孩子的记录
- 只能为班级内孩子上传记录
- 无法查看其他班级信息

### 数据安全
- 所有操作都验证用户身份
- 使用openId进行权限验证
- 防止越权访问

## 错误处理

所有云函数都包含完整的错误处理：
- 参数验证
- 权限检查
- 数据库操作异常
- 网络错误等

## 扩展建议

1. **图片处理**: 可以添加图片压缩、水印等功能
2. **视频处理**: 可以添加视频压缩、格式转换等
3. **通知推送**: 可以集成微信订阅消息
4. **数据统计**: 可以添加记录统计和分析功能
5. **批量操作**: 可以支持批量上传和批量处理

## 技术支持

如遇到问题，请检查：
1. 云函数是否正确部署
2. 数据库集合是否存在
3. 权限设置是否正确
4. 控制台错误日志

# 数据库使用说明

## 概述
本项目已将所有mock数据替换为真实的微信云开发数据库操作，使用 `wx.cloud.database()` 进行数据读写。

## 数据库集合

### 1. schools (学校集合)
- 存储学校基本信息
- 字段：name, address, phone, principal等

### 2. teachers (教师集合)
- 存储教师信息
- 字段：name, phone, schoolId, classId, avatar等

### 3. children (儿童集合)
- 存储儿童信息
- 字段：name, gender, birthday, classId, parentPhone等

### 4. records (成长记录集合)
- 存储日常成长记录
- 字段：childId, teacherId, content, imageUrls, videoUrls, date等

### 5. users (用户集合)
- 存储用户账号信息
- 字段：openId, phone, name, role, childId等

## 使用方法

### 1. 引入数据库工具
```javascript
const { database, children, records, users } = require('../../utils/database.js');
```

### 2. 基本操作示例

#### 添加数据
```javascript
const result = await database.add('children', {
  name: '小明',
  gender: '男',
  birthday: '2018-05-01'
});
```

#### 查询数据
```javascript
// 获取所有儿童
const result = await children.getAll();

// 根据ID获取儿童
const child = await children.getById('childId');

// 根据班级获取儿童
const classChildren = await children.getByClassId('classId');
```

#### 更新数据
```javascript
const result = await database.update('children', 'childId', {
  name: '新名字'
});
```

#### 删除数据
```javascript
const result = await database.remove('children', 'childId');
```

### 3. 高级查询
```javascript
// 带条件的查询
const result = await database.query('records', {
  where: { childId: 'childId' },
  orderBy: { field: 'createdAt', direction: 'desc' },
  limit: 10
});
```

## 已替换的页面

### ✅ 教师端
- `pages/teacher/add-record/add-record.js` - 添加成长记录
- `pages/teacher/child/index.js` - 查看儿童记录

### ✅ 家长端
- `pages/parent/register/register.js` - 家长注册和绑定
- `pages/parent/child-records/child-records.js` - 查看儿童记录

## 注意事项

1. **云开发初始化**: 确保在 `app.js` 中正确初始化云开发环境
2. **环境ID**: 当前使用环境ID `cloud1-2gxgjdy85ec066d8`
3. **权限设置**: 在云开发控制台中设置合适的数据库权限
4. **错误处理**: 所有数据库操作都包含错误处理，请查看控制台日志

## 数据迁移

如果之前有mock数据需要迁移到数据库，可以：

1. 在云开发控制台手动创建集合
2. 使用提供的数据库工具批量导入数据
3. 确保数据格式符合集合结构

## 扩展功能

可以根据需要添加更多数据库操作方法：

- 批量操作
- 数据统计
- 复杂查询
- 数据导出等

## 技术支持

如遇到数据库相关问题，请检查：
1. 云开发环境是否正确初始化
2. 网络连接是否正常
3. 数据库权限设置是否正确
4. 控制台错误日志

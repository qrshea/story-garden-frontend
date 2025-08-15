#!/bin/bash

# 云函数部署脚本
echo "🚀 开始部署云函数..."

# 进入云函数目录
cd cloudfunctions

# 部署 bindUserToChild 云函数
echo "📦 部署 bindUserToChild 云函数..."
cd bindUserToChild
npm install
echo "✅ bindUserToChild 依赖安装完成"

# 部署 getChildRecords 云函数
echo "📦 部署 getChildRecords 云函数..."
cd ../getChildRecords
npm install
echo "✅ getChildRecords 依赖安装完成"

# 部署 uploadMediaRecord 云函数
echo "📦 部署 uploadMediaRecord 云函数..."
cd ../uploadMediaRecord
npm install
echo "✅ uploadMediaRecord 依赖安装完成"

echo ""
echo "🎉 所有云函数依赖安装完成！"
echo ""
echo "📋 下一步操作："
echo "1. 在微信开发者工具中，右键点击每个云函数文件夹"
echo "2. 选择 '上传并部署：云端安装依赖'"
echo "3. 等待部署完成"
echo ""
echo "📚 云函数列表："
echo "- bindUserToChild: 家长与孩子绑定"
echo "- getChildRecords: 获取孩子成长记录"
echo "- uploadMediaRecord: 上传媒体成长记录"
echo ""
echo "🔐 权限控制："
echo "- 家长只能看到自己绑定孩子的信息"
echo "- 教师只能看到自己班级孩子的信息"
echo ""
echo "💡 注意：数据库集合已手动创建，无需运行initDatabase"

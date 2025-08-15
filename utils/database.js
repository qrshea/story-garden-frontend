// 云开发数据库操作工具
const db = wx.cloud.database();

// 集合名称常量
const COLLECTIONS = {
  SCHOOLS: 'schools',
  TEACHERS: 'teachers',
  CHILDREN: 'children',
  RECORDS: 'records',
  USERS: 'users'
};

// 通用数据库操作
const database = {
  // 添加数据
  async add(collection, data) {
    try {
      const result = await db.collection(collection).add({
        data: {
          ...data,
          createdAt: new Date(),
          updatedAt: new Date()
        }
      });
      return { success: true, data: result };
    } catch (error) {
      console.error(`添加数据到${collection}失败:`, error);
      return { success: false, error: error.message };
    }
  },

  // 更新数据
  async update(collection, id, data) {
    try {
      const result = await db.collection(collection).doc(id).update({
        data: {
          ...data,
          updatedAt: new Date()
        }
      });
      return { success: true, data: result };
    } catch (error) {
      console.error(`更新${collection}数据失败:`, error);
      return { success: false, error: error.message };
    }
  },

  // 删除数据
  async remove(collection, id) {
    try {
      const result = await db.collection(collection).doc(id).remove();
      return { success: true, data: result };
    } catch (error) {
      console.error(`删除${collection}数据失败:`, error);
      return { success: false, error: error.message };
    }
  },

  // 查询数据
  async query(collection, options = {}) {
    try {
      let query = db.collection(collection);
      
      // 添加查询条件
      if (options.where) {
        query = query.where(options.where);
      }
      
      // 添加排序
      if (options.orderBy) {
        query = query.orderBy(options.orderBy.field, options.orderBy.direction || 'desc');
      }
      
      // 添加分页
      if (options.limit) {
        query = query.limit(options.limit);
      }
      
      // 添加跳过
      if (options.skip) {
        query = query.skip(options.skip);
      }
      
      const result = await query.get();
      return { success: true, data: result.data };
    } catch (error) {
      console.error(`查询${collection}数据失败:`, error);
      return { success: false, error: error.message };
    }
  },

  // 根据ID获取单条数据
  async getById(collection, id) {
    try {
      const result = await db.collection(collection).doc(id).get();
      return { success: true, data: result.data };
    } catch (error) {
      console.error(`获取${collection}数据失败:`, error);
      return { success: false, error: error.message };
    }
  },

  // 统计数量
  async count(collection, where = {}) {
    try {
      const result = await db.collection(collection).where(where).count();
      return { success: true, data: result.total };
    } catch (error) {
      console.error(`统计${collection}数量失败:`, error);
      return { success: false, error: error.message };
    }
  }
};

// 特定集合的操作方法
const schools = {
  // 获取所有学校
  async getAll() {
    return await database.query(COLLECTIONS.SCHOOLS);
  },

  // 根据ID获取学校
  async getById(id) {
    return await database.getById(COLLECTIONS.SCHOOLS, id);
  }
};

const teachers = {
  // 获取所有教师
  async getAll() {
    return await database.query(COLLECTIONS.TEACHERS);
  },

  // 根据ID获取教师
  async getById(id) {
    return await database.getById(COLLECTIONS.TEACHERS, id);
  },

  // 根据学校ID获取教师
  async getBySchoolId(schoolId) {
    return await database.query(COLLECTIONS.TEACHERS, {
      where: { schoolId: schoolId }
    });
  }
};

const children = {
  // 获取所有儿童
  async getAll() {
    return await database.query(COLLECTIONS.CHILDREN);
  },

  // 根据ID获取儿童
  async getById(id) {
    return await database.getById(COLLECTIONS.CHILDREN, id);
  },

  // 根据班级ID获取儿童
  async getByClassId(classId) {
    return await database.query(COLLECTIONS.CHILDREN, {
      where: { classId: classId }
    });
  },

  // 根据家长ID获取儿童
  async getByParentId(parentId) {
    return await database.query(COLLECTIONS.CHILDREN, {
      where: { parentId: parentId }
    });
  }
};

const records = {
  // 获取所有记录
  async getAll() {
    return await database.query(COLLECTIONS.RECORDS, {
      orderBy: { field: 'createdAt', direction: 'desc' }
    });
  },

  // 根据ID获取记录
  async getById(id) {
    return await database.getById(COLLECTIONS.RECORDS, id);
  },

  // 根据儿童ID获取记录
  async getByChildId(childId) {
    return await database.query(COLLECTIONS.RECORDS, {
      where: { childId: childId },
      orderBy: { field: 'createdAt', direction: 'desc' }
    });
  },

  // 根据教师ID获取记录
  async getByTeacherId(teacherId) {
    return await database.query(COLLECTIONS.RECORDS, {
      where: { teacherId: teacherId },
      orderBy: { field: 'createdAt', direction: 'desc' }
    });
  },

  // 根据日期范围获取记录
  async getByDateRange(childId, startDate, endDate) {
    return await database.query(COLLECTIONS.RECORDS, {
      where: {
        childId: childId,
        date: db.command.gte(startDate).and(db.command.lte(endDate))
      },
      orderBy: { field: 'date', direction: 'desc' }
    });
  }
};

const users = {
  // 获取所有用户
  async getAll() {
    return await database.query(COLLECTIONS.USERS);
  },

  // 根据ID获取用户
  async getById(id) {
    return await database.getById(COLLECTIONS.USERS, id);
  },

  // 根据openid获取用户
  async getByOpenId(openId) {
    const result = await database.query(COLLECTIONS.USERS, {
      where: { openId: openId }
    });
    return result.success && result.data.length > 0 ? result.data[0] : null;
  }
};

module.exports = {
  database,
  schools,
  teachers,
  children,
  records,
  users,
  COLLECTIONS
};

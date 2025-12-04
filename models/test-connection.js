import db from './db.js';

async function testConnection() {
  try {
    // Test query
    const result = await db.raw('SELECT NOW()');
    console.log('Kết nối thành công!');
    console.log('Thời gian server:', result.rows[0].now);
    // Đóng kết nối
    await db.destroy();
  } catch (error) {
    console.error('Lỗi kết nối:', error.message);
    process.exit(1);
  }
}

testConnection();
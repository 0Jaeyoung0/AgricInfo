require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') }); // 상위 server 폴더의 .env 로드
const mysql = require('mysql'); // 'mysql' 모듈을 가져옵니다.

const conn = mysql.createConnection({
    host     : process.env.DB_HOST || 'localhost',
    user     : process.env.DB_USER || 'root',
    password : process.env.DB_PASSWORD || '',
    database : process.env.DB_DATABASE || '소공'
});

// 연결을 시도하고 에러를 처리합니다.
conn.connect((err) => {
    if (err) {
        console.error('Fail~', err.stack);
        return;
    }
    console.log('Connect~', conn.threadId);
});

module.exports = conn; // 연결 객체를 내보냅니다.

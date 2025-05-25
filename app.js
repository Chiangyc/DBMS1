import express from 'express';
import cors from 'cors';
import session from 'express-session';
import routes from './routes/index.js';

console.log("🚀 啟動 app.js - authRoutes 載入確認");

const app = express();
const port = 3000;

<<<<<<< HEAD
=======

>>>>>>> 6c44116 (SmartRent project)
// ✅ 允許從前端 Live Server 跨域存取（保持一致網址）
app.use(cors({
  origin: ['http://localhost:5501'], // 或加入其他前端來源
  credentials: true // ✅ 允許 cookie 傳送（必要）
}));

// ✅ 解析 JSON 請求
app.use(express.json());

// ✅ 啟用 Session（並允許跨域儲存）
app.use(session({
  secret: '1234567890',         // 建議改成 .env 檔的密鑰
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false,              // 若用 HTTPS，請設為 true
    httpOnly: true,
    sameSite: 'lax'             // ✅ 配合 CORS，避免阻擋 cookie
  }
}));

// ✅ 可選：印出每個 request 的 session 狀態（方便 debug）
app.use((req, res, next) => {
  console.log('🌀 Session Content:', req.session);
  next();
});

<<<<<<< HEAD
=======
app.use(express.static('frontend'));

>>>>>>> 6c44116 (SmartRent project)
// ✅ 掛載所有路由
app.use('/', routes);

// ✅ 啟動伺服器
app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});

// 后端服务：Express + SQLite
const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// 自动建库建表
const db = new sqlite3.Database(path.join(__dirname, 'club.db'));
db.run('CREATE TABLE IF NOT EXISTS members (' +
  'id INTEGER PRIMARY KEY AUTOINCREMENT, ' +
  'name TEXT NOT NULL, ' +
  'student_id TEXT NOT NULL, ' +
  'phone TEXT, ' +
  'level TEXT, ' +
  'message TEXT, ' +
  'created_at TEXT DEFAULT CURRENT_TIMESTAMP)');

// 报名接口
app.post('/api/join', (req, res) => {
  const body = req.body || {};
  const name = body.name;
  const student_id = body.student_id;
  const phone = body.phone || '';
  const level = body.level || '';
  const message = body.message || '';
  if (!name || !student_id) return res.status(400).json({ error: '姓名和学号为必填项' });
  db.run('INSERT INTO members (name, student_id, phone, level, message) VALUES (?,?,?,?,?)',
    [name, student_id, phone, level, message],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: '报名成功', id: this.lastID });
    });
});

// 查询全部会员
app.get('/api/members', (_req, res) => {
  db.all('SELECT * FROM members ORDER BY id DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// 健康检查
app.get('/api/health', (_req, res) => res.json({ ok: true }));

const PORT = 3000;
app.listen(PORT, () => console.log('后端已启动: http://localhost:' + PORT));
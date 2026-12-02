// 前端交互层：表单校验 + 提交到后端
const API_BASE = 'http://localhost:3000'; // 后端地址，按部署情况修改

document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('joinForm');
const msg  = document.getElementById('formMsg');

function show(text, ok){
  msg.textContent = text;
  msg.className = 'form-msg ' + (ok ? 'ok' : 'err');
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  // 1) 前端校验
  const name  = document.getElementById('name').value.trim();
  const sid   = document.getElementById('studentId').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const level = document.getElementById('level').value;
  const note  = document.getElementById('message').value.trim();

  if (!name || !sid) { show('姓名和学号为必填项', false); return; }

  const data = { name: name, student_id: sid, phone: phone, level: level, message: note };

  // 2) 提交到后端；后端不可用时降级写入本地，保证页面仍可演示
  try {
    const res  = await fetch(API_BASE + '/api/join', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const out = await res.json();
    if (res.ok) { show('报名成功！编号 #' + out.id, true); form.reset(); }
    else show(out.error || '提交失败，请重试', false);
  } catch (err) {
    const list = JSON.parse(localStorage.getItem('club_members') || '[]');
    list.push(Object.assign({}, data, { ts: Date.now() }));
    localStorage.setItem('club_members', JSON.stringify(list));
    show('（后端未启动）已暂存到本地，可稍后补交。', true);
    form.reset();
  }
});
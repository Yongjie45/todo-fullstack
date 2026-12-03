const express = require('express');
const cors = require('cors'); // 引入跨域中间件
const app = express();

// 1. 开启跨域（给前端发通行证，让 5500 端口能访问 3000 端口）
app.use(cors()); 
// 2. 解析 JSON（把前端发来的 JSON 字符串变成 JS 对象）
app.use(express.json()); 

// 3. 模拟数据库：这就是我们设计的数据模型
let todos = [
  { id: 1, text: '学习全栈', done: false }
];

// [接口 1] GET 获取列表
app.get('/api/todos', (req, res) => {
  res.json(todos); // 直接返回数组
});

// [接口 2] POST 新增任务
app.post('/api/todos', (req, res) => {
  const { text } = req.body; // 解构出前端传来的 text
  if (!text) return res.status(400).json({ error: '内容不能为空' }); // 简单校验
  
  // 按设计构造新任务，Date.now() 保证 ID 唯一
  const newTodo = { id: Date.now(), text, done: false }; 
  todos.push(newTodo); // 存入“数据库”
  res.status(201).json(newTodo); // 201 代表创建成功
});

// [接口 3] PUT 切换完成状态
app.put('/api/todos/:id', (req, res) => {
  const id = Number(req.params.id); // 从 URL 中拿到 id 并转成数字
  const todo = todos.find(t => t.id === id); // 在数组里找这条数据
  if (!todo) return res.status(404).json({ error: '任务不存在' });

  todo.done = !todo.done; // 状态取反（true变false，false变true）
  res.json(todo);
});

// [接口 4] DELETE 删除任务
app.delete('/api/todos/:id', (req, res) => {
  const id = Number(req.params.id);
  // filter 过滤：只要 id 不等于传入的 id，就留下来
  todos = todos.filter(t => t.id !== id); 
  res.status(204).send(); // 204 表示删除成功，但不返回内容
});

// 启动服务
app.listen(3000, () => console.log('后端跑在 http://localhost:3000'));
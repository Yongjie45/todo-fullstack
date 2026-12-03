const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const errorMsg = document.getElementById('error-msg');
const API_URL = 'http://localhost:3000/api/todos';

// 公共错误提示函数
function showError(message) {
  errorMsg.textContent = message;
  errorMsg.classList.remove('hidden');
  setTimeout(() => errorMsg.classList.add('hidden'), 3000);
}

// 核心提取：专门根据一条数据生成 DOM 的函数
function createTodoElement(todo) {
  const li = document.createElement('li');          // 创建一个 li 元素
  if (todo.done) li.classList.add('done');          // 如果已完成，给 li 加上类名
  
  const span = document.createElement('span');      // 创建一个 span 元素
  span.textContent = todo.text;                     
  span.dataset.id = todo.id;                        
  
  const btnDel = document.createElement('button');  // 创建一个删除按钮
  btnDel.textContent = '删除';                     
  btnDel.className = 'btn-del';
  btnDel.dataset.id = todo.id;

  li.appendChild(span);         // 先放文本
  li.appendChild(btnDel);       // 再放删除按钮
  return li;
}

// 1. 初始渲染（只在页面刚打开时全量画一次）
async function loadTodos() {
  try {
    const res = await fetch(API_URL);               // 发请求拿数据
    if (!res.ok) throw new Error('网络请求失败');
    const todos = await res.json();                 // 拿到后端返回的数组

    list.innerHTML = ''; // 只有首次加载才清空
    todos.forEach(todo => {                         // 遍历数组，把每条数据都生成 li 并追加到 ul
      list.appendChild(createTodoElement(todo));
    });
  } catch (err) {
    showError('获取数据失败，请检查后端是否启动');
  }
}

// 2. 提交新增（局部追加）
form.addEventListener('submit', async function(event) {
  event.preventDefault();                       // 阻止表单默认提交行为
  const text = input.value.trim();              // 去掉首尾空格
  if (!text) return;

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });
    if (!res.ok) throw new Error('添加失败');

    const newTodo = await res.json(); // 拿到后端返回的新数据
    input.value = ''; 
    
    // 💡 核心改动：不重新 loadTodos，而是直接把新任务追加到最后
    list.appendChild(createTodoElement(newTodo));
    
  } catch (err) {
    showError('添加失败，请检查网络');
  }
});

// 3. 事件委托：局部修改与删除
list.addEventListener('click', async function(event) {      // 事件委托：点击 ul 内的任意元素都会触发
  const target = event.target; 
  const id = target.dataset.id; 
  if (!id) return; 

  try {
    // 删除逻辑
    if (target.classList.contains('btn-del')) {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('删除失败');
      
      // 💡 核心改动：请求成功后，直接删掉当前这个 li，不重绘整个列表
      const li = target.parentElement;
      li.remove(); 
    }

    // 状态切换逻辑
    if (target.tagName === 'SPAN') {
      const res = await fetch(`${API_URL}/${id}`, { method: 'PUT' });
      if (!res.ok) throw new Error('更新失败');
      
      // 💡 核心改动：请求成功后，直接给当前这个 li 切换类名，不重绘整个列表
      const li = target.parentElement;
      li.classList.toggle('done');
    }
  } catch (err) {
    showError(err.message);
  }
});

loadTodos(); // 启动
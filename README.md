```markdown
# ⚙️ 全栈待办清单 - 后端 API (Backend)

这是一个基于 Node.js 和 Express 构建的 RESTful API 服务，为前端应用提供数据持久化支持。包含原生 JS 版本的前端演示，以及完整的后端接口。

## 🚀 技术栈
- **运行环境**：Node.js
- **Web 框架**：Express
- **中间件**：CORS (处理跨域), Express.json (解析请求体)

## 🔌 API 接口文档
本项目遵循 RESTful 设计规范，提供以下接口：

| 方法 | 路径 | 描述 |
| :--- | :--- | :--- |
| `GET` | `/api/todos` | 获取所有待办事项列表 |
| `POST` | `/api/todos` | 创建一条新的待办事项 |
| `PUT` | `/api/todos/:id` | 切换指定 ID 任务的完成状态 |
| `DELETE` | `/api/todos/:id` | 删除指定 ID 的任务 |

## 🛠️ 本地运行指南

1. 进入后端目录并安装依赖：
   ```bash
   cd server
   npm install

2. 启动后端服务：
   node server.js

🔗 相关仓库
Vue 3 前端仓库：[点击前往](git@github.com:Yongjie45/todo-vue.git)
# Vue + Element Plus 登录页示例（使用 JWT 前端存储）

说明：这是一个最小前端示例，使用 Vue 3 + Element Plus 构建登录页面，演示如何在前端保存 JWT 并在路由守卫中检查。示例使用了一个本地 mock 登录函数；在真实项目中应调用后端 API 获取 JWT。

快速运行：

1. 安装依赖

```bash
npm install
```

2. 启动开发服务器

```bash
npm run dev
```

3. 打开浏览器访问：默认 http://localhost:5173

演示账号：用户名 `admin` 密码 `password`

关键文件：
- [src/views/Login.vue](src/views/Login.vue)
- [src/services/auth.js](src/services/auth.js)
- [src/services/api.js](src/services/api.js)
- [src/router/index.js](src/router/index.js)

下一步建议：替换 `src/services/auth.js` 中的 mock 登录为后端真实接口调用，并在 `api.js` 中将 `baseURL` 指向后端地址。

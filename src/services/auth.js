const TOKEN_KEY = 'jwt_token'

export function saveToken(token) {
  localStorage.setItem(TOKEN_KEY, token)
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function removeToken() {
  localStorage.removeItem(TOKEN_KEY)
}

// 简单演示登录：在真实项目中请调用后端接口获取JWT
export function login(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username === 'admin' && password === 'password') {
        const fakeToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.demo.payload'
        saveToken(fakeToken)
        resolve({ token: fakeToken })
      } else {
        reject(new Error('用户名或密码错误'))
      }
    }, 500)
  })
}

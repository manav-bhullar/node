const http = require('http')
const userForm = reqire('./userForm.js')

http.createServer((req, res) =>{
    userForm(req, res)
    res.end('Hello World')
}).listen(3001)
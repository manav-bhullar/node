const http = require('http')
const fs = require('fs')
http.createServer((req, res) =>{
    fs.readFile('html/web.html', 'utf-8', (err, data) =>{
        if(err){
            res.writeHead(500, {'Content-Type': 'text/html; charset=utf-8'})
            res.writable('Internal error, server error')
            res.end()
            return
        }
        res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'})
        res.write(data)
        res.end()
    })
}).listen(3000)
const http = require('http')
const fs = require('fs')
const queryString = require('querystring')


http.createServer((req, res) => {
 // res.writeHeader(200, {'Content-Type': 'text/html; charset=utf-8'})
//     if (req.url === '/') {
//     res.write(`
//         <form action="/submit" method="POST">
//             <input type= "text" name="username" placeholder="Enter your name"/>
//             <input type= "text" name="email" placeholder="Enter your email"/>
//             <button type="submit"> Submit </button>
//         </form>`)}
//         else if (req.url === '/submit' && req.method === 'POST') {
//             res.write('<h1> Form submitted successfully! </h1>')
//         }
    fs.readFile('form.html', 'utf-8', (err, data) => {
        if (err) {
            res.writeHead(500, {'Content-Type': 'text/plain'});
            res.end('Error loading form.html');
            return;
        }if(req.url == '/'){
            res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
            res.end(data);
        }else if (req.url === '/submit' && req.method === 'POST') {
            let dataBody= []
            req.on('data', (chunk)=> {
                dataBody.push(chunk)
                console.log(dataBody)
            })

            req.on('end', () => {
                let rawData = Buffer.concat(dataBody).toString()
                let readableData = queryString.parse(rawData)
                res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'})
                res.end()
                console.log(readableData)
            })
        }
    })
}).listen(5100)
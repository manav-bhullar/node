const http = require('http')

const port = process.argv[2]
http.createServer((req, res) => {
    console.log(req.get)
    res.writeHead(200, { "Content-Type" : "text/html"})

    if (req.url == "/") {
        res.write("<h1> heelow, world </h1>");
    }else if(req.url == "/login"){
        res.write("<h1> login page </h1>");
    }else{
        var url = req.url;
        res.write("<h1> 404 the page <p> " + url + "</p> not found </h1>");
    }
    res.end()
}).listen(port)
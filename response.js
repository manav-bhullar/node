const http = require("http");
 

const age = 22;
http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });

    res.write("<h1>Hello World</h1>" + new Date());
  res.end("From manav");
}).listen(3000);
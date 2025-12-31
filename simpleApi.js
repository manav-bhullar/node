const http = require('http');

const userData = [
    {
        name: "Manav",
        age: 21,
        city: "barnala"
    },
    {
        name: "John",
        age: 25,
        city: "new york"
    },
    {
        name: "Doe",
        age: 23,
        city: "san francisco"
    }
];

http.createServer((req, res) => {
    res.setHeader( "Content-Type" , "application/json");
    res.write(JSON.stringify(userData, null, 3));
    res.end();
}).listen(6969);
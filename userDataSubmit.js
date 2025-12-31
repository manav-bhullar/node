const queryString = require('querystring');

function userDataSubmit (req, res){

    let dataBody = []
    req.on('Data', (chunk) => {
        dataBody.push(chunk)
    })

    res.on('end', () =>{
        let rawData = Buffer.concat(dataBody).toString()
        let readableData = queryString.parse(rawData)
        let dataString  = "User Name: " + readableData.name + "Email: " + readableData.email + "Message: " + readableData.message
        console.log(dataString)
    })
    res.write('<h1>Form Submitted Successfully!</h1>')
}

module.exports = userDataSubmit;
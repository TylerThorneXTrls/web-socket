const websocket = require('ws')
const fs = require('fs')
const http = require('http')


const wss = new websocket.Server({server})
const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html" })
    res.end(fs.readFileSync("index.html"))
    
})

wss.on("connection", (ws) => {
    console.log("connection established")

    ws.on("message", (data) => {
        console.log(`client was sent ${data}`)
    })

    ws.on("close", () => {
        console.log("client disconnected")
        
    })
    
})
server.listen(3000, () => {
    console.log("server work")
})

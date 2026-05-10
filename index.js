const http = require("http")
const express = require("express")
const { server } = require("socket.io")
const join = require("node:path")
const path = require("path")

const app = express();
const Server = http.createServer(app)
const io = new Server(server)

const users = {};

app.use(express.static(path.resolve('public')))

io.on("connection" , (socket)=>{
    socket.on('New has created!' , name  =>{
        socket.broadcast.emit("!!!")
        console.log('hii')
    })
    socket.on('chat message', (msg) => {
    console.log('message: ' + msg);
  });
})
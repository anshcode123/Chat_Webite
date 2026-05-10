const http = require("http")
const express = require("express")
const join = require("node:path")
const path = require("path")
const { createServer } = require('node:http');
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const port = 8010


app.use(express.static("frontEnd"));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "frontEnd", "Mail_page.html"));
});

const user = []

io.on('connection', (socket) => {
  console.log('a user connected');


  socket.on("name", (name) => {
    console.log(name);
  });

  socket.on('disconnect', () => {
    console.log('user disconnected');
    console.log();
  });

  socket.on("msg", (msg) => {
    console.log(msg);
    socket.broadcast.emit("msg", msg);
  });
});


server.listen(port, () => {
  console.log(`Example app listening on port ${port} http://localhost:8010`)
})

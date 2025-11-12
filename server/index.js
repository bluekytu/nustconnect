const express = require("express")
const http = require("http")
const {Server} = require("socket.io")
const cors = require("cors")
const {execFile} = require("child_process")

const app = express()
app.use(cors());
const server = http.createServer(app);

const io = new Server(server, {
    cors: {origin: "*", methods: ["GET", "POST"]}
})

app.get('/auth', (req, res) => {

    execFile("./auth.exe", (error, stdout, stderr) => {
        if (error) {
            console.error("Auth error: ", stderr)
            return res.status(500).send("Auth failed")
        }
        res.send(stdout)
    })
})
io.on('connection', (socket) => {
    console.log("User connected:", socket.id)
    socket.on("send_message", (data) => {
        socket.broadcast.emit("receive_message", data)
    })
    socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
})
server.listen(5000, "0.0.0.0", () => console.log("Server running on port 5000"));

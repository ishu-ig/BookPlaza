const express = require("express")
const cors = require("cors")
const fs = require("fs")
const path = require("path")
const http = require("http")
require("dotenv").config()
require("./db_connect")

const Router = require("./routes/index")
const { Server } = require("socket.io")

const whitelist = [
    "http://localhost:3000",
    "http://localhost:8000",
    "http://localhost:4000",
    "https://bookplaza.onrender.com",
    "https://bookplaza-client.vercel.app",
    "https://bookplaza.ishaanportfolio.com",
    "https://admin-bookplaza.ishaanportfolio.com"
]

const corsOptions = {
    origin: function (origin, callback) {
        // No origin = same-origin requests, mobile apps, Postman
        if (!origin || whitelist.includes(origin)) {
            callback(null, true)
        } else {
            callback(null, false) // block without a 500 error
        }
    },
    credentials: true
}

const app = express()
const server = http.createServer(app)

// ── Socket.IO ─────────────────────────────────────────────────────────────
const io = new Server(server, {
    cors: {
        origin: whitelist,
        methods: ["GET", "POST", "PUT", "DELETE"],
        credentials: true
    }
})

io.on("connection", (socket) => {
    console.log("User connected:", socket.id)

    socket.on("joinRoom", (roomId) => {
        socket.join(roomId)
        console.log(`User joined room: ${roomId}`)
    })

    socket.on("sendMessage", ({ roomId, sender, text }) => {
        io.to(roomId).emit("receiveMessage", { sender, text, createdAt: new Date() })
    })

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id)
    })
})

// ── Middleware ────────────────────────────────────────────────────────────
app.use(cors(corsOptions))
app.use(express.json())

// ── API Routes ────────────────────────────────────────────────────────────
app.use("/api", Router)

// Unknown API routes return JSON (not the React index.html)
app.use("/api", (req, res) => {
    res.status(404).json({
        result: "Fail",
        message: `Route ${req.method} ${req.originalUrl} not found`
    })
})

// ── Admin React Build ─────────────────────────────────────────────────────
const adminBuild = path.join(__dirname, "admin/build")
const indexFile = path.join(adminBuild, "index.html")

if (!fs.existsSync(indexFile)) {
    console.warn(`⚠️  ${indexFile} not found. Run "npm run build" inside the admin folder.`)
}

app.use(express.static(adminBuild))

// Works on both Express 4 and Express 5. Skips /api routes.
app.get(/^\/(?!api).*/, (req, res) => {
    if (!fs.existsSync(indexFile)) {
        return res.status(500).send("Admin build not found. Build the admin app and redeploy.")
    }
    res.sendFile(indexFile)
})

// ── Error Handler ─────────────────────────────────────────────────────────
app.use((err, req, res, next) => {
    console.error(err)
    res.status(err.status || 500).json({
        result: "Fail",
        message: err.message || "Internal Server Error"
    })
})

const port = process.env.PORT || 8000
server.listen(port, () => console.log(`✅ Server running at http://localhost:${port}`))
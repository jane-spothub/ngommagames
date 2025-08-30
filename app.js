const express = require("express");
const app = express();
const http = require("http").Server(app);
const io = require("socket.io")(http);
const games = require("./data/games"); // ✅ add this at the top

app.set("view engine", "ejs");
app.use(express.static("public"));

// Routes
app.get("/", (req, res) => {
    res.render("pages/home",
        { title: "NgommaGames" ,games

        });
});
const indexRouter = require("./routes/index"); // ✅ add this

app.use("/", indexRouter);

app.get("/games/dice", (req, res) => {
    res.render("games/dice");
});

app.get("/games/rps", (req, res) => {
    res.render("games/rps");
});

// Socket.io for chat
io.on("connection", (socket) => {
    console.log("User connected");

    socket.on("chat message", (msg) => {
        io.emit("chat message", msg);
    });

    socket.on("disconnect", () => {
        console.log("User disconnected");
    });
});

// Start server
const PORT = 3000;
http.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

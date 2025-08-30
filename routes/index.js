const express = require("express");
const router = express.Router();
const games = require("../data/games"); // ✅ import your data file

router.get("/", (req, res) => {
    res.render("pages/home", {
        title: "Ngomma Games",
        games // ✅ pass games into template
    });
});

// Generate routes dynamically for each game
games.forEach(game => {
    router.get(`/games/${game.slug}`, (req, res) => {
        res.render(`games/${game.slug}`, { title: game.title });
    });
});


module.exports = router;

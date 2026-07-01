const express = require("express");
const router = express.Router();

const db = require("../db");

// API JSON
router.get("/api/quotes", (req, res) => {

    const sql = `
        SELECT id, text, author
        FROM quotes
        ORDER BY RAND()
        LIMIT 9
    `;

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Database Error"
            });
        }

        res.json(result);
    });

});


// Halaman Web
router.get("/quotes", (req, res) => {

    const sql = `
        SELECT id, text, author
        FROM quotes
        ORDER BY RAND()
        LIMIT 9
    `;

    db.query(sql, (err, result) => {

        if (err) {
            return res.send("Database Error");
        }

        res.render("quotes", {
            quotes: result
        });

    });

});

module.exports = router;
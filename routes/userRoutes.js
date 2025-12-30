const express = require("express");
const router = express.Router();



router.get("/" , (req , res) => {
    res.send("User Route is Working Fine.");
});

module.exports = router;
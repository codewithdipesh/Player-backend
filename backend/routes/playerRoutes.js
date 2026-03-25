const express = require("express");
const router = express.Router();
const {
  insertPlayer,
  getAllPlayers,
  searchPlayers,
} = require("../controllers/playerController");

// Search must come BEFORE /:id style routes to avoid conflicts
router.get("/search", searchPlayers);
router.get("/", getAllPlayers);
router.post("/", insertPlayer);

module.exports = router;

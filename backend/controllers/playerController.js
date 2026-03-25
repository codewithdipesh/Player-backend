const Player = require("../models/Player");

// @desc    Insert a new player
// @route   POST /api/players
const insertPlayer = async (req, res, next) => {
  try {
    const { p_name, p_loc, p_age, p_type, p_email } = req.body;

    // Validate all fields are present
    if (!p_name || !p_loc || !p_age || !p_type || !p_email) {
      return res.status(400).json({
        success: false,
        message: "All fields are required: p_name, p_loc, p_age, p_type, p_email",
      });
    }

    const player = await Player.create({ p_name, p_loc, p_age, p_type, p_email });

    res.status(201).json({
      success: true,
      message: "Player inserted successfully",
      data: player,
    });
  } catch (error) {
    // Handle duplicate email
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "A player with this email already exists",
      });
    }
    next(error);
  }
};

// @desc    Get all players
// @route   GET /api/players
const getAllPlayers = async (req, res, next) => {
  try {
    const players = await Player.find();

    res.status(200).json({
      success: true,
      count: players.length,
      data: players,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Search players by location and type
// @route   GET /api/players/search?loc=...&type=...
const searchPlayers = async (req, res, next) => {
  try {
    const { loc, type } = req.query;

    if (!loc || !type) {
      return res.status(400).json({
        success: false,
        message: "Both 'loc' and 'type' query parameters are required",
      });
    }

    const players = await Player.find({
      p_loc: { $regex: new RegExp(`^${loc}$`, "i") },
      p_type: type.toLowerCase(),
    });

    res.status(200).json({
      success: true,
      count: players.length,
      data: players,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { insertPlayer, getAllPlayers, searchPlayers };

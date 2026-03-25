const mongoose = require("mongoose");

const playerSchema = new mongoose.Schema(
  {
    p_name: {
      type: String,
      required: [true, "Player name is required"],
    },
    p_loc: {
      type: String,
      required: [true, "Player location is required"],
    },
    p_age: {
      type: Number,
      required: [true, "Player age is required"],
    },
    p_type: {
      type: String,
      required: [true, "Player type is required"],
      enum: {
        values: ["cricket", "football", "hockey"],
        message: "{VALUE} is not a valid player type. Must be cricket, football, or hockey",
      },
    },
    p_email: {
      type: String,
      required: [true, "Player email is required"],
      unique: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Player", playerSchema);

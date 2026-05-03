const mongoose = require("mongoose");

const IncidentModel = new mongoose.Schema(
  {
    id_stelorder: {
      type: Number,
      required: true,
      unique: true,
    },
    reference: {
      type: String,
      required: true,
    },
    customer_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    description: {
      type: String,
      required: true,
    },
    resolution: {
      type: String,
      default: null,
    },
    priority: {
      type: String,
      enum: ["LOW", "NORMAL", "HIGH", "VERYHIGH"],
      default: "NORMAL",
    },
    state_id: {
      type: Number,
      required: true,
    },
    type_id: {
      type: Number,
      default: null,
    },
    close_date: {
      type: Date,
      default: null,
    },
    imagePath: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

module.exports = mongoose.model("Incident", IncidentModel);

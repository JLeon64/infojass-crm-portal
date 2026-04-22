const mongoose = require("mongoose");
require("./empresa.model");

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    rol: {
      type: String,
      required: true,
      enum: ["SUPERADMIN", "TECNICO", "TRABAJADOR", "PARTICULAR"],
    },
    id_empresa: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Empresa",
      default: null,
    },
    is_vip: {
      type: Boolean,
      required: false,
    },
    id_stelorder: {
      type: Number,
      required: false,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

module.exports = mongoose.model("User", userSchema);

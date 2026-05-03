const mongoose = require("mongoose");

const empresaSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true,
      trim: true,
    },
    id_stelorder: {
      type: Number,
      required: true,
      unique: true,
    },
    referencia: {
      type: String,
      trim: true,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

module.exports = mongoose.model("Empresa", empresaSchema);

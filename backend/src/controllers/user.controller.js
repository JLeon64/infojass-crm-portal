const User = require("../models/user.model");
const bcrypt = require("bcrypt");

const getUsers = async (req, res) => {
  try {
    const users = await User.find().populate("id_empresa").select("-password");
    return res.status(200).json({ data: users });
  } catch (error) {
    return res.status(500).json({ error: "Error al obtener usuarios" });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    if (id === req.user.id) {
      return res.status(400).json({ error: "No puedes eliminarte a ti mismo" });
    }
    await User.findByIdAndDelete(id);
    return res.status(200).json({ message: "Usuario eliminado correctamente" });
  } catch (error) {
    return res.status(500).json({ error: "Error eliminando usuario" });
  }
};

const createUser = async (req, res) => {
  try {
    const { email, password, name, rol, id_empresa, id_stelorder } = req.body;
    const encryptedPass = await bcrypt.hash(password, 10);
    const newUser = new User({
      email,
      password: encryptedPass,
      name,
      rol,
      id_empresa: id_empresa || null,
      id_stelorder: id_stelorder || null,
    });
    await newUser.save();
    return res.status(201).json({ message: "Usuario creado", data: newUser });
  } catch (error) {
    return res.status(500).json({ error: "Error creando usuario" });
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { email, password, name, rol, id_empresa, id_stelorder } = req.body;
    const updateData = { email, name, rol };
    if (password) {
      updateData.password = await bcrypt.hash(password, 10);
    }
    if (id_empresa !== undefined) updateData.id_empresa = id_empresa || null;
    if (id_stelorder !== undefined) updateData.id_stelorder = id_stelorder || null;

    const updatedUser = await User.findByIdAndUpdate(id, updateData, { new: true });
    return res.status(200).json({ message: "Usuario modificado", data: updatedUser });
  } catch (error) {
    return res.status(500).json({ error: "Error modificando usuario" });
  }
};

module.exports = { getUsers, deleteUser, createUser, updateUser };

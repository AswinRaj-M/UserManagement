import jwt from "jsonwebtoken";
import User from "../models/userModel.js";
import bcrypt from "bcryptjs";

const generateAdminToken = () => {
  return jwt.sign({ role: "admin" }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (email !== process.env.ADMIN_EMAIL)
      return res.status(400).json({ message: "Invalid email" });

    if (password !== process.env.ADMIN_PASSWORD)
      return res.status(400).json({ message: "Invalid Password" });

    res.status(200).json({
      message: "Admin loged In Succesfully",
      token: generateAdminToken(),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const keyword = req.query.search
      ? {
          $or: [
            { name: { $regex: req.query.search, $options: "i" } },
            { email: { $regex: req.query.search, $options: "i" } },
          ],
        }
      : {};

    const users = await User.find(keyword).select("-password");

    res.status(200).json(users);
  } catch (error) {
    console.error("get All users :", error);
    return res.status(500).json({ message: "Server Error" });
  }
};

const invalidPassword = (password) => {
  const regex = /^(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{8,}$/;
  return regex.test(password);
};

const invalidEmail = (email) => {
  const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|in|org|net|edu|gov)$/;
  return regex.test(email);
};

export const createUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existUser = await User.findOne({ email });
    if (existUser)
      return res.status(401).json({ message: "User is already existed" });

    if (!invalidEmail(email)) {
      return res.status(400).json({
        message: "Enter An Proper Email Structure",
      });
    }

    if (!invalidPassword(password)) {
      return res.status(400).json({
        message:
          "Password must be at least 8 characters long and include a number and a special character",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });
    res.status(201).json(user);
  } catch (error) {
    console.error("Error from the create user : ", error);
    return res.status(500).json({
      message: "Server Errror",
      error: error.message,
    });
  }
};

export const updateUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) return res.status(404).json({ message: "user not found" });

    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;

    if (req.body.password) {
      user.password = await bcrypt.hash(req.body.password, 10);
    }

    const updateduser = await user.save();

    res.status(200).json(updateduser);
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({ message: "Server error" });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) return res.status(404).json({ message: "User Not Found" });

    await user.deleteOne();

    res.status(200).json({ message: "User Deleted Succesfully" });
  } catch (error) {
    console.error("Error from the deletedUser");
    return res
      .status(500)
      .json({ message: "Server Error", error: error.message });
  }
};

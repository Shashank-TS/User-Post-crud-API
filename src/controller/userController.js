import User from "../models/User.js";
import Post from "../models/Post.js";

export const createUser = async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const getUsers = async (req, res) => {
  const users = await User.find().populate("posts");
  res.json(users);
};

import Post from "../models/Post.js";
import User from "../models/User.js";

export const createPost = async (req, res) => {
  try {
    const { userId, title, content } = req.body;

    const post = await Post.create({ title, content, author: userId });

    await User.findByIdAndUpdate(userId, { $push: { posts: post._id } });

    res.status(201).json(post);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};


export const getPosts = async (req, res) => {
  const posts = await Post.find().populate("author");
  res.json(posts);
};

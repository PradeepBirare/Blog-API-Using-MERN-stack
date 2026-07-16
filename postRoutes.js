const express = require("express");
const router = express.Router();
const Post = require("../models/Post");
router.get("/", async (req, res) => {
    const posts = await Post.find().populate("category");
    res.json(posts);
});

router.get("/:id", async (req, res) => {
    const post = await Post.findById(req.params.id).populate("category");
    res.json(post);
});

router.post("/", async (req, res) => {
    const post = new Post(req.body);
    await post.save();
    res.json(post);
});

router.put("/:id", async (req, res) => {
    const post = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(post);
});

router.delete("/:id", async (req, res) => {
    await Post.findByIdAndDelete(req.params.id);
    res.json({ message: "Post deleted" });
});

module.exports = router;
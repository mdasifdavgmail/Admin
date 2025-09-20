const express = require("express");
const User = require("../models/User");
const router = express.Router();

// Fetch all users
router.get('/admin', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// Add new user
router.post('/user', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const existing = await User.findOne({ username });
    if (existing) return res.status(400).json({ msg: 'User already exists' });

    const user = await User.create({ username, email, password });
    res.status(201).json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// Update user
// Update user
router.put('/update', async (req, res) => {
  try {
    const { _id, username, email, password } = req.body;

    const updated = await User.findByIdAndUpdate(
      _id,
      { username, email, password },
      { new: true } // return updated user
    );

    if (!updated) return res.status(404).json({ msg: 'User not found' });

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});


module.exports = router;

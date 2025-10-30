// server/routes/profile.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');

// --- GET CURRENT USER'S PROFILE ---
// @route   GET /api/profile
// @desc    Get logged in user's profile
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    // req.user.id comes from the auth middleware
    // .select('-password') tells Mongoose to NOT send the password
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// --- UPDATE USER'S PROFILE ---
// @route   PUT /api/profile
// @desc    Update user's display name
// @access  Private
router.put('/', auth, async (req, res) => {
  const { displayName } = req.body;

  // Build a profile object
  const profileFields = {};
  if (displayName) profileFields.displayName = displayName;
  

  try {
    let user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ msg: 'User not found' });

    // Find and update the user
    user = await User.findByIdAndUpdate(
      req.user.id,
      { $set: profileFields },
      { new: true } // 'new: true' returns the document after the update
    ).select('-password');

    res.json(user);
  } catch (err)
 {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
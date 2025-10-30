const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth'); // Our "guard"
const Entry = require('../models/Entry');

router.get('/', auth, async (req, res) => {
  try {
    
    const entries = await Entry.find({ user: req.user.id }).sort({ date: -1 });
    res.json(entries);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

router.post('/', auth, async (req, res) => {
  const { mood, description, tags } = req.body;
  
  try {
    const newEntry = new Entry({
      user: req.user.id,
      mood,
      description,
      tags
    });

    const entry = await newEntry.save();
    res.json(entry);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
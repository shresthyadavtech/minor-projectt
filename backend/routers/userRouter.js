const express = require('express');
const jwt = require('jsonwebtoken');
const auth = require('../middlewares/auth');
const Model = require('../models/userModel');
require('dotenv').config();

const router = express.Router();

// 1. Register new user
router.post('/add', async (req, res) => {
  try {
    const { name, email, password, city } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required.' });
    }

    const cleanEmail = email.trim().toLowerCase();

    // Check if user already exists
    const existing = await Model.findOne({ email: cleanEmail });
    if (existing) {
      return res.status(400).json({ message: 'An account with this email already exists.' });
    }

    const newUser = new Model({
      name: name.trim(),
      email: cleanEmail,
      password: password,
      city: city ? city.trim() : 'Unknown',
    });

    const savedUser = await newUser.save();

    res.status(201).json({
      message: 'User registered successfully!',
      user: {
        _id: savedUser._id,
        name: savedUser.name,
        email: savedUser.email,
        city: savedUser.city,
        createdAt: savedUser.createdAt,
      },
    });
  } catch (err) {
    console.error('Registration error:', err);
    if (err.code === 11000) {
      return res.status(400).json({ message: 'An account with this email already exists.' });
    }
    res.status(500).json({ message: 'Registration failed.', error: err.message });
  }
});

// 2. Authenticate / Login user
router.post('/authenticate', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const cleanEmail = email.trim().toLowerCase();
    const user = await Model.findOne({ email: cleanEmail, password: password });

    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const secret = process.env.JWT_SECRET || 'supersecretjwtkey_minorpjt_2026';
    const payload = {
      _id: user._id,
      name: user.name,
      email: user.email,
    };

    jwt.sign(payload, secret, { expiresIn: '7d' }, (err, token) => {
      if (err) {
        console.error('JWT sign error:', err);
        return res.status(500).json({ message: 'Token generation failed.', error: err.message });
      }

      res.status(200).json({
        message: 'Login successful!',
        token,
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          city: user.city,
        },
      });
    });
  } catch (err) {
    console.error('Authentication error:', err);
    res.status(500).json({ message: 'Server error during authentication.', error: err.message });
  }
});

// 3. Get current logged in user profile (Requires token)
router.get('/me', auth, async (req, res) => {
  try {
    const user = await Model.findById(req.user._id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving profile.', error: err.message });
  }
});

// 4. Get all users (Excluding passwords)
router.get('/getall', async (req, res) => {
  try {
    const users = await Model.find().select('-password').sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (err) {
    console.error('Error in /user/getall:', err);
    res.status(500).json({ message: 'Error retrieving users.', error: err.message });
  }
});

// 5. Get users by city
router.get('/getbycity/:city', async (req, res) => {
  try {
    const users = await Model.find({ city: new RegExp(`^${req.params.city}$`, 'i') }).select('-password');
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving users by city.', error: err.message });
  }
});

// 6. Get user by email
router.get('/getbymail/:email', async (req, res) => {
  try {
    const user = await Model.findOne({ email: req.params.email.toLowerCase() }).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found with this email.' });
    }
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving user by email.', error: err.message });
  }
});

// 7. Get user by ID
router.get('/getbyid/:id', async (req, res) => {
  try {
    const user = await Model.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving user.', error: err.message });
  }
});

// 8. Delete user by ID
router.delete('/delete/:id', async (req, res) => {
  try {
    const deleted = await Model.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'User not found to delete.' });
    }
    res.status(200).json({ message: 'User deleted successfully.' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting user.', error: err.message });
  }
});

// 9. Update user by ID
router.put('/update/:id', async (req, res) => {
  try {
    const updateData = { ...req.body };
    // If updating email, make sure it's lowercase
    if (updateData.email) {
      updateData.email = updateData.email.trim().toLowerCase();
    }

    const updated = await Model.findByIdAndUpdate(req.params.id, updateData, { new: true }).select('-password');
    if (!updated) {
      return res.status(404).json({ message: 'User not found to update.' });
    }
    res.status(200).json({ message: 'User updated successfully.', user: updated });
  } catch (err) {
    res.status(500).json({ message: 'Error updating user.', error: err.message });
  }
});

module.exports = router;

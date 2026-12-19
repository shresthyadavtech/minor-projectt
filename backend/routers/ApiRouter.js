const express = require('express');
const crypto = require('crypto');
const Api = require('../models/ApiModel');

const router = express.Router();

const initialApis = [
  {
    icon: '🌦️',
    name: 'Weather API',
    category: 'Weather',
    rating: '4.8',
    users: '5.2k users',
    description: 'Get real-time weather data, forecasts, and historical climate information.',
    price: 'Free',
    type: 'Free',
    endpoint: 'https://api.apihub.dev/v1/weather/current',
  },
  {
    icon: '🤖',
    name: 'AI Image Generator',
    category: 'AI & Machine Learning',
    rating: '4.9',
    users: '12.4k users',
    description: 'Generate ultra high-quality images and art using cutting-edge diffusion AI.',
    price: '$15 / month',
    type: 'Paid',
    endpoint: 'https://api.apihub.dev/v1/ai/generate-image',
  },
  {
    icon: '💱',
    name: 'Currency & Rates API',
    category: 'Finance',
    rating: '4.7',
    users: '8.8k users',
    description: 'Real-time currency exchange rates and historical foreign exchange data.',
    price: 'Free / $9.99',
    type: 'Freemium',
    endpoint: 'https://api.apihub.dev/v1/finance/exchange-rates',
  },
  {
    icon: '📍',
    name: 'Maps & Geocoding',
    category: 'Maps',
    rating: '4.6',
    users: '6.1k users',
    description: 'Integrate dynamic maps, reverse geocoding, and routing into any app.',
    price: '$12 / month',
    type: 'Paid',
    endpoint: 'https://api.apihub.dev/v1/maps/geocode',
  },
  {
    icon: '💳',
    name: 'Payments Gateway API',
    category: 'Payments',
    rating: '4.9',
    users: '19.5k users',
    description: 'Accept credit cards, digital wallets, and bank transfers worldwide safely.',
    price: '2.9% + $0.30',
    type: 'Freemium',
    endpoint: 'https://api.apihub.dev/v1/payments/charge',
  },
  {
    icon: '📊',
    name: 'Data & Analytics API',
    category: 'Data & Analytics',
    rating: '4.8',
    users: '7.3k users',
    description: 'Capture user telemetry, track event conversions, and generate analytics.',
    price: 'Free',
    type: 'Free',
    endpoint: 'https://api.apihub.dev/v1/analytics/events',
  },
  {
    icon: '🛡️',
    name: 'Identity & Auth Shield',
    category: 'Security',
    rating: '4.9',
    users: '15.1k users',
    description: 'Multi-factor authentication, fraud detection, and token verification.',
    price: '$25 / month',
    type: 'Paid',
    endpoint: 'https://api.apihub.dev/v1/security/verify',
  },
  {
    icon: '🔗',
    name: 'Social Feed Connect',
    category: 'Social Media',
    rating: '4.5',
    users: '4.8k users',
    description: 'Aggregate social posts, comments, and follower metrics across networks.',
    price: 'Free / $19',
    type: 'Freemium',
    endpoint: 'https://api.apihub.dev/v1/social/feeds',
  },
];

// 1. Get all APIs
router.get('/getall', async (req, res) => {
  try {
    let apis = await Api.find().sort({ createdAt: -1 });

    // Ensure all starter categories and APIs exist in MongoDB
    if (!apis || apis.length < initialApis.length) {
      const existingNames = new Set((apis || []).map((a) => a.name.toLowerCase()));
      const missingApis = initialApis.filter(
        (initApi) => !existingNames.has(initApi.name.toLowerCase())
      );

      if (missingApis.length > 0) {
        try {
          await Api.insertMany(missingApis);
          apis = await Api.find().sort({ createdAt: -1 });
        } catch (seedErr) {
          console.log('Seed notice:', seedErr.message);
        }
      }
    }

    res.status(200).json(apis && apis.length > 0 ? apis : initialApis);
  } catch (err) {
    console.error('Error fetching APIs:', err);
    res.status(200).json(initialApis);
  }
});

// 2. Search APIs
router.get('/search', async (req, res) => {
  try {
    const q = req.query.q || '';
    const regex = new RegExp(q, 'i');
    const apis = await Api.find({
      $or: [{ name: regex }, { category: regex }, { description: regex }],
    });
    res.status(200).json(apis);
  } catch (err) {
    res.status(500).json({ message: 'Search failed', error: err.message });
  }
});

// 3. Get APIs by Category
router.get('/getbycategory/:category', async (req, res) => {
  try {
    const regex = new RegExp(req.params.category, 'i');
    const apis = await Api.find({ category: regex });
    res.status(200).json(apis);
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving APIs by category', error: err.message });
  }
});

// 4. Add / Publish a new API
router.post('/add', async (req, res) => {
  try {
    const { name, category, description, price, type, endpoint, icon } = req.body;
    if (!name || !category || !description) {
      return res.status(400).json({ message: 'Name, category, and description are required' });
    }

    const cleanSlug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const newApi = new Api({
      name: name.trim(),
      category: category.trim(),
      description: description.trim(),
      price: price ? price.trim() : 'Free',
      type: type || 'Free',
      endpoint: endpoint ? endpoint.trim() : `https://api.apihub.dev/v1/${cleanSlug}`,
      icon: icon ? icon.trim() : '⚡',
      rating: '5.0',
      users: 'New',
    });

    const saved = await newApi.save();
    res.status(201).json({ message: 'API published successfully!', api: saved });
  } catch (err) {
    console.error('Error adding API:', err);
    res.status(500).json({ message: 'Failed to publish API', error: err.message });
  }
});

// 5. Get API by ID
router.get('/getbyid/:id', async (req, res) => {
  try {
    const api = await Api.findById(req.params.id);
    if (!api) return res.status(404).json({ message: 'API not found' });
    res.status(200).json(api);
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving API', error: err.message });
  }
});

// 6. Update API
router.put('/update/:id', async (req, res) => {
  try {
    const updated = await Api.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: 'API not found to update' });
    res.status(200).json({ message: 'API updated successfully', api: updated });
  } catch (err) {
    res.status(500).json({ message: 'Error updating API', error: err.message });
  }
});

// 7. Delete API
router.delete('/delete/:id', async (req, res) => {
  try {
    const deleted = await Api.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'API not found' });
    res.status(200).json({ message: 'API deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting API', error: err.message });
  }
});

// 8. Live Test Endpoint Simulator (Called by frontend explorer)
router.post('/test-call', (req, res) => {
  const startTime = Date.now();
  const { name, category, endpoint } = req.body || {};

  let sampleData = {};
  const cat = (category || '').toLowerCase();

  if (cat.includes('weather')) {
    sampleData = {
      city: 'San Francisco',
      temperature_c: 19.4,
      condition: 'Partly Cloudy',
      humidity: '68%',
      wind_kph: 14.5,
      pressure_mb: 1014,
    };
  } else if (cat.includes('ai') || cat.includes('machine')) {
    sampleData = {
      generation_id: `gen_${crypto.randomBytes(4).toString('hex')}`,
      status: 'completed',
      model: 'diffusion-xl-turbo',
      prompt: 'Futuristic neon skyline at dusk',
      image_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23',
      compute_time_sec: 0.82,
    };
  } else if (cat.includes('finance') || cat.includes('currency')) {
    sampleData = {
      base_currency: 'USD',
      rates: {
        EUR: 0.92,
        GBP: 0.78,
        INR: 83.15,
        JPY: 154.2,
        CAD: 1.36,
      },
      last_updated: new Date().toISOString(),
    };
  } else if (cat.includes('payment')) {
    sampleData = {
      transaction_id: `txn_${crypto.randomBytes(6).toString('hex')}`,
      amount: 49.99,
      currency: 'USD',
      status: 'succeeded',
      payment_method: 'card_visa_4242',
      receipt_email: 'buyer@example.com',
    };
  } else if (cat.includes('map')) {
    sampleData = {
      location: { lat: 37.7749, lng: -122.4194 },
      formatted_address: 'Market St, San Francisco, CA, USA',
      timezone: 'America/Los_Angeles',
      accuracy: 'rooftop',
    };
  } else if (cat.includes('security')) {
    sampleData = {
      verified: true,
      risk_score: 0.02,
      auth_factor: 'totp',
      session_valid_until: new Date(Date.now() + 3600000).toISOString(),
    };
  } else {
    sampleData = {
      status: 'active',
      records_returned: 12,
      latency_ms: 38,
      query_timestamp: new Date().toISOString(),
    };
  }

  const duration = Date.now() - startTime + Math.floor(Math.random() * 25 + 30);

  res.status(200).json({
    status: 200,
    statusText: 'OK',
    latency: `${duration} ms`,
    endpoint: endpoint || 'https://api.apihub.dev/v1/resource',
    service: name || 'APIHub Service',
    data: sampleData,
  });
});

// 9. API Key Generator
router.post('/generate-key', (req, res) => {
  const key = `apihub_live_${crypto.randomBytes(16).toString('hex')}`;
  res.status(200).json({
    apiKey: key,
    type: 'live',
    scope: 'read_write',
    created_at: new Date().toISOString(),
    message: 'API Key generated successfully. Keep it private!',
  });
});

module.exports = router;

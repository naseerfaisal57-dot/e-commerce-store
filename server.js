const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./db');
const { Product } = require('./models/schemas');

const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/product');
const orderRoutes = require('./routes/orders');

const app = express();

// ─── Middleware ───────────────────────────────
app.use(cors({ origin: '*' }));
app.use(express.json());

// Serve the client folder as static files
app.use(express.static(path.join(__dirname, '../../')));

// ─── Routes ───────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// ─── Seed Products ────────────────────────────
const seedProducts = async () => {
  const count = await Product.countDocuments();
  if (count > 0) return;

  const products = [
    {
      name: 'AirPods Pro Max',
      description: 'Premium wireless headphones with active noise cancellation, spatial audio, and up to 30 hours battery life. Features a luxurious over-ear design with breathable mesh canopy.',
      price: 549.00,
      originalPrice: 699.00,
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
      rating: 4.8,
      numReviews: 312,
      countInStock: 25,
      badge: 'Sale',
    },
    {
      name: 'Mechanical Gaming Keyboard',
      description: 'RGB backlit mechanical keyboard with Cherry MX switches, N-key rollover, and aircraft-grade aluminum frame. Perfect for gaming and productivity.',
      price: 129.99,
      originalPrice: 0,
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop',
      rating: 4.6,
      numReviews: 189,
      countInStock: 40,
      badge: 'Hot',
    },
    {
      name: 'Minimalist Leather Watch',
      description: 'Handcrafted genuine leather strap with sapphire crystal glass and Swiss quartz movement. Water resistant up to 50m. Timeless design for any occasion.',
      price: 249.00,
      originalPrice: 320.00,
      category: 'Fashion',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
      rating: 4.7,
      numReviews: 245,
      countInStock: 18,
      badge: 'Sale',
    },
    {
      name: 'Premium Running Sneakers',
      description: 'Lightweight and responsive running shoes featuring advanced foam cushioning, breathable mesh upper, and durable rubber outsole. Ideal for daily training.',
      price: 159.00,
      originalPrice: 0,
      category: 'Fashion',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
      rating: 4.5,
      numReviews: 421,
      countInStock: 55,
      badge: 'New',
    },
    {
      name: 'Ergonomic Office Chair',
      description: 'Fully adjustable ergonomic chair with lumbar support, breathable mesh back, 4D armrests and tilt mechanism. Built for all-day comfort and productivity.',
      price: 399.00,
      originalPrice: 0,
      category: 'Home',
      image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop',
      rating: 4.9,
      numReviews: 178,
      countInStock: 12,
      badge: 'Hot',
    },
    {
      name: 'Smart LED Desk Lamp',
      description: 'Touch-controlled LED desk lamp with 5 color modes, 10 brightness levels, USB-C charging port, and memory function. Eye-care certified.',
      price: 69.99,
      originalPrice: 0,
      category: 'Home',
      image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop',
      rating: 4.4,
      numReviews: 98,
      countInStock: 60,
      badge: 'New',
    },
    {
      name: 'Portable Bluetooth Speaker',
      description: '360° surround sound with deep bass, 24-hour battery life, IPX7 waterproof rating, and dual stereo pairing. Perfect companion for outdoor adventures.',
      price: 89.99,
      originalPrice: 120.00,
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
      rating: 4.6,
      numReviews: 367,
      countInStock: 45,
      badge: 'Sale',
    },
    {
      name: 'Yoga Mat Pro',
      description: 'Eco-friendly non-slip yoga mat with alignment lines, extra thickness for joint support, and carrying strap included. Suitable for all styles of yoga.',
      price: 55.00,
      originalPrice: 0,
      category: 'Sports',
      image: 'https://images.unsplash.com/photo-1601925228052-f9e2d95bb489?w=400&h=400&fit=crop',
      rating: 4.7,
      numReviews: 203,
      countInStock: 80,
      badge: '',
    },
    {
      name: 'Stainless Steel Water Bottle',
      description: 'Double-wall vacuum insulated 32oz bottle keeps drinks cold 24hrs, hot 12hrs. BPA-free, leak-proof lid, and scratch-resistant powder coat finish.',
      price: 39.99,
      originalPrice: 0,
      category: 'Sports',
      image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop',
      rating: 4.8,
      numReviews: 512,
      countInStock: 100,
      badge: 'Hot',
    },
    {
      name: 'Skincare Gift Set',
      description: 'Complete 5-piece skincare routine: gentle cleanser, vitamin C serum, hyaluronic acid moisturizer, eye cream, and SPF 50 sunscreen. Cruelty-free & vegan.',
      price: 119.00,
      originalPrice: 160.00,
      category: 'Beauty',
      image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop',
      rating: 4.6,
      numReviews: 289,
      countInStock: 30,
      badge: 'Sale',
    },
    {
      name: 'Wireless Charging Pad',
      description: '15W fast wireless charger compatible with all Qi devices. Slim profile, LED indicator, and premium anti-slip silicone surface. Includes USB-C cable.',
      price: 34.99,
      originalPrice: 0,
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1586495777744-4e6232bf2f9a?w=400&h=400&fit=crop',
      rating: 4.3,
      numReviews: 145,
      countInStock: 70,
      badge: 'New',
    },
    {
      name: 'Ceramic Cookware Set',
      description: '10-piece non-stick ceramic cookware set, free from PFOA and PFAS. Induction compatible, oven safe to 450°F, and dishwasher safe. Elegant matte finish.',
      price: 189.00,
      originalPrice: 250.00,
      category: 'Home',
      image: 'https://images.unsplash.com/photo-1584990347449-39df1c6b4a74?w=400&h=400&fit=crop',
      rating: 4.7,
      numReviews: 167,
      countInStock: 22,
      badge: 'Sale',
    },
  ];

  await Product.insertMany(products);
  console.log('🌱 Products seeded successfully!');
};

// ─── Start ────────────────────────────────────
const PORT = process.env.PORT || 5000;

connectDB().then(async () => {
  await seedProducts();
  app.listen(PORT, () => {
    console.log(`🚀 AlphaShop server running at http://localhost:${PORT}`);
  });
});

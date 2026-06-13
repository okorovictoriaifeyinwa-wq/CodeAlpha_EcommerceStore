const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

mongoose.connect(process.env.MONGO_URI).then(async () => {
  await Product.deleteMany();
  await Product.insertMany([
    { name: 'Wireless Headphones', description: 'Premium sound quality headphones', price: 59.99, category: 'Electronics', stock: 20, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400' },
    { name: 'Running Sneakers', description: 'Lightweight and comfortable running shoes', price: 89.99, category: 'Footwear', stock: 15, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400' },
    { name: 'Leather Backpack', description: 'Stylish genuine leather backpack', price: 120.00, category: 'Bags', stock: 10, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400' },
    { name: 'Smartwatch', description: 'Feature-packed smartwatch with health tracking', price: 199.99, category: 'Electronics', stock: 8, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400' },
    { name: 'Sunglasses', description: 'UV protection polarized sunglasses', price: 45.00, category: 'Accessories', stock: 25, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400' },
    { name: 'Coffee Maker', description: 'Brew perfect coffee every morning', price: 75.00, category: 'Kitchen', stock: 12, image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400' },
  ]);
  console.log('Products seeded!');
  process.exit();
}).catch(err => { console.error(err); process.exit(1); });
const Order = require('../models/Order');

const createOrder = async (req, res) => {
  const { items, totalAmount, shippingAddress } = req.body;
  try {
    const order = await Order.create({
      user: req.user._id,
      items,
      totalAmount,
      shippingAddress
    });
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).populate('items.product', 'name price');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createOrder, getMyOrders };

const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
    id:Number ,
    name : String,
    price : Number

});

// =======================Home Schema==============
const HomeProductsSchema = new mongoose.Schema({
    id : Number,
    category :String,
    name : String,
    price : Number,
    image : String
});

// =================veg schema=======================

const VegProductsSchema = new mongoose.Schema({
    id : Number,
    name : String,
    price : Number,
    image : String
});

// =================nonn veg shema==================

const NonVegProductsSchema = new mongoose.Schema({
    id : Number,
    name : String,
    price : Number,
    image : String
});
// =================order schema=============

const OrderSchema = new mongoose.Schema({
  items: [
    {
      id: Number,
      name: String,
      price: Number,
      qty: Number,
      image: String
    }
  ],
  userEmail: {
    type: String,
    required: true
  },

  totalPrice: Number,        // Before discount
  totalDiscount: Number,     // Manual + coupon
  gstAmount: Number,         // 18%
  netAmount: Number,         // Final paid amount

  paymentStatus: {
    type: String,
    default: "Pending"       // Pending | Paid | Failed
  },

  orderDate: {
    type: Date,
    default: Date.now
  }
});


// registration form 
const RegistrationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    }
  },
  { timestamps: true }
);

module.exports =  {ProductSchema , VegProductsSchema , NonVegProductsSchema ,OrderSchema , HomeProductsSchema ,RegistrationSchema};
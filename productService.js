
// import files from controller
const {getAllproducts ,
   getProductById ,
    createProduct ,
     createProducts , 
     deleteProductById ,
      updateProductById ,
      createVegProducts , getAllVegProducts , getAllOrders , createHomeProducts ,} = require("./productController");

const mongoose = require("mongoose");
 const{ ProductSchema , VegProductsSchema, NonVegProductsSchema, OrderSchema, HomeProductsSchema, RegistrationSchema   }= require("./Schema");

// const { VegProducts, NonVegProducts } = require("./Schema");

// const products = [
//   { id: 1, name: "Smartphone ", price: 2799 },
//   { id: 2, name: " Bluetooth Headphones", price: 1149 },
//   { id: 3, name: " T-Shirt", price: 319 },
//   { id: 4, name: " Jacket", price: 859 },
//   { id: 5, name: "Laptop", price: 30029 },
//   { id: 6, name: "Tablet", price: 12000 },
// ];


// fetchAllProducts = () => {
//     return products;
// };

// fetchProdutById = (id) => {
//     let product =  products.find(product => product.id === id);
//     return product;
// };

// addProduct = (newProduct)=>{
//   products.push(newProduct);
// }


 const ProductModel = mongoose.model("Product", ProductSchema);
const VegProductModel = mongoose.model("VegProduct", VegProductsSchema);
const NonVegProductModel = mongoose.model("NonVegProduct", NonVegProductsSchema);
const OrderModel = mongoose.model("Order" , OrderSchema);
const HomeProductsModel = mongoose.model("HomeProducts" ,HomeProductsSchema);
const RegistrationModel = mongoose.model("Registration" ,RegistrationSchema)

// post prodt by product 
addProduct = (newproduct) => {
  new ProductModel(newproduct).save();
};
// post array of products
addProducts = (newproducts) =>{
  ProductModel.insertMany(newproducts)
};

// get all products
fetchAllProducts = async () => {
    return await ProductModel.find();
};

// get ProductById
fetchProductById = async (id) => {
    return await ProductModel.findOne({ id: id }); 
};



deleteProduct = async(id )=>{
 await ProductModel.deleteOne({id : id});
};

 updateProduct = async(id, data) => {
    return await ProductModel.findByIdAndUpdate(id, data, { new: true });
};

updateProduct = (id, data) => {
 
    return ProductModel.findByIdAndUpdate(id, data, { new: true });
};

// ------------------Home prodccts------------------
addHomeProducts = (newHomeProducts) =>{
  HomeProductsModel.insertMany(newHomeProducts);

};

// get home products
const getAllServiceHomeProducts = async () => {
  // Fetch all products where category is "home"
  const products = await HomeProductsModel.find();
  return products;
};
// --------------------veg product --------------------

// insert vegproducts
addVegProduct = (newVegProdcuct) => {
  VegProductModel.insertMany(newVegProdcuct)
};

// fetch all veg products
fetchAllVegProducts = async () => {
    return await VegProductModel.find();
};

// fetch veg product by id
fetchVegById =async (id) => {
    let VegProduct = await VegProductModel.find({id : id});
    return VegProduct;
};

// =================non veg ============================
addNonVegProduct = (newNonVegProdcuct) => {
  NonVegProductModel.insertMany(newNonVegProdcuct)
};

// ====================orders========================
// create new order
createNewOrder = async(orderDetails) => {
 const order = new  OrderModel(orderDetails);
      return await  order.save();
};

// fetch orders
fetchOrders = async () => {
  return await OrderModel.find();
};


// =================registration from=================

registerUser = async (userData) => {
  const { name, email, password, phone } = userData;

  // check email already exists
  const existingUser = await RegistrationModel.findOne({ email });
  if (existingUser) {
    throw new Error("Email already exists");
  }

  // create new user (storing raw password)
  const newUser = await RegistrationModel.create({
    name,
    email,
    password,
    phone,
  });

  return newUser;
};


// ================= LOGIN SERVICE ====================
const loginService = async ({ email, password }) => {
  const user = await RegistrationModel.findOne({ email });

  if (!user) {
    return { success: false, message: "Email not found" };
  }

  if (user.password !== password) {
    return { success: false, message: "Incorrect password" };
  }

  return {
    success: true,
    message: "Login Successful",
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
    },
  };
};



module.exports = {fetchAllProducts ,
  fetchProductById ,
   addProduct ,
    addProducts ,
    deleteProduct,
    updateProduct ,
     addVegProduct ,
     fetchAllVegProducts,
      fetchVegById ,addNonVegProduct, createNewOrder,fetchOrders,addHomeProducts,registerUser,loginService ,getAllServiceHomeProducts, ProductModel , VegProductModel , NonVegProductModel ,OrderModel ,HomeProductsModel , RegistrationModel};
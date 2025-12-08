
const { fetchAllProducts , fetchProductById , addProduct ,addProducts ,addVegProduct, addNonVegProduct, deleteProduct , updateProduct,fetchAllVegProducts, fetchVegById , createNewOrder,addHomeProducts, registerUser, loginService, getAllServiceHomeProducts } = require("./productService");
// const { get } = require("./routes");
 const { ProductSchema ,VegProductsSchema ,NonVegProductsSchema ,OrderSchema ,HomeProductsSchema,RegistrationSchema } = require("./Schema");

 const jwt = require("jsonwebtoken");
require("dotenv").config();

// getAllproducts = (req, res) => {
//     const products = fetchAllProducts(); 
//     res.send( products);
// };
// getProductById = (req, res) => {
//     const id = parseInt(req.params.id);
//     const products = fetchProdutById(id);
//     res.send( products)};

// post product to data base
createProduct = (req , res) =>{
        const newProduct = req.body;
        addProduct(newProduct);
        res.send("product send/add successfully"); 
    };
// post array of products to data base
    createProducts = (req , res) =>{
        let newProducts = req.body ;
        addProducts(newProducts);
        res.send("products saved successfully")
    };
    // getAll products fromdata base
   getAllProducts = async (req, res) => {
    const products = await fetchAllProducts(); 
    res.send(products);
};

// get ProductsById from database
getProductById = async (req , res) =>{
    let id = (req.params.id);
   let product= await fetchProductById(id);
   res.send(product);
}


// delate productbyid from database
    deleteProductById = (req , res) =>{
        let id =(req.params.id);
        deleteProduct(id);
        res.send("Data delete successfully");
    };

    // update productsById from database
   updateProductById = (req, res) => {
    const id = req.params.id;
    const updatedData = req.body;
    updateProduct(id, updatedData);
    res.send("Product updated successfully");
};

// partially updateById
 partialUpdateById = (req, res) => {
    const id = req.params.id;            // MongoDB ObjectId string
    const updatedFields = req.body;      // only the fields to update
    const updatedProduct = updateProduct(id, updatedFields);
    res.send(updatedProduct || "Product not found");
};

// ----------------------Home products---------------
// post home products
 const createHomeProducts = (req , res) =>{
    let newHomeProducts = req.body;
    addHomeProducts(newHomeProducts);
    res.send("Home products saved successfully")
 }

 // ====get call
const getAllHomeProducts = async (req, res) => {
  try {
    const products = await getAllServiceHomeProducts();
    res.status(200).json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};
// ------------------------veg product --------------
// post vegProducts to database
createVegProducts = (req , res) =>{
    let newVegProduct= req.body;
    addVegProduct(newVegProduct);
    res.send("products saved succesfully")
};

// get all veg products by id
 getAllVegProducts = async (req, res) => {
    const products = await fetchAllVegProducts(); 
    res.send(products);
};

// get vegProducts by id from database
getVegById = async (req , res) =>{
    let id = (req.params.id);
   let VegProduct= await fetchVegById(id);
   res.send(VegProduct);
};

// ----------------------------nonveg product------------------
createNonVegProducts = (req , res) =>{
    let newNonVegProduct= req.body;
    addNonVegProduct(newNonVegProduct);
    res.send("products saved succesfully")
};

// ===============order===================
// create order
createOrder = (req , res) =>{
    let orderDetails= req.body;
    createNewOrder(orderDetails);
    res.send("order saved succesfully")
};

// get oeder
getAllOrders = async (req, res) => {
  try {
    const orders = await fetchOrders();
    res.status(200).json(orders);
     } 

  catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ==================Registration form================================
registeration = async (req, res) => {
  try {
    const response = await registerUser(req.body);

    res.status(201).json({
     
      message: "User Registered Successfully",
     
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};


// ================= LOGIN (Generate Token) =================
const loginUser = async (req, res) => {
  try {
    const result = await loginService(req.body);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: result.message,
      });
    }

    const token = jwt.sign(
      { userId: result.user._id, email: result.user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.json({
      success: true,
      message: "Login Successful",
      token,
      user: result.user
    });

  } catch (err) {
    console.log("LOGIN ERROR:", err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};





module.exports = { getAllProducts ,
    getProductById ,
     createProduct ,
     createProducts , deleteProductById ,
     updateProductById ,
     partialUpdateById ,createVegProducts ,createNonVegProducts ,getAllVegProducts, getVegById ,createOrder ,getAllOrders ,createHomeProducts, getAllHomeProducts, registeration ,loginUser};
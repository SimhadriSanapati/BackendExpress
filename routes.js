const router = require("express").Router();
const authMiddleware = require("./authMiddleware");

// import controller methods
const {
  getAllProducts,
  getProductById,
  createProduct,
  createProducts,
  updateProductById,
  partialUpdateById,
  deleteProductById,
  createVegProducts,
  createNonVegProducts,
  getAllVegProducts,
  getVegById,
  createOrder,
  getAllOrders,
  createHomeProducts,
  registeration,
  loginUser,
  getAllHomeProducts
} = require("./productController");


// ================= PUBLIC ROUTES (NO TOKEN) =================
router.post("/login", loginUser);
router.post("/register", registeration);

// protect all routes after this line
router.use(authMiddleware);

// ================= PRODUCTS =================
router.get("/getProductById/:id", getProductById);
router.post("/save", createProduct);
router.post("/saveAll", createProducts);
router.get("/getAll", getAllProducts);
router.delete("/deleteById/:id", deleteProductById);
router.put("/updateProduct/:id", updateProductById);
router.patch("/partialUpdate/:id", partialUpdateById);

// ================= HOME PRODUCTS =================
router.post("/homeProducts", createHomeProducts);
router.get("/getAllHome", getAllHomeProducts);

// ================= VEG PRODUCTS =================
router.post("/vegproducts/save", createVegProducts);
router.get("/getAllVeg", getAllVegProducts);
router.get("/getVeg/:id", getVegById);

// ================= NON VEG PRODUCTS =================
router.post("/nonveg/save", createNonVegProducts);

// ================= ORDERS =================
router.post("/orders", createOrder);
router.get("/getOrders", getAllOrders);

module.exports = router;

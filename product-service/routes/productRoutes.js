const express =
    require("express");

const router =
    express.Router();

const {
    createProduct,
    getProducts,
    getProduct,
    updateProduct,
    deleteProduct
}
=
require(
    "../controllers/productController"
);

const {
    verifyToken
}
=
require(
    "../middleware/authMiddleware"
);

const {
    authorizeRoles
}
=
require(
    "../middleware/roleMiddleware"
);


// GET ALL PRODUCTS

router.get(
    "/",
    verifyToken,
    getProducts
);


// GET PRODUCT

router.get(
    "/:id",
    verifyToken,
    getProduct
);


// CREATE PRODUCT

router.post(
    "/",
    verifyToken,
    authorizeRoles(
        "SuperAdmin",
        "Admin"
    ),
    createProduct
);


// UPDATE PRODUCT

router.put(
    "/:id",
    verifyToken,
    authorizeRoles(
        "SuperAdmin",
        "Admin"
    ),
    updateProduct
);


// DELETE PRODUCT

router.delete(
    "/:id",
    verifyToken,
    authorizeRoles(
        "SuperAdmin"
    ),
    deleteProduct
);

module.exports =
    router;
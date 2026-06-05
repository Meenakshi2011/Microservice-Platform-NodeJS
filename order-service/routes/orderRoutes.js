const express =
    require("express");

const router =
    express.Router();

const {
    createOrder,
    getOrders,
    deleteOrder
}
=
require(
    "../controllers/orderController"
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


router.get(
    "/",
    verifyToken,
    getOrders
);

router.post(
    "/",
    verifyToken,
    authorizeRoles(
        "SuperAdmin",
        "Admin"
    ),
    createOrder
);

router.delete(
    "/:id",
    verifyToken,
    authorizeRoles(
        "SuperAdmin"
    ),
    deleteOrder
);

module.exports =
    router;
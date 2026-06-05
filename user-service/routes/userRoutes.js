const express =
    require("express");

const router =
    express.Router();

const {
    getUsers,
    getUser,
    updateUser,
    deleteUser
}
=
require(
    "../controllers/userController"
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


// SUPERADMIN + ADMIN

router.get(
    "/",
    verifyToken,
    authorizeRoles(
        "SuperAdmin",
        "Admin"
    ),
    getUsers
);


// SUPERADMIN + ADMIN

router.get(
    "/:id",
    verifyToken,
    authorizeRoles(
        "SuperAdmin",
        "Admin"
    ),
    getUser
);


// SUPERADMIN + ADMIN

router.put(
    "/:id",
    verifyToken,
    authorizeRoles(
        "SuperAdmin",
        "Admin"
    ),
    updateUser
);


// ONLY SUPERADMIN

router.delete(
    "/:id",
    verifyToken,
    authorizeRoles(
        "SuperAdmin"
    ),
    deleteUser
);

router.get(
    "/:id",
    verifyToken,
    getUserById
);

module.exports =
    router;
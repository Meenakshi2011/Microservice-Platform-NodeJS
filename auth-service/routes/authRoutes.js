const express = require("express");

const router = express.Router();

const {
    register,
    login,
    refresh,
    logout
}
=
require("../controllers/authController");

const {
    verifyToken
}
=
require("../middleware/authMiddleware");

const {
    authorizeRoles
}
=
require("../middleware/roleMiddleware");


router.post(
    "/register",
    register
);

router.post(
    "/login",
    login
);

router.post(
    "/refresh",
    refresh
);

router.post(
    "/logout",
    logout
);


// PROTECTED ROUTE

router.get(
    "/profile",
    verifyToken,
    (req, res) => {

        res.json({

            message:
                "Protected Route",

            user:
                req.user

        });

    }
);


// SUPER ADMIN ONLY

router.get(
    "/superadmin",
    verifyToken,
    authorizeRoles(
        "SuperAdmin"
    ),
    (req, res) => {

        res.json({
            message:
                "Welcome SuperAdmin"
        });

    }
);


// ADMIN OR SUPERADMIN

router.get(
    "/admin",
    verifyToken,
    authorizeRoles(
        "SuperAdmin",
        "Admin"
    ),
    (req, res) => {

        res.json({
            message:
                "Welcome Admin"
        });

    }
);

module.exports = router;
const express =
    require("express");

const router =
    express.Router();

const communicator =
    require(
        "../../communicator"
    );


// LOGIN

router.post(
    "/auth/login",
    async (req, res) => {

        try {

            const result =
                await communicator.login(
                    req.body
                );

            res.json(result);

        }
        catch (error) {

            res.status(500).json({
                message:
                    error.message
            });

        }

    }
);


// REGISTER

router.post(
    "/auth/register",
    async (req, res) => {

        try {

            const result =
                await communicator.register(
                    req.body
                );

            res.json(result);

        }
        catch (error) {

            res.status(500).json({
                message:
                    error.message
            });

        }

    }
);


// GET USERS

router.get(
    "/users",
    async (req, res) => {

        try {

            const result =
                await communicator.getUsers(
                    req.headers.authorization
                );

            res.json(result);

        }
        catch (error) {

            res.status(500).json({
                message:
                    error.message
            });

        }

    }
);

router.get(
    "/products",
    async (req, res) => {

        try {

            const result =
                await communicator.getProducts(
                    req.headers.authorization
                );

            res.json(result);

        }
        catch (error) {

            res.status(500).json({
                message:
                    error.message
            });

        }

    }
);

router.post(
    "/products",
    async (req, res) => {

        try {

            const result =
                await communicator.createProduct(
                    req.body,
                    req.headers.authorization
                );

            res.json(result);

        }
        catch (error) {

            res.status(500).json({
                message:
                    error.message
            });

        }

    }
);

router.put(
    "/products/:id",
    async (req, res) => {

        try {

            const result =
                await communicator.updateProduct(
                    req.params.id,
                    req.body,
                    req.headers.authorization
                );

            res.json(result);

        }
        catch (error) {

            res.status(500).json({
                message:
                    error.message
            });

        }

    }
);

router.delete(
    "/products/:id",
    async (req, res) => {

        try {

            const result =
                await communicator.deleteProduct(
                    req.params.id,
                    req.headers.authorization
                );

            res.json(result);

        }
        catch (error) {

            res.status(500).json({
                message:
                    error.message
            });

        }

    }
);

module.exports =
    router;
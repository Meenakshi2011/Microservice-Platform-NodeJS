const { sql } =
    require("../config/db");


// CREATE PRODUCT

const createProduct =
    async (req, res) => {

        try {

            const {
                productName,
                description,
                price
            } = req.body;

            await sql.query`
                INSERT INTO Products
                (
                    ProductName,
                    Description,
                    Price
                )
                VALUES
                (
                    ${productName},
                    ${description},
                    ${price}
                )
            `;

            res.status(201).json({
                message:
                    "Product Created"
            });

        }
        catch (error) {

            console.error(error);

            res.status(500).json({
                message:
                    "Server Error"
            });

        }

    };


// GET ALL PRODUCTS

const getProducts =
    async (req, res) => {

        try {

            const result =
                await sql.query`
                    SELECT *
                    FROM Products
                `;

            res.json(
                result.recordset
            );

        }
        catch (error) {

            console.error(error);

            res.status(500).json({
                message:
                    "Server Error"
            });

        }

    };


// GET PRODUCT BY ID

const getProduct =
    async (req, res) => {

        try {

            const id =
                req.params.id;

            const result =
                await sql.query`
                    SELECT *
                    FROM Products
                    WHERE ProductID =
                    ${id}
                `;

            res.json(
                result.recordset[0]
            );

        }
        catch (error) {

            console.error(error);

            res.status(500).json({
                message:
                    "Server Error"
            });

        }

    };


// UPDATE PRODUCT

const updateProduct =
    async (req, res) => {

        try {

            const id =
                req.params.id;

            const {
                productName,
                description,
                price
            } = req.body;

            await sql.query`
                UPDATE Products
                SET
                    ProductName =
                    ${productName},

                    Description =
                    ${description},

                    Price =
                    ${price}

                WHERE ProductID =
                ${id}
            `;

            res.json({
                message:
                    "Product Updated"
            });

        }
        catch (error) {

            console.error(error);

            res.status(500).json({
                message:
                    "Server Error"
            });

        }

    };


// DELETE PRODUCT

const deleteProduct =
    async (req, res) => {

        try {

            const id =
                req.params.id;

            await sql.query`
                DELETE
                FROM Products
                WHERE ProductID =
                ${id}
            `;

            res.json({
                message:
                    "Product Deleted"
            });

        }
        catch (error) {

            console.error(error);

            res.status(500).json({
                message:
                    "Server Error"
            });

        }

    };

module.exports = {

    createProduct,

    getProducts,

    getProduct,

    updateProduct,

    deleteProduct

};
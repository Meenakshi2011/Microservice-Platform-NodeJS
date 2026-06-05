const { sql } =
    require("../config/db");


// CREATE ORDER

const createOrder =
    async (req, res) => {

        try {

            const {
                userId,
                productId,
                quantity
            } = req.body;

            const token =
                req.headers.authorization;

            try {

                await userClient.get(

                    `/api/users/${userId}`,

                    {
                        headers: {
                            Authorization:
                                token
                        }
                    }

                );

            }
            catch {

                return res.status(404).json({

                    message:
                        "User Not Found"

                });

            }

            try {

                await productClient.get(

                    `/api/products/${productId}`,

                    {
                        headers: {
                            Authorization:
                                token
                        }
                    }

                );

            }
            catch {

                return res.status(404).json({

                    message:
                        "Product Not Found"

                });

            }

            await sql.query`
                INSERT INTO Orders
                (
                    UserID,
                    ProductID,
                    Quantity
                )
                VALUES
                (
                    ${userId},
                    ${productId},
                    ${quantity}
                )
            `;

            res.status(201).json({

                message:
                    "Order Created"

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


// GET ALL ORDERS

const getOrders =
    async (req, res) => {

        try {

            const result =
                await sql.query`
                    SELECT *
                    FROM Orders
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


// DELETE ORDER

const deleteOrder =
    async (req, res) => {

        try {

            const id =
                req.params.id;

            await sql.query`
                DELETE
                FROM Orders
                WHERE OrderID =
                ${id}
            `;

            res.json({
                message:
                    "Order Deleted"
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

    createOrder,

    getOrders,

    deleteOrder

};
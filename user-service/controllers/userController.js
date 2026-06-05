const { sql } =
    require("../config/db");


// GET ALL USERS

const getUsers =
    async (req, res) => {

        try {

            const result =
                await sql.query`
                    SELECT *
                    FROM Users
                `;

            res.json(
                result.recordset
            );

        }
        catch (error) {

            res.status(500).json({
                message: "Server Error"
            });

        }

    };


// GET USER

const getUser =
    async (req, res) => {

        try {

            const id =
                req.params.id;

            const result =
                await sql.query`
                    SELECT *
                    FROM Users
                    WHERE UserID = ${id}
                `;

            res.json(
                result.recordset[0]
            );

        }
        catch (error) {

            res.status(500).json({
                message: "Server Error"
            });

        }

    };


// UPDATE USER

const updateUser =
    async (req, res) => {

        try {

            const id =
                req.params.id;

            const {
                username,
                role
            } = req.body;

            await sql.query`
                UPDATE Users
                SET
                Username = ${username},
                Role = ${role}
                WHERE UserID = ${id}
            `;

            res.json({
                message:
                    "User Updated"
            });

        }
        catch (error) {

            res.status(500).json({
                message:
                    "Server Error"
            });

        }

    };


// DELETE USER

const deleteUser =
    async (req, res) => {

        try {

            const id =
                req.params.id;

            await sql.query`
                DELETE
                FROM Users
                WHERE UserID = ${id}
            `;

            res.json({
                message:
                    "User Deleted"
            });

        }
        catch (error) {

            res.status(500).json({
                message:
                    "Server Error"
            });

        }

    };


module.exports = {

    getUsers,

    getUser,

    updateUser,

    deleteUser

};
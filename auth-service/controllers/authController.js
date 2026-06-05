const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const { sql } = require("../config/db");


// REGISTER USER

const register = async (req, res) => {

    try {

        const { username, password, role } = req.body;

        const existingUser = await sql.query`
            SELECT * FROM Users
            WHERE Username = ${username}
        `;

        if (existingUser.recordset.length > 0) {

            return res.status(400).json({
                message: "Username already exists"
            });

        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await sql.query`
            INSERT INTO Users
            (
                Username,
                PasswordHash,
                Role
            )
            VALUES
            (
                ${username},
                ${hashedPassword},
                ${role}
            )
        `;

        res.status(201).json({
            message: "User registered successfully"
        });

    }
    catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Server Error"
        });

    }

};


// LOGIN USER

const login = async (req, res) => {

    try {

        const { username, password } = req.body;

        const result = await sql.query`
            SELECT *
            FROM Users
            WHERE Username = ${username}
        `;

        const user = result.recordset[0];

        if (!user) {

            return res.status(401).json({
                message: "Invalid Credentials"
            });

        }

        const validPassword =
            await bcrypt.compare(
                password,
                user.PasswordHash
            );

        if (!validPassword) {

            return res.status(401).json({
                message: "Invalid Credentials"
            });

        }

        const accessToken =
            jwt.sign(
                {
                    id: user.UserID,
                    role: user.Role
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: "15m"
                }
            );

        const refreshToken =
            jwt.sign(
                {
                    id: user.UserID
                },
                process.env.REFRESH_SECRET,
                {
                    expiresIn: "7d"
                }
            );

        await sql.query`
            INSERT INTO RefreshTokens
            (
                UserID,
                RefreshToken
            )
            VALUES
            (
                ${user.UserID},
                ${refreshToken}
            )
        `;

        res.json({

            accessToken,

            refreshToken,

            role: user.Role

        });

    }
    catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Server Error"
        });

    }

};


// REFRESH TOKEN

const refresh = async (req, res) => {

    const { refreshToken } = req.body;

    if (!refreshToken) {

        return res.status(401).json({
            message: "Refresh Token Required"
        });

    }

    try {

        const tokenExists =
            await sql.query`
                SELECT *
                FROM RefreshTokens
                WHERE RefreshToken =
                ${refreshToken}
            `;

        if (
            tokenExists.recordset.length === 0
        ) {

            return res.status(403).json({
                message: "Invalid Refresh Token"
            });

        }

        const decoded =
            jwt.verify(
                refreshToken,
                process.env.REFRESH_SECRET
            );

        const newAccessToken =
            jwt.sign(
                {
                    id: decoded.id
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: "15m"
                }
            );

        res.json({
            accessToken: newAccessToken
        });

    }
    catch (error) {

        res.status(403).json({
            message: "Invalid Token"
        });

    }

};


const logout =
    async (req, res) => {

        try {

            const {
                refreshToken
            } = req.body;

            await sql.query`
                DELETE
                FROM RefreshTokens
                WHERE RefreshToken =
                ${refreshToken}
            `;

            res.json({
                message:
                    "Logged Out"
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

    register,

    login,

    refresh,

    logout

};
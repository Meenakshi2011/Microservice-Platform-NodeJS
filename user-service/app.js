const express =
    require("express");

const cors =
    require("cors");

require("dotenv").config();

const {
    connectDB
}
=
require("./config/db");

const userRoutes =
    require("./routes/userRoutes");

const app =
    express();

app.use(cors());

app.use(express.json());

connectDB();

app.use(
    "/api/users",
    userRoutes
);

app.get(
    "/",
    (req, res) => {

        res.send(
            "User Service Running"
        );

    }
);

app.listen(
    process.env.PORT,
    () => {

        console.log(
            `User Service running on port ${process.env.PORT}`
        );

    }
);
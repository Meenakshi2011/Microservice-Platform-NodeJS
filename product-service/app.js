const express =
    require("express");

const cors =
    require("cors");

const logger =
    require("../shared/middleware/logger");

require("dotenv").config();

const {
    connectDB
}
=
require("./config/db");

const errorHandler =
require(
 "../shared/error/errorHandler"
);

const productRoutes =
    require(
        "./routes/productRoutes"
    );

const app =
    express();

app.use(logger);

app.use(cors());

app.use(express.json());

connectDB();

app.use(
    "/api/products",
    productRoutes
);

app.get(
    "/",
    (req, res) => {

        res.send(
            "Product Service Running"
        );

    }
);

app.use(errorHandler);

app.listen(
    process.env.PORT,
    () => {

        console.log(
            `Product Service running on port ${process.env.PORT}`
        );

    }
);
const express =
    require("express");

const cors =
    require("cors");

const logger =
    require("../shared/middleware/logger");

const errorHandler =
require(
 "../shared/error/errorHandler"
);

require("dotenv").config();

const {
    connectDB
}
=
require("./config/db");

const orderRoutes =
    require("./routes/orderRoutes");

const app =
    express();

app.use(logger);

app.use(cors());

app.use(express.json());

connectDB();

app.use(
    "/api/orders",
    orderRoutes
);

app.get(
    "/",
    (req, res) => {

        res.send(
            "Order Service Running"
        );

    }
);

app.use(errorHandler);

app.listen(
    process.env.PORT,
    () => {

        console.log(
            `Order Service running on port ${process.env.PORT}`
        );

    }
);
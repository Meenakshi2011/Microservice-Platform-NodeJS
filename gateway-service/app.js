const express =
    require("express");

const cors =
    require("cors");

const logger =
    require("../shared/middleware/logger");

require("dotenv").config();

const gatewayRoutes =
    require(
        "./routes/gatewayRoutes"
    );

const app =
    express();

app.use(logger);

app.use(cors());

app.use(express.json());

app.use(
    "/api",
    gatewayRoutes
);

app.get(
    "/",
    (req, res) => {

        res.send(
            "Gateway Service Running"
        );

    }
);

app.listen(
    process.env.PORT,
    () => {

        console.log(
            `Gateway running on port ${process.env.PORT}`
        );

    }
);
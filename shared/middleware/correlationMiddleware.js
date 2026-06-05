const {
    v4: uuidv4
}
=
require("uuid");

const correlationMiddleware =
    (req, res, next) => {

        req.correlationId =
            uuidv4();

        console.log(
            `Request ID:
             ${req.correlationId}`
        );

        next();

    };

module.exports =
    correlationMiddleware;
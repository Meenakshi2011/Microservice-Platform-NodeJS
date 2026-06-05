const axios =
    require("axios");

const userClient =
    axios.create({

        baseURL:
            "http://localhost:3002"

    });

const productClient =
    axios.create({

        baseURL:
            "http://localhost:3003"

    });

module.exports = {

    userClient,

    productClient

};
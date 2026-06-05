const axios =
    require("axios");

require("dotenv").config();

const authClient =
    axios.create({

        baseURL:
            process.env.AUTH_SERVICE

    });

const userClient =
    axios.create({

        baseURL:
            process.env.USER_SERVICE

    });

module.exports = {

    authClient,

    userClient

};
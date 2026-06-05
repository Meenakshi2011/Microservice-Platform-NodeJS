const sql = require("mssql");
require("dotenv").config();

const config = {

    server: process.env.DB_SERVER,

    database: process.env.DB_DATABASE,

    user: process.env.DB_USER,

    password: process.env.DB_PASSWORD,

    options: {

        encrypt: false,

        trustServerCertificate: true
    }
};

async function connectDB() {

    try {

        await sql.connect(config);

        console.log(
            "Product Service Connected"
        );

    }
    catch (error) {

        console.error(error);

    }

}

module.exports = {

    sql,

    connectDB

};
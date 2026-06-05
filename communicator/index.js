const axios = require("axios");

class Communicator {

    constructor() {

        this.authServiceClient =
            axios.create({
                baseURL:
                    "http://localhost:3001"
            });

        this.userServiceClient =
            axios.create({
                baseURL:
                    "http://localhost:3002"
            });

    }

    async login(data) {

        const response =
            await this.authServiceClient.post(
                "/api/auth/login",
                data
            );

        return response.data;
    }

    async register(data) {

        const response =
            await this.authServiceClient.post(
                "/api/auth/register",
                data
            );

        return response.data;
    }

    async getUsers(token) {

        const response =
            await this.userServiceClient.get(
                "/api/users",
                {
                    headers: {
                        Authorization:
                            token
                    }
                }
            );

        return response.data;
    }

}

module.exports =
    new Communicator();
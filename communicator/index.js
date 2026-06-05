const axios = require("axios");
const services =
require(
 "../shared/registry/services"
);
class Communicator {

    constructor() {

        this.authServiceClient =
            axios.create({
                baseURL:
                    "services.AUTH_SERVICE"
            });

        this.userServiceClient =
            axios.create({
                baseURL:
                    "services.USER_SERVICE"
            });
        
        this.productServiceClient =
            axios.create({
                baseURL:
                    "services.PRODUCT_SERVICE"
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

    async getProducts(token) {

    const response =
        await this.productServiceClient.get(
            "/api/products",
            {
                headers: {
                    Authorization:
                        token
                }
            }
        );

    return response.data;
}
    async createProduct(data, token) {

    const response =
        await this.productServiceClient.post(
            "/api/products",
            data,
            {
                headers: {
                    Authorization:
                        token
                }
            }
        );

    return response.data;
}
    async updateProduct(id, data, token) {

    const response =
        await this.productServiceClient.put(
            `/api/products/${id}`,
            data,
            {
                headers: {
                    Authorization:
                        token
                }
            }
        );

    return response.data;
}

    async deleteProduct(id, token) {

    const response =
        await this.productServiceClient.delete(
            `/api/products/${id}`,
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
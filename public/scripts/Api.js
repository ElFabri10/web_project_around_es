class Api {
    baseUrl;
    headers;
    constructor(options) {
        this.baseUrl = options.baseUrl;
        this.headers = options.headers;
    }
    async getUserInfo() {
        const res = await fetch(`${this.baseUrl}/users/me`, {
            headers: this.headers
        });
        if (res.ok) {
            return await res.json();
        }
        throw new Error(`Error: ${res.status}`);
    }
    async getCards() {
        const res = await fetch(`${this.baseUrl}/cards/`, {
            headers: this.headers
        });
        if (res.ok) {
            return await res.json();
        }
        throw new Error(`Error: ${res.status}`);
    }
    async updateUserInfo(name, about) {
        const res = await fetch(`${this.baseUrl}/users/me`, {
            method: "PATCH",
            headers: {
                ...this.headers,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, about })
        });
        if (res.ok) {
            return await res.json();
        }
        throw new Error(`Error: ${res.status}`);
    }
    async addCard(name, link) {
        const res = await fetch(`${this.baseUrl}/cards/`, {
            method: "POST",
            headers: {
                ...this.headers,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, link })
        });
        if (res.ok) {
            return await res.json();
        }
        throw new Error(`Error: ${res.status}`);
    }
    async cambiarEstado(_id, isLiked) {
        const res = await fetch(`${this.baseUrl}/cards/${_id}/likes`, {
            method: isLiked ? "DELETE" : "PUT",
            headers: this.headers
        });
        if (res.ok) {
            return await res.json();
        }
        throw new Error(`Error: ${res.status}`);
    }
    async eliminarTarjeta(_id) {
        const res = await fetch(`${this.baseUrl}/cards/${_id}`, {
            method: "DELETE",
            headers: this.headers
        });
        if (res.ok) {
            return await res.json();
        }
        throw new Error(`Error: ${res.status}`);
    }
    async actualizarAvatar(avatar) {
        const res = await fetch(`${this.baseUrl}/users/me/avatar`, {
            method: "PATCH",
            headers: {
                ...this.headers,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ avatar })
        });
        if (res.ok) {
            return await res.json();
        }
        throw new Error(`Error: ${res.status}`);
    }
}
export const miApi = new Api({ baseUrl: "https://around-api.es.tripleten-services.com/v1",
    headers: {
        authorization: "80ffedef-89ef-4905-a13a-08f1f3abd61a"
    }
});
//# sourceMappingURL=Api.js.map
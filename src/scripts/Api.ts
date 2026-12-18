import type { CardFormData, CardData, UserFormData, UserData } from "../utils/Types.js";

interface ApiOptions {
    baseUrl: string;
    headers: Record<string, string>;
}

class Api{

    private baseUrl: string;
    private headers: Record<string, string>;

    constructor(options: ApiOptions){
        this.baseUrl = options.baseUrl;
        this.headers = options.headers;
    }

async getUserInfo(): Promise<UserData>{
        const res = await fetch (`${this.baseUrl}/users/me`, {
            headers: this.headers
            });
        
            if (res.ok){
            return await res.json();
    }   throw new Error(`Error: ${res.status}`);
    
}

async getCards(): Promise<CardData[]>{
        const res = await fetch (`${this.baseUrl}/cards/`, {
            headers: this.headers
            });

           if (res.ok){
            return await res.json();
    }   throw new Error(`Error: ${res.status}`);
}

async updateUserInfo(name: string, about: string): Promise<UserData> {
        const res = await fetch(`${this.baseUrl}/users/me`, {
            method: "PATCH",
            headers: {
                ...this.headers,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, about })
        });

     if (res.ok){
            return await res.json();
    }   throw new Error(`Error: ${res.status}`);
}

async addCard(name: string, link: string): Promise<CardData> {
        const res = await fetch(`${this.baseUrl}/cards/`, {
            method: "POST",
            headers: {
                ...this.headers,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, link })
        });
       if (res.ok){
            return await res.json();
    }   throw new Error(`Error: ${res.status}`);
}

async cambiarEstado(_id: string, isLiked: boolean): Promise<CardData> {
    
         const res = await fetch(`${this.baseUrl}/cards/${_id}/likes`, {
        method: isLiked ? "DELETE" : "PUT",
        headers: this.headers
    });
    if (res.ok){
            return await res.json();
    }   throw new Error(`Error: ${res.status}`);
   }

   async eliminarTarjeta(_id: string): Promise<{ message: string }> {
    
         const res = await fetch(`${this.baseUrl}/cards/${_id}`, {
        method: "DELETE",
        headers: this.headers
    });
   if (res.ok){
            return await res.json();
    }   throw new Error(`Error: ${res.status}`);
   }

   async actualizarAvatar(avatar: string): Promise<UserData>{
    
        const res = await fetch(`${this.baseUrl}/users/me/avatar`, {
        method: "PATCH",
        headers: {
            ...this.headers,
        "Content-Type": "application/json"
        },
        body: JSON.stringify({avatar})
    });
   if (res.ok){
            return await res.json();
    }   throw new Error(`Error: ${res.status}`);
    }
}


 export const miApi = new Api ({baseUrl: "https://around-api.es.tripleten-services.com/v1", 
    headers: {
     authorization:"80ffedef-89ef-4905-a13a-08f1f3abd61a"
    }
}); 



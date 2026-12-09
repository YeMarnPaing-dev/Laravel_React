import type { User, UserInput } from '../../types/User/User';

const API_URL = '/api/users';

async function request<T>(
    url: string,
    options?: RequestInit) : Promise<T> {

    const response = await fetch(url, { ... options, headers: { 'Accept': 'application/json', 'Content-Type': 'application/json', ...options?.headers, }, }); 
    const result = await response.json().catch(() => ({})); 
    if (!response.ok) { 
        const validationErrors = result.errors ? Object.values(result.errors).flat().join(', ') : ''; 
        throw new Error( validationErrors || result.message || 'Request failed' ); } 
        return result as T; 
    }

    export const getUsers = (): Promise<User[]> => {
        return request<User[]>(API_URL);
    }

    export const getUser = (id:number) : Promise<User> => {
        return request<User>(`${API_URL}/${id}`);
    }

    export const createUser = (date: UserInput
    ) => {
        return request<{message:string; data:User}>(
            API_URL,
            {
                method: 'POST',
                body: JSON.stringify(date),
            }
        )
    }

    export const updateUser = (id:number, data : UserInput)=> {
        return request<{message:string; date:User}>(
            `${API_URL}/${id}`,
            {
                method: 'PUT',
                body: JSON.stringify(data),
            }
        )
    }

    export const deleteUser = (id:number) => {
        return request<{message:string}>(
            `${API_URL}/${id}`,
            {
                method: 'DELETE',
            }
        )
    }
         
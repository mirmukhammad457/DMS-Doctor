export interface UserResponse {
    id: string;
    email: string;
    role: string;
    clinic: { id: string; name: string } | null;
    firstName: string;
    lastName: string;
}

export interface LoginDto {
    email: string;
    password: string;
}

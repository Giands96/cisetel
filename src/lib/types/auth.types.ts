export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginResponse {
    token: string;
    tipo: string;
    correo: string;
    rol: string;
}

export interface UsuarioActualResponse {
	id: number;
	nombre: string;
	apellido: string;
	email: string;
	rol: string;
}
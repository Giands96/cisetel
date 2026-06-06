import { apiRequest } from '../api/apiClient';
import type { LoginRequest, LoginResponse, UsuarioActualResponse  } from '$lib/types/auth.types';

export const authService = {
    login: async (credentials: LoginRequest): Promise<LoginResponse> => {
        return apiRequest<LoginResponse, LoginRequest>('/auth/login', {
            method: 'POST',
            body: credentials
        });
    },
    getCurrentUser: async (token: string): Promise<UsuarioActualResponse> => {
		return apiRequest<UsuarioActualResponse>('/auth/me', {
			method: 'GET',
			token
		});
	}

}
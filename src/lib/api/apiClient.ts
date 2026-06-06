import { PUBLIC_API_URL } from '$env/static/public';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

interface ApiRequestOptions<TBody> {
	method?: HttpMethod;
	body?: TBody;
	token?: string | null;
}
// TBody hace referencia al tipo de datos que se enviará en el cuerpo de la solicitud, un tipo de dato genérico que se puede especificar al llamar a la función apiRequest,
//  mientras que TResponse hace referencia al tipo de datos que se espera recibir como respuesta.
//  Esto permite que la función apiRequest sea flexible y pueda manejar diferentes tipos de solicitudes y respuestas según sea necesario.
export async function apiRequest<TResponse, TBody = unknown>(
	endpoint: string,
	options: ApiRequestOptions<TBody> = {}
): Promise<TResponse> {
	const { method = 'GET', body, token } = options;

	const response = await fetch(`${PUBLIC_API_URL}${endpoint}`, {
		method,
		headers: {
			'Content-Type': 'application/json',
			...(token ? { Authorization: `Bearer ${token}` } : {})
		},
		body: body ? JSON.stringify(body) : undefined
	});

	if (!response.ok) {
		throw new Error(`Error HTTP ${response.status}`);
	}

	return response.json() as Promise<TResponse>;
    // Retornar una respuesta json como Promesa del tipo TResponse

}
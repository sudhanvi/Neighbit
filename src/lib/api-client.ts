import { auth } from '@/lib/firebase/client';
import { logger } from './logger';

class ApiError extends Error {
  constructor(message: string, public status: number) {
    super(message);
    this.name = 'ApiError';
  }
}

const apiClient = {
  async get<T>(endpoint: string): Promise<T> {
    return request<T>(endpoint, { method: 'GET' });
  },
  async post<T, U>(endpoint: string, body: U): Promise<T> {
    return request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(body),
    });
  },
  async patch<T, U>(endpoint: string, body: U): Promise<T> {
    return request<T>(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(body),
    });
  },
};

async function request<T>(endpoint: string, options: RequestInit): Promise<T> {
  const headers = new Headers(options.headers);
  headers.set('Content-Type', 'application/json');

  const user = auth.currentUser;
  if (user) {
    try {
      const token = await user.getIdToken();
      headers.set('Authorization', `Bearer ${token}`);
    } catch (error) {
      logger.error('Failed to get auth token', { error });
      // Depending on the app's needs, you might want to force a logout here
    }
  }

  const response = await fetch(endpoint, { ...options, headers });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ error: 'An unknown error occurred' }));
    logger.error(`API request failed: ${response.status} ${response.statusText}`, { endpoint, status: response.status, errorData });
    throw new ApiError(errorData.error || 'API request failed', response.status);
  }

  // Handle responses that might not have a body (e.g., 204 No Content)
  const contentType = response.headers.get('content-type');
  if (contentType && contentType.indexOf('application/json') !== -1) {
    return response.json();
  }
  return undefined as T;
}


export default apiClient;

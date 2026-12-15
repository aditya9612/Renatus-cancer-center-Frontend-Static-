import { ENV } from '@/config/environment';
import type { ApiErrorPayload } from '@/services/api/types';

export class ApiClientError extends Error {
  readonly status: number;
  readonly code: string;
  readonly isNetworkError: boolean;

  constructor(
    message: string,
    options: { status?: number; code?: string; isNetworkError?: boolean } = {},
  ) {
    super(message);
    this.name = 'ApiClientError';
    this.status = options.status ?? 0;
    this.code = options.code ?? 'API_ERROR';
    this.isNetworkError = Boolean(options.isNetworkError);
  }
}

interface RequestOptions extends Omit<RequestInit, 'body'> {
  body?: unknown;
  timeoutMs?: number;
}

async function parseErrorMessage(response: Response): Promise<ApiErrorPayload> {
  try {
    const contentType = response.headers.get('content-type') ?? '';
    if (contentType.includes('application/json')) {
      return (await response.json()) as ApiErrorPayload;
    }
  } catch {
    // Fallback to generic HTTP status handling without exposing internals
  }
  return {};
}

export async function apiRequest<TResponse>(
  endpoint: string,
  options: RequestOptions = {},
): Promise<TResponse> {
  if (!ENV.apiBaseUrl || !endpoint) {
    throw new ApiClientError(
      'Online submission backend is not configured yet. Please reach reception directly on 9403319191.',
      { status: 503, code: 'BACKEND_NOT_CONFIGURED' },
    );
  }

  const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const url = `${ENV.apiBaseUrl}${normalizedEndpoint}`;
  const controller = new AbortController();
  const timeoutMs = options.timeoutMs ?? ENV.requestTimeoutMs;
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      ...options,
      method: options.method ?? 'GET',
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        ...options.headers,
      },
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    });

    if (!response.ok) {
      const errorData = await parseErrorMessage(response);
      const message =
        errorData.detail ||
        errorData.message ||
        'Unable to submit your request right now. Please call reception directly on 9403319191.';

      throw new ApiClientError(message, {
        status: response.status,
        code: errorData.code ?? `HTTP_${response.status}`,
      });
    }

    return (await response.json()) as TResponse;
  } catch (error) {
    if (error instanceof ApiClientError) {
      throw error;
    }

    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new ApiClientError(
        'The request timed out. Please try again or call reception on 9403319191.',
        { status: 408, code: 'TIMEOUT', isNetworkError: true },
      );
    }

    throw new ApiClientError(
      'Unable to reach the hospital scheduling service. Please call reception directly on 9403319191.',
      { status: 0, code: 'NETWORK_ERROR', isNetworkError: true },
    );
  } finally {
    window.clearTimeout(timeoutId);
  }
}

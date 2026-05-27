const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000'
const AUTH_TOKEN_STORAGE_KEY = 'siterate_auth_token'

type JsonObject = Record<string, unknown>
type ApiRequestBody = FormData | URLSearchParams | JsonObject | null

interface ApiFetchOptions extends Omit<RequestInit, 'body'> {
  body?: ApiRequestBody
}

export class ApiError extends Error {
  status: number
  data: unknown

  constructor(status: number, message: string, data: unknown) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.data = data
  }
}

const getStorage = () => {
  if (typeof window === 'undefined') {
    return null
  }

  return window.localStorage
}

export const getStoredAuthToken = () => getStorage()?.getItem(AUTH_TOKEN_STORAGE_KEY) ?? null

export const setStoredAuthToken = (token: string | null) => {
  const storage = getStorage()

  if (!storage) {
    return
  }

  if (token) {
    storage.setItem(AUTH_TOKEN_STORAGE_KEY, token)
    return
  }

  storage.removeItem(AUTH_TOKEN_STORAGE_KEY)
}

const buildApiUrl = (path: string) => {
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path
  }

  return `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

const prepareBody = (body: ApiRequestBody, headers: Headers) => {
  if (!body) {
    return undefined
  }

  if (body instanceof FormData || body instanceof URLSearchParams) {
    return body
  }

  if (!headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  return JSON.stringify(body)
}

const parseResponse = async (response: Response) => {
  if (response.status === 204) {
    return null
  }

  const text = await response.text()

  if (!text) {
    return null
  }

  try {
    return JSON.parse(text)
  } catch {
    return text
  }
}

const getErrorMessage = (data: unknown, fallback: string) => {
  if (typeof data === 'string' && data) {
    return data
  }

  if (typeof data === 'object' && data !== null) {
    const maybeMessage = 'message' in data ? data.message : null
    const maybeDetail = 'detail' in data ? data.detail : null

    if (typeof maybeMessage === 'string') {
      return maybeMessage
    }

    if (typeof maybeDetail === 'string') {
      return maybeDetail
    }
  }

  return fallback
}

export const getApiErrorMessage = (error: unknown, fallback = 'Произошла ошибка') => {
  if (error instanceof ApiError) {
    return error.message
  }

  if (error instanceof Error) {
    return error.message
  }

  return fallback
}

export const apiFetch = async <ResponseData>(
  path: string,
  options: ApiFetchOptions = {},
): Promise<ResponseData> => {
  const headers = new Headers(options.headers)
  const token = getStoredAuthToken()

  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`)
  }

  const response = await fetch(buildApiUrl(path), {
    ...options,
    headers,
    credentials: options.credentials ?? 'include',
    body: prepareBody(options.body ?? null, headers),
  })

  const data = await parseResponse(response)

  if (!response.ok) {
    throw new ApiError(
      response.status,
      getErrorMessage(data, `Ошибка запроса: ${response.status}`),
      data,
    )
  }

  return data as ResponseData
}

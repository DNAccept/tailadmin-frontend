import axios from 'axios'

// The root URL of your Laravel backend
const API_URL = 'http://localhost:8000'

/**
 * Create a single, configured Axios instance to be used throughout the application.
 */
const apiClient = axios.create({
  baseURL: API_URL,
  withCredentials: true, // This is crucial for Laravel Sanctum
  withXSRFToken: true,
  headers: {
    'X-Requested-With': 'XMLHttpRequest',
  },
  // Tell Axios the name of the CSRF cookie and header Laravel uses
  xsrfCookieName: 'XSRF-TOKEN',
  xsrfHeaderName: 'X-XSRF-TOKEN',
})

// --- Authentication Functions ---

/**
 * Fetches the CSRF cookie from Sanctum. This must be called before
 * making any state-changing requests (login, register, logout).
 */
export const getCsrfCookie = () => apiClient.get('/sanctum/csrf-cookie')

interface LoginCredentials {
  email: string
  password: string
  remember?: boolean
}

/**
 * Sends a login request.
 * The endpoint is '/login' because it's in routes/web.php.
 */
export const login = (data: LoginCredentials) => apiClient.post('/login', data, {
  headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
})

interface RegisterCredentials {
  name: string
  email: string
  password: string
  password_confirmation: string
}

/**
 * Sends a registration request.
 * The endpoint is '/register' because it's in routes/web.php.
 */
export const register = (data: RegisterCredentials) => apiClient.post('/register', data, {
  headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
})

interface ForgotPasswordCredentials {
  email: string
}

/**
 * Sends a forgot password request.
 */
export const forgotPassword = (data: ForgotPasswordCredentials) => apiClient.post('/forgot-password', data)

interface ResetPasswordCredentials {
  token: string
  email: string
  password: string
  password_confirmation: string
}

/**
 * Sends a password reset request.
 */
export const resetPassword = (data: ResetPasswordCredentials) => apiClient.post('/reset-password', data)

/**
 * Sends a logout request.
 * The endpoint is '/logout' and it's protected by the 'auth' middleware.
 */
export const logout = () => apiClient.post('/logout')

// --- Protected API Functions ---

/**
 * Fetches the currently authenticated user.
 * The endpoint is '/api/user' because it's in routes/api.php.
 */
export const getAuthenticatedUser = () => apiClient.get('/api/user')

export const getUsers = () => apiClient.get('/api/users');

export default apiClient

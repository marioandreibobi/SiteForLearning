import { apiPost, apiGet, apiPut } from '@/lib/api';
import type { LoginResponse, AuthTokens, User } from '@/types';

const authService = {
  login(email: string, password: string) {
    return apiPost<LoginResponse>('/auth/login', { email, password });
  },

  register(data: { email: string; password: string; firstName: string; lastName: string }) {
    return apiPost('/auth/register', data);
  },

  refreshToken(token: string) {
    return apiPost<AuthTokens>('/auth/refresh', { refreshToken: token });
  },

  getMe() {
    return apiGet<User>('/auth/me');
  },

  logout() {
    return apiPost('/auth/logout', {});
  },

  updateProfile(data: { firstName: string; lastName: string }) {
    return apiPut<User>('/auth/profile', data);
  },
};

export default authService;

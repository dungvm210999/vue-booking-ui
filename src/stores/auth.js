import { defineStore } from 'pinia';
import { ref } from 'vue';
import apiClient from '@/services/api';

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null);
  const token = ref(localStorage.getItem('authToken') || null);
  const isAuthenticated = ref(!!token.value);

  async function login(credentials) {
    try {
      const response = await apiClient.post('/auth/login', credentials);
      const newToken = response.data.token; // API trả về { "token": "..." }
      
      localStorage.setItem('authToken', newToken);
      token.value = newToken;
      isAuthenticated.value = true;
      
      // Có thể gọi thêm API /auth/me để lấy thông tin user
      // const userResponse = await apiClient.get('/auth/me');
      // user.value = userResponse.data;

      return true;
    } catch (error) {
      console.error("Login failed:", error);
      logout();
      return false;
    }
  }

  function logout() {
    localStorage.removeItem('authToken');
    token.value = null;
    user.value = null;
    isAuthenticated.value = false;
  }

  return { user, token, isAuthenticated, login, logout };
});

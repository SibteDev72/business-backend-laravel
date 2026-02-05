import axios from 'axios';
import type { AuthResponse, Blog, Category, PaginatedResponse, ApiResponse, Project, Tag } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 responses
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth
export const authAPI = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/admin/login', { email, password });
    return response.data;
  },
  
  logout: async (): Promise<void> => {
    await api.post('/admin/logout');
  },
  
  me: async () => {
    const response = await api.get('/admin/me');
    return response.data;
  },
};

// Blogs
export const blogsAPI = {
  getAll: async (params?: { page?: number; status?: string; search?: string }) => {
    const response = await api.get<PaginatedResponse<Blog>>('/blogs', { params });
    return response.data;
  },
  
  getOne: async (id: number) => {
    const response = await api.get<ApiResponse<Blog>>(`/blogs/${id}`);
    return response.data;
  },
  
  create: async (data: Partial<Blog>) => {
    const response = await api.post<ApiResponse<Blog>>('/admin/blogs', data);
    return response.data;
  },
  
  update: async (id: number, data: Partial<Blog>) => {
    const response = await api.put<ApiResponse<Blog>>(`/admin/blogs/${id}`, data);
    return response.data;
  },
  
  delete: async (id: number) => {
    const response = await api.delete<ApiResponse<void>>(`/admin/blogs/${id}`);
    return response.data;
  },
  
  uploadImage: async (file: File) => {
    const formData = new FormData();
    formData.append('image', file);
    const response = await api.post('/admin/blogs/upload-image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  uploadVideo: async (file: File) => {
    const formData = new FormData();
    formData.append('video', file);
    const response = await api.post('/admin/blogs/upload-video', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  uploadFeaturedImage: async (file: File) => {
    const formData = new FormData();
    formData.append('featured_image', file);
    const response = await api.post('/admin/blogs/upload-featured-image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },
};

// Categories
export const categoriesAPI = {
  getAll: async () => {
    const response = await api.get<ApiResponse<Category[]>>('/categories');
    return response.data;
  },
  
  create: async (data: Partial<Category>) => {
    const response = await api.post<ApiResponse<Category>>('/admin/categories', data);
    return response.data;
  },
  
  update: async (id: number, data: Partial<Category>) => {
    const response = await api.put<ApiResponse<Category>>(`/admin/categories/${id}`, data);
    return response.data;
  },
  
  delete: async (id: number) => {
    const response = await api.delete<ApiResponse<void>>(`/admin/categories/${id}`);
    return response.data;
  },
};

// Tags
export const tagsAPI = {
  getAll: async () => {
    const response = await api.get<ApiResponse<Tag[]>>('/tags');
    return response.data;
  },

  create: async (data: Partial<Tag>) => {
    const response = await api.post<ApiResponse<Tag>>('/admin/tags', data);
    return response.data;
  },

  update: async (id: number, data: Partial<Tag>) => {
    const response = await api.put<ApiResponse<Tag>>(`/admin/tags/${id}`, data);
    return response.data;
  },

  delete: async (id: number) => {
    const response = await api.delete<ApiResponse<void>>(`/admin/tags/${id}`);
    return response.data;
  },
};

// Projects
export const projectsAPI = {
  getAll: async () => {
    const response = await api.get<ApiResponse<Project[]>>('/projects');
    return response.data;
  },

  getOne: async (id: number) => {
    const response = await api.get<ApiResponse<Project>>(`/projects/${id}`);
    return response.data;
  },

  create: async (data: Partial<Project>) => {
    const response = await api.post<ApiResponse<Project>>('/admin/projects', data);
    return response.data;
  },

  update: async (id: number, data: Partial<Project>) => {
    const response = await api.put<ApiResponse<Project>>(`/admin/projects/${id}`, data);
    return response.data;
  },

  delete: async (id: number) => {
    const response = await api.delete<ApiResponse<void>>(`/admin/projects/${id}`);
    return response.data;
  },

  uploadImage: async (file: File) => {
    const formData = new FormData();
    formData.append('image', file);
    const response = await api.post('/admin/projects/upload-image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },
};

export default api;

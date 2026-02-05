import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

export type IndustryProject = {
  id?: number;
  name: string;
  featured_image?: string;
  additional_images?: string[];
  additional_videos?: string[];
  features: string[];
  outcomes: string[];
  tech?: string[];
  accuracy?: string;
  order?: number;
}

export type IndustrySolution = {
  id?: number;
  title: string;
  description: string;
  tags: string[];
  projects: IndustryProject[];
  created_at?: string;
  updated_at?: string;
}

export const industrySolutionService = {
  getAll: async () => {
    const response = await axios.get(`${API_BASE_URL}/industry-solutions`);
    return response.data.data;
  },

  getById: async (id: number) => {
    const response = await axios.get(`${API_BASE_URL}/industry-solutions/${id}`);
    return response.data.data;
  },

  create: async (data: IndustrySolution) => {
    const token = localStorage.getItem('token');
    const response = await axios.post(`${API_BASE_URL}/admin/industry-solutions`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data.data;
  },

  update: async (id: number, data: Partial<IndustrySolution>) => {
    const token = localStorage.getItem('token');
    const response = await axios.put(`${API_BASE_URL}/admin/industry-solutions/${id}`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data.data;
  },

  delete: async (id: number) => {
    const token = localStorage.getItem('token');
    const response = await axios.delete(`${API_BASE_URL}/admin/industry-solutions/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  },

  uploadFeaturedImage: async (file: File) => {
    const token = localStorage.getItem('token');
    const formData = new FormData();
    formData.append('image', file);

    const response = await axios.post(`${API_BASE_URL}/admin/industry-solutions/upload-featured-image`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  uploadImage: async (file: File) => {
    const token = localStorage.getItem('token');
    const formData = new FormData();
    formData.append('image', file);

    const response = await axios.post(`${API_BASE_URL}/admin/industry-solutions/upload-image`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  uploadVideo: async (file: File) => {
    const token = localStorage.getItem('token');
    const formData = new FormData();
    formData.append('video', file);

    const response = await axios.post(`${API_BASE_URL}/admin/industry-solutions/upload-video`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};

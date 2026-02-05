import type { ReactNode } from "react";

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface AuthResponse {
  status: string;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

export interface Blog {
  additional_videos: any;
  additional_images: any;
  id: number;
  title: string;
  slug: string;
  excerpt?: string;
  content: string;
  featured_image?: string;
  author_id: number;
  category_id?: number;
  status: 'draft' | 'published';
  published_at?: string;
  view_count: number;
  meta_title?: string;
  meta_description?: string;
  created_at: string;
  updated_at: string;
  author?: User;
  category?: Category;
  tags?: Tag[];
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
  created_at: string;
  updated_at: string;
  blogs_count?: number;
}

export interface Tag {
  slug: ReactNode;
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
}

export interface PaginatedResponse<T> {
  status: string;
  data: {
    current_page: number;
    data: T[];
    first_page_url: string;
    from: number | null;
    last_page: number;
    last_page_url: string;
    links: Array<{
      url: string | null;
      label: string;
      active: boolean;
    }>;
    next_page_url: string | null;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number | null;
    total: number;
  };
}

export interface ApiResponse<T> {
  status: string;
  message?: string;
  data?: T;
}

export interface Project {
  id: number;
  name: string;
  description: string;
  stars: number;
  tags: string[];
  image: string;
  html_url: string;
  created_at: string;
  order?: number;
  niche?: string;
  forks?: number;
  features?: string[];
  tech_stack?: string[];
  screenshots?: {
    title: string;
    image: string;
  }[];
}

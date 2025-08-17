export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  created_at: string
  updated_at: string
}

export interface Project {
  id: string
  title: string
  slug: string
  description?: string
  content?: string
  main_image_url?: string
  gallery_images?: string[]
  category_id?: string
  category?: Category
  client_name?: string
  project_date?: string
  project_url?: string
  technologies?: string[]
  is_featured: boolean
  is_published: boolean
  sort_order: number
  created_at: string
  updated_at: string
}

export interface ContactMessage {
  id: string
  name: string
  email: string
  subject?: string
  message: string
  is_read: boolean
  created_at: string
}

export interface UserProfile {
  id: string
  username: string
  email: string
  display_name?: string
  avatar_url?: string
  title?: string
  bio?: string
  phone?: string
  location?: string
  created_at: string
  updated_at: string
}

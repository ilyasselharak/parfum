const API_BASE = process.env.NEXT_PUBLIC_API_URL || "";
const BASE_URL = API_BASE ? API_BASE.replace(/\/api$/, "") : "";

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data: T;
}

export interface PaginatedResponse<T = unknown> {
  success: boolean;
  message: string;
  data: {
    products?: T;
    brands?: T;
    orders?: T;
    users?: T;
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
      hasMore: boolean;
    };
  };
}

async function fetchAPI<T = unknown>(path: string, options?: RequestInit): Promise<ApiResponse<T>> {
  const url = `${BASE_URL}/api${path}`;
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json", ...(options?.headers || {}) },
    ...options,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || `HTTP ${res.status}`);
  }

  return data;
}

function authHeaders(token: string): Record<string, string> {
  return { Authorization: `Bearer ${token}` };
}

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("auth_token");
}

// Auth
export const login = (email: string, password: string) =>
  fetchAPI<{ success: boolean; message: string; data: { token: string; user: any } }>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

export const register = (data: { email: string; password: string; name: string; phone?: string }) =>
  fetchAPI("/auth/register", { method: "POST", body: JSON.stringify(data) });

export const getMe = (token: string) =>
  fetchAPI("/auth/me", { headers: authHeaders(token) });

export const changePassword = (data: { currentPassword: string; newPassword: string }) => {
  const token = getToken();
  return fetchAPI("/auth/change-password", {
    method: "POST",
    body: JSON.stringify(data),
    headers: authHeaders(token!),
  });
};

// Products
export const getProducts = (params?: Record<string, string | number | undefined>) => {
  const query = new URLSearchParams();
  if (params) {
    for (const [key, val] of Object.entries(params)) {
      if (val !== undefined && val !== "") query.set(key, String(val));
    }
  }
  return fetchAPI(`/products?${query.toString()}`);
};

export const getProduct = (slug: string) => fetchAPI(`/products/${slug}`);

export const createProduct = (data: any, token: string) =>
  fetchAPI("/products", {
    method: "POST",
    body: JSON.stringify(data),
    headers: authHeaders(token),
  });

export const updateProduct = (id: string, data: any, token: string) =>
  fetchAPI(`/products/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
    headers: authHeaders(token),
  });

export const deleteProduct = (id: string, token: string) =>
  fetchAPI(`/products/${id}`, { method: "DELETE", headers: authHeaders(token) });

// Brands
export const getBrands = (params?: Record<string, string | number | undefined>) => {
  const query = new URLSearchParams();
  if (params) {
    for (const [key, val] of Object.entries(params)) {
      if (val !== undefined && val !== "") query.set(key, String(val));
    }
  }
  return fetchAPI(`/brands?${query.toString()}`);
};

export const getBrand = (slug: string) => fetchAPI(`/brands/${slug}`);

export const createBrand = (data: any, token: string) =>
  fetchAPI("/brands", { method: "POST", body: JSON.stringify(data), headers: authHeaders(token) });

export const updateBrand = (id: string, data: any, token: string) =>
  fetchAPI(`/brands/${id}`, { method: "PATCH", body: JSON.stringify(data), headers: authHeaders(token) });

export const deleteBrand = (id: string, token: string) =>
  fetchAPI(`/brands/${id}`, { method: "DELETE", headers: authHeaders(token) });

// Categories
export const getCategories = () => fetchAPI("/categories");

export const getCategory = (slug: string) => fetchAPI(`/categories/${slug}`);

export const createCategory = (data: any, token: string) =>
  fetchAPI("/categories", { method: "POST", body: JSON.stringify(data), headers: authHeaders(token) });

export const updateCategory = (id: string, data: any, token: string) =>
  fetchAPI(`/categories/${id}`, { method: "PATCH", body: JSON.stringify(data), headers: authHeaders(token) });

export const deleteCategory = (id: string, token: string) =>
  fetchAPI(`/categories/${id}`, { method: "DELETE", headers: authHeaders(token) });

// Orders
export const getOrders = (token: string, params?: Record<string, string | number | undefined>) => {
  const query = new URLSearchParams();
  if (params) {
    for (const [key, val] of Object.entries(params)) {
      if (val !== undefined && val !== "") query.set(key, String(val));
    }
  }
  return fetchAPI(`/orders?${query.toString()}`, { headers: authHeaders(token) });
};

export const getOrder = (id: string, token: string) =>
  fetchAPI(`/orders/${id}`, { headers: authHeaders(token) });

export const createOrder = (data: any) =>
  fetchAPI("/orders", { method: "POST", body: JSON.stringify(data) });

export const updateOrderStatus = (id: string, data: { status: string; note?: string }, token: string) =>
  fetchAPI(`/orders/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
    headers: authHeaders(token),
  });

export const deleteOrder = (id: string, token: string) =>
  fetchAPI(`/orders/${id}`, { method: "DELETE", headers: authHeaders(token) });

// Users
export const getUsers = (token: string, params?: Record<string, string | number | undefined>) => {
  const query = new URLSearchParams();
  if (params) {
    for (const [key, val] of Object.entries(params)) {
      if (val !== undefined && val !== "") query.set(key, String(val));
    }
  }
  return fetchAPI(`/users?${query.toString()}`, { headers: authHeaders(token) });
};

export const getUser = (id: string, token: string) =>
  fetchAPI(`/users/${id}`, { headers: authHeaders(token) });

// Collections
export const getCollections = () => fetchAPI("/collections");
export const getCollection = (slug: string) => fetchAPI(`/collections/${slug}`);

export const createCollection = (data: any, token: string) =>
  fetchAPI("/collections", { method: "POST", body: JSON.stringify(data), headers: authHeaders(token) });

export const updateCollection = (id: string, data: any, token: string) =>
  fetchAPI(`/collections/${id}`, { method: "PATCH", body: JSON.stringify(data), headers: authHeaders(token) });

export const deleteCollection = (id: string, token: string) =>
  fetchAPI(`/collections/${id}`, { method: "DELETE", headers: authHeaders(token) });

// Coupons
export const getCoupons = () => fetchAPI("/coupons");
export const verifyCoupon = (code: string) =>
  fetchAPI("/coupons/verify", { method: "POST", body: JSON.stringify({ code }) });

// Notes
export const getNotes = () => fetchAPI("/notes");

// Dashboard
export const getDashboard = (token: string) => fetchAPI("/admin/dashboard", { headers: authHeaders(token) });

// Media
export const uploadFile = async (file: File, token: string) => {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${BASE_URL}/api/upload`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Upload failed");
  return data;
};

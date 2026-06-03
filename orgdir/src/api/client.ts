const BASE = process.env.REACT_APP_API_URL || '/api';

async function request<T>(path: string, opts?: RequestInit): Promise<T> {
  const token = localStorage.getItem('admin_token');
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${BASE}${path}`, { ...opts, headers: { ...headers, ...(opts?.headers || {}) } });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error || 'Request failed');
  }
  return res.json();
}

export const api = {
  // Organizations
  getOrganizations: (params?: Record<string, string>) => {
    const qs = params ? '?' + new URLSearchParams(params).toString() : '';
    return request<{ total: number; page: number; limit: number; data: any[] }>(`/organizations${qs}`);
  },
  getFeatured: (country?: string) => request<any[]>(`/organizations/featured${country ? `?country=${country}` : ''}`),
  getLocations: (country?: string) => request<string[]>(`/organizations/locations${country ? `?country=${country}` : ''}`),
  getOrganization: (id: string | number) => request<any>(`/organizations/${id}`),
  createOrganization: (data: any) => request<any>('/organizations', { method: 'POST', body: JSON.stringify(data) }),
  updateOrganization: (id: string | number, data: any) => request<any>(`/organizations/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  toggleVerify: (id: string | number) => request<any>(`/organizations/${id}/verify`, { method: 'PATCH' }),
  toggleFeature: (id: string | number) => request<any>(`/organizations/${id}/feature`, { method: 'PATCH' }),
  deleteOrganization: (id: string | number) => request<any>(`/organizations/${id}`, { method: 'DELETE' }),

  // Categories
  getCategories: () => request<any[]>('/categories'),
  getCategory: (id: string) => request<any>(`/categories/${id}`),

  // Locations
  getCountries: () => request<any[]>('/locations/countries'),
  getRegions: (countryCode: string) => request<any[]>(`/locations/regions/${countryCode}`),
  getCities: (countryCode: string, region?: string) => request<any[]>(`/locations/cities/${countryCode}${region ? `?region=${region}` : ''}`),
  getLocationStats: () => request<any>('/locations/stats'),

  // Reviews
  getReviews: (orgId: string | number) => request<any[]>(`/reviews/${orgId}`),
  submitReview: (orgId: string | number, data: { author_name: string; rating: number; body: string }) =>
    request<any>(`/reviews/${orgId}`, { method: 'POST', body: JSON.stringify(data) }),
  deleteReview: (id: number) => request<any>(`/reviews/${id}`, { method: 'DELETE' }),

  // Auth
  login: (username: string, password: string) =>
    request<{ token: string; username: string }>('/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) }),

  // Stats
  getStats: () => request<any>('/stats'),

  // AI
  getAiStatus: () => request<any>('/ai/status'),
  enrichOrg: (id: string | number) => request<any>(`/ai/enrich/${id}`, { method: 'POST' }),
  enrichBatch: (limit?: number) => request<any>('/ai/enrich-batch', { method: 'POST', body: JSON.stringify({ limit: limit || 5 }) }),
  discoverOrgs: (country_code: string, category: string, count?: number) =>
    request<any>('/ai/discover', { method: 'POST', body: JSON.stringify({ country_code, category, count: count || 5 }) }),
  getQueue: () => request<any[]>('/ai/queue'),
  addToQueue: (data: any) => request<any>('/ai/queue', { method: 'POST', body: JSON.stringify(data) }),
  processQueue: (limit?: number) => request<any>('/ai/process-queue', { method: 'POST', body: JSON.stringify({ limit: limit || 3 }) }),
};

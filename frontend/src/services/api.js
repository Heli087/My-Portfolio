<<<<<<< HEAD
import { portfolioFallback } from '../data/portfolioFallback';

const DEFAULT_PROD_API_BASE = 'https://my-portfolio-qknj.onrender.com';
const API_BASE = (
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.PROD ? DEFAULT_PROD_API_BASE : '')
).replace(/\/+$/, '');
=======
const API_BASE = import.meta.env.VITE_API_BASE_URL || "https://my-portfolio-qknj.onrender.com";
>>>>>>> 28d53404d304488b5d2f99f0ce9744e62d6fc41b

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  if (response.status === 204) {
    return null;
  }

  let data = null;
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    data = await response.json();
  } else {
    const text = await response.text();
    data = text ? { detail: text } : null;
  }

  if (!response.ok) {
    const message =
      (Array.isArray(data?.detail) ? data.detail.map((d) => d.msg).join(', ') : data?.detail) ||
      `Request failed (${response.status})`;
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  return data;
}

export const publicApi = {
  getPortfolio: async () => {
    try {
      const data = await request('/api/public/portfolio');
      if (data && data.profile) {
        return data;
      }
    } catch {
      // Fall back to bundled static data when the FastAPI backend is not hosted (e.g. static Vercel deploy).
    }
    return portfolioFallback;
  },
  submitContact: (payload) =>
    request('/api/public/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};

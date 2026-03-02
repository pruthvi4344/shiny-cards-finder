const API_BASE = "http://localhost:8080";

export interface CreditCard {
  id?: string;
  name: string;
  bank?: string;
  type?: string;
  annualFee?: number;
  interestRate?: number;
  cashbackRate?: number;
  rewardPoints?: number;
  benefits?: string[];
  description?: string;
  [key: string]: unknown;
}

export interface SpellCheckResult {
  original: string;
  suggestions: string[];
  corrected?: string;
}

async function fetchApi<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`);
  if (!res.ok) {
    throw new Error(`API Error: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export const api = {
  getAllCards: () => fetchApi<CreditCard[]>("/cards"),
  getRecommendations: (type: string) => fetchApi<CreditCard[]>(`/recommend?type=${encodeURIComponent(type)}`),
  searchCards: (keyword: string) => fetchApi<CreditCard[]>(`/search?keyword=${encodeURIComponent(keyword)}`),
  spellCheck: (word: string) => fetchApi<SpellCheckResult>(`/spellcheck?word=${encodeURIComponent(word)}`),
};

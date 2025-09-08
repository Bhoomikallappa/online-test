import axios from 'axios';
const API = axios.create({ baseURL: 'http://127.0.0.1:8000/api/', headers:{'Content-Type':'application/json'} });
API.interceptors.request.use(cfg=>{ const t=localStorage.getItem('access'); if(t) cfg.headers.Authorization='Bearer '+t; return cfg; });
export function saveTokens({access,refresh}){ if(access) localStorage.setItem('access',access); if(refresh) localStorage.setItem('refresh',refresh); }
export function clearTokens(){ localStorage.removeItem('access'); localStorage.removeItem('refresh'); }
export default API;

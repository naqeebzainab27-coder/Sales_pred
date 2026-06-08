import axios from 'axios'

const api = axios.create({ baseURL: '/api' })

export const fetchKPIs = () => api.get('/dashboard/kpis').then(r => r.data)
export const fetchSalesSummary = () => api.get('/sales/summary').then(r => r.data)
export const fetchMonthlyTrend = () => api.get('/sales/monthly-trend').then(r => r.data)
export const fetchSalesByRegion = () => api.get('/sales/by-region').then(r => r.data)
export const fetchSalesByCategory = () => api.get('/sales/by-category').then(r => r.data)
export const fetchTopProducts = (limit=5) => api.get(`/sales/top-products?limit=${limit}`).then(r => r.data)
export const fetchForecast = (periods=30) => api.get(`/sales/forecast?periods=${periods}`).then(r => r.data)
export const fetchCustomerSegments = () => api.get('/customers/segments').then(r => r.data)
export const fetchChurnRisk = (threshold=0.5) => api.get(`/customers/churn-risk?threshold=${threshold}`).then(r => r.data)
export const fetchExecutiveSummary = () => api.get('/reports/executive-summary').then(r => r.data)

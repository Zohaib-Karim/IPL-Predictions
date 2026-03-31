import axios from 'axios';

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000',
  timeout: 10000,
});

export const fetchTeams = async () => (await api.get('/teams')).data;
export const fetchVenues = async () => (await api.get('/venues')).data;
export const fetchTeamStats = async () => (await api.get('/stats/teams')).data;
export const fetchTeamDashboard = async (team) => (await api.get(`/stats/team/${encodeURIComponent(team)}`)).data;
export const fetchH2H = async (team1, team2) =>
  (await api.get('/stats/h2h', { params: { team1, team2 } })).data;
export const fetchSeason = async (year) => (await api.get(`/stats/season/${year}`)).data;
export const predictMatch = async (params) => (await api.get('/predict', { params })).data;

export default api;

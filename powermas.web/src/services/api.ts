import axios from 'axios';

// Puerto por defecto de la API en desarrollo
const API_URL = 'http://localhost:5112/api';

export const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});
import { api } from './api';
import type { Beneficiario } from '../models/Beneficiario';

export const beneficiarioService = {
    getAll: async () => {
        const { data } = await api.get<Beneficiario[]>('/Beneficiario');
        return data;
    },
    getById: async (id: number) => {
        const { data } = await api.get<Beneficiario>(`/Beneficiario/${id}`);
        return data;
    },
    create: async (obj: Beneficiario) => {
        const { data } = await api.post('/Beneficiario', obj);
        return data;
    },
    update: async (id: number, obj: Beneficiario) => {
        const { data } = await api.put(`/Beneficiario/${id}`, obj);
        return data;
    },
    delete: async (id: number) => {
        const { data } = await api.delete(`/Beneficiario/${id}`);
        return data;
    }
};
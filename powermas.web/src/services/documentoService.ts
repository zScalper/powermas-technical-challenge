import { api } from './api';
import type { DocumentoIdentidad } from '../models/DocumentoIdentidad';

export const documentoService = {
    getAll: async () => {
        const { data } = await api.get<DocumentoIdentidad[]>('/DocumentoIdentidad');
        return data;
    }
};
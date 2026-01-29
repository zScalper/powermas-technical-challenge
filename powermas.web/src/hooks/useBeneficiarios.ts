import { useState, useEffect, useCallback } from 'react';
import Swal from 'sweetalert2';
import { beneficiarioService } from '../services/beneficiarioService';
import { documentoService } from '../services/documentoService';
import type { Beneficiario } from '../models/Beneficiario'; // Ajusta si tus imports cambiaron
import type { DocumentoIdentidad as DocType } from '../models/DocumentoIdentidad'; // Alias para evitar conflicto de nombres si es necesario

export const useBeneficiarios = () => {
    const [beneficiarios, setBeneficiarios] = useState<Beneficiario[]>([]);
    const [documentos, setDocumentos] = useState<DocType[]>([]);
    const [loading, setLoading] = useState(true);

    // useCallback memoriza la función para que no se recree en cada render
    const fetchData = useCallback(async () => {
        try {
            setLoading(true);
            // Se utiliza Promise.all para hacer las dos peticiones al mismo tiempo
            // en lugar de esperar una y luego la otra. ¡Mucho más rápido!
            const [beneficiariosData, documentosData] = await Promise.all([
                beneficiarioService.getAll(),
                documentoService.getAll()
            ]);

            setBeneficiarios(beneficiariosData);
            setDocumentos(documentosData);
        } catch (error) {
            console.error(error);
            Swal.fire('Error', 'No se pudo cargar la información', 'error');
        } finally {
            setLoading(false);
        }
    }, []);

    // Cargar datos al montar el componente
    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const eliminarBeneficiario = async (id: number) => {
        // Confirmación bonita con SweetAlert
        const result = await Swal.fire({
            title: '¿Estás seguro?',
            text: "No podrás revertir esta acción",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#2563eb', // Tu color accent
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar'
        });

        if (result.isConfirmed) {
            try {
                await beneficiarioService.delete(id);
                Swal.fire('¡Eliminado!', 'El beneficiario ha sido eliminado.', 'success');
                fetchData(); // Recargamos la lista automáticamente
            } catch (error) {
                console.error(error);
                Swal.fire('Error', 'No se pudo eliminar el registro', 'error');
            }
        }
    };

    return {
        beneficiarios,
        documentos,
        loading,
        refetch: fetchData, // Se expone la función para recargar manualmente si hace falta
        eliminarBeneficiario
    };
};
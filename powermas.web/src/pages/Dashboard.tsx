/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState } from 'react';
import { useBeneficiarios } from '../hooks/useBeneficiarios';
import { BeneficiarioForm } from '../components/BeneficiarioForm';
import { Button } from '../components/Button';
import type { Beneficiario } from '../models/Beneficiario'; // Ajusta ruta
import { beneficiarioService } from '../services/beneficiarioService';
import Swal from 'sweetalert2';
import { Pencil, Trash2, Plus, User } from 'lucide-react'; // Iconos bonitos

export const Dashboard = () => {
    const { beneficiarios, documentos, loading, refetch, eliminarBeneficiario } = useBeneficiarios();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingBeneficiario, setEditingBeneficiario] = useState<Beneficiario | null>(null);

    const handleNew = () => {
        setEditingBeneficiario(null);
        setIsModalOpen(true);
    };

    const handleEdit = (b: Beneficiario) => {
        setEditingBeneficiario(b);
        setIsModalOpen(true);
    };

    const handleClose = () => {
        setIsModalOpen(false);
        setEditingBeneficiario(null);
    };

    const handleSubmitForm = async (data: Beneficiario) => {
        try {
            if (editingBeneficiario && editingBeneficiario.id) {
                // Modo Edición
                await beneficiarioService.update(editingBeneficiario.id, data);
                Swal.fire('Actualizado', 'Registro actualizado correctamente', 'success');
            } else {
                // Modo Creación
                await beneficiarioService.create(data);
                Swal.fire('Creado', 'Registro creado correctamente', 'success');
            }
            refetch(); // Recargar tabla
            handleClose();
        } catch (error) {
            Swal.fire('Error', 'Hubo un problema al guardar', 'error');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-4 md:p-8"> {/* Padding reducido en móvil */}
            <div className="max-w-6xl mx-auto">
                
                {/* Usamos flex-col para móvil y md:flex-row para desktop */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold text-primary">Gestión de Beneficiarios</h1>
                        <p className="text-secondary text-sm md:text-base">Sistema de Control PowerMas</p>
                    </div>
                    {/* El botón ocupa el 100% en móvil para que sea fácil de tocar */}
                    <Button onClick={handleNew} className="w-full md:w-auto">
                        <Plus size={20} /> Nuevo Beneficiario
                    </Button>
                </div>

                {loading ? (
                    <div className="text-center py-20">Cargando datos...</div>
                ) : (
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                        
                        {/* Este div envuelve la tabla y permite hacer scroll lateral solo si es necesario */}
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-slate-100 text-slate-600 uppercase text-xs font-semibold">
                                    <tr>
                                        {/* whitespace-nowrap evita que los títulos se partan en dos líneas */}
                                        <th className="p-4 whitespace-nowrap">Beneficiario</th>
                                        <th className="p-4 whitespace-nowrap">Documento</th>
                                        <th className="p-4 whitespace-nowrap">Nacimiento</th>
                                        <th className="p-4 whitespace-nowrap text-center">Acciones</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {beneficiarios.map((b) => (
                                        <tr key={b.id} className="hover:bg-slate-50 transition-colors">
                                            <td className="p-4 whitespace-nowrap"> {/* whitespace-nowrap en celdas mantiene el diseño limpio */}
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-accent shrink-0"> {/* shrink-0 evita que el avatar se aplaste */}
                                                        <User size={20} />
                                                    </div>
                                                    <div>
                                                        <p className="font-medium text-primary">{b.nombres} {b.apellidos}</p>
                                                        <p className="text-xs text-secondary">{b.sexo === 'M' ? 'Masculino' : 'Femenino'}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-4 whitespace-nowrap">
                                                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-slate-100 text-xs font-medium text-slate-700">
                                                    {b.tipoDocumento}
                                                </span>
                                                <span className="ml-2 text-sm text-secondary font-mono">{b.numeroDocumento}</span>
                                            </td>
                                            <td className="p-4 text-sm text-secondary whitespace-nowrap">
                                                {new Date(b.fechaNacimiento).toLocaleDateString()}
                                            </td>
                                            <td className="p-4 whitespace-nowrap">
                                                <div className="flex justify-center gap-2">
                                                    <button 
                                                        onClick={() => handleEdit(b)}
                                                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                        title="Editar"
                                                    >
                                                        <Pencil size={18} />
                                                    </button>
                                                    <button 
                                                        onClick={() => b.id && eliminarBeneficiario(b.id)}
                                                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                        title="Eliminar"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {beneficiarios.length === 0 && (
                                    <tr>
                                        <td colSpan={4} className="p-8 text-center text-secondary">
                                            No hay beneficiarios registrados.
                                        </td>
                                    </tr>
                                )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
            
            {/* Modal Simple (Overlay) */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
                    <div className="w-full max-w-2xl animate-in fade-in zoom-in duration-200">
                        <BeneficiarioForm 
                            documentos={documentos}
                            initialData={editingBeneficiario}
                            onSubmit={handleSubmitForm}
                            onCancel={handleClose}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};
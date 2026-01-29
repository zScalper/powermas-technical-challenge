import { useState } from 'react';
import type { Beneficiario } from '../models/Beneficiario'; 
import type { DocumentoIdentidad as DocType } from '../models/DocumentoIdentidad';
import { Input } from './Input';
import { Select } from './Select';
import { Button } from './Button';

interface Props {
    documentos: DocType[]; 
    initialData?: Beneficiario | null;
    onSubmit: (data: Beneficiario) => Promise<void>;
    onCancel: () => void;
}

const emptyBeneficiario: Beneficiario = {
    nombres: '',
    apellidos: '',
    documentoIdentidadId: 0,
    numeroDocumento: '',
    fechaNacimiento: '',
    sexo: 'M'
};

export const BeneficiarioForm = ({ documentos, initialData, onSubmit, onCancel }: Props) => {
    const [form, setForm] = useState<Beneficiario>(initialData || emptyBeneficiario);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const selectedDocRule = documentos.find(d => d.id === Number(form.documentoIdentidadId));

    // Lógica de CONTROL DE ENTRADA (Input Masking)
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;

        if (name === "numeroDocumento" && selectedDocRule) {

            // Si es SoloNumeros, se prohibe terminantemente escribir otra cosa.
            if (selectedDocRule.soloNumeros) {
                // Si el valor nuevo contiene algo que NO sea dígito, RETURN (No se actualiza el estado)
                if (!/^\d*$/.test(value)) return;
            }

            // Si supera el máximo, RETURN (Bloqueo físico)
            if (value.length > selectedDocRule.longitud) {
                return;
            }
        }

        // Si pasó los filtros, actualizamos el estado
        setForm(prev => ({ ...prev, [name]: value }));

        // Limpieza de errores visuales
        if (errors[name]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        const newErrors: Record<string, string> = {};
        
        // Validaciones Obligatorias
        if (!form.nombres.trim()) newErrors.nombres = "El nombre es obligatorio";
        if (!form.apellidos.trim()) newErrors.apellidos = "El apellido es obligatorio";
        if (!form.documentoIdentidadId) newErrors.documentoIdentidadId = "Seleccione un tipo";
        
        // Validación Lógica Estricta Final
        if (selectedDocRule) {
            // Validar longitud EXACTA (No puede ser menos)
            if (form.numeroDocumento.length !== selectedDocRule.longitud) {
                newErrors.numeroDocumento = `Debe tener exactamente ${selectedDocRule.longitud} caracteres`;
            }

            // Validar formato Numérico (Doble seguridad por si pegaron texto)
            if (selectedDocRule.soloNumeros && !/^\d+$/.test(form.numeroDocumento)) {
                newErrors.numeroDocumento = "El formato debe ser numérico";
            }
        } else if (!form.numeroDocumento) {
             newErrors.numeroDocumento = "El número de documento es obligatorio";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        try {
            setIsSubmitting(true);
            await onSubmit(form);
        } catch (error) {
            console.error(error);
        } finally {
            setIsSubmitting(false);
        }
    };

    // Feedback visual dinámico
    const helpText = selectedDocRule 
        ? `Requerido: ${selectedDocRule.longitud} caracteres${selectedDocRule.soloNumeros ? ' numéricos' : ''}.`
        : '';

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-6 bg-white rounded-xl shadow-lg border border-slate-100">
            <h2 className="text-xl font-bold text-primary mb-2 border-b pb-2">
                {initialData ? 'Editar Beneficiario' : 'Nuevo Beneficiario'}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input 
                    label="Nombres" 
                    name="nombres" 
                    value={form.nombres} 
                    onChange={handleChange} 
                    error={errors.nombres}
                />
                <Input 
                    label="Apellidos" 
                    name="apellidos" 
                    value={form.apellidos} 
                    onChange={handleChange} 
                    error={errors.apellidos}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select
                    label="Tipo Documento"
                    name="documentoIdentidadId"
                    value={form.documentoIdentidadId}
                    onChange={handleChange}
                    options={documentos.map(d => ({ id: d.id, label: `${d.abreviatura} - ${d.nombre}` }))}
                    error={errors.documentoIdentidadId}
                />
                
                <div>
                    <Input 
                        label="Número Documento" 
                        name="numeroDocumento" 
                        value={form.numeroDocumento} 
                        onChange={handleChange} 
                        error={errors.numeroDocumento}
                        placeholder={selectedDocRule ? `${'0'.repeat(selectedDocRule.longitud)}` : ''}
                        disabled={!form.documentoIdentidadId} 
                    />
                    {helpText && <p className="text-xs text-blue-600 mt-1 font-medium bg-blue-50 inline-block px-2 py-0.5 rounded">{helpText}</p>}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input 
                    label="Fecha Nacimiento" 
                    name="fechaNacimiento" 
                    type="date"
                    value={form.fechaNacimiento ? form.fechaNacimiento.split('T')[0] : ''} 
                    onChange={handleChange} 
                />
                <Select
                    label="Sexo"
                    name="sexo"
                    value={form.sexo}
                    onChange={handleChange}
                    options={[
                        { id: 'M', label: 'Masculino' },
                        { id: 'F', label: 'Femenino' }
                    ]}
                />
            </div>

            <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-100">
                <Button type="button" variant="secondary" onClick={onCancel} disabled={isSubmitting}>
                    Cancelar
                </Button>
                <Button type="submit" isLoading={isSubmitting}>
                    {initialData ? 'Actualizar' : 'Guardar'}
                </Button>
            </div>
        </form>
    );
};
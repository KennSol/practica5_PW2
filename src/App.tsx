import React, { useState } from 'react';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

// Define the client schema using ZOD
const clientSchema = z.object({
  primer_nombre: z.string().min(1, 'El primer nombre es requerido'),
  segundo_nombre: z.string().optional(),
  primer_apellido: z.string().min(1, 'El primer apellido es requerido'),
  segundo_apellido: z.string().optional(),
  email: z.string().email('Email inválido').min(1, 'El email es requerido'),
  telefono: z.string().min(1, 'El teléfono es requerido'),
  direccion: z.string().min(1, 'La dirección es requerida'),
});

// Infer the type from the schema
type ClientFormData = z.infer<typeof clientSchema>;

// Client interface for the list
interface Client extends ClientFormData {
  id: string;
}

const App: React.FC = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ClientFormData>({
    resolver: zodResolver(clientSchema),
  });

  const onSubmit = (data: ClientFormData) => {
    const newClient: Client = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
    };
    setClients([...clients, newClient]);
    setIsDialogOpen(false);
    reset();
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Lista de Clientes</h1>
      
      {/* Client List */}
      <div className="mb-4">
        {clients.length === 0 ? (
          <p className="text-gray-500">No hay clientes registrados</p>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {clients.map((client) => (
              <div key={client.id} className="border p-4 rounded-lg shadow">
                <p>
                  <strong>Nombre:</strong> {client.primer_nombre}{' '}
                  {client.segundo_nombre || ''} {client.primer_apellido}{' '}
                  {client.segundo_apellido || ''}
                </p>
                <p><strong>Email:</strong> {client.email}</p>
                <p><strong>Teléfono:</strong> {client.telefono}</p>
                <p><strong>Dirección:</strong> {client.direccion}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Client Button */}
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        onClick={() => setIsDialogOpen(true)}
      >
        Agregar Cliente
      </button>

      {/* Dialog */}
      {isDialogOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Agregar Nuevo Cliente</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium">Primer Nombre</label>
                <input
                  type="text"
                  {...register('primer_nombre')}
                  className="w-full border rounded p-2"
                />
                {errors.primer_nombre && (
                  <p className="text-red-500 text-sm">{errors.primer_nombre.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium">Segundo Nombre</label>
                <input
                  type="text"
                  {...register('segundo_nombre')}
                  className="w-full border rounded p-2"
                />
              </div>

              <div>
                <label className="block text-sm font-medium">Primer Apellido</label>
                <input
                  type="text"
                  {...register('primer_apellido')}
                  className="w-full border rounded p-2"
                />
                {errors.primer_apellido && (
                  <p className="text-red-500 text-sm">{errors.primer_apellido.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium">Segundo Apellido</label>
                <input
                  type="text"
                  {...register('segundo_apellido')}
                  className="w-full border rounded p-2"
                />
              </div>

              <div>
                <label className="block text-sm font-medium">Email</label>
                <input
                  type="email"
                  {...register('email')}
                  className="w-full border rounded p-2"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium">Teléfono</label>
                <input
                  type="text"
                  {...register('telefono')}
                  className="w-full border rounded p-2"
                />
                {errors.telefono && (
                  <p className="text-red-500 text-sm">{errors.telefono.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium">Dirección</label>
                <input
                  type="text"
                  {...register('direccion')}
                  className="w-full border rounded p-2"
                />
                {errors.direccion && (
                  <p className="text-red-500 text-sm">{errors.direccion.message}</p>
                )}
              </div>

              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  className="bg-gray-300 text-black px-4 py-2 rounded hover:bg-gray-400"
                  onClick={() => {
                    setIsDialogOpen(false);
                    reset();
                  }}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
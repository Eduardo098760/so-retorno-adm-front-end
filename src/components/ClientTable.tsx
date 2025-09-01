import React from 'react';

type Client = {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalRides: number;
  totalSpent: number;
};

type Props = {
  clients: Client[];
};

export default function ClientTable({ clients }: Props) {
  return (
    <table className="w-full table-auto bg-white shadow rounded">
      <thead>
        <tr className="bg-gray-200">
          <th className="p-2">ID</th>
          <th className="p-2">Nome</th>
          <th className="p-2">Email</th>
          <th className="p-2">Telefone</th>
          <th className="p-2">Total Corridas</th>
          <th className="p-2">Total Gasto</th>
        </tr>
      </thead>
      <tbody>
        {clients.map((client) => (
          <tr key={client.id} className="border-t">
            <td className="p-2">{client.id}</td>
            <td className="p-2">{client.name}</td>
            <td className="p-2">{client.email}</td>
            <td className="p-2">{client.phone}</td>
            <td className="p-2">{client.totalRides}</td>
            <td className="p-2">R$ {client.totalSpent.toFixed(2)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

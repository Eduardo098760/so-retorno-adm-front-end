import React from 'react';

type Driver = {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: string;
  rating: number;
};

type Props = {
  drivers: Driver[];
};

export default function DriverTable({ drivers }: Props) {
  return (
    <table className="w-full table-auto bg-white shadow rounded">
      <thead>
        <tr className="bg-gray-200">
          <th className="p-2">ID</th>
          <th className="p-2">Nome</th>
          <th className="p-2">Email</th>
          <th className="p-2">Telefone</th>
          <th className="p-2">Status</th>
          <th className="p-2">Avaliação</th>
        </tr>
      </thead>
      <tbody>
        {drivers.map((driver) => (
          <tr key={driver.id} className="border-t">
            <td className="p-2">{driver.id}</td>
            <td className="p-2">{driver.name}</td>
            <td className="p-2">{driver.email}</td>
            <td className="p-2">{driver.phone}</td>
            <td className="p-2">{driver.status}</td>
            <td className="p-2">{driver.rating.toFixed(1)}⭐</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

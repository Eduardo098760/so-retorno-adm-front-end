import React from 'react';

type Ride = {
  id: string;
  clientName: string;
  driverName?: string;
  status: string;
  price: number;
};

type Props = {
  rides: Ride[];
};

export default function RideTable({ rides }: Props) {
  return (
    <table className="w-full table-auto bg-white shadow rounded">
      <thead>
        <tr className="bg-gray-200">
          <th className="p-2">ID</th>
          <th className="p-2">Cliente</th>
          <th className="p-2">Motorista</th>
          <th className="p-2">Status</th>
          <th className="p-2">Preço</th>
        </tr>
      </thead>
      <tbody>
        {rides.map((ride) => (
          <tr key={ride.id} className="border-t">
            <td className="p-2">{ride.id}</td>
            <td className="p-2">{ride.clientName}</td>
            <td className="p-2">{ride.driverName || '-'}</td>
            <td className="p-2">{ride.status}</td>
            <td className="p-2">R$ {ride.price.toFixed(2)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

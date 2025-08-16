import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';

const PatientModalFilter = ({ allPatients, onFilterChange }) => {
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const filteredPatients = allPatients.filter(patient =>
      patient.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    onFilterChange(filteredPatients);
  }, [searchTerm, allPatients]);

  return (
    <div className="flex items-center gap-2 mb-4 p-2 bg-white rounded-lg shadow">
      <Search className="w-5 h-5 text-gray-500" />
      <input
        type="text"
        placeholder="Tìm kiếm theo tên bệnh nhân..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="flex-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
      />
    </div>
  );
};

export default PatientModalFilter;
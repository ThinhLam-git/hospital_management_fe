import React, { useState } from 'react';
import { FaReceipt } from "react-icons/fa6";
import PrescriptionPrint from '../../invoice_screen/components/PrescriptionPrint';

const PrescriptionModal = ({ isOpen, onClose, prescriptionData }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
      <div className="bg-white rounded-lg flex justify-between gap-10 p-6 w-[80%] h-[90%] overflow-y-auto">
        <div className="flex justify-end h-[7%] mb-4">
        <PrescriptionPrint data={prescriptionData} />
          <button
            onClick={onClose}
            className="bg-red-500 text-white px-4 py-2 ml-10 rounded hover:bg-red-600"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrescriptionModal;
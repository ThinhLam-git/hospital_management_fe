import React, { useState, useEffect } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { getAllThuoc } from '../../../api/thuocApi';
import axios from 'axios'; // Import axios

const MedicineInput = ({ setTotalPriceMedicine, setPrescriptionsForm, updateMedicineData, setUpdateMedicineData }) => {
  const [prescriptions, setPrescriptions] = useState([]); //list cac thuoc duoc chon
  const [totalPrice, setTotalPrice] = useState(0); //Tong tien thuoc
  const [medicines, setMedicines] = useState([]);
  // console.log("🚀 ~ MedicineInput ~ medicines:", medicines)


  const queryClient = useQueryClient();
  const { data: thuocData, error: thuocError, isLoading: thuocIsLoading } = getAllThuoc();


  useEffect(() => {
    if (thuocData) {
      setMedicines(thuocData);
    }
  }, [thuocData]);

  // console.log("🚀  ~ prescriptions:", prescriptions)

  const addMedicine = () => {
    const newPrescription = {
      id: prescriptions.length + 1, // Tạo ID theo thứ tự
      medicine: '',
      quantity: 0,
      price: 0
    };
    setPrescriptions([...prescriptions, newPrescription]);
    setPrescriptionsForm([...prescriptions, newPrescription]);
    setUpdateMedicineData([...updateMedicineData, { id: newPrescription.id, medicine: '', quantity: 0 }]);
  };
  const handleRemovePrescription = (index) => {
    // Lọc bỏ mục theo index trong cả hai danh sách
    const updatedPrescriptions = prescriptions.filter((_, i) => i !== index);
    const updatedFatherData = updateMedicineData.filter((_, i) => i !== index);

    // Cập nhật state
    setPrescriptions(updatedPrescriptions);
    setPrescriptionsForm(updatedPrescriptions);
    setUpdateMedicineData(updatedFatherData);

    // Tính lại tổng giá
    setTotalPrice(updatedPrescriptions.reduce((sum, item) => sum + item.price, 0));
    setTotalPriceMedicine(updatedPrescriptions.reduce((sum, item) => sum + item.price, 0))
  };



  const handleMedicineChange = (index, field, value) => {
    const updatedPrescriptions = [...prescriptions];
    const updatedPrescriptionsForm = [...prescriptions];
    const updatedFatherData = [...updateMedicineData];

    if (field === 'medicine') {
      const selectedMedicine = medicines.find((med) => med.mathuoc === parseInt(value));
      updatedPrescriptions[index] = {
        ...updatedPrescriptions[index],
        id: selectedMedicine.mathuoc,
        medicine: selectedMedicine.tenthuoc,
        price: selectedMedicine.dongia * updatedPrescriptions[index].quantity,
      };
      updatedPrescriptionsForm[index] = {
        ...updatedPrescriptions[index],
        id: selectedMedicine.mathuoc,
        medicine: selectedMedicine.tenthuoc,
        price: selectedMedicine.dongia * updatedPrescriptions[index].quantity,
      };
      updatedFatherData[index] = {
        ...updatedFatherData[index],
        medicine: selectedMedicine.tenthuoc,
        id: selectedMedicine.mathuoc, // Lấy thêm id
        donvi: selectedMedicine.donvi, // Thêm đơn vị
        dongia: selectedMedicine.dongia, // Thêm đơn giá
      };
    } else if (field === 'quantity') {
      const selectedMedicine = medicines.find(
        (med) => med.tenthuoc === updatedPrescriptions[index].medicine
      );
      const remainingQuantity = selectedMedicine.soluong - parseInt(value);

      updatedPrescriptions[index] = {
        ...updatedPrescriptions[index],
        id: selectedMedicine.mathuoc,
        quantity: parseInt(value),
        price: selectedMedicine.dongia * parseInt(value),
      };
      updatedPrescriptionsForm[index] = {
        ...updatedPrescriptions[index],
        id: selectedMedicine.mathuoc,
        quantity: parseInt(value),
        price: selectedMedicine.dongia * parseInt(value),
      };
      updatedFatherData[index] = {
        ...updatedFatherData[index],
        quantity: remainingQuantity, // Cập nhật số lượng
        id: selectedMedicine.mathuoc, // Lấy thêm id
        donvi: selectedMedicine.donvi, // Thêm đơn vị
        dongia: selectedMedicine.dongia, // Thêm đơn giá
      };
    }

    setPrescriptions(updatedPrescriptions);
    setPrescriptionsForm(updatedPrescriptions);
    setUpdateMedicineData(updatedFatherData);
    setTotalPrice(updatedPrescriptions.reduce((sum, item) => sum + item.price, 0));
    setTotalPriceMedicine(updatedPrescriptions.reduce((sum, item) => sum + item.price, 0));
  };



  return (
    <div className="p-4 bg-primaryBg ">
      <h1 className="text-2xl font-bold mb-4">Đơn thuốc</h1>
      <div className="space-y-4">
        {prescriptions.map((prescription, index) => (
          <div key={index} className="flex items-center gap-4">
            <select
              className="p-2 border border-gray-300 rounded w-1/3"
              value={medicines.find((med) => med.tenthuoc === prescription.medicine)?.mathuoc || ''}
              onChange={(e) => handleMedicineChange(index, 'medicine', e.target.value)}
            >
              <option value="" disabled>Chọn thuốc</option>
              {medicines
                .sort((a, b) => a.tenthuoc.localeCompare(b.tenthuoc))
                .map((medicine) => (
                  <option key={medicine.mathuoc} value={medicine.mathuoc}>
                    {medicine.tenthuoc} - {medicine.soluong} ({medicine.donvi})
                  </option>
                ))}
            </select>
            <input
              type="number"
              className="p-2 border border-gray-300 rounded w-1/4"
              placeholder="Số lượng"
              min="1"
              value={prescription.quantity}
              onChange={(e) => handleMedicineChange(index, 'quantity', e.target.value)}
            />
            <span className="w-1/4 text-gray-700">
              {prescription.price ? prescription.price.toLocaleString() : 0} VND
            </span>
            <button
              onClick={() => handleRemovePrescription(index)}
              className="ml-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-800"
            >
              Hủy
            </button>
          </div>
        ))}
        <button
          onClick={addMedicine}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-blue-600"
        >
          Thêm thuốc
        </button>
      </div>
      <div className="mt-6 text-lg font-semibold">
        Tổng cộng: <span className="text-green-600">{totalPrice.toLocaleString()} VND</span>
      </div>
    </div>
  );
};

export default MedicineInput;

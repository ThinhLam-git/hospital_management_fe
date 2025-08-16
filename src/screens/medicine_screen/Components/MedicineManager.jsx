import React, { useState, useEffect } from 'react';
import { getAllThuoc, useAddThuoc, useDeleteThuoc, useUpdateThuoc } from '../../../api/thuocApi';
// import { getAllBenhnhan } from '../../../api/bnApi';
// import { mapPatientData, mapToBenhNhanRequest } from '../../../utils/mapping';
// import { useBenhNhan } from '../../../hooks/useBenhNhan'
// import { updateBenhNhan } from '../../../api/benhNhanApi';
import { mapThuocData, mapThuocDataToDb } from '../../../utils/mapping';

const MedicineManager = () => {
  const [medicines, setMedicines] = useState([]);
  const [isEdit, setIsEdit] = useState(false)
  const [form, setForm] = useState({
    dongia: 0, // Giá trị mặc định nếu không có đơn giá
    donvi: '',
    id: null,
    medicine: null,
    quantity: 0, // Giá trị mặc định nếu không có số lượng,
    note: '',
  });
  const [showModal, setShowModal] = useState(false);


  const { data: thuocData, error: thuocError,
    isLoading: thuocIsLoading, } = getAllThuoc();

  const { mutate: addThuoc } = useAddThuoc();
  const { mutate: updateThuoc } = useUpdateThuoc();
  const { mutate: deleteThuoc } = useDeleteThuoc();

  useEffect(() => {
    if (thuocData) {
      const mappedMedicines = thuocData.map(item => mapThuocData(item));
      console.log("🚀 ~ useEffect ~ mappedMedicines:", mappedMedicines)
      setMedicines(mappedMedicines);
    }
  }, [thuocData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleEditMedicine = (id) => {
    const medicine = medicines.find((p) => p.id === id);
    setForm(medicine);
    setShowModal(true);
  };

  const handleUpdateMedicine = () => {
    if (isEdit) {
      console.log('update thuoc');
      // updateBenhNhan.mutate({
      //   id: form.id,
      //   updatedData: mapToBenhNhanRequest(form)
      // })
      updateThuoc(mapThuocDataToDb(form))
    } else {
      console.log('add thuoc');
      addThuoc({ ...mapThuocDataToDb(form) })
      // mapThuocDataToDb(form)
      // console.log("🚀 ~ handleUpdateMedicine ~ mapThuocDataToDb(form):", mapThuocDataToDb(form))

    }
    console.log(form);

    setForm({
      dongia: 0, // Giá trị mặc định nếu không có đơn giá
      donvi: '',
      id: null,
      medicine: null,
      quantity: 0, // Giá trị mặc định nếu không có số lượng
      note: '',
    });
    setShowModal(false);
    setIsEdit(false)
  };

  const handleDeleteMedicine = (id) => {
    // deleteBenhNhan.mutate(id)
    deleteThuoc(id)
  };

  const closeModal = () => {
    setForm({
      dongia: 0, // Giá trị mặc định nếu không có đơn giá
      donvi: '',
      id: null,
      medicine: null,
      quantity: 0, // Giá trị mặc định nếu không có số lượng
      note: '',
    });
    setIsEdit(false)
    setShowModal(false);
  };

  const onSearchTermChange = e => {
    const searchTerm = e.target.value.toLowerCase();
    setMedicines(() => {
      const res = thuocData
        .map((item) => mapThuocData(item))
        .filter((p) =>
          (p.medicine.toLowerCase().includes(searchTerm)) ||
          (p.donvi.toLowerCase().includes(searchTerm)) ||
          (p.quantity.toString().toLowerCase().includes(searchTerm))
        )
      console.log(res);
    
      return res;
      }
    );
  }

  return (
    <div className="container mx-auto p-4 text-gray-700 bg-gray-100">
      <h1 className="text-2xl font-bold mb-4 text-gray-700">Medicine Manager</h1>
      <div className="flex justify-between items-center mb-4">
        <button
          onClick={() => {
            setIsEdit(false)
            setShowModal(true)
          }}
          className="bg-orange-500 text-white px-4 py-2 mb-4 rounded hover:bg-orange-600"
        >
          Thêm thuốc
        </button>

        <input
          type="text"
          placeholder="Tìm kiếm thuốc..."
          className="border p-2 rounded w-1/3"
          onChange={onSearchTermChange}
        />
      </div>
      {/* Patient Table */}
      <table className="table-auto w-full bg-white shadow-md rounded-lg">
        <thead>
          <tr className="bg-orange-600 text-white">
            <th className="px-4 py-2">Mã thuốc</th>
            <th className="px-4 py-2">Tên thuốc</th>
            <th className="px-4 py-2">Số lượng</th>
            <th className="px-4 py-2">Đơn vị</th>
            <th className="px-4 py-2">Đơn giá</th>
            <th className="px-4 py-2">Ghi chú</th>
            {/* <th className="px-4 py-2">Hành động</th> */}
          </tr>
        </thead>
        <tbody>
          {thuocIsLoading ? (
            <tr>
              <td colSpan="7" className="text-center py-4">
                Loading...
              </td>
            </tr>
          ) : (
            medicines.length > 0 ? (
              medicines.map((p) => (
                <tr key={p.id} className="border-b">
                  <td className="px-4 text-center py-2">{p.id}</td>
                  <td className="px-4 text-center py-2">{p.medicine}</td>
                  <td className="px-4 text-center py-2">{p.quantity}</td>
                  <td className="px-4 text-center py-2">{p.donvi}</td>
                  <td className="px-4 text-center py-2">{p.dongia}</td>
                  {/* <td className="px-4 py-2">{p.day}</td> */}
                  <td className="px-4 py-2 flex justify-center gap-2">
                    <button
                      onClick={() => {
                        setIsEdit(true)
                        handleEditMedicine(p.id)
                      }}
                      className="bg-blue-500 text-white px-2 py-1 rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteMedicine(p.id)}
                      className="bg-red-500 text-white px-2 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-4">
                  Không có thuốc nào
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-1/2">
            <h2 className="text-lg font-bold mb-4">Chỉnh sửa thông tin thuốc</h2>
            <div className="grid grid-cols-2 gap-4">
              {/* Mã thuốc<input
                type="text"
                name="medicineId"
                placeholder="Mã thuốc"
                value={form.medicineId}
                onChange={handleInputChange}
                className="border p-2 rounded w-full"
              /> */}
              Tên thuốc<input
                type="text"
                name="medicine"
                placeholder="Tên thuốc"
                value={form.medicine}
                onChange={handleInputChange}
                className="border p-2 rounded w-full"
              />
              Số lượng<input
                type="number"
                name="quantity"
                value={form.quantity}
                onChange={handleInputChange}
                className="border p-2 rounded w-full"
              />
              Đơn vị<input
                type="text"
                name="donvi"
                value={form.donvi}
                onChange={handleInputChange}
                className="border p-2 rounded w-full"
              />
              Đơn giá<input
                type="text"
                name="dongia"
                value={form.dongia}
                onChange={handleInputChange}
                className="border p-2 rounded w-full"
              />
              Ghi chú<input
                type="text"
                name="note"
                value={form.note}
                onChange={handleInputChange}
                className="border p-2 rounded w-full"
              />
            </div>
            <div className="mt-4 flex gap-2 justify-end">
              <button
                onClick={handleUpdateMedicine}
                className="bg-blue-500 text-white px-4 py-2 rounded"
              >
                Lưu
              </button>
              <button
                onClick={closeModal}
                className="bg-gray-500 text-white px-4 py-2 rounded"
              >
                Hủy
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default MedicineManager;

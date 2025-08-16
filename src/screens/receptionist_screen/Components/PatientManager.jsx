import React, { useState, useEffect } from 'react';
import { getAllBenhnhan } from '../../../api/bnApi';
import { mapPatientData, mapToBenhNhanRequest } from '../../../utils/mapping';
import { useBenhNhan } from '../../../hooks/useBenhNhan'
import { updateBenhNhan } from '../../../api/benhNhanApi';

const PatientManager = () => {
  const [patients, setPatients] = useState([]);
  const [isEdit, setIsEdit] = useState(false)
  const [form, setForm] = useState({
    id: null,
    name: '',
    birthday: '',
    position: '',
    phone: '',
    idCard: '',
    note: '',
    sex: '',
    address: '',
    day: '',
  });
  const [showModal, setShowModal] = useState(false);
  const { data: benhnhanData, error: benhnhanError,
    isLoading: benhnhanIsLoading, addMutation: addNewBenhNhan,
    updateMutation: updateBenhNhan, deleteMutation: deleteBenhNhan,
  } = useBenhNhan();

  useEffect(() => {
    if (benhnhanData) {
      const mappedPatients = benhnhanData.map(item => mapPatientData(item));
      setPatients(mappedPatients);
    }
  }, [benhnhanData]);
  // console.log("🚀 ~ PatientManager ~ patients:", patients)

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleEditPatient = (id) => {
    const patient = patients.find((p) => p.id === id);
    setForm(patient);
    setShowModal(true);
  };

  const handleUpdatePatient = () => {
    if (isEdit) {
      console.log('update benh nhan');
      updateBenhNhan.mutate({
        id: form.id,
        updatedData: mapToBenhNhanRequest(form)
      })
    } else {
      console.log('add benh nhan');
      addNewBenhNhan.mutate(mapToBenhNhanRequest(form))
    }
    setForm({
      id: null,
      name: '',
      birthday: '',
      position: '',
      phone: '',
      idCard: '',
      note: '',
      sex: '',
      address: '',
      day: '',
    });
    setShowModal(false);
    setIsEdit(false)
  };

  const handleDeletePatient = (id) => {
    deleteBenhNhan.mutate(id)
  };

  const closeModal = () => {
    setForm({
      id: null,
      name: '',
      birthday: '',
      position: '',
      phone: '',
      idCard: '',
      note: '',
      sex: '',
      address: '',
      day: '',
    });
    setIsEdit(false)
    setShowModal(false);
  };

  const onSearchTermChange = e => {
    const searchTerm = e.target.value.toLowerCase();
    setPatients(
      benhnhanData
        .map((item) => mapPatientData(item))
        .filter((p) =>
          p.name.toLowerCase().includes(searchTerm) ||
          p.idCard.toLowerCase().includes(searchTerm) ||
          p.address.toLowerCase().includes(searchTerm) ||
          p.sex.toLowerCase().includes(searchTerm)
        )
    );
  }

  return (
    <div className="container mx-auto p-4 text-gray-700 bg-gray-100">
      <h1 className="text-2xl font-bold mb-4 text-gray-700">Patient Manager</h1>
      <div className="flex justify-between items-center mb-4">
        <button
          onClick={() => {
            setIsEdit(false)
            setShowModal(true)
          }}
          className="bg-pink-500 text-white px-4 py-2 mb-4 rounded hover:bg-pink-600"
        >
          Thêm bệnh nhân
        </button>

        <input
          type="text"
          placeholder="Tìm kiếm bệnh nhân..."
          className="border p-2 rounded w-1/3"
          onChange={onSearchTermChange}
        />
      </div>
      {/* Patient Table */}
      <table className="table-auto w-full bg-white shadow-md rounded-lg">
        <thead>
          <tr className="bg-pink-600 text-white">
            <th className="px-4 py-2">Họ Tên</th>
            <th className="px-4 py-2">Ngày sinh</th>
            <th className="px-4 py-2">Tình trạng</th>
            <th className="px-4 py-2">Giới tính</th>
            <th className="px-4 py-2">Địa chỉ</th>
            <th className="px-4 py-2">Ngày khám</th>
            <th className="px-4 py-2">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {benhnhanIsLoading ? (
            <tr>
              <td colSpan="7" className="text-center py-4">
                Loading...
              </td>
            </tr>
          ) : (
            patients.length > 0 ? (
              patients.map((p) => (
                <tr key={p.id} className="border-b">
                  <td className="px-4 text-center py-2">{p.name}</td>
                  <td className="px-4 text-center py-2">{p.birthday}</td>
                  <td className="px-4 text-center py-2">{p.position}</td>
                  <td className="px-4 text-center py-2">{p.sex}</td>
                  <td className="px-4 text-center py-2">{p.address}</td>
                  <td className="px-4 text-center py-2">{p.day}</td>
                  <td className="px-4 justify-center py-2 flex gap-2">
                    <button
                      onClick={() => {
                        setIsEdit(true)
                        handleEditPatient(p.id)
                      }}
                      className="bg-blue-500 text-white px-2 py-1 rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeletePatient(p.id)}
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
                  Không có bệnh nhân nào.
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
            <h2 className="text-lg font-bold mb-4">Chỉnh sửa bệnh nhân</h2>
            <div className="grid grid-cols-2 gap-4">
              Họ tên<input
                type="text"
                name="name"
                placeholder="Họ Tên"
                value={form.name}
                onChange={handleInputChange}
                className="border p-2 rounded w-full"
              />
              Ngày sinh<input
                type="date"
                name="birthday"
                value={form.birthday}
                onChange={handleInputChange}
                className="border p-2 rounded w-full"
              />
              {/* tình trạng<input
                type="text"
                name="position"
                value={form.position}
                onChange={handleInputChange}
                className="border p-2 rounded w-full"
              /> */}
              Điện thoại<input
                type="text"
                name="phone"
                value={form.phone}
                onChange={handleInputChange}
                className="border p-2 rounded w-full"
              />
              CCCD<input
                type="text"
                name="idCard"
                value={form.idCard}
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
              <select
                name="sex"
                value={form.sex}
                onChange={handleInputChange}
                className="border p-2 rounded w-full"
              >
                <option value="">Chọn giới tính</option>
                <option value="Nam">Nam</option>
                <option value="Nữ">Nữ</option>
              </select>
              <input
                type="text"
                name="address"
                value={form.address}
                onChange={handleInputChange}
                className="border p-2 rounded w-full"
              />
              {/* <input
                type="date"
                name="day"
                value={form.day}
                onChange={handleInputChange}
                className="border p-2 rounded w-full"
              /> */}
            </div>
            <div className="mt-4 flex gap-2 justify-end">
              <button
                onClick={handleUpdatePatient}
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

export default PatientManager;

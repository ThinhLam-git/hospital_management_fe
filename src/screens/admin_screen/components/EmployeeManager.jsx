import React, { useState, useEffect } from 'react';
import Toast from './Toast';
import { getAllBacsi, useAddBacsi, useDeleteBacsi, useUpdateBacsi } from '../../../api/bacsiApi';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { addData, updatedData } from '../../../utils/FetchData';

const EmployeeManager = () => {
  const [doctors, setDoctors] = useState([]);
  // console.log("🚀 ~ EmployeeManager ~ doctors:", doctors)
  const [formData, setFormData] = useState({
    mabs: '',
    tenbs: '',
    ngsinh: '',
    gioitinh: '',
    diachi: '',
    sdt: '',
    email: '',
    hocvi: '',
    chucvu: '',
    makhoa: '',
    // hesoluong: '',
  });
  const [filters, setFilters] = useState({
    search: '',
    khoa: '',
    chucvu: '',
  });
  const [uniqueChucvu, setUniqueChucvu] = useState([]);
  const [uniqueTenkhoa, setUniqueTenkhoa] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [toast, setToast] = useState(null);
  
  
  const delay = (ms) => {
    return new Promise(resolve => setTimeout(resolve, ms));
  };
  
  
  const { data, error, isLoading } = getAllBacsi();
  useEffect(() => {
    if (data) {
      setDoctors(data);
      
      // Tạo danh sách các giá trị duy nhất cho "chucvu" và "tenkhoa"
      setUniqueChucvu([...new Set(data.map((item) => item.chucvu).filter(Boolean))]);
      setUniqueTenkhoa(
        Array.from(
          new Map(
            data
            .filter(item => item.khoa) // Loại bỏ các mục không có `khoa`
            .map(item => [item.khoa.makhoa, { tenkhoa: item.khoa.tenkhoa, makhoa: item.khoa.makhoa }]) // Tạo một cặp key-value
          ).values() // Lấy giá trị từ Map (đã loại bỏ trùng lặp)
        )
      );
    }
  }, [data]);
  
  
  const queryClient = useQueryClient();
  const { mutate: deleteBacsi, isLoading: deleteLoading, error: deleteError } = useDeleteBacsi()
  const { mutate: addBacsi, isLoading: addLoading, error: addError } = useMutation(
    {
      mutationFn: (userData) => addData(`/api/doctors`, userData), // URL và dữ liệu
      onSuccess: (data) => {
        console.log('Them thành công bac si:', data);
        queryClient.invalidateQueries(['bacsi', 'all']); // Làm mới cache
        showToast("Thêm thành công");
      },
      onError: (error) => {
        console.error('Lỗi khi them bac si:', error.message);
      },
    }
  );
  const { mutate:updatedBacsi, isError, error:updatedError } = useMutation(
    {
      mutationFn: (userData) => updatedData(`/api/doctors/${userData.mabs}`, userData), // URL và dữ liệu
      onSuccess: (data) => {
        console.log('Cập nhật thành công bac si:', data);
        queryClient.invalidateQueries(['bacsi', 'all']); // Làm mới cache
      },
      onError: (error) => {
        console.error('Lỗi khi cập nhật bac si:', error.message);
      },
    }
  );
  
  
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };
  
  const closeToast = () => {
    setToast(null);
  };
  
  const mapFormData = (item) => {
    return {
      mabs: item.mabs,
      tenbs: item.tenbs,
      ngsinh: item.ngsinh,
      gioitinh: item.gioitinh,
      diachi: item.diachi,
      sdt: item.sdt,
      email: item.email,
      hocvi: item.hocvi,
      chucvu: item.chucvu,
      makhoa: item.makhoa,
      // hesoluong: item.,
    }
  }
  
  const handleAdd = () => {
    setEditingId(null);
    setFormData({
      mabs: '',
      tenbs: '',
      ngsinh: '',
      gioitinh: '',
      diachi: '',
      sdt: '',
      email: '',
      hocvi: '',
      chucvu: '',
      makhoa: '',
      // hesoluong: '',
    });
    setIsModalOpen(true);
  };
  
  const handleEdit = (doctor) => {
    setEditingId(doctor.mabs);
    setFormData(doctor);
    setIsModalOpen(true);
  };
  
  const handleDelete = (mabs) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa bác sĩ này?')) {
      deleteBacsi(parseInt(mabs));
      // console.log("🚀 ~ handleDelete ~ mabs:", typeof(parseInt(mabs)))
      showToast('Xóa bác sĩ thành công!');
    }
  };

  const handleSubmit = () => {
    // event.preventDefault();
    const { mabs, ...updatedBacsiData } = formData;
    // console.log("🚀 ~ handleSubmit ~ updatedBacsiData:", updatedBacsiData)
    addBacsi(updatedBacsiData)
    setIsModalOpen(false);
  };

  const handleUpdated = () => {
    // console.log("🚀 ~ EmployeeManager ~ formData:", formData)
    updatedBacsi(mapFormData(formData));
    showToast('Cập nhật thông tin bác sĩ thành công!');
    setIsModalOpen(false);
  }

  const filteredDoctors = doctors.filter((doctor) => {
    return (
      (filters.search === '' ||
        doctor.tenbs.toLowerCase().includes(filters.search.toLowerCase()) ||
        doctor.email.toLowerCase().includes(filters.search.toLowerCase())) &&
      (filters.khoa === '' || doctor.khoa?.tenkhoa === filters.khoa) &&
      (filters.chucvu === '' || doctor.chucvu === filters.chucvu)
    );
  });

  return (
    <div className="p-8 text-gray-800">
      {toast && <Toast message={toast.message} type={toast.type} onClose={closeToast} />}

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Quản lý Bác sĩ</h1>
        <button
          onClick={handleAdd}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center"
        >
          <span className="mr-2">+</span>
          Thêm Bác sĩ
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <input
          type="text"
          placeholder="Tìm kiếm theo tên hoặc email..."
          className="border p-2 rounded-lg"
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />
        <select
          className="border p-2 rounded-lg"
          value={filters.khoa}
          onChange={(e) => setFilters({ ...filters, khoa: e.target.value })}
        >
          <option value="">Tất cả khoa</option>
          {uniqueTenkhoa.map(khoa => (
            <option key={khoa.makhoa} value={khoa.tenkhoa}>
              {khoa.tenkhoa}
            </option>
          ))}
        </select>
        <select
          className="border p-2 rounded-lg"
          value={filters.chucvu}
          onChange={(e) => setFilters({ ...filters, chucvu: e.target.value })}
        >
          <option value="">Tất cả chức vụ</option>
          {uniqueChucvu.map((chucvu, index) => (
            <option key={index} value={chucvu}>
              {chucvu}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              {/* <th className="px-4 py-2">Mã BS</th> */}
              <th className="px-4 py-2">Họ tên</th>
              <th className="px-4 py-2">Ngày sinh</th>
              <th className="px-4 py-2">Số điện thoại</th>
              <th className="px-4 py-2">Email</th>
              <th className="px-4 py-2">Khoa</th>
              <th className="px-4 py-2">Chức vụ</th>
              <th className="px-4 py-2">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {filteredDoctors.map((doctor) => (
              <tr key={doctor.mabs} className="border-b hover:bg-gray-50">
                {/* <td className="px-4 py-2">{doctor.mabs}</td> */}
                <td className="px-4 py-2">{doctor.tenbs}</td>
                <td className="px-4 py-2">{doctor.ngsinh}</td>
                <td className="px-4 py-2">{doctor.sdt}</td>
                <td className="px-4 py-2">{doctor.email}</td>
                <td className="px-4 py-2">{doctor.khoa?.tenkhoa}</td>
                <td className="px-4 py-2">{doctor.chucvu}</td>
                <td className="px-4 py-2">
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(doctor)}
                      className="bg-green-600 hover:bg-green-700 hover:text-gray-200 text-white px-4 py-2 rounded-lg flex items-center"
                    >
                      Sửa
                    </button>
                    <button
                      onClick={() => handleDelete(doctor.mabs)}
                      className="text-white hover:text-gray-200 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg flex items-center"
                    >
                      Xóa
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal Form */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40">
          <div className="bg-white rounded-lg p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">
              {editingId ? 'Cập nhật thông tin bác sĩ' : 'Thêm bác sĩ mới'}
            </h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
              {/* Form fields remain the same... */}
              <div>
                <label className="block text-sm font-medium mb-1">Họ tên</label>
                <input
                  required
                  className="w-full border rounded p-2"
                  value={formData.tenbs}
                  onChange={(e) => setFormData({ ...formData, tenbs: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Ngày sinh</label>
                <input
                  type="date"
                  required
                  className="w-full border rounded p-2"
                  value={formData.ngsinh}
                  onChange={(e) => setFormData({ ...formData, ngsinh: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Giới tính</label>
                <input
                  className="w-full border rounded p-2"
                  value={formData.gioitinh}
                  onChange={(e) => setFormData({ ...formData, gioitinh: e.target.value })}
                >
                </input>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Số điện thoại</label>
                <input
                  required
                  className="w-full border rounded p-2"
                  value={formData.sdt}
                  onChange={(e) => setFormData({ ...formData, sdt: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  required
                  className="w-full border rounded p-2"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Quê quán</label>
                <input
                  className="w-full border rounded p-2"
                  value={formData.diachi}
                  onChange={(e) => setFormData({ ...formData, diachi: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Học vị</label>
                <select
                  className="w-full border rounded p-2"
                  value={formData.hocvi}
                  onChange={(e) => setFormData({ ...formData, hocvi: e.target.value })}
                >
                  <option value="">Chọn Học Vị</option>
                  <option value="Tiến sĩ">Tiến sĩ</option>
                  <option value="Thạc sĩ">Thạc sĩ</option>
                  <option value="Bác sĩ">Bác sĩ</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Chức vụ</label>
                {/* <input
                  className="w-full border rounded p-2"
                  value={formData.chucvu}
                  onChange={(e) => setFormData({ ...formData, chucvu: e.target.value })}
                /> */}
                <select
                  className="border p-2 rounded-lg"
                  value={formData.chucvu}
                  onChange={(e) => setFormData({ ...formData, chucvu: e.target.value })}
                >
                  <option value="">Chọn chức vụ</option>
                  {uniqueChucvu.map((chucvu, index) => (
                    <option key={index} value={chucvu}>
                      {chucvu}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Khoa</label>
                <select
                  className="w-full border rounded p-2"
                  value={formData.makhoa}
                  onChange={(e) => setFormData({ ...formData, makhoa: parseInt(e.target.value) })}
                >
                  <option value="">Chọn khoa</option>
                  {uniqueTenkhoa.map(khoa => (
                    <option key={khoa.makhoa} value={khoa.makhoa}>
                      {khoa.tenkhoa}
                    </option>
                  ))}
                </select>
              </div>
              {/* <div>
                <label className="block text-sm font-medium mb-1">Hệ số lương</label>
                <input
                  type="number"
                  step="0.1"
                  className="w-full border rounded p-2"
                  value={formData.hesoluong}
                  onChange={(e) => setFormData({ ...formData, hesoluong: parseFloat(e.target.value) })}
                />
              </div> */}
              <div className="col-span-2 flex justify-end gap-4 mt-4">
                <button
                  type="button"
                  onClick={() => {
                    setIsModalOpen(false)
                    setFormData({
                      mabs: '',
                      tenbs: '',
                      ngsinh: '',
                      gioitinh: '',
                      diachi: '',
                      sdt: '',
                      email: '',
                      hocvi: '',
                      chucvu: '',
                      makhoa: '',
                      // hesoluong: '',
                    });
                  }}
                  className="px-4 py-2 border rounded hover:bg-gray-100"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  onClick={editingId ? handleUpdated : handleSubmit}
                  className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                  {editingId ? 'Cập nhật' : 'Thêm mới'}
                </button>
                
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeManager;

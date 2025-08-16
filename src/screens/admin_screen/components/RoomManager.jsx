import React, { useState, useEffect } from 'react';
import Toast from './Toast';
import { getAllPk, useAddPk, useDeletePk, useUpdatePk } from '../../../api/pkApi';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { addData, updatedData } from '../../../utils/FetchData';

const RoomManager = () => {
  const [phongkham, setPhongkham] = useState([]);
  const [formData, setFormData] = useState({
    mapk: '',
    tenphong: '',
    vitri: '',
    makhoa: '',
  });
  const [filters, setFilters] = useState({
    sophong: '',
    khoa: '',
  });
  const [uniqueTenkhoa, setUniqueTenkhoa] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [toast, setToast] = useState(null);

  const { data, error, isLoading } = getAllPk();
  
  useEffect(() => {
    if (data) {
      setPhongkham(data);
      setUniqueTenkhoa(
        Array.from(
          new Map(
            data
              .filter(item => item.khoa)
              .map(item => [item.khoa.makhoa, { tenkhoa: item.khoa.tenkhoa, makhoa: item.khoa.makhoa }])
          ).values()
        )
      );
    }
  }, [data]);

  const queryClient = useQueryClient();
  
  const { mutate: deleteRoom } = useDeletePk();
  const { mutate: addRoom } = useMutation({
    mutationFn: (roomData) => addData('/api/phongkham', roomData),
    onSuccess: () => {
      queryClient.invalidateQueries(['phongkham', 'all']);
      showToast("Thêm thành công");
    }
  });

  const { mutate: updateRoom } = useMutation({
    mutationFn: (roomData) => updatedData(`/api/phongkham/${roomData.mapk}`, roomData),
    onSuccess: () => {
      queryClient.invalidateQueries(['phongkham', 'all']);
      showToast("Cập nhật thành công");
    }
  });

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const closeToast = () => {
    setToast(null);
  };

  const handleAdd = () => {
    setEditingId(null);
    setFormData({
      mapk: '',
      tenphong: '',
      vitri: '',
      makhoa: '',
    });
    setIsModalOpen(true);
  };

  const handleEdit = (room) => {
    setEditingId(room.mapk);
    setFormData(room);
    setIsModalOpen(true);
  };

  const handleDelete = (mapk) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa phòng này?')) {
      deleteRoom(parseInt(mapk));
      showToast('Xóa phòng thành công!');
    }
  };

  const handleSubmit = () => {
    const { mapk, ...roomData } = formData;
    addRoom(roomData);
    setIsModalOpen(false);
  };

  const handleUpdate = () => {
    updateRoom(formData);
    setIsModalOpen(false);
  };

  const filteredRooms = phongkham.filter((room) => (
    (filters.sophong === '' || 
     room.tenphong.toLowerCase().includes(filters.sophong.toLowerCase())) &&
    (filters.khoa === '' || room.khoa?.tenkhoa === filters.khoa)
  ));

  return (
    <div className="p-8 text-gray-800">
      {toast && <Toast message={toast.message} type={toast.type} onClose={closeToast} />}

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Quản lý Phòng khám</h1>
        <button
          onClick={handleAdd}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center"
        >
          <span className="mr-2">+</span>
          Thêm Phòng
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <input
          type="text"
          placeholder="Tìm kiếm theo tên phòng..."
          className="border p-2 rounded-lg"
          value={filters.sophong}
          onChange={(e) => setFilters({ ...filters, sophong: e.target.value })}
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
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2">Tên phòng</th>
              <th className="px-4 py-2">Vị trí</th>
              <th className="px-4 py-2">Khoa</th>
              <th className="px-4 py-2">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {filteredRooms.map((room) => (
              <tr key={room.mapk} className="border-b hover:bg-gray-50">
                <td className="px-4 py-2">{room.tenphong}</td>
                <td className="px-4 py-2">{room.vitri}</td>
                <td className="px-4 py-2">{room.khoa?.tenkhoa}</td>
                <td className="px-4 py-2">
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(room)}
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
                    >
                      Sửa
                    </button>
                    <button
                      onClick={() => handleDelete(room.mapk)}
                      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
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

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40">
          <div className="bg-white rounded-lg p-8 max-w-2xl w-full">
            <h2 className="text-xl font-bold mb-4">
              {editingId ? 'Cập nhật thông tin phòng' : 'Thêm phòng mới'}
            </h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Tên phòng</label>
                <input
                  required
                  className="w-full border rounded p-2"
                  value={formData.tenphong}
                  onChange={(e) => setFormData({ ...formData, tenphong: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Vị trí</label>
                <input
                  required
                  className="w-full border rounded p-2"
                  value={formData.vitri}
                  onChange={(e) => setFormData({ ...formData, vitri: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Khoa</label>
                <select
                  required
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
              <div className="flex justify-end gap-4 mt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border rounded hover:bg-gray-100"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={editingId ? handleUpdate : handleSubmit}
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
}

export default RoomManager;
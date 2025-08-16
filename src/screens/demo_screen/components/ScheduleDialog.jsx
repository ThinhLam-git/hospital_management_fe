import React, { useState } from 'react';

const ScheduleDialog = ({ schedule, onClose, onSave }) => {
  const [formData, setFormData] = useState(schedule || {});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = () => {
    setLoading(true);
    setError(null);

    const method = schedule?.mabs ? 'PUT' : 'POST';
    const url = schedule?.mabs
      ? `http://127.0.0.1:8000/api/lichlamviec/${schedule.mabs}/${schedule.mapk}/${schedule.ngaylamviec}/${schedule.calamviec}`
      : 'http://127.0.0.1:8000/api/lichlamviec';

    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    })
      .then((res) => {
        if (!res.ok) throw new Error('Lỗi khi gửi dữ liệu.');
        return res.json();
      })
      .then((data) => {
        setLoading(false);
        onSave(data);
      })
      .catch((err) => {
        setLoading(false);
        setError(err.message || 'Có lỗi xảy ra.');
      });
  };

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-6 rounded shadow-lg w-96">
        <h2 className="text-lg font-bold mb-4">
          {schedule?.mabs ? 'Chỉnh sửa lịch' : 'Thêm lịch mới'}
        </h2>
        {error && (
          <p className="text-red-500 text-sm mb-4">{error}</p>
        )}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
        >
          <label className="block mb-2">
            Mã bác sĩ:
            <input
              type="number"
              value={formData.mabs || ''}
              onChange={(e) =>
                setFormData({ ...formData, mabs: e.target.value })
              }
              className="border p-2 w-full"
              required
            />
          </label>
          <label className="block mb-2">
            Mã phòng khám:
            <input
              type="number"
              value={formData.mapk || ''}
              onChange={(e) =>
                setFormData({ ...formData, mapk: e.target.value })
              }
              className="border p-2 w-full"
              required
            />
          </label>
          <label className="block mb-2">
            Ngày làm việc:
            <input
              type="date"
              value={formData.ngaylamviec || ''}
              onChange={(e) =>
                setFormData({ ...formData, ngaylamviec: e.target.value })
              }
              className="border p-2 w-full"
              required
            />
          </label>
          <label className="block mb-2">
            Ca làm việc:
            <select
              value={formData.calamviec || ''}
              onChange={(e) =>
                setFormData({ ...formData, calamviec: e.target.value })
              }
              className="border p-2 w-full"
              required
            >
              <option value="" disabled>
                Chọn ca làm việc
              </option>
              <option value="1">Sáng (7:30 - 11:00)</option>
              <option value="2">Chiều (13:00 - 16:30)</option>
            </select>
          </label>
          <div className="flex justify-end mt-4">
            <button
              type="button"
              onClick={onClose}
              className="mr-2 bg-gray-500 text-white px-4 py-2 rounded"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={loading}
              className={`px-4 py-2 rounded ${
                loading
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-blue-500 text-white'
              }`}
            >
              {loading ? 'Đang lưu...' : 'Lưu'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ScheduleDialog;

import React, { useEffect, useState } from 'react';
import {Views, Calendar, momentLocalizer } from 'react-big-calendar';
import moment from "moment";
import "../index.css";
import AppointmentEvent from './AppointmentEvent.jsx';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import axios from "axios";
import 'react-big-calendar/lib/css/react-big-calendar.css'

const localizer = momentLocalizer(moment);

const STEP = 5;
const TIME_SLOTS = 60 / STEP;


const ScheduleList = () => {
  const [events, setEvents] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [clinicName, setClinicName] = useState('');
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [clinics, setClinics] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [newSchedule, setNewSchedule] = useState({
    mabs: '',
    mapk: '',
    ngaylamviec: '',
    calamviec: '1', // Default to '1' for morning
  });
  const AddScheduleButton = ({ onAdd }) => (
    <button
      onClick={onAdd}
      className="bg-green-500 text-white p-2 rounded"
    >
      Thêm lịch làm việc
    </button>
  );

  const handleSelectEvent = (event) => {
    setSelectedEvent(event);
    setDialogOpen(true);
  };

  const fetchDoctorsByClinic = async (mapk) => {
    try {
      const response = await axios.get(`http://127.0.0.1:8000/api/bacsi/phongkham/${mapk}`);
      setDoctors(response.data);
    } catch (error) {
      console.error(error);
      alert('Không thể tải danh sách bác sĩ.');
    }
  };  

  const fetchClinic = async () => {
    try {
      const response = await axios.get(`http://127.0.0.1:8000/api/phongkham`);
      setClinics(response.data);
    } catch (error) {
      console.error(error);
      alert('Không thể tải danh sách phòng khám.');
    }
  };  

  const handleAddDialogOpen = async () => {
    setAddDialogOpen(true);
    await fetchClinic(); // Tải danh sách phòng khám khi mở dialog
  };
  
  const handleAddSchedule = async () => {
    try {
      await axios.post('http://127.0.0.1:8000/api/lichlamviec', newSchedule);
      alert('Thêm lịch làm việc thành công!');
      fetchEvents(newSchedule.mapk); // Reload lịch làm việc
      setAddDialogOpen(false);
    } catch (error) {
      console.error(error);
      alert('Không thể thêm lịch làm việc. Vui lòng kiểm tra lại.');
    }
  };

  const fetchEvents = (mapk = '') => {
    setLoading(true);
    const url = mapk
      ? `http://127.0.0.1:8000/api/lichlamviec/phongkham/${mapk}`
      : 'http://127.0.0.1:8000/api/lichlamviec/phongkham/1';
  
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (mapk && data.length > 0 && data[0].phongkham) {
          // Cập nhật tên phòng khám từ phản hồi API
          setClinicName(data[0].phongkham.tenphong);
        } else if (!mapk) {
          setClinicName('Phòng khám 101');
        } else {
          setClinicName('');
        }
  
        const formattedEvents = data.map((item) => {
          let startTime, endTime;
  
          // Xử lý ca làm việc
          if (item.calamviec === '1') {
            startTime = new Date(`${item.ngaylamviec}T07:30:00`);
            endTime = new Date(`${item.ngaylamviec}T11:00:00`);
          } else if (item.calamviec === '2') {
            startTime = new Date(`${item.ngaylamviec}T13:00:00`);
            endTime = new Date(`${item.ngaylamviec}T16:30:00`);
          }
  
          return {
            title: `${item.bacsi.tenbs} (${item.bacsi.chucvu}) - Ca ${item.calamviec}`,
            start: startTime,
            end: endTime,
            resource: item,
            data: { appointment: item },
          };
        });
  
        setEvents(formattedEvents);
        setLoading(false);
      })
      .catch((error) => {
        setLoading(false);
        console.error(error);
      });
  };

  const handleSearch = async () => {
    await fetchEvents(searchQuery); // Tải lịch làm việc
    await fetchDoctorsByClinic(searchQuery); // Tải bác sĩ cùng khoa
  };


  const handleDeleteEvent = async () => {
    if (selectedEvent) {
      const { resource } = selectedEvent;
      const { mabs, mapk, ngaylamviec, calamviec } = resource;
  
      try {
        await axios.delete(
          `http://127.0.0.1:8000/api/lichlamviec/${mabs}/${mapk}/${ngaylamviec}/${calamviec}`
        );
        alert("Xóa lịch làm việc thành công!");
        fetchEvents(mapk);
        setDialogOpen(false);
      } catch (error) {
        alert("Không thể xóa lịch.");
        console.error(error);
      }
    }};

  const components = {
    event: ({ event }) => {
      const { data } = event; // Lấy dữ liệu `data` từ event
      if (data?.appointment) {
        return <AppointmentEvent appointment={event.data.appointment} />;
      }
      return null; // Trường hợp không có dữ liệu
    },
  };

  useEffect(() => {
    fetchEvents();
  }, []);

return (
  <div className="p-4">
    <h1 className="text-2xl font-bold mb-4 text-black">
      Lịch làm việc {clinicName && <span className="text-blue-600">({clinicName})</span>}
    </h1>
    <div className="mb-4 flex items-center gap-2">
      <input
        type="text"
        className="border p-2 rounded mr-2 text-black"
        placeholder="Nhập mã phòng..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <button
        className="bg-blue-500 text-white p-2 rounded"
        onClick={handleSearch}
      >
        Tìm kiếm
      </button>
      <AddScheduleButton onAdd={handleAddDialogOpen} />
    </div>
    {loading ? (
      <p>Đang tải dữ liệu...</p>
    ) : (
      <Calendar
        localizer={localizer}
        defaultView={Views.WEEK}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 500 }}
        onSelectEvent={handleSelectEvent}
        min={new Date(1970, 1, 1, 7, 0)} // Bắt đầu từ 7:00 AM
        max={new Date(1970, 1, 1, 17, 0)} // Kết thúc lúc 5:00 PM
        step={STEP}
        timeslots={TIME_SLOTS}
        components={components}
      />
    )}
    {selectedEvent && (
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
        <DialogTitle>Chi tiết lịch làm việc</DialogTitle>
        <DialogContent>
          {selectedEvent.resource && (
            <>
              <p>Bác sĩ: {selectedEvent.resource.bacsi.tenbs}</p>
              <p>Ngày sinh: {selectedEvent.resource.bacsi.ngsinh}</p>
              <p>Chức vụ: {selectedEvent.resource.bacsi.chucvu}</p>
              <p>Học vị: {selectedEvent.resource.bacsi.hocvi}</p>
              <p>Phòng khám: {selectedEvent.resource.phongkham.tenphong}</p>
              <p>Vị trí: {selectedEvent.resource.phongkham.vitri}</p>
              <p>Ngày làm việc: {selectedEvent.resource.ngaylamviec}</p>
              <p>
                Ca làm việc:{' '}
                {selectedEvent.resource.calamviec === '1'
                  ? 'Sáng (7:30 - 11:00)'
                  : 'Chiều (13:00 - 16:30)'}
              </p>
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)} color="primary">
            Đóng
          </Button>
          <Button onClick={handleDeleteEvent} color="secondary">
            Xóa
          </Button>
        </DialogActions>
      </Dialog>
    )}
    <Dialog
  open={addDialogOpen}
  onClose={() => setAddDialogOpen(false)}
  fullWidth
  maxWidth="sm"
  className="rounded-lg shadow-lg"
>
  <DialogTitle>
    <h2 className="text-lg font-semibold text-gray-700">Thêm Lịch Làm Việc</h2>
  </DialogTitle>
  <DialogContent>
    <div className="flex flex-col gap-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Phòng khám
        </label>
        <select
          value={newSchedule.mapk}
          onChange={(e) => {
            const selectedMapk = e.target.value;
            setNewSchedule({ ...newSchedule, mapk: selectedMapk });
            if (selectedMapk) {
              fetchDoctorsByClinic(selectedMapk); // Gọi hàm fetchDoctorsByClinic
            }
          }}
          className="border border-gray-300 rounded-lg p-3 w-full text-gray-600 focus:outline-none focus:ring focus:ring-blue-500"
        >
          <option value="">Chọn phòng khám</option>
          {clinics.map((clinic) => (
            <option key={clinic.mapk} value={clinic.mapk}>
              {clinic.tenphong} - {clinic.tenkhoa}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Mã bác sĩ
        </label>
        <select
          value={newSchedule.mabs}
          onChange={(e) => setNewSchedule({ ...newSchedule, mabs: e.target.value })}
          className="border border-gray-300 rounded-lg p-3 w-full text-gray-600 focus:outline-none focus:ring focus:ring-blue-500"
        >
          <option value="">Chọn bác sĩ</option>
          {doctors.map((doctor) => (
            <option key={doctor.mabs} value={doctor.mabs}>
              {doctor.tenbs} - {doctor.chucvu}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Ca làm việc
        </label>
        <select
          value={newSchedule.calamviec}
          onChange={(e) => setNewSchedule({ ...newSchedule, calamviec: e.target.value })}
          className="border border-gray-300 rounded-lg p-3 w-full text-gray-600 focus:outline-none focus:ring focus:ring-blue-500"
        >
          <option value="1">Sáng</option>
          <option value="2">Chiều</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Ngày làm việc
        </label>
        <input
          type="date"
          value={newSchedule.ngaylamviec}
          onChange={(e) => setNewSchedule({ ...newSchedule, ngaylamviec: e.target.value })}
          className="border border-gray-300 rounded-lg p-3 w-full text-gray-600 focus:outline-none focus:ring focus:ring-blue-500"
        />
      </div>
    </div>
  </DialogContent>
  <DialogActions className="flex justify-end gap-4 px-6 py-4">
    <Button
      onClick={() => setAddDialogOpen(false)}
      className="bg-gray-200 text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-300"
    >
      Hủy
    </Button>
    <Button
      onClick={handleAddSchedule}
      className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
    >
      Thêm
    </Button>
  </DialogActions>
</Dialog>
  </div>
);
}

export default ScheduleList;

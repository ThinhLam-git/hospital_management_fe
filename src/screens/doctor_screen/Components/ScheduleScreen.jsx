import React, { useEffect, useState } from 'react';
import { Views, Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import '../index.css';
import AppointmentEvent from './AppointmentEvent.jsx';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import axios from 'axios';
import 'react-big-calendar/lib/css/react-big-calendar.css';

const localizer = momentLocalizer(moment);
const STEP = 5;
const TIME_SLOTS = 60 / STEP;

const ScheduleScreen = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const fetchSchedules = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://127.0.0.1:8000/api/lichlamviec/bacsi/1');
      const formattedEvents = response.data.map((item) => {
        const startTime = item.calamviec === '1'
          ? new Date(`${item.ngaylamviec}T07:30:00`)
          : new Date(`${item.ngaylamviec}T13:00:00`);
        const endTime = item.calamviec === '1'
          ? new Date(`${item.ngaylamviec}T11:00:00`)
          : new Date(`${item.ngaylamviec}T16:30:00`);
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
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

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
    fetchSchedules();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4 text-black">Lịch làm việc của bác sĩ</h1>
      {loading ? (
        <p className='text-black'>Đang tải dữ liệu...</p>
      ) : (
        <Calendar
          localizer={localizer}
          defaultView={Views.WEEK}
          events={events}
          startAccessor="start"
          endAccessor="end"
          style={{ height: 500} }
          components={components}
          onSelectEvent={(event) => {
            setSelectedEvent(event);
            setDialogOpen(true);
          }}
          min={new Date(1970, 1, 1, 7, 0)}
          max={new Date(1970, 1, 1, 17, 0)}
          step={STEP}
          timeslots={TIME_SLOTS}
        />
      )}
      {selectedEvent && (
        <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
          <DialogTitle>Chi tiết lịch làm việc</DialogTitle>
          <DialogContent>
            <p>Bác sĩ: {selectedEvent.resource.bacsi.tenbs}</p>
            <p>Ngày làm việc: {selectedEvent.resource.ngaylamviec}</p>
            <p>Ca làm việc: {selectedEvent.resource.calamviec === '1' ? 'Sáng' : 'Chiều'}</p>
            <p>Phòng khám: {selectedEvent.resource.phongkham.tenphong}</p>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDialogOpen(false)}>Đóng</Button>
          </DialogActions>
        </Dialog>
      )}
    </div>
  );
};

export default ScheduleScreen;

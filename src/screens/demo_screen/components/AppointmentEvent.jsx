import React from 'react';
import './AppointmentEvent.css'; // File CSS riêng để style

const background ='rgb(90, 216, 170)' ||'rgb(202, 187, 187)';

const AppointmentEvent = ({ appointment,isMonthView }) => {
  const { ngaylamviec, calamviec, bacsi, phongkham } = appointment;

  // Chuyển ca làm việc thành dạng chữ
  const calamviecText =
    calamviec === '1'
      ? 'Sáng (7:30 - 11:00)'
      : calamviec === '2'
      ? 'Chiều (13:00 - 16:30)'
      : 'Không xác định';

  return (
    <div
      className="appointment-event"
      style={{
        backgroundColor: background,
        ...(isMonthView ? { overflow: 'hidden', height: '28px' } : {}),
      }}
    >
    <div className="appointment-event">
      <div className="appointment-info">
        <div>
          <strong className="appointment-abc">Ngày làm việc:</strong> {ngaylamviec}
        </div>
        <div>
          <strong className="appointment-abc">Ca làm việc:</strong> {calamviecText}
        </div>
        <div>
          <strong className="appointment-abc">Bác sĩ:</strong> {bacsi.tenbs}
        </div>
        <div>
          <strong className="appointment-abc">Học vị:</strong> {bacsi.hocvi}
        </div>
        <div>
          <strong className="appointment-abc">Chức vụ:</strong> {bacsi.chucvu}
        </div>
        <div>
          <strong className="appointment-abc">Tên phòng:</strong> {phongkham.tenphong}
        </div>
        <div>
          <strong className="appointment-abc">Vị trí:</strong> {phongkham.vitri}
        </div>
      </div>
    </div>
    </div>
  );
};

export default AppointmentEvent;

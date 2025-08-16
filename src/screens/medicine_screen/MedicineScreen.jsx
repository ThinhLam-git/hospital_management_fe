import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, Navigate } from 'react-router-dom';
import { RiAdminFill } from "react-icons/ri";
import MedicineManager from './Components/MedicineManager';

const MedicineScreen = () => {
  const [value, setValue] = useState('employee');

  // Effect hook to set the default tab based on the URL path on page load or refresh
  // useEffect(() => {
  //   if (window.location.pathname === '/') {
  //     setValue('employee');
  //   } else if (window.location.pathname === '/patient') {
  //     setValue('patient');
  //   } else if (window.location.pathname === '/room') {
  //     setValue('room');
  //   } else if (window.location.pathname === '/report') {
  //     setValue('report');
  //   }
  // }, []);

  const handleClick = (state) => {
    setValue(state);
  };
  //hàm set logout
  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div>
      <nav className="text-gray-800 font-bold flex bg-orange-600 p-3 rounded">
        <RiAdminFill className='text-white w-6 h-6' />
        <h1 className='text-white font-bold ml-2 mr-5'>Dược sĩ Hải</h1>
        {/* <ul>
          <Link
            to='/'
            className={`ml-5 border border-green-600 rounded-xl p-2
                      ${value === 'employee' ? `bg-white text-green-600` : `bg-green-600 text-white`}`}
            onClick={() => handleClick('employee')}
          >
            Nhân viên
          </Link>
        </ul>
        <ul>
          <Link
            to='/patient'
            className={`ml-5 border border-green-600 rounded-xl p-2
                      ${value === 'patient' ? `bg-white text-green-600` : `bg-green-600 text-white`}`}
            onClick={() => handleClick('patient')}
          >
            Bệnh nhân
          </Link>
        </ul>
        <ul>
          <Link
            to='/room'
            className={`ml-5 border border-green-600 rounded-xl p-2
                      ${value === 'room' ? `bg-white text-green-600` : `bg-green-600 text-white`}`}
            onClick={() => handleClick('room')}
          >
            Phòng
          </Link>
        </ul>
        <ul>
          <Link
            to='/report'
            className={`ml-5 border border-green-600 rounded-xl p-2
                      ${value === 'report' ? `bg-white text-green-600` : `bg-green-600 text-white`}`}
            onClick={() => handleClick('report')}
          >
            Thống kê
          </Link>
        </ul> */}
        <a onClick={handleLogout} href='' className='self-end font-bold ml-auto mr-2 text-white hover:text-opacity-75 hover:text-red-500 underline'>Đăng Xuất</a>
      </nav>

      {/* <Routes>
        <Route path="/" element={<EmployeeManager />} />
        <Route path="/patient" element={<PatientManager />} />
        <Route path="/room" element={<RoomManager />} />
        <Route path="/report" element={<ReportManager />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
       */}

	    <MedicineManager/>
    </div>
  );
};

export default MedicineScreen;

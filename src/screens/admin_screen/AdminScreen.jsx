import EmployeeManager from "./components/EmployeeManager";
import RoomManager from "./components/RoomManager";
import ReportManager from "./components/ReportManager";
import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom';
import { RiAdminFill } from "react-icons/ri";
import ScheduleList from "../demo_screen/components/ScheduleList";

const AdminScreen = () => {
  const [value, setValue] = useState('employee');
  const navigate = useNavigate();

  useEffect(() => {
    const path = window.location.pathname;
    if (path.endsWith('/admin')) setValue('employee');
    else if (path.endsWith('/admin/room')) setValue('room');
    else if (path.endsWith('/admin/report')) setValue('report');
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div>
      <nav className="text-gray-800 font-bold flex bg-green-600 p-3 rounded">
        <RiAdminFill className='text-white w-6 h-6' />
        <h1 className='text-white font-bold ml-2 mr-5'>Admin</h1>
        <ul>
          <Link
            to='/admin'
            className={`ml-5 border border-green-600 rounded-xl p-2
                      ${value === 'employee' ? 'bg-white text-green-600' : 'bg-green-600 text-white'}`}
            onClick={() => setValue('employee')}
          >
            Nhân viên
          </Link>
        </ul>
        <ul>
          <Link
            to='/admin/room'
            className={`ml-5 border border-green-600 rounded-xl p-2
                      ${value === 'room' ? 'bg-white text-green-600' : 'bg-green-600 text-white'}`}
            onClick={() => setValue('room')}
          >
            Phòng
          </Link>
        </ul>
        <ul>
          <Link
            to='/admin/schedule'
            className={`ml-5 border border-green-600 rounded-xl p-2
                      ${value === 'report' ? 'bg-white text-green-600' : 'bg-green-600 text-white'}`}
            onClick={() => setValue('report')}
          >
            Lịch
          </Link>
        </ul>
        <button 
          onClick={handleLogout}
          className='self-end font-bold ml-auto mr-2 text-white hover:text-opacity-75 hover:text-red-500 underline'
        >
          Đăng Xuất
        </button>
      </nav>
      <Routes>
        <Route path="/" element={<EmployeeManager />} />
        <Route path="/room" element={<RoomManager />} />
        <Route path="/schedule" element={<ScheduleList />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </div>
  );
};

export default AdminScreen;
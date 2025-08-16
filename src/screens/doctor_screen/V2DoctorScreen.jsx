import React, { useState, useEffect } from 'react'
import Dashboard from './Components/Dashboard';
import DoctorScreen from './DoctorScreen';
import { RiAdminFill } from "react-icons/ri";
import { Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom';
import ScheduleScreen from './Components/ScheduleScreen';


const V2DoctorScreen = () => {
    const [value, setValue] = useState('doctor');
    const navigate = useNavigate();

    useEffect(() => {
        const path = window.location.pathname;
        if (path.endsWith('/doctor')) setValue('doctor');
        else if (path.endsWith('/admin/schedule')) setValue('schedule');
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <div>
            <nav className="text-gray-800 font-bold flex bg-green-600 p-3 rounded">
                <RiAdminFill className='text-white w-6 h-6' />
                <h1 className='text-white font-bold ml-2 mr-5'>Bs. Vũ Hải Tâm</h1>
                <ul>
                    <Link
                        to='/doctor'
                        className={`ml-5 border border-green-600 rounded-xl p-2
                      ${value === 'doctor' ? 'bg-white text-green-600' : 'bg-green-600 text-white'}`}
                        onClick={() => setValue('doctor')}
                    >
                        Nhân viên
                    </Link>
                </ul>
                <ul>
                    <Link
                        to='/doctor/schedule'
                        className={`ml-5 border border-green-600 rounded-xl p-2
                      ${value === 'schedule' ? 'bg-white text-green-600' : 'bg-green-600 text-white'}`}
                        onClick={() => setValue('schedule')}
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
                <Route path="/" element={<DoctorScreen />} />
                <Route path="/schedule" element={<ScheduleScreen />} />
                <Route path="*" element={<Navigate to="/doctor" replace />} />
            </Routes>

        </div>
    )
}

export default V2DoctorScreen
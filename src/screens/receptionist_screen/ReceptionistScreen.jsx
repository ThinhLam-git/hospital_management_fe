// import EmployeeManager from "./components/EmployeeManager";
import PatientManager from "./components/PatientManager"; 
// import RoomManager from "./components/RoomManager";
// import ReportManager from "./components/ReportManager";
import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, Navigate } from 'react-router-dom';
import { RiAdminFill } from "react-icons/ri";
import ExaminationManager from "./Components/ExaminationManager";
import InvoiceManagement from "./Components/InvoiceTable";
import InvoicePrint from "../invoice_screen/components/InvoicePrint";

const ReceptionistScreen = () => {
  const [value, setValue] = useState('patient');

  // Effect hook to set the default tab based on the URL path on page load or refresh
  useEffect(() => {
    if (window.location.pathname === '/') {
      setValue('patient');
    } else if (window.location.pathname === '/examination') {
      setValue('examination');
    } else if (window.location.pathname === '/invoice') {
      setValue('invoice');
    }
  }, []);

  const handleClick = (state) => {
    setValue(state);
  };
  //hàm logout nhaaa
  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div>
      <nav className="text-gray-800 font-bold flex bg-pink-600 p-3 rounded">
        <RiAdminFill className='text-white w-6 h-6' />
        <h1 className='text-white font-bold ml-2 mr-5'>Lễ tân</h1>
        <ul>
          <Link
            to='/reception'
            className={`ml-5 border border-pink-600 rounded-xl p-2
                      ${value === 'patient' ? `bg-white text-pink-600` : `bg-pink-600 text-white`}`}
            onClick={() => handleClick('patient')}
          >
            Bệnh nhân
          </Link>
        </ul>
        <ul>
          <Link
            to='/reception/examination'
            className={`ml-5 border border-pink-600 rounded-xl p-2
                      ${value === 'examination' ? `bg-white text-pink-600` : `bg-pink-600 text-white`}`}
            onClick={() => handleClick('examination')}
          >
            Khám bệnh
          </Link>
        </ul>
        <ul>
          <Link
            to='/reception/invoice'
            className={`ml-5 border border-pink-600 rounded-xl p-2
                      ${value === 'invoice' ? `bg-white text-pink-600` : `bg-pink-600 text-white`}`}
            onClick={() => handleClick('invoice')}
          >
            Hóa đơn
          </Link>
        </ul>
        <a onClick={handleLogout} href='' className='self-end font-bold ml-auto mr-2 text-white hover:text-opacity-75 hover:text-red-500 underline'>Đăng Xuất</a>
      </nav>

      <Routes>
        <Route path="/" element={<PatientManager />} />
        <Route path="/examination" element={<ExaminationManager />} />
        <Route path="/invoice" element={<InvoiceManagement />} />
        {/* <Route path="/print" element={<InvoicePrint />} /> */}
        <Route path="*" element={<Navigate to="/reception" replace />} />
      </Routes>
      {/* <InvoiceManagement/> */}

    </div>
  );
};

export default ReceptionistScreen;

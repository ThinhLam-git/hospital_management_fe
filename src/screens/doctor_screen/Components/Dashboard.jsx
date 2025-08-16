import React from 'react'
import { FaUserDoctor } from "react-icons/fa6";

const Dashboard = ({ handleLogout, doctorName = "Tâm", ...props }) => {
  return (
    <div {...props}>
      <FaUserDoctor className='text-white w-6 h-6' />
      <h1 className='text-white font-bold ml-4'>{doctorName}</h1>

      {/* <img src='public/logo.png' alt='logo' style={{ width: "35px", height: "35px" }} className='ml-[40%]' /> */}
      <a onClick={handleLogout} href='' className='self-end font-bold ml-auto mr-2 text-white hover:text-opacity-75 hover:text-red-500 underline'>Đăng Xuất</a>
    </div>
  )
}

export default Dashboard
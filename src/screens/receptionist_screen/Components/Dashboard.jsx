import React from 'react'
import { FaUserDoctor } from "react-icons/fa6";

const Dashboard = ({ doctorName = "Nhân", ...props }) => {
  return (
    <div {...props}>
      <FaUserDoctor className='text-black w-6 h-6' />
      <h1 className='text-black font-bold ml-4'>{doctorName}</h1>

      <a href='' className='self-end ml-auto mr-2 text-red-600 hover:text-opacity-75 hover:text-red-900 underline'>Đăng Xuất</a>
    </div>
  )
}

export default Dashboard
import React from 'react'

const AddHsbaModal = () => {
    return (
        <div className="modal fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-primaryBg text-gray-900 p-6 rounded-lg shadow-lg w-3/4 max-h-[80%] overflow-y-auto">
                <h2 className="text-xl w-1/2 font-semibold mb-4">Tạo mới Hồ sơ bệnh án</h2>
                {/* Nút Tạo mới */}
                <div className="flex  ">
                    <button
                        className="bg-red-500 text-white px-4 py-2 rounded mr-2"
                        onClick={() => setIsModalOpen(false)}
                    >
                        Hủy
                    </button>
                    <button
                        className="bg-blue-500 text-white px-4 py-2 rounded"
                        onClick={() => saveHsba({})}
                    >
                        Tạo mới
                    </button>
                </div>
                {/* Table Hiển Thị Bệnh Nhân */}
                <div className="overflow-x-auto mb-4">
                    <table className="min-w-full table-auto border-collapse border border-gray-200">
                        <thead>
                            <tr className="bg-gray-100">
                                <th className="border border-gray-300 px-4 py-2">Tên</th>
                                <th className="border border-gray-300 px-4 py-2">Ngày sinh</th>
                                <th className="border border-gray-300 px-4 py-2">Giới tính</th>
                                <th className="border border-gray-300 px-4 py-2">Hành động</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mappedPatients.map((patient, index) => (
                                <tr className='text-black' key={index}>
                                    <td className="border border-gray-300 px-4 py-2">{patient.name}</td>
                                    <td className="border border-gray-300 px-4 py-2">{patient.birthday}</td>
                                    <td className="border border-gray-300 px-4 py-2">{patient.sex}</td>
                                    <td className="border border-gray-300 px-4 py-2">
                                        <button
                                            className="bg-green-500 text-white px-4 py-1 rounded"
                                            onClick={() => newHsba(patient)}
                                        >
                                            Chọn
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

            </div>
        </div>
    )
}

export default AddHsbaModal
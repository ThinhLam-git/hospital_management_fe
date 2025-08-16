import React, { useState } from 'react';
import FormatDay from '../../../utils/FormatDay.jsx';

const ListPatients = ({ newHsba, allHsba, defaultData, results, viewHsba, ...props }) => {
    // Trạng thái lưu các hàng được chọn
    const [selectedPatients, setSelectedPatients] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // console.log("🚀 ~ ListPatients ~ selectedPatients:", selectedPatients)

    // Sắp xếp danh sách theo ngày tăng dần
    const sortedResults = defaultData?.sort((a, b) => {
        const dateA = new Date(a.day);
        const dateB = new Date(b.day);
        return dateA - dateB; // Sắp xếp tăng dần
    });

    // Xử lý chọn hàng
    const handleRowClick = (item) => {
        setSelectedPatients([item]); // Chỉ lưu 1 ID được chọn (hoặc tùy chỉnh nhiều ID nếu cần)
        setIsModalOpen(true); // Mở modal
    };

    // Đóng modal
    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedPatients([]);
    };

    //Xử lí xem khi bs nhấn nút xem
    const handleWatchHsba = () => {
        viewHsba(selectedPatients)
        setIsModalOpen(false);
    }


    return (
        <div
            {...props}
            className="bg-primaryBg ml-1 h-[57%] flex flex-col mt-2 rounded-md border-[1px] border-green-600 text-black overflow-auto"
        >
            <table className="table-auto w-full border-collapse border border-gray-500">
                {/* Table Header */}
                <thead className="bg-green-600 text-white">
                    <tr>
                        <th className="border border-gray-500 px-4 py-2">Tên</th>
                        <th className="border border-gray-500 px-4 py-2">Ngày khám</th>
                        <th className="border border-gray-500 px-4 py-2">SĐT</th>
                    </tr>
                </thead>
                {/* Table Body */}
                <tbody>
                    {results && results.length > 0 ? (
                        results.map((item, index) => (
                            <tr
                                key={item.idba}
                                className={`${selectedPatients.includes(index) ? 'bg-blue-400' : index % 2 === 0 ? 'bg-green-300' : 'bg-gray-100'} 
                                hover:bg-opacity-80 cursor-pointer`}
                                onClick={() => handleRowClick(item)}
                            >
                                <td className="border border-gray-500 px-3 py-3 max-w-28">{item.patient.name}</td>
                                <td className="border border-gray-500 px-3 py-3">{item.day}</td>
                                <td className="border border-gray-500 px-3 py-2">{item.patient.phone}</td>
                            </tr>
                        ))
                    ) : (
                        props.isloading ? (
                            <tr>
                                <td
                                    className="border font-bold border-gray-500 px-4 py-2 text-center text-green-600"
                                    colSpan="3">
                                    Loading.......
                                </td>
                            </tr>
                        ) : (
                            allHsba ? (sortedResults.map((item, index) => (
                                <tr
                                    key={index}
                                    className={`${index % 2 === 0 ? 'bg-gray-300' : 'bg-gray-200'} hover:bg-opacity-20 cursor-pointer`}
                                    onClick={() => handleRowClick(item)}
                                >
                                    <td className="border border-gray-500 px-3 py-3 max-w-28">{item.patient.name}</td>
                                    <td className="border border-gray-500 px-3 py-3">{item.day}</td>
                                    <td className="border border-gray-500 px-3 py-2">{item.patient.phone}</td>
                                </tr>
                            ))) : (
                                <tr>
                                    <td
                                        className="border font-bold border-gray-500 px-4 py-2 text-center text-green-600"
                                        colSpan="3">
                                        Không tìm thấy
                                    </td>
                                </tr>
                            )
                        )
                    )
                    }
                </tbody>
            </table>
            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-gray-700 bg-opacity-75 flex justify-center items-center z-50">
                    <div className="bg-white p-6 rounded-lg shadow-lg w-[40%]">
                        <h2 className="text-2xl font-bold mb-4">Hồ sơ bệnh án</h2>
                        {selectedPatients.map((patients, index) => (
                            <div key={index}>
                                <p>Bệnh nhân: {patients.patient.name || "Chưa xác định"}</p>
                                <p>Ngày khám: {patients.day || "Chưa xác định"}</p>
                                <p>SĐT: {patients.patient.phone || "Chưa xác định"}</p>
                            </div>
                        ))}
                        <div className="flex justify-between mt-6">
                            <div className="flex space-x-4">
                                <button
                                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                                    onClick={handleWatchHsba}
                                >
                                    Xem
                                </button>
                            </div>
                            <button
                                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                                onClick={closeModal}
                            >
                                Đóng
                            </button>
                        </div>

                    </div>
                </div>
            )}
        </div>
    );
};

export default ListPatients;

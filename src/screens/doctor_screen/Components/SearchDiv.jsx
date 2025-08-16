import React, { useState } from 'react';
import formatDate from '../../../utils/FormatDay';

const SearchDiv = ({ openModalHsba, setAllHsba, data, setResults, ...props }) => {
    const [filters, setFilters] = useState({
        dayFrom: "",
        dayTo: "",
        name: "",
        phone: "",
    });
    // console.log("🚀 ~ SearchDiv ~ filters:", filters)

    const hanldOpenModalHsba = () => {
        openModalHsba()
    }

    const FormatFilterDay = (filterday) => {
        const dateObj = new Date(filterday);

        // Lấy ngày, tháng, và năm
        const day = dateObj.getDate().toString().padStart(2, '0'); // Đảm bảo 2 chữ số
        const month = (dateObj.getMonth() + 1).toString().padStart(2, '0'); // Tháng bắt đầu từ 0
        const year = dateObj.getFullYear();

        // Định dạng lại ngày
        const formattedDate = `${day}/${month}/${year}`;
        return formattedDate
    }

    const handleInputChange = (event) => {
        const { name, value } = event.target;
        const newFilters = { ...filters, [name]: value };
        setFilters(newFilters);
    };

    const handleSearch = (newFilters) => {
        // Chuyển đổi yyyy-MM-dd thành Date
        const dayFromTime = new Date(newFilters.dayFrom).getTime();
        const dayToTime = new Date(newFilters.dayTo).getTime();

        const filteredData = data.filter((item) => {
            // Nếu trống thì hiện tất cả dữ liệu
            if (
                newFilters.dayFrom === "" &&
                newFilters.dayTo === "" &&
                newFilters.name === "" &&
                newFilters.phone === ""
            ) {
                return true;
            }
            // Chuyển đổi DD/MM/YYYY thành Date
            const [day, month, year] = item.day.split("/");
            const dayData = new Date(`${year}-${month}-${day}`).getTime();
            const matchName = item.patient.name
                .toLowerCase()
                .includes(newFilters.name.toLowerCase());
            const matchDayFrom = dayFromTime ? dayData >= dayFromTime : true;
            const matchDayTo = dayToTime ? dayData <= dayToTime : true;
            const matchPhone = item.patient.phone.includes(newFilters.phone);

            return matchDayFrom && matchDayTo && matchName && matchPhone;
        });

        setAllHsba(false)
        setResults(filteredData);
    };

    const handleCancel = () => {
        setFilters({
            dayFrom: "",
            dayTo: "",
            name: "",
            phone: "",
        });
        const filteredData = data.filter((item) => {
            return true;
        });
        setAllHsba(true)
        setResults(filteredData);
    };

    const handleToday = () => {
        const today = new Date();
        const dayTo = today.toISOString().split('T')[0]; // Lấy ngày hôm nay theo định dạng yyyy-mm-dd
        const dayFrom = dayTo; // Đặt ngày bắt đầu và kết thúc là ngày hôm nay

        const newFilters = { ...filters, dayFrom, dayTo };

        // Cập nhật kết quả với bộ lọc mới
        setFilters(newFilters);
        handleSearch(newFilters);
    };

    return (
        <div
            {...props}
            className="bg-primaryBg border-[1px] border-green-600 w-[96%] h-1/3 flex text-[#374151] ml-2 mt-2 pb-4 rounded-md shadow-lg hover:shadow-2xl transition-shadow duration-300 ease-in-out"
        >
            <div className="input_container flex flex-col mt-4 text-black ml-8">
                Từ ngày <input
                    className='rounded'
                    type="date"
                    name="dayFrom"
                    value={filters.dayFrom}
                    placeholder='01/01/2000'
                    onChange={handleInputChange}
                />
                Đến ngày <input
                    className='rounded'
                    type="date"
                    name="dayTo"
                    value={filters.dayTo}
                    placeholder='31/12/2999'
                    onChange={handleInputChange}
                />
                Tên bệnh nhân <input
                    type="text"
                    className='rounded'
                    name="name"
                    value={filters.name}
                    placeholder='Tên bệnh nhân'
                    onChange={handleInputChange}
                />
                Số điện thoại<input
                    type="text"
                    className='rounded'
                    name="phone"
                    value={filters.phone}
                    placeholder='098xxxx'
                    onChange={handleInputChange}
                />
            </div>
            <div className="search_container flex flex-col justify-around ml-10 text-black mt-4">
                <button
                    className='bg-green-600 text-white p-2 rounded-xl active:bg-white active:text-green-600 hover:bg-green-500'
                    onClick={() => handleSearch(filters)}
                >
                    Tìm kiếm
                </button>
                <button
                    className='bg-green-600 text-white p-2 rounded-xl active:bg-white active:text-green-600 hover:bg-green-500'
                    onClick={() => handleCancel()}
                >
                    Hủy
                </button>
                <button
                    className='bg-green-600 text-white p-2 rounded-xl active:bg-white active:text-green-600 hover:bg-green-500'
                    onClick={handleToday}
                >
                    Hôm nay
                </button>
                <button
                    className="bg-green-600 mt-4 text-white p-2 rounded-xl active:bg-white active:text-green-600 hover:bg-green-500"
                    onClick={hanldOpenModalHsba}
                >
                    Tạo HSBA
                </button>
            </div>
        </div>
    );
};

export default SearchDiv;

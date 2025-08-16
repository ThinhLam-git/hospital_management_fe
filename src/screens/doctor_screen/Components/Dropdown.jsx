import React, { useState } from 'react'
import Select from "react-select";
import { customStyles } from '../../../utils/DropdownStyle';
import FormattedVND from '../../../utils/FormattedVND';

const Dropdown = ({ handleSendData, fullDataCls, options, ...props }) => {


  const [values, setValues] = useState([])
  const [List, setList] = useState([])


  const handleChange = (option) => {
    setValues(option)
  }

  const handleAdd = () => {
    if (values.length > 0) {
      const newItems = values.filter(
        (item) => !List.some((existing) => existing.value === item.value)
      )
      const updatedList = [...List, ...newItems];
      setList(updatedList);
      setValues([]);

      // Truyền dữ liệu lên component cha
      const dataToSend = updatedList.map(item => {
        const matchedData = fullDataCls.find(data => data.value === item.value);
        return {
          idcls: item.value,
          // label: item.label,
          // cost: matchedData ? matchedData.cost : 0,
        };
      });
      handleSendData(dataToSend); // Gọi callback
    }
  }

// console.log('List:', List);
const handleErase = () => {
  setList([])
  handleSendData([])
  // setTotalCost(0)
}


const totalCost = List.reduce((sum, item) => {
  const matchedData = fullDataCls.find(data => data.value === item.value);
  return sum + (matchedData ? Number(matchedData.cost) : 0);
}, 0);


return (
  <div {...props}>
    <div className="add_eraser p-5">
      {options && options.length > 0 ? (
        <Select
          options={options}
          isMulti
          name="values"
          className="basic-multi-select"
          classNamePrefix="select"
          styles={customStyles}
          value={values}
          onChange={handleChange}
        />
      ) : (
        <div
          className='font-bold text-green-600 border-2 border-gray-700 w-[100%] bg-white py-3 rounded-xl'
        >
          <p className='ml-3' >Loading.........</p>
        </div>
      )}

      <button
        className='bg-white py-2 px-5 mt-3 rounded-xl active:bg-gray-500 hover:bg-gray-300'
        onClick={handleAdd}
      >
        Thêm
      </button>
      <button
        className='bg-white p-2 mt-3 ml-32 rounded-xl active:bg-gray-500 hover:bg-gray-300'
        onClick={handleErase}
      >
        Xóa đanh sách  đã có
      </button>
    </div>

    <div className='border-2 border-gray-700 w-[57%] max-w-[57%] max-h-[100%] rounded-lg ml-1 overflow-y-auto'>
      {List && List.length > 0 ? (
        List.map(item => {
          // Tìm `cost` tương ứng từ `fullDataCls`
          const matchedData = fullDataCls.find(data => data.value === item.value);
          const cost = matchedData ? matchedData.cost : 0;
          return (
            <ul key={item.value} className='ml-2 mt-1 flex justify-between'>
              <p>{item.label}</p>
              {props.label === 'Cận lâm sàng' ? <p className='mr-3'>{FormattedVND(cost)}</p> : <p></p>}
            </ul>
          )
        }
        )
      ) : (
        <ul className='ml-2 mt-1'>{`Chưa có ${props.label} ....`}</ul>
      )}
    </div>
    {props.label === 'Cận lâm sàng' ? (<div className="money w-full ml-[80%] mt-2">
      <p>Thành tiền</p>
      <input
        type="text"
        value={FormattedVND(totalCost)}
        id={`money${props.label}`}
        aria-label={`money${props.label}`}
        className='cursor-not-allowed bg-white border-2 rounded-md shadow-md p-1'
        disabled
      />
    </div>) : (
      <div></div>
    )}
  </div>
)
}

export default Dropdown
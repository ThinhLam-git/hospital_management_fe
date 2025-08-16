import React, { useState, useEffect } from 'react'
import { Input } from './InputDiv'
import Dropdown from './Dropdown'
import { useQuery, useMutation } from '@tanstack/react-query'
import { fetchData } from '../../../utils/FetchData'
import { FaReceipt } from "react-icons/fa6";
import { FaSave, FaAmbulance } from "react-icons/fa";
import { TbTestPipe } from "react-icons/tb";
import { AiFillMedicineBox } from "react-icons/ai";
import { mapClsData, mapThuocDataToDb, mapBenhData, mapHsbaDataToDb, mapCtclsDataToDb, mapCtdtDataToDb, mapBenhAnDataToDb } from '../../../utils/mapping'
import { getAllCls } from '../../../api/clsApi'
import { useUpdateThuoc } from '../../../api/thuocApi'
import { getAllBenh } from '../../../api/benhlyApi'
import MedicineInput from './MedicineInput'
import formatDate from '../../../utils/FormatDay'
import LoadingModal from './LoadingModal'

const MedicalRecord = ({ isComplete, saveBenh, saveThuoc, saveCtcls, saveHsba, setHsbaFull, isReadOnly, hsbaOld, ...props }) => {
    // hsbaOld = hsbaOld[0];
    // console.log("🚀 ~ MedicalRecord ~ hsbaOld:", hsbaOld)

    const [updateMedicineData, setUpdateMedicineData] = useState([]) // thong tin de cap nhat thuoc
    const [prescriptionsForm, setPrescriptionsForm] = useState([]) // du lieu thuoc cua benh nhan
    const [totalPriceMedicine, setTotalPriceMedicine] = useState(0) // Tong tien thuoc
    const [hsbaData, setHsbaData] = useState({})// du lieu hsba cua benh nhan
    const [clsData, setClsData] = useState([])// du lieu cls cua benh nhan
    const [benh, setBenh] = useState([])// du lieu benh cua benh nhan
    // const [isCompleted, setIsComplete] = useState(false) //hoan thanh tao moi hsba
    const [showModal, setShowModal] = useState(false); // hien thi modal luc nhan save
    // console.log("🚀 ~ MedicalRecord ~ benh:", benh)
    // console.log("🚀 ~ MedicalRecord ~ hsbaData:", hsbaData)
    // console.log("🚀 ~ MedicalRecord ~ prescriptionsForm:", prescriptionsForm)
    // console.log("🚀 ~ MedicalRecord ~ clsData:", clsData)

    // console.log("🚀 ~ MedicalRecord ~ prescriptionsForm:", prescriptionsForm)
    // console.log("🚀 ~ MedicalRecord ~ totalPriceMedicine:", totalPriceMedicine)
    // console.log("🚀 ~ MedicalRecord ~ updateMedicineData:", updateMedicineData)
    const today = formatDate(new Date(), 'dd/MM/yyyy');


    const { data, error, isLoading } = getAllCls()
    const fullDataCls = data ? data.map(item => mapClsData(item)) : []
    // console.log("🚀 ~ MedicalRecord ~ fullDataCls:", fullDataCls)   
    const { data: benhData, error: benhError, isLoading: benhIsLoading } = getAllBenh()
    const fullDataBenh = benhData ? benhData.map(item => mapBenhData(item)) : []
    // console.log("🚀 ~ MedicalRecord ~ fullDataBenh:", fullDataBenh)

    //Ham updated thuoc
    const { mutate: updateThuoc, isLoading: thuocIsLoading, isError, error: thuocError } = useUpdateThuoc();

    useEffect(() => {
        // Gán giá trị hsbaOld.id vào hsbaData
        if (hsbaOld?.id) {
            // setClsData(prevData => ({ ...prevData, ['idbn']: hsbaOld.id }));
            setPrescriptionsForm(prevData => ({ ...prevData, ['idbn']: hsbaOld.id }));
            setHsbaData(prevData => ({ ...prevData, ['idbn']: hsbaOld.id, ['isNhapVien']: false }));
        }
    }, [hsbaOld]);

    const transformerDataCls = fullDataCls ? fullDataCls.map(item => ({
        label: item.label,
        value: item.value
    })) : [];
    const transformerDataBenh = fullDataBenh ? fullDataBenh.map(item => ({
        label: item.name,
        value: item.id
    })) : [];

    const handeHsbaChange = (e, name) => {
        setHsbaData({
            ...hsbaData,
            [name]: name === 'isNhapVien' && e.target.checked ? e.target.checked : e.target.value
        });
    };

    const handleSave = () => {
        const updatedData = updateMedicineData ? updateMedicineData.map(item => updateThuoc(mapThuocDataToDb(item))) : []
        saveHsba(mapHsbaDataToDb(hsbaData))
        saveCtcls(clsData.map(item => mapCtclsDataToDb(item)))
        saveBenh(benh.map(item => mapBenhAnDataToDb(item)))
        saveThuoc(
            Array.isArray(prescriptionsForm) && prescriptionsForm.length > 0
                ? prescriptionsForm.map(item => mapCtdtDataToDb(item))
                : []
        );
        setShowModal(true)
    }

    const handleSetClsData = (newData) => {
        setClsData(newData);
    };
    const handleSetBenhData = (newData) => {
        setBenh(newData);
    };
    const handleModalHsba = () => {
        setShowModal(true)
    }



    return (
        <div {...props}>
            <div className="overall_div flex flex-wrap">
                <Input
                    type="text"
                    value={hsbaOld?.name || '-'}
                    label='Họ và Tên' classname='p-2 w-48'
                />
                <Input type="text" value={today} label='Ngày khám' classname='p-2' />
                <Input type="text" value={hsbaOld?.sex || '-'} label='Giới tính' classname='p-2 w-28 h-11' />
                {/* <div className="flex items-center mx-5  space-x-4">
                    <label htmlFor="nhapvien" className="text-gray-800 font-medium">
                        Nhập viện
                    </label>
                    <input
                        type="checkbox"
                        id="nhapvien"
                        className="w-5 h-5 text-green-600 bg-gray-100 border-gray-300 rounded focus:ring-green-500 focus:ring-2"
                        onChange={e => handeHsbaChange(e, 'isNhapVien')}
                    />
                </div> */}

                {/* <Input type="text" label='Số điện thoại' classname=' p-2 w-48' /> */}
                {/* <Input type="text" label='CCCD' classname='p-2 w-48' /> */}
                <Input type="text" placeholder="kg" label='Cân nặng (kg)' classname='p-2' onchange={e => handeHsbaChange(e, 'weight')} />
                <Input type="text" placeholder="cm" label='Chiều cao (cm)' classname='p-2' onchange={e => handeHsbaChange(e, 'height')} />
                <Input type="text" placeholder="mmHg" label='Huyết áp (mmHg)' classname='p-2' onchange={e => handeHsbaChange(e, 'bloodPressure')} />
                <Input type="text" placeholder="lần / phút" label='Mạch (lần/phút)' classname='p-2' onchange={e => handeHsbaChange(e, 'pulse')} />
            </div>

            <div className="disease flex flex-wrap">
                <Input
                    type="text" placeholder="Triệu chứng"
                    label='Triệu chứng' classname='p-2 w-96 h-36'
                    onchange={e => handeHsbaChange(e, 'symptom')}
                />
                <Input
                    type="text" label='Chuẩn đoán'
                    classname='w-72 h-24 p-2'
                    onchange={e => handeHsbaChange(e, 'note')}
                />
            </div>

            <Dropdown
                hsbaOldid={hsbaOld.id}
                handleSendData={handleSetClsData}
                fullDataCls={fullDataCls || []}
                options={transformerDataCls || []}
                label='Cận lâm sàng'
                className='flex flex-wrap py-5 max-h-[30%] mb-12'
            />

            <MedicineInput setTotalPriceMedicine={setTotalPriceMedicine} setPrescriptionsForm={setPrescriptionsForm} updateMedicineData={updateMedicineData} setUpdateMedicineData={setUpdateMedicineData} />
            {/* <Dropdown options={transformerDataCls} label='bệnh tình' className='flex flex-wrap py-5 max-h-[30%] mb-12' /> */}

            <Dropdown
                handleSendData={handleSetBenhData}
                fullDataCls={fullDataBenh || []}
                options={transformerDataBenh || []}
                label='Bệnh'
                className='flex flex-wrap py-5 max-h-[30%] mb-12'
            />

            <div className="save_profile flex items-end justify-end">
                <button
                    className='flex flex-col rounded-lg shadow-lg px-2 ml-3 mr-1 bg-red-400 border-2 border-black font-semibold mb-4'
                    onClick={handleSave}
                >
                    <FaSave
                        className='text-2xl ml-[4px] mt-2 text-white'
                    />
                    <p className='mx-1 text-white'>Lưu</p>
                </button>
                {/* <button
                    className=' flex flex-col shadow-lg ml-3 mr-1 bg-red-400 border-2 border-black font-semibold mb-4'
                    onClick={handleModalHsba}
                >
                    <TbTestPipe
                        className='text-2xl ml-3 mt-2 text-white fill-current'
                    />
                    <p className='mx-1 text-white mt-[2px]'>In CLS</p>
                </button>

                <button
                    className=' flex flex-col shadow-lg ml-3 mr-1 bg-red-400 border-2 border-black font-semibold mb-4'
                >
                    <FaReceipt
                        className='text-2xl ml-7 mt-2 text-white fill-current'
                    />
                    <p className='mx-1 text-white mt-[2px]'>In hóa đơn</p>
                </button>


                <button
                    className=' flex flex-col shadow-lg ml-3 mr-1 bg-red-400 border-2 border-black font-semibold mb-4'
                >
                    <AiFillMedicineBox
                        className='text-2xl ml-9 mt-2 text-white fill-current'
                    />
                    <p className='mx-1 text-white mt-[2px]'>In đơn thuốc</p>
                </button> */}

                {/* <button
                    className=' flex flex-col shadow-lg ml-3 mr-1 bg-red-400 border-2 border-black font-semibold mb-4'
                >
                    <FaAmbulance
                        className='text-2xl ml-7 mt-2 text-white fill-current'
                    />
                    <p className='mx-1 text-white mt-[2px]'>Nhập viện</p>
                </button> */}
            </div>

            {showModal &&
                <LoadingModal
                    setIsNew={props.setIsNew}
                    isComplete={isComplete}
                    setShowModal={setShowModal}
                />}

        </div>
    )
}

export default MedicalRecord
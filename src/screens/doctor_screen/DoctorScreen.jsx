import React, { useState, useEffect } from 'react'
import Dashboard from './Components/Dashboard'
import SearchDiv from './Components/SearchDiv';
import ListPatients from './Components/ListPatients';
import MedicalRecord from './Components/MedicalRecord';
import MedicalRecordReadOnly from './Components/MedicalRecordReadOnly';
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { fetchData } from '../../utils/FetchData';
import { mapHsbaData, mapPatientData, mapCtdtDataToDb } from '../../utils/mapping';
import { getAllHsba, useAddHsba, useUpdateHsba } from '../../api/hsbaApi';
import { getAllDonThuoc } from '../../api/donthuocApi';
import { useBenhNhan } from '../../hooks/useBenhNhan';
import { getAllBenhnhan } from '../../api/bnApi';
import { useAddCtcls } from '../../api/ctclsApi';
import { useAddCtdt } from '../../api/ctdtApi';
import { useAddCtba } from '../../api/ctbaApi';
import { addData } from '../../utils/FetchData';
import { Link, Navigate, useNavigate } from 'react-router';
// import ScheduleList from '../demo_screen/components'
import PatientModalFilter from './Components/PatientFilterModal';

const DoctorScreen = () => {
  const [results, setResults] = useState([])
  const [allHsba, setAllHsba] = useState(true) // hien thi tat ca hsba
  const [hsbaOld, setHsbaOld] = useState([]) // Luu ho so benh an ma bs nhan vao
  const [isReadOnly, setIsReadOnly] = useState(false);
  const [isNew, setIsNew] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false); // State để điều khiển modal
  const [hsbaFull, setHsbaFull] = useState({})
  const [mappedPatients, setMappedPatients] = useState([]);
  const [ctclsData, setCtclsData] = useState([])
  const [thuocData, setThuocData] = useState([])
  const [benhData, setBenhData] = useState([])
  const [isComplete, setIsComplete] = useState(false)
  // console.log("🚀 ~ DoctorScreen ~ results:", results)
  // console.log("🚀 ~ DoctorScreen ~ ctclsData:", ctclsData)

  // const { data: donThuocData } = getAllDonThuoc();
  const { data: benhnhanData } = getAllBenhnhan();

  useEffect(() => {
    if (benhnhanData) {
      const patients = benhnhanData.map(item => mapPatientData(item));
      setMappedPatients(patients)
    }
  }, [benhnhanData]);

  // console.log("🚀 ~ DoctorScreen ~ mappedPatients:", mappedPatients)
  const queryClient = useQueryClient();
  const { mutate: ctbaAdd } = useAddCtba()
  const { mutate: hsbaUpdated } = useUpdateHsba()
  const { mutate: AddCtcls, isLoading: ctclsIsLoading, error: ctclsError } = useAddCtcls();
  const { mutate: ctdtAdd } = useAddCtdt()
  const { mutate: dtAdd, error: dtError } = useMutation(
    {
      mutationFn: (userData) => addData(`/api/donthuoc`, userData), // URL và dữ liệu
      onSuccess: (data) => {
        if (!isComplete) {
          console.log('Cập nhật don thuoc thành công:', data);
          // console.log("madt:", data.madt);
          thuocData.forEach(item => {
            item.madt = data.madt,
              item.soluong = item.soluong,
              item.mathuoc = item.mathuoc
          });
          thuocData.map(item => ctdtAdd(item))

        }
        // queryClient.invalidateQueries(['donthuoc', 'all']); // Làm mới cache
        setIsComplete(true)
        // queryClient.invalidateQueries(['hsba', 'all']);
      },
      onError: (dtError) => {
        console.error('Lỗi khi thêm:', dtError.message);
      },
    }
  );

  const { mutate: hsbaAdd, isLoading, isError, error } = useMutation(
    {
      mutationFn: (userData) => addData(`/api/hsba`, userData), // URL và dữ liệu
      onSuccess: (data) => {
        if (!isComplete) {
          console.log('Tạo thành công:', data);
          console.log(data.data.maba);
          const nhapvien = data.data.nhapvien != 0 ? hsbaUpdated({ maba: data.data.maba, mabn: data.data.mabn, nhapvien: data.data.maba }) : [];
          ctclsData.forEach(item => {
            item.maba = data.data.maba;
            item.ketqua = '' // Thêm phần tử mới
          });
          benhData.forEach(item => {
            item.maba = data.data.maba;
          });
          // console.log("🚀 ~ DoctorScreen ~ benhData:", benhData)
          benhData.map(item => ctbaAdd(item))
          ctclsData.map(item => AddCtcls(item))
          dtAdd({ ['maba']: data.data.maba })
          // queryClient.invalidateQueries(['hsba', 'all']);  
        }
      },
      onError: (error) => {
        console.error('Lỗi khi thêm:', error.message);
      },
    }
  );

  const { data: hsbaData, error: hsbaError, isLoading: hsbaIsLoading } = getAllHsba()
  const mappingData = hsbaData ? hsbaData.map(item => {
    return mapHsbaData(item);
  })
    : [];
  // console.log("🚀 ~ DoctorScreen ~ data:", mappingData)
  const [filteredPatients, setFilteredPatients] = useState(mappedPatients);

  const handleFilterChange = (filtered) => {
    setFilteredPatients(filtered);
  };
  // console.log('results: ', results);

  const saveHsba = (item) => {
    // console.log("🚀 ~ saveHsba ~ item:", item)
    hsbaAdd(item)
  }

  const saveCtcls = (item) => {
    setCtclsData(item)
  }

  const saveThuoc = (item) => {
    setThuocData(item)
  }

  const saveBenh = (item) => {
    setBenhData(item)
  }

  const viewHsba = (item) => {
    setIsReadOnly(true)
    setHsbaOld(item)
  }

  const newHsba = (item) => {
    setIsComplete(false)
    setIsModalOpen(false)
    setHsbaOld(item)
  }

  const openModalHsba = (item) => {
    setIsReadOnly(false)
    setIsNew(true)
    setIsModalOpen(true); // Mở modal khi nhấn tạo mới
  }

  return (
    <div className="doctorscreen bg-primaryBg h-screen relative overflow-y-hidden">

      <div className="search_list_patient h-full flex flex-col w-[26%] max-w-[26%] ">
        <SearchDiv openModalHsba={openModalHsba} setAllHsba={setAllHsba} data={mappingData} setResults={setResults} />
        <ListPatients allHsba={allHsba} viewHsba={viewHsba} isloading={hsbaIsLoading} defaultData={mappingData} results={results} />
      </div>

      {isReadOnly === true ? (
        <MedicalRecordReadOnly isReadOnly={isReadOnly}
          hsbaOld={hsbaOld}
          className='text-textColor flex flex-wrap border-[1px] border-green-600
                                        overflow-x-hidden overflow-y-auto 
                                        w-[72%] max-w-[74%] h-full max-h-[91%] 
                                        absolute top-12 left-1/4 
                                        ml-5 bg-primaryBg
                                        p-6 rounded-lg shadow-lg'/>
      ) : (
        isNew === true ? (
          <MedicalRecord
            setIsNew={setIsNew}
            isComplete={isComplete}
            isNew={isNew}
            saveBenh={saveBenh}
            saveThuoc={saveThuoc}
            saveHsba={saveHsba}
            saveCtcls={saveCtcls}
            setHsbaFull={setHsbaFull}
            hsbaOld={hsbaOld}
            className='text-textColor flex flex-col border-[1px] border-green-600
                                  overflow-x-hidden overflow-y-auto 
                                  w-[72%] max-w-[74%] h-full max-h-[91%] 
                                  absolute top-12 left-1/4 
                                  ml-5 bg-primaryBg' />
        ) : (
          <div></div>
        )
      )}


      {isModalOpen && (
        <div className="modal fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-primaryBg text-gray-900 p-6 rounded-lg shadow-lg w-3/4 max-h-[80%] overflow-y-auto">
            <h2 className="text-xl font-semibold mb-2">Tạo mới Hồ sơ bệnh án</h2>

            {/* Add the filter component here */}
            <PatientModalFilter
              allPatients={mappedPatients}
              onFilterChange={handleFilterChange}
            />

            <div className="flex justify-end mb-5">
              <button
                className="bg-red-500 text-white px-4 py-2 rounded mr-2"
                onClick={() => {
                  setIsNew(false)
                  setIsModalOpen(false)
                }}
              >
                Hủy
              </button>
            </div>

            {/* Update the table to use filteredPatients */}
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
                  {filteredPatients.map((patient, index) => (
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
      )}

    </div>
  );
}

export default DoctorScreen
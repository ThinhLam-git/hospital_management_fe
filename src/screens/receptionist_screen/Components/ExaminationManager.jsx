import React, { useState, useEffect } from 'react';
import { getAllBenhnhan } from '../../../api/bnApi';
import { mapPatientData, mapToBenhNhanRequest, mapToPhongKhamUI } from '../../../utils/mapping';
import { useBenhNhan } from '../../../hooks/useBenhNhan'
import { usePhongKham } from '../../../hooks/usePhongKham'
import { updateBenhNhan } from '../../../api/benhNhanApi';
import PatientList from './PatientList';
import ExamineRoomList from './ExamineRoomList';
import DetailExamineRoomAndPatient from './DetailExamineRoomAndPatient';
import { addCtKhamBenh } from '../../../api/ctKhamBenhApi';

export default function ExaminationManager() {
	const [patients, setPatients] = useState([]);
	const [rooms, setRooms] = useState([]);
	const { data: benhnhanData,
		isLoading: benhnhanIsLoading
	} = useBenhNhan();

	const { data: phongKhamData, 
		isLoading: phongkhamIsLoading 
	} = usePhongKham()
	const [selectedPatient, setSelectedPatient] = useState();
	const [selectedRoom, setSelectedRoom] = useState();
	
	const onUnselectPatient = () => {
		setSelectedPatient(null)
	}
	
	const onUnselectRoom = () => {
		setSelectedRoom(null)
	}
	
	const onSubmit = () => {
		const data = {
			mabn: selectedPatient.id,
			mapk: selectedRoom.id
		}
		// console.log("🚀 ~ onSubmit ~ data:", data)
		// console.log("🚀 ~ HospitalizationManager ~ selectedPatient:", selectedPatient)
		// console.log("🚀 ~ HospitalizationManager ~ setSelectedRoom:", selectedRoom)

		addCtKhamBenh(data)
		alert("Thêm thành công")
		
	}

	const handlePatientClick = id => {
		const value = patients.filter((item) => item.id.toString() === id.toString())[0]
		setSelectedPatient(value);
		// console.log(patients.filter((item) => item.id.toString() === id.toString())[0]);
	}
	const handleRoomClick = id => {
		const value = rooms.filter((item) => item.id.toString() === id.toString())[0]
		setSelectedRoom(value);
	}

	useEffect(() => {
		if (benhnhanData) {
			const mappedPatients = benhnhanData.map(item => mapPatientData(item));
			setPatients(mappedPatients);
		}
	}, [benhnhanData]);

	useEffect(() => {
		if (phongKhamData) {
			const mappedRooms = phongKhamData.map(item => mapToPhongKhamUI(item))
			// console.log("🚀 ~ useEffect ~ mappedRooms:", mappedRooms)
			setRooms(mappedRooms)
			
		}
	}, [phongKhamData])

	return (
		<div className="container flex gap-3 mx-auto p-4  text-gray-700 bg-gray-100">
			<PatientList
				patients={patients}
				benhnhanIsLoading={benhnhanIsLoading}
				onClick={handlePatientClick}
			/>
			<ExamineRoomList
				rooms={rooms}
				phongkhamIsLoading={phongkhamIsLoading}
				onClick={handleRoomClick}
			/>
			
			{/* <PatientList patients={patients} benhnhanIsLoading={benhnhanIsLoading}/>	 */}
			<DetailExamineRoomAndPatient
				selectedPatient={selectedPatient}
				selectedRoom={selectedRoom}
				onUnselectPatient={onUnselectPatient}
				onUnselectRoom={onUnselectRoom}
				onSubmit={onSubmit}
			/>
		</div>
	)
}
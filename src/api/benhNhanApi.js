import {addData, deleteData, fetchData, updatedData } from '../utils/FetchData';
// import { testingMap } from '../utils/mapping';
import { mapPatientData } from '../utils/mapping';


let allBenhNhan = [
	{ id: 1, name: "Sadasdasdasd", phone: "0999999999", idCard: "0999999999" },
	{ id: 2, name: "đâđaadada", phone: "09258235823", idCard: "0999999999" },
	{ id: 3, name: "3434343432", phone: "0999999999", idCard: "0999999999" },
	{ id: 4, name: "àafasfafafa", phone: "0999999999", idCard: "0999999999" },
]

const getAllBenhNhan = async () => {
	let res = await fetchData('/api/benhnhan')
	return res
}

const updateBenhNhan = async (id, data) => {

	await updatedData(`/api/benhnhan/${id}`, data)
};

const addBenhNhan = async (newPatient) => {

	await addData('/api/benhnhan', newPatient)

};

const deleteBenhNhan = async (id) => {
	await deleteData(`/api/benhnhan/${id}`)
};

const getBenhNhanDetail = async id => {
	let res = await fetchData(`/api/benhnhan/${id}`)
	return res
}

export { getAllBenhNhan, updateBenhNhan, 
	addBenhNhan, deleteBenhNhan, allBenhNhan,
	getBenhNhanDetail
};
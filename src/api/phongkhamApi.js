import { fetchData } from "../utils/FetchData"

const phongKhamList = [
	{
		id: 1,
		roomName: 'Phòng khám số 101',
		position: 'Khu Khám bệnh - Tòa A - Tầng 1 - Phòng 101'
	},

	
	{
		id: 2,
		roomName: 'Phòng khám số 102',
		position: 'Khu Khám bệnh - Tòa A - Tầng 1 - Phòng 102'
	},

	{
		id: 3,
		roomName: 'Phòng khám số 103',
		position: 'Khu Khám bệnh - Tòa A - Tầng 1 - Phòng 103'
	},


]

export const getAllPhongKham = async () => {
	let res = await fetchData('/api/phongkham')
	console.log("🚀 ~ getAllPhongKham ~ res:", res)
	// console.log('res: ',res)
	return res
}
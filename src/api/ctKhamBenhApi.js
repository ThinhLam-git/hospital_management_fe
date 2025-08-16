import { addData } from "../utils/FetchData"

export const addCtKhamBenh = async (data) => {
	await addData('/api/ctkhambenh', data)
}
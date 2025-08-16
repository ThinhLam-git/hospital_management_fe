import { fetchData, updatedData } from "../utils/FetchData";
import { getBenhNhanDetail } from "./benhNhanApi";

export const fetchInvoices = async () => {
    const res = await fetchData('/api/hoadon')
    return res;
};

export const fetchDetailedInvoices = async invoices => {
	if (!invoices) return [];
	const detailedPromises = invoices.map((invoice) =>
		getBenhNhanDetail(invoice.hsba.mabn).then((patient) => ({
			...invoice,
			patient,
		}))
	);
	return Promise.all(detailedPromises);
};

export const putHoadon = async (id, requestBody) => {
	await updatedData(`/api/hoadon/${id}`, requestBody);
}
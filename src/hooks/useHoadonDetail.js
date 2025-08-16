import { fetchInvoices, fetchDetailedInvoices, putHoadon } from "../api/hoadonApi";
import { useQuery, useMutation } from "@tanstack/react-query";


export const useHoadonDetail = () => {
    const { 
		data: invoices, isLoading: isInvoicesLoading 
	} = useQuery({
		queryKey: ['invoices'], 
		queryFn: fetchInvoices
	});


    const {
        data: detailedInvoices,
        isLoading: isPatientsLoading,
    } = useQuery({
		queryKey: ['detailedInvoices'], 
		queryFn: () => fetchDetailedInvoices(invoices), 
		enabled: !!invoices
	});

	
	const updateInvoiceMutate = useMutation({
		mutationFn: ({id, bodyRequest}) => putHoadon(id, bodyRequest),
		onSuccess: () => {
			// Xóa cache hoặc làm mới danh sách hóa đơn
            queryClient.invalidateQueries(['detailedInvoices']);
        },
    });


	return {
		detailedInvoices,
		isLoading: isInvoicesLoading || isPatientsLoading,
		updateInvoiceMutate
	};
};

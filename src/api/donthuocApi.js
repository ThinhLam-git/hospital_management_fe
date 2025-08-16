import { fetchData, addData, updatedData } from "../utils/FetchData";
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query'

export const getAllDonThuoc = () => {
    const { data, error, isLoading } = useQuery({
            queryKey: ['donthuoc', 'all'],
            queryFn: () => fetchData('/api/donthuoc'),
            staleTime: 1000 * 60 * 5, // Dữ liệu được coi là "mới" trong 5 phút
            cacheTime: 1000 * 60 * 10, // Lưu trữ dữ liệu trong cache trong 10 phút
            refetchOnWindowFocus: false,
        })

    return {data, error, isLoading}
}
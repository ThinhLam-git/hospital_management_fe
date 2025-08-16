import { fetchData } from "../utils/FetchData";
import { useQuery } from '@tanstack/react-query'

export const getAllBenhnhan = (onSuccess) => {
    const { data, error, isLoading } = useQuery({
            queryKey: ['benhnhan', 'all'],
            queryFn: () => fetchData("/api/benhnhan"),
            staleTime: 1000 * 60 * 5, // Dữ liệu được coi là "mới" trong 5 phút
            cacheTime: 1000 * 60 * 10, // Lưu trữ dữ liệu trong cache trong 10 phút
            refetchOnWindowFocus: false,
            onSuccess,
        })
    return {data, error, isLoading}
}
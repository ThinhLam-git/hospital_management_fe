import { fetchData, addData, updatedData } from "../utils/FetchData";
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query'

export const getAllCtcls = () => {
    const { data, error, isLoading } = useQuery({
            queryKey: ['ctcls', 'all'],
            queryFn: () => fetchData("/api/ctcls"),
            staleTime: 1000 * 60 * 5, // Dữ liệu được coi là "mới" trong 5 phút
            cacheTime: 1000 * 60 * 10, // Lưu trữ dữ liệu trong cache trong 10 phút
            refetchOnWindowFocus: false,
        })

    return {data, error, isLoading}
}

export const useAddCtcls = () => {
    const queryClient = useQueryClient();

    const { mutate, isLoading, isError, error } = useMutation(
        {
            mutationFn: (userData) => addData(`/api/ctcls`, userData), // URL và dữ liệu
            onSuccess: (data) => {
                console.log('Cập nhật thành công:', data);
                // queryClient.invalidateQueries(['ctcls', 'all']); // Làm mới cache
            },
            onError: (error) => {
                console.error('Lỗi khi cập nhật:', error.message);
            },
        }
    );

    return { mutate, isLoading, isError, error };
};
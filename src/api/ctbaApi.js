import { fetchData, updatedData, addData } from "../utils/FetchData";
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'

export const useAddCtba = () => {
    const queryClient = useQueryClient();

    const { mutate, isLoading, isError, error } = useMutation(
        {
            mutationFn: (userData) => addData(`/api/ctba`, userData), // URL và dữ liệu
            onSuccess: (data) => {
                console.log('Cập nhật thành công ctba:', data);
                // queryClient.invalidateQueries(['hsba', 'all']); // Làm mới cache
            },
            onError: (error) => {
                console.error('Lỗi khi cập nhật ctba:', error.message);
            },
        }
    );

    return { mutate, isLoading, isError, error };
};


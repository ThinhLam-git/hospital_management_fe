import { fetchData, updatedData } from "../utils/FetchData";
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'

export const getAllBenh = () => {
    const { data, error, isLoading } = useQuery({
        queryKey: ['benhly', 'all'],
        queryFn: () => fetchData("/api/benhly"),
        staleTime: 1000 * 60 * 5, // Dữ liệu được coi là "mới" trong 5 phút
        cacheTime: 1000 * 60 * 10, // Lưu trữ dữ liệu trong cache trong 10 phút
        refetchOnWindowFocus: false,
    })

    return { data, error, isLoading }
}

export const useUpdateMultipleBenh = () => {
    const queryClient = useQueryClient();

    const { mutate, isLoading, isError, error } = useMutation(
        {
            mutationFn: (userData) => updatedData(`/api/benhly/${userData.mabl}`, userData), // URL và dữ liệu
            onSuccess: (data) => {
                console.log('Cập nhật thành công:', data);
                queryClient.invalidateQueries(['thuoc', 'all']); // Làm mới cache
            },
            onError: (error) => {
                console.error('Lỗi khi cập nhật:', error.message);
            },
        }
    );

    return { mutate, isLoading, isError, error };
};


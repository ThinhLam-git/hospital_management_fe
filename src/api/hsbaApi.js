import { fetchData, addData, updatedData } from "../utils/FetchData";
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query'

export const getAllHsba = () => {
    const { data, error, isLoading } = useQuery({
            queryKey: ['hsba', 'all'],
            queryFn: () => fetchData("/api/hsba"),
            staleTime: 1000 * 60 * 5, // Dữ liệu được coi là "mới" trong 5 phút
            cacheTime: 1000 * 60 * 10, // Lưu trữ dữ liệu trong cache trong 10 phút
            refetchOnWindowFocus: false,
        })

    return {data, error, isLoading}
}

export const useAddHsba = () => {
    const queryClient = useQueryClient();

    const { mutate, isLoading, isError, error } = useMutation(
        {
            mutationFn: (userData) => addData(`/api/hsba`, userData), // URL và dữ liệu
            onSuccess: (data) => {
                console.log('Cập nhật thành công:', data);
                // queryClient.invalidateQueries(['hsba', 'all']); // Làm mới cache
            },
            onError: (error) => {
                console.error('Lỗi khi cập nhật:', error.message);
            },
        }
    );

    return { mutate, isLoading, isError, error };
};

export const useUpdateHsba = () => {
    const queryClient = useQueryClient();

    const { mutate, isLoading, isError, error } = useMutation(
        {
            mutationFn: (userData) => updatedData(`/api/hsba/${userData.mabn}/${userData.maba}`, userData), // URL và dữ liệu
            onSuccess: (data) => {
                console.log('Cập nhật thành công nhap vien:', data);
                // queryClient.invalidateQueries(['phongkham', 'all']); // Làm mới cache
            },
            onError: (error) => {
                console.error('Lỗi khi cập nhật nhap vien:', error.message);
            },
        }
    );

    return { mutate, isLoading, isError, error };
};
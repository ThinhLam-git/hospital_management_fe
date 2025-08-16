import { fetchData, addData, updatedData, deleteData } from "../utils/FetchData";
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query'
import { useState } from "react";

export const getAllPk = () => {
    const { data, error, isLoading } = useQuery({
        queryKey: ['phongkham', 'all'],
        queryFn: () => fetchData("/api/phongkham"),
        staleTime: 1000 * 60 * 5, // Dữ liệu được coi là "mới" trong 5 phút
        cacheTime: 1000 * 60 * 10, // Lưu trữ dữ liệu trong cache trong 10 phút
        refetchOnWindowFocus: false,
    })

    return { data, error, isLoading }
}

export const useAddPk = () => {
    const queryClient = useQueryClient();

    const { mutate, isLoading, isError, error } = useMutation(
        {
            mutationFn: (userData) => addData(`/api/phongkham`, userData), // URL và dữ liệu
            onSuccess: (data) => {
                console.log('Them thành công bac si:', data);
                queryClient.invalidateQueries(['phongkham', 'all']); // Làm mới cache
                // showToast("Thêm thành công");
            },
            onError: (error) => {
                console.error('Lỗi khi them bac si:', error.message);
            },
        }
    );

    return { mutate, isLoading, isError, error };
};


export const useUpdatePk = () => {
    const queryClient = useQueryClient();

    const { mutate, isLoading, isError, error } = useMutation(
        {
            mutationFn: (userData) => updatedData(`/api/phongkham/${userData.mapk}`, userData), // URL và dữ liệu
            onSuccess: (data) => {
                console.log('Cập nhật thành công bac si:', data);
                queryClient.invalidateQueries(['phongkham', 'all']); // Làm mới cache
            },
            onError: (error) => {
                console.error('Lỗi khi cập nhật bac si:', error.message);
            },
        }
    );

    return { mutate, isLoading, isError, error };
};


export const useDeletePk = () => {
    const queryClient = useQueryClient();

    const { mutate, isLoading, isError, error } = useMutation(
        {
            mutationFn: (id) => deleteData(`/api/phongkham/${id}`), // URL và dữ liệu
            onSuccess: (data) => {
                console.log('Xoa thành công bac si:', data);
                queryClient.invalidateQueries(['phongkham', 'all']); // Làm mới cache
            },
            onError: (error) => {
                console.error('Lỗi khi xoa bac si:', error.message);
            },
        }
    );

    return { mutate, isLoading, isError, error };
};
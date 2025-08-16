import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAllPhongKham } from "../api/phongkhamApi";


export const usePhongKham = () => {
	const queryClient = useQueryClient();
	// Lấy danh sách bệnh nhân
	const { data, isLoading, error } = useQuery({
		queryKey: ["examineRoom", "all"],
		queryFn: getAllPhongKham,
		staleTime: 1000 * 60 * 5,
		cacheTime: 1000 * 60 * 10,
		refetchOnWindowFocus: false,
	});


	return { data, isLoading, error };
};

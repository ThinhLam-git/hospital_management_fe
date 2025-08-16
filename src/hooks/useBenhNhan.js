import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAllBenhNhan, updateBenhNhan, 
	addBenhNhan, deleteBenhNhan, allBenhNhan
} from "../api/benhNhanApi";
import { fetchData } from "../utils/FetchData";

export const useBenhNhan = () => {
	const queryClient = useQueryClient();
	// Lấy danh sách bệnh nhân
	const { data, isLoading, error } = useQuery({
		queryKey: ["patient", "all"],
		queryFn: getAllBenhNhan,
		staleTime: 1000 * 60 * 5,
		cacheTime: 1000 * 60 * 10,
		refetchOnWindowFocus: false,

	});
	
	// getAllBenhNhan().then((data) => {
	// 	console.log('benh nhan data in useBenhNhan hook:', data);
	// })

	// Thêm bệnh nhân
	const addMutation = useMutation({
		mutationFn: addBenhNhan,
		onSuccess: () => {
			queryClient.invalidateQueries(["patient", "all"]);
		},
	});

	// Sửa thông tin bệnh nhân
	const updateMutation = useMutation({
		mutationFn: ({ id, updatedData }) => updateBenhNhan(id, updatedData),
		onSuccess: () => {
			queryClient.invalidateQueries(["patient", "all"]);
		},
	});

	// Xóa bệnh nhân
	const deleteMutation = useMutation({
		mutationFn: deleteBenhNhan,
		onSuccess: () => {
			queryClient.invalidateQueries(["patient", "all"]);
		},
	});

	console.log(data);
	

	return { data, isLoading, error, addMutation, updateMutation, deleteMutation };
};

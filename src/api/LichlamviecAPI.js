import axios from "axios";

const API_BASE_URL = "http://localhost:8000/api";

export const fetchLichLamViec = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/lichlamviec`);
    return response.data;
  } catch (error) {
    console.error("Error fetching Lich Lam Viec:", error);
    throw error;
  }
};

export const fetchAppointments = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/lichlamviec`);
      return response.data; // Dữ liệu trả về danh sách lịch hẹn
    } catch (error) {
      console.error("Error fetching appointments:", error);
      throw error;
    }
  };

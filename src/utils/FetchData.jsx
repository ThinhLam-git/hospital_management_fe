// fetchData.js
import api from './api'

export const fetchData = async (status) => {
  try {
    const response = await api.get(status);
    console.log(response.data); // Log dữ liệu để kiểm tra
    return response.data; // Trả về dữ liệu từ API
  } catch (error) {
    console.error(error); // Xử lý lỗi
    throw error;
  }
};

export const updatedData = async (url, userData) => {
  try {
    // Gửi PUT request đến API
    const response = await api.put(url, userData);

    // Ghi log dữ liệu trả về để kiểm tra
    console.log('API Response:', response.data);

    // Trả về dữ liệu từ server
    return response.data;
  } catch (error) {
    // Kiểm tra và xử lý lỗi
    if (error.response) {
      // Lỗi từ phía server (ví dụ: 4xx hoặc 5xx)
      console.error('Server error:', {
        status: error.response.status,
        data: error.response.data,
        headers: error.response.headers,
      });
      throw new Error(`Server Error: ${error.response.status} - ${error.response.data}`);
    } else if (error.request) {
      // Không có phản hồi từ server
      console.error('No response from server:', error.request);
      throw new Error('No response from server');
    } else {
      // Lỗi khác (ví dụ: cấu hình request sai, lỗi mạng...)
      console.error('Unexpected error:', error.message);
      throw new Error(`Unexpected Error: ${error.message}`);
    }
  }
}; 

export const addData = async (status, userData) => {
  try {
    const response = await api.post(status, userData); // gửi POST request
    console.log(response.data); // Kiểm tra dữ liệu trả về
    return response.data; // Trả về dữ liệu từ API
  } catch (error) {
    // Kiểm tra lỗi chi tiết
    if (error.response) {
      // Lỗi trả về từ server
      console.error('Server responded with error:', error.response.data);
      throw new Error(`Error: ${error.response.status} - ${error.response.data}`);
    } else if (error.request) {
      // Không có phản hồi từ server
      console.error('No response from server:', error.request);
      throw new Error('No response from server');
    } else {
      // Lỗi khi cấu hình request
      console.error('Error setting up request:', error.message);
      throw new Error('Request setup error');
    }
  }
};




export const deleteData = async (status, userData) => {
  try {
    const response = await api.delete(status, userData); // gửi DELETE request
    console.log(response.data); // Kiểm tra dữ liệu trả về
    return response.data; // Trả về dữ liệu từ API
  } catch (error) {
    // Kiểm tra lỗi chi tiết
    if (error.response) {
      // Lỗi trả về từ server
      console.error('Server responded with error:', error.response.data);
      throw new Error(`Error: ${error.response.status} - ${error.response.data}`);
    } else if (error.request) {
      // Không có phản hồi từ server
      console.error('No response from server:', error.request);
      throw new Error('No response from server');
    } else {
      // Lỗi khi cấu hình request
      console.error('Error setting up request:', error.message);
      throw new Error('Request setup error');
    }
  }
};


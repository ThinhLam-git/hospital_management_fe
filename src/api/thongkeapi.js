const API_BASE_URL = 'http://localhost:5000/api'; // Đường dẫn gốc tới API của backend

export const fetchBenhNhanByDisease = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/benhnhan-by-disease`);
        if (!response.ok) {
            throw new Error('Failed to fetch patient data by disease');
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching Benh Nhan By Disease:', error);
        throw error;
    }
};

export const fetchDoanhThuByYear = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/doanhthu-by-year`);
        if (!response.ok) {
            throw new Error('Failed to fetch revenue data by year');
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching Doanh Thu By Year:', error);
        throw error;
    }
};

export const fetchDoanhThuByMonth = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/doanhthu-by-month`);
        if (!response.ok) {
            throw new Error('Failed to fetch revenue data by month');
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching Doanh Thu By Month:', error);
        throw error;
    }
};

export const fetchDoanhThuByQuarter = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/doanhthu-by-quarter`);
        if (!response.ok) {
            throw new Error('Failed to fetch revenue data by quarter');
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching Doanh Thu By Quarter:', error);
        throw error;
    }
};

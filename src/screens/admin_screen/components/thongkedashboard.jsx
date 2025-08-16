import React, { useEffect, useState } from 'react';
import {
    fetchBenhNhanByDisease,
    fetchDoanhThuByYear,
    fetchDoanhThuByMonth,
    fetchDoanhThuByQuarter,
} from '../../../api/thongkeapi';
// import { Bar, Pie } from 'react-chartjs-2';

const styles = {
    container: {
        padding: '20px',
        fontFamily: 'Arial, sans-serif',
    },
    title: {
        textAlign: 'center',
        color: '#333',
        marginBottom: '40px',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '20px',
        maxWidth: '1200px',
        margin: '0 auto',
    },
    card: {
        padding: '20px',
        backgroundColor: '#ffffff',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    },
    cardTitle: {
        marginBottom: '10px',
        fontSize: '16px',
        fontWeight: 'bold',
        color: '#007BFF',
    },
};

const StatisticsDashboard = () => {
    const [benhNhanByDisease, setBenhNhanByDisease] = useState([]);
    const [doanhThuByYear, setDoanhThuByYear] = useState([]);
    const [doanhThuByMonth, setDoanhThuByMonth] = useState([]);
    const [doanhThuByQuarter, setDoanhThuByQuarter] = useState([]);

    useEffect(() => {
        Promise.all([
            fetchBenhNhanByDisease(),
            fetchDoanhThuByYear(),
            fetchDoanhThuByMonth(),
            fetchDoanhThuByQuarter(),
        ])
            .then(([diseaseData, yearData, monthData, quarterData]) => {
                setBenhNhanByDisease(diseaseData);
                setDoanhThuByYear(yearData);
                setDoanhThuByMonth(monthData);
                setDoanhThuByQuarter(quarterData);
            })
            .catch((error) => {
                console.error('Error fetching data:', error);
                alert('Có lỗi xảy ra khi tải dữ liệu!');
            });
    }, []);

    const renderChart = (data, labelKey, chartType, title) => {
        const labels = data.map((item) => item[labelKey]);
        const values = data.map((item) => item.value);

        const chartData = {
            labels,
            datasets: [
                {
                    label: title,
                    data: values,
                    backgroundColor:
                        chartType === 'pie'
                            ? ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF']
                            : 'rgba(75, 192, 192, 0.2)',
                    borderColor: chartType === 'pie' ? [] : 'rgba(75, 192, 192, 1)',
                    borderWidth: chartType === 'pie' ? 0 : 1,
                },
            ],
        };

        const options = {
            responsive: true,
            plugins: {
                legend: { display: true, position: 'top' },
                tooltip: { enabled: true },
            },
        };

        return chartType === 'pie' ? (
            <Pie data={chartData} options={options} />
        ) : (
            <Bar data={chartData} options={options} />
        );
    };

    return (
        <div style={styles.container}>
            <h1 style={styles.title}>Dashboard Thống Kê</h1>
            <div style={styles.grid}>
                {/* Thống Kê Bệnh Nhân Theo Bệnh Lý */}
                <div style={styles.card}>
                    <h3 style={styles.cardTitle}>Thống Kê Bệnh Nhân Theo Bệnh Lý</h3>
                    {renderChart(benhNhanByDisease, 'disease', 'pie', 'Số Lượng Bệnh Nhân Theo Bệnh Lý')}
                </div>

                {/* Thống Kê Doanh Thu Theo Năm */}
                <div style={styles.card}>
                    <h3 style={styles.cardTitle}>Thống Kê Doanh Thu Theo Năm</h3>
                    {renderChart(doanhThuByYear, 'year', 'bar', 'Doanh Thu Theo Năm')}
                </div>

                {/* Thống Kê Doanh Thu Theo Tháng */}
                <div style={styles.card}>
                    <h3 style={styles.cardTitle}>Thống Kê Doanh Thu Theo Tháng</h3>
                    {renderChart(doanhThuByMonth, 'month', 'bar', 'Doanh Thu Theo Tháng')}
                </div>

                {/* Thống Kê Doanh Thu Theo Quý */}
                <div style={styles.card}>
                    <h3 style={styles.cardTitle}>Thống Kê Doanh Thu Theo Quý</h3>
                    {renderChart(doanhThuByQuarter, 'quarter', 'bar', 'Doanh Thu Theo Quý')}
                </div>
            </div>
        </div>
    );
};

export default StatisticsDashboard;

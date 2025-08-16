import React from "react";
import { Button } from "./ui/button";
import { Printer } from "lucide-react";

function numberToVietnameseWords(num) {
    const belowTwenty = [
        "Không", "Một", "Hai", "Ba", "Bốn", "Năm", "Sáu", "Bảy", "Tám", "Chín",
        "Mười", "Mười Một", "Mười Hai", "Mười Ba", "Mười Bốn", "Mười Lăm", "Mười Sáu",
        "Mười Bảy", "Mười Tám", "Mười Chín"
    ];
    const tens = [
        "", "", "Hai Mươi", "Ba Mươi", "Bốn Mươi", "Năm Mươi", "Sáu Mươi", "Bảy Mươi",
        "Tám Mươi", "Chín Mươi"
    ];
    const thousands = ["", "Ngàn", "Triệu"];

    // Convert numbers below 20
    if (num < 20) return belowTwenty[num];

    // Convert tens (20-99)
    if (num < 100) return tens[Math.floor(num / 10)] + (num % 10 ? " " + belowTwenty[num % 10] : "");

    // Convert hundreds (100-999)
    if (num < 1000) return belowTwenty[Math.floor(num / 100)] + " Trăm" + (num % 100 ? " " + numberToVietnameseWords(num % 100) : "");

    // Convert thousands and millions (1000-9999999)
    for (let i = 0; i < thousands.length; i++) {
        let divider = Math.pow(1000, i);
        if (num < Math.pow(1000, i + 1)) {
            let part = Math.floor(num / divider);
            let remainder = num % divider;
            let result = numberToVietnameseWords(part) + " " + thousands[i];
            if (remainder > 0) result += " " + numberToVietnameseWords(remainder);
            return result;
        }
    }

    return "Số quá lớn";  // If the number exceeds 10 million
}

const InvoicePrint = ({ invoiceData }) => {
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(amount);
    };

    const handlePrint = () => {
        const printWindow = window.open('', '_blank');
        const printContent = `
                <!DOCTYPE html>
        <html>
        <head>
            <link
            href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css"
            rel="stylesheet"
            />
            <style>
            @page {
                size: A4;
                margin: 5mm;
            }
            body {
                font-family: Arial, sans-serif;
                background-color: #f8f9fa;
            }
            </style>
        </head>
        <body>
            <div class="w-[21cm] min-h-[29.7cm] p-8 mx-auto bg-white">
            <!-- Header -->
            <div class="text-black flex items-start mb-6">
                <div class="flex items-center">
                <img src="src/screens/invoice_screen/components/hospital_logo.png" alt="Logo" class="w-20 h-20 mr-4" />
                <div>
                    <h1 class="font-bold text-lg text-black uppercase">
                    PHÒNG KHÁM ĐA KHOA FWB INC.
                    </h1>
                    <p>Địa chỉ: Đường Hàn Thuyên, khu phố 6 P, Thủ Đức, Hồ Chí Minh</p>
                    <p>Zalo đặt lịch khám: 0962.831.327</p>
                    <p>SĐT: 0962.831.327</p>
                </div>
                </div>
                <div class="ml-auto">
                <img src="src/screens/invoice_screen/components/barcode.jpg" alt="Barcode" class="w-32 h-12" />
                <p class="text-center text-black">${invoiceData.benhnhan.mabn}</p>
                </div>
            </div>
            <!-- Title -->
            <h2 class="text-center text-black font-bold text-xl mb-6">HÓA ĐƠN</h2>

            <!-- Invoice Details -->
            <div class="flex justify-between items-center mb-6">
                <div>
                <p>Số HD: <span class="font-bold">${invoiceData.hoadon.mahd}</span></p>
                </div>
            </div>

            <!-- Patient Info -->
            <div class="mb-6">
                <p>Họ và Tên: <span class="font-bold">${invoiceData.benhnhan.tenbn}</span></p>
                <p>
                    Ngày sinh:       <span class="font-bold">${invoiceData.benhnhan.ngsinh}</span> 
                </p>
                <p>
                    Giới tính:  <span class="font-bold">${invoiceData.benhnhan.gioitinh}</span>
                </p>
                <p>
                    Địa chỉ:   <span class="font-bold">${invoiceData.benhnhan.diachi}</span>
                </p>
            </div>

            <!-- Table -->
            <table class="w-full border border-collapse text-sm mb-6">
                <thead>
                <tr class="border">
                    <th  class="border px-2 py-1">STT</th>
                    <th  class="border px-2 py-1">Nội dung</th>
                    <th  class="border px-2 py-1">Đơn giá (đồng)</th>
                    <th class="border px-2 py-1">Thành tiền (đồng)</th>
                </tr>
                <tr>
                    <th colspan="2">Khám bệnh, Cận Lâm Sàng</th>
                </tr>
                </thead>
                <tbody>
                ${invoiceData.canls.map((service, index) => `
                <tr class="border">
                    <td class="border px-2 py-1 text-center">${index + 1}</td>
                    <td class="border px-2 py-1">
                    ${service.tencls}
                    </td>
                    <td class="border px-2 py-1 text-right">${formatCurrency(service.gia)}</td>
                </tr>
                `).join('')};
                </tbody>
                <tfoot>
                <tr class="border">
                    <td colspan="5" class="border px-2 py-1 text-right font-bold">
                    Tổng Cộng
                    </td>
                    <td class="border px-2 py-1 text-right font-bold">${formatCurrency(invoiceData.hoadon.tong_tien)}</td>
                </tr>
                </tfoot>
            </table>

            <!-- Payment Summary -->
            <p class="mb-6">
                Người bệnh trả: <span class="font-bold">${formatCurrency(invoiceData.hoadon.tong_tien)}</span>
            </p>
            <p class="mb-6">
                Bằng chữ: <span class="italic">${numberToVietnameseWords(invoiceData.hoadon.tong_tien)}</span>
            </p>
            <p class="mb-6">
                Trạng thái thanh toán: <span class="font-bold">${invoiceData.hoadon.trang_thai}</span>
            </p>

            <!-- Footer -->
            <div class="flex justify-between">
                <p>Ngày: ${new Date().toLocaleString()}</p>
                <div class="text-center">
                    <p class="font-bold">Người Lập Bảng Kê</p>
                    <p class="mt-16">(Ký, ghi rõ họ tên)</p>
                </div>
            </div>
            </div>
        </body>
        </html>

    `;

        if (printWindow) {
            printWindow.document.open();
            printWindow.document.write(printContent);
            printWindow.document.close();
            printWindow.focus();
            printWindow.print();
        } else {
            alert('Không thể mở cửa sổ in.');
        }
    };

    return (
        <Button
            onClick={handlePrint}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
        >
            <Printer className="w-4 h-4" />
            In hóa đơn
        </Button>
    );
}

export default InvoicePrint;
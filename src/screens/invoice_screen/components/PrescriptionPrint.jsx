import React, { useEffect, useState } from 'react';
import { Button } from './ui/button';
import { Printer } from 'lucide-react';

const PrescriptionPrint = ({ data }) => {
  const sampleMedical = {
    benhly: [
      { id: 1, name: "Viêm họng cấp", mabenh: "A001" },
      { id: 2, name: "Viêm xoang", mabenh: "A002" }
    ],
    bloodPressure: "120/80",
    cls: [
      { idcls: 1, result: "", maba: 1 },
      { idcls: 2, result: "", maba: 1 }
    ],
    day: "24/12/2024",
    donthuoc: [
      { madt: 1, maba: 1, ngayke: "24/12/2024" }
    ],
    height: "170",
    idba: 1,
    idbn: 1,
    isNhapVien: undefined,
    mapcls: [
      { id: 1, name: "Xét nghiệm máu", price: 250000 },
      { id: 2, name: "X-quang phổi", price: 180000 }
    ],
    maptenthuoc: [
      { id: 1, name: "Paracetamol 500mg", price: 2000, unit: "Viên" },
      { id: 2, name: "Amoxicillin 500mg", price: 3000, unit: "Viên" }
    ],
    medicines: [
      { id: 1, quantity: 20 },
      { id: 2, quantity: 30 }
    ],
    note: "Bệnh nhân cảm cúm",
    patient: {
      id: 1,
      name: "Trần Thị Huy",
      birthday: "1951-04-02",
      day: "01/01/1970",
      phone: "116544288",
      address: "123 Đường Nguyễn Văn Cừ, Quận 5, TP.HCM",
      sex: "Nữ",
      cccd: "079151000001"
    },
    pulse: "75",
    symptom: "Ho, sốt",
    weight: "65"
  };

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    const printContent = `
    <html>
      <head>
        <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
        <style>
          @page {
            size: A4;
            margin: 5mm;
          }
          body {
            margin: 0;
            padding: 0;
            font-family: Arial, sans-serif;
            background-color: #f8f9fa;
          }
        </style>
      </head>
      <body>
        <div class="w-[21cm] min-h-[29.7cm] p-8 mx-auto bg-white flex flex-col justify-between">
          <!-- Header -->
          <div class="text-black flex items-start mb-6">
            <div class="flex items-center">
              <img
                src="src/screens/invoice_screen/components/hospital_logo.png"
                alt="Logo"
                class="w-20 h-20 mr-4"
              />
              <div>
                <h1 class="font-bold text-lg text-black uppercase">PHÒNG KHÁM ĐA KHOA FWB INC.</h1>
                <p>Địa chỉ: Đường Hàn Thuyên, khu phố 6 P, Thủ Đức, Hồ Chí Minh</p>
                <p>Zalo đặt lịch khám: 0962.831.327</p>
                <p>SĐT: 0962.831.327</p>
              </div>
            </div>
            <div class="ml-auto">
              <img
                src="src/screens/invoice_screen/components/barcode.jpg"
                alt="Barcode"
                class="w-32 h-12"
              />
              <p class="text-center text-black">${data.patient.id}</p>
            </div>
          </div>

          <!-- Title -->
          <h2 class="text-center text-black font-bold text-xl mb-6">ĐƠN THUỐC</h2>

          <!-- Patient Info -->
          <div class="grid text-black grid-cols-2 gap-4 mb-6">
            <div>
              <p><span class="inline-block w-24">Họ tên:</span> ${data.patient.name}</p>
              <p><span class="inline-block w-24">Địa chỉ:</span> ${data.patient.address}</p>
            </div>
            <div>
              <p><span class="inline-block w-24">Ngày sinh:</span> ${data.patient.birthday}</p>
              <p><span class="inline-block w-24">Giới tính:</span> ${data.patient.sex}</p>
              <p><span class="inline-block w-24">Điện thoại:</span> ${data.patient.phone}</p>
            </div>
          </div>

          <!-- Medications -->
          <div class="mb-6 text-black">
            ${data.maptenthuoc.map((med, index) => `
              <div key="${index}" class="mb-4">
                <p class="font-bold">${index + 1}/ ${med.name}</p>  
                <p class="font-bold">
                  ${data.medicines.find(item => item.id === med.id)
        ? data.medicines.find(item => item.id === med.id).quantity
        : ""
      }
                </p>  
                
              </div>
            `).join('')}
          </div>

        <!-- Additional Info -->
            <p>-----------------------------------------</p>
          <div class="mb-6 text-black">
            <p><span class="font-bold">Giờ khám bệnh:</span></p>
            <p class="ml-4">Thứ 2 - Thứ 6: từ 17h00-20h00</p>
            <p class="ml-4">Thứ bảy, CN từ 08h00-12h00</p>
          </div>

          <!-- Footer -->
          <div class="text-black grid grid-cols-2 gap-4 mt-8">
            <div>
              <p>Ngày ${new Date().getDate()} Tháng ${new Date().getMonth() + 1} Năm ${new Date().getFullYear()}</p>
            </div>
            <div class="text-center">
              <p class="font-bold mb-16">Bác sĩ khám bệnh</p>
              <p class="font-bold">Bs Văn Thắng</p>
            </div>
          </div>

          <!-- Note -->
          <div class="mt-4 text-center text-black italic">
            *Lưu ý: Tái khám nhớ mang theo toa, phim, hồ sơ cũ.
          </div>
        </div>
      </body>
    </html>
  `;

    printWindow.document.write(printContent);
    printWindow.document.close();
    setTimeout(() => {
      printWindow.focus();
      printWindow.print();
      printWindow.close();
    }, 500);
  };

  return (
    <div>
      <Button
        onClick={handlePrint}
        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
      >
        <Printer className="w-4 h-4" />
        In đơn thuốc
      </Button>
    </div>
  );
};

export default PrescriptionPrint;

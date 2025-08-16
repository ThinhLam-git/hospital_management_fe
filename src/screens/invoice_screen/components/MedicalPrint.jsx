import React from 'react';
import { Button } from './ui/button';
import { Printer } from 'lucide-react';
import axios from "axios";

const MedicalTicket = ({ MedicalTicketData }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const fetchCount = async () => {
        try {
            const today = new Date().toISOString().split('T')[0]; // Lấy ngày hôm nay (yyyy-mm-dd)
            const response = await axios.get('/api/ctkhambenh/count', {
                params: {
                    mapk: MedicalTicketData.mapk,
                    date: today,
                },
            });

            setCount(response.data.count);
        } catch (error) {
            console.error('Error fetching count:', error);
        }
    };

    fetchCount();
}, [mapk]);
  const printTicket = () => {
    // Tạo nội dung HTML cho phiếu khám
    const ticketContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Phiếu Khám Bệnh</title>
          <style>
            @page{
              size: 80mm 100mm;
              margin: 0;
            }
            body {
              font-family: Arial, sans-serif;
              width: 80mm;
              margin: 0;
              padding: 0;
              text-align: center;
            }
            .ticket-container {
              margin: 10mm auto;
              width: 100%;
            }
            h1, h2, h3, p {
              margin: 0;
            }
            .title {
              font-size: 16px;
              font-weight: bold;
            }
            .number {
              font-size: 36px;
              font-weight: bold;
              margin: 10mm 0;
            }
            .details {
              font-size: 14px;
              margin-bottom: 10mm;
            }
            .footer {
              font-size: 12px;
              margin-top: 10mm;
            }
          </style>
        </head>
        <body>
          <div class="ticket-container">
            <h1 class="title">PHÒNG KHÁM ĐA KHOA FWB INC.</h1>
            <h2 class="number">${count}</h2>
            <h2 class>Số Khám Bệnh</h2>
            <div class="details">
              <p>Phòng khám: ${MedicalTicketData.phongkham.tenphong}</p>
              <p>Vị trí: ${MedicalTicketData.phongkham.vitri}</p>
            </div>
            <p>Ngày: ${new Date().toLocaleString('vi-VN')}</p>
            <div class="footer">
              <p>Vui lòng chờ số phiếu của quý khách</p>
              <p>sẽ được gọi khi đến lượt.</p>
            </div>
          </div>
        </body>
      </html>
    `;

    // Mở cửa sổ mới và viết nội dung
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.open();
      printWindow.document.write(ticketContent);
      printWindow.document.close();
      printWindow.focus();
      printWindow.print(); // Thực hiện in
    } else {
      alert('Không thể mở cửa sổ in.');
    }
  };

  return (
    <Button
      onClick={printTicket}
      className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
    >
      <Printer className="w-4 h-4" />
      In phiếu khám
    </Button>
  );
};

export default MedicalTicket;

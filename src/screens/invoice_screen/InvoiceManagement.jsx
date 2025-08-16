import React, { useEffect, useState } from 'react';
import { Search, Edit2, Trash2, Plus, User } from 'lucide-react';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "./../invoice_screen/components/ui/card";
import { GiReceiveMoney } from "react-icons/gi";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "./../invoice_screen/components/ui/dialog";
import { Button } from "./../invoice_screen/components/ui/button";
import { Input } from "./../invoice_screen/components/ui/input";
import { useHoadonDetail } from './../../hooks/useHoadonDetail';
import { mapToInvoiceDataUI } from './../../utils/mapping';
import { FaPrint } from "react-icons/fa";

const InvoiceManagement = () => {
    const [invoices, setInvoices] = useState(
        [
            // { id: 1, patientId: "BN001", patientName: "Nguyễn Văn A", amount: 1500000, date: "2024-12-19" },
            // { id: 2, patientId: "BN002", patientName: "Trần Thị B", amount: 2000000, date: "2024-12-19" },
        ]
    );

    const [searchTerm, setSearchTerm] = useState("");
    const [showAddDialog, setShowAddDialog] = useState(false);
    const [showEditDialog, setShowEditDialog] = useState(false);
    const [currentInvoice, setCurrentInvoice] = useState(null);
    const [newInvoice, setNewInvoice] = useState({
        id: "",
        patientId: "",
        patientName: "",
        amount: "",
        date: ""
    });

    const { detailedInvoices, updateInvoiceMutate } = useHoadonDetail();
    console.log("🚀 ~ InvoiceManagement ~ detailedInvoices:", detailedInvoices)

    useEffect(() => {
        if (detailedInvoices) {
            const mappedInvoices = detailedInvoices.map(item => mapToInvoiceDataUI(item));
            setInvoices(mappedInvoices)
        }
    }, [detailedInvoices])

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };


    const handleDelete = (id) => {
        if (window.confirm("Bạn có chắc chắn muốn xóa hóa đơn này?")) {
            setInvoices(invoices.filter(invoice => invoice.id !== id));
        }
    };

    const handleThanhToan = (invoice) => {

        updateInvoiceMutate.mutate({
            id: invoice.id,
            bodyRequest: { trang_thai: 'da_thanh_toan' }
        })
    };

    const handleAdd = () => {

    };

    const handleUpdate = () => {

    };

    return (
        <div className="p-6 max-w-6xl text-black mx-auto">
            <div className="flex justify-between items-center mb-6">
            </div>

            {/* Search Section */}
            <div className="mb-6">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <Input
                        type="text"
                        placeholder="Tìm kiếm theo mã bệnh nhân..."
                        className="pl-10"
                        value={searchTerm}
                        onChange={handleSearch}
                    />
                </div>
            </div>

            {/* Invoices List */}
            <Card>
                <CardHeader>
                    <CardTitle>Danh sách hóa đơn</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b">
                                    <th className="px-4 py-2 text-left">Mã BN</th>
                                    <th className="px-4 py-2 text-left">Tên bệnh nhân</th>
                                    <th className="px-4 py-2 text-left">Số tiền</th>
                                    <th className="px-4 py-2 text-left">Ngày</th>
                                    <th className="px-4 py-2 text-center">Thao tác</th>
                                </tr>
                            </thead>
                            <tbody>
                                {invoices.map((invoice) => (
                                    <tr key={invoice.id} className="border-b">
                                        <td className="px-4 py-2">{invoice.patientId}</td>
                                        <td className="px-4 py-2">{invoice.patientName}</td>
                                        <td className="px-4 py-2">
                                            {invoice.amount.toLocaleString('vi-VN')} đ
                                        </td>
                                        <td className="px-4 py-2">{invoice.date}</td>
                                        <td className="px-4 py-2">
                                            <div className="flex justify-center gap-2">
                                                {invoice.status === 'chua_thanh_toan' &&
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        onClick={() => handleThanhToan(invoice)}
                                                    >
                                                        {/* <Edit2 className="w-4 h-4" /> */}
                                                        <GiReceiveMoney className="w-4 h-4" />
                                                    </Button>
                                                }
                                                <Button
                                                    variant="destructive"
                                                    size="icon"
                                                    onClick={() => handleDelete(invoice.id)}
                                                >
                                                    <FaPrint className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default InvoiceManagement;
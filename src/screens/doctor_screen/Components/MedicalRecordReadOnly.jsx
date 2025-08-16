import React, {useState} from 'react';
import { FaReceipt } from "react-icons/fa6";
import { FaAmbulance, FaSave } from "react-icons/fa";
import { TbTestPipe } from "react-icons/tb";
import { AiFillMedicineBox } from "react-icons/ai";
import PrescriptionModal from './PrescriptionModal';

const MedicalRecordReadOnly = ({ isReadOnly, hsbaOld, ...props }) => {
    hsbaOld = hsbaOld[0];
    console.log("🚀 ~ MedicalRecordReadOnly ~ hsbaOld:", hsbaOld)
    const [isPrescriptionModalOpen, setIsPrescriptionModalOpen] = useState(false);

    const handlePrintPrescription = () => {
        setIsPrescriptionModalOpen(true);
    };

    const renderPrintButton = () => (
        <div className="flex  justify-end mb-4">
            <button
                className="flex flex-col ml-20 h-1/3 mt-32 items-center bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded shadow-lg"
                onClick={handlePrintPrescription}
            >
                <FaReceipt className="text-2xl mb-1" />
                <span>In đơn thuốc</span>
            </button>
        </div>
    );
    return (
        <div {...props}>
            {/* Header */}
            <div className=" text-center h-[10%] mr-[60%]">
                <h1 className="text-4xl  font-bold text-green-700">Hồ sơ bệnh án</h1>
            </div>

            {/* Overall Information */}
            <div className="mb-6 mt-10 mr-20">
                <h2 className="text-xl font-semibold text-gray-700 mb-4">Thông tin chung</h2>
                <div className="grid grid-cols-2 gap-4">
                    {[
                        { label: "Họ và Tên", value: hsbaOld?.patient.name || "-" },
                        { label: "Ngày khám", value: hsbaOld?.day || "-" },
                        { label: "Giới tính", value: hsbaOld?.patient.sex || "-" },
                        { label: "Cân nặng (kg)", value: hsbaOld?.weight || "-" },
                        { label: "Chiều cao (cm)", value: hsbaOld?.height || "-" },
                        { label: "Huyết áp (mmHg)", value: hsbaOld?.bloodPressure || "-" },
                        { label: "Mạch (lần/phút)", value: hsbaOld?.pulse || "-" },
                        // { label: "Nhập viện", value: hsbaOld?.isNhapVien != 0 && hsbaOld.isNhapVien  ? "Có" : "Không" },
                    ].map((info, index) => (
                        <div key={index} className="flex items-center">
                            <span className="font-semibold w-40">{info.label}:</span>
                            <span className="bg-white p-2 border border-gray-300 rounded-md">
                                {info.value}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Disease Information */}
            <div className="mb-6 mt-10 mr-20">
                <h2 className="text-xl font-semibold text-gray-700 mb-4">Thông tin bệnh tình</h2>
                <div className="grid grid-cols-1 gap-4">
                    <div>
                        <span className="font-semibold">Triệu chứng:</span>
                        <p className="bg-white p-2 border border-gray-300 rounded-md">
                            {hsbaOld?.symptom || "-"}
                        </p>
                    </div>
                    <div>
                        <span className="font-semibold">Bệnh:</span>
                        <p className="bg-white p-2 border border-gray-300 rounded-md">
                            {hsbaOld?.benhly?.length > 0 ? (
                                hsbaOld.benhly.map((item, index) => (
                                    <span key={index} className="block">
                                        {item.name}
                                    </span>
                                ))
                            ) : (
                                "-"
                            )}
                        </p>
                    </div>
                </div>
            </div>

            {/* Clinical Test Information */}
            <div className="mb-6 mt-12 mr-20">
                <h2 className="text-xl font-semibold text-gray-700 mb-4">Cận lâm sàng</h2>
                {!hsbaOld.cls ? (
                    <p className="text-green-700">Không có cận lâm sàng</p>
                ) : (
                    <table className="min-w-full border border-gray-300 text-gray-700">
                        <thead className="bg-green-600 text-white">
                            <tr>
                                <th className="px-4 py-2">Tên cận lâm sàng</th>
                                {/* <th className="px-4 py-2">Kết quả</th> */}
                            </tr>
                        </thead>
                        <tbody>
                            {hsbaOld.cls.map(item => {
                                let tencls = hsbaOld.mapcls.find(
                                    med => med.id === item.idcls
                                );
                                return (
                                    <tr key={item.idcls} className="border-t">
                                        <td className="px-4 py-2">
                                            {tencls?.name || "Không xác định"}
                                        </td>
                                        {/* <td className="px-4 py-2">{item.result}</td> */}
                                    </tr>

                                );
                            })}
                        </tbody>
                    </table>
                )}
            </div>

            {/* Medicine Information */}
            <div>
                <h2 className="text-xl font-semibold text-gray-700 mb-4 mt-12">Thuốc</h2>
                {!hsbaOld.medicines ? (
                    <p className="text-green-700">Không có thuốc</p>
                ) : (
                    <table className="min-w-full border border-gray-300 text-gray-700">
                        <thead className="bg-green-600 text-white">
                            <tr>
                                <th className="px-4 py-2">Tên thuốc</th>
                                <th className="px-4 py-2">Số lượng</th>
                            </tr>
                        </thead>
                        <tbody>
                            {hsbaOld.medicines.map(item => {
                                let tenthuoc = hsbaOld.maptenthuoc.find(
                                    med => med.id === item.id
                                );
                                return (
                                    <tr key={item.id} className="border-t">
                                        <td className="px-4 py-2">
                                            {tenthuoc?.name || "Thuốc chưa xác định"}
                                        </td>
                                        <td className="px-4 py-2">{item.quantity}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                )}
            </div>

            {renderPrintButton()}

            <PrescriptionModal
                isOpen={isPrescriptionModalOpen}
                onClose={() => setIsPrescriptionModalOpen(false)}
                prescriptionData={hsbaOld}
            />
        </div>
    );
};

export default MedicalRecordReadOnly;

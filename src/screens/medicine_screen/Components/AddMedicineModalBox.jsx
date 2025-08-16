import React from 'react'

const AddPatientModalBox = ({
	isOpen, onClose, onSubmit,
	patientData, setPatientData,
	editmode
}) => {
	const handleInputChange = (e) => {
		const { name, value } = e.target;
		setPatientData({ ...patientData, [name]: value });
	};

	if (!isOpen) return null;

	return (
		<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
			<div className="bg-white p-6 rounded shadow-md w-96">
			<h2 className="text-xl text-black font-bold mb-4">{editmode ? "Sửa bệnh nhân" : "Tạo bệnh nhân"}</h2>
				<form onSubmit={onSubmit}>
					<div className="mb-4">
						<label className="block text-black mb-2">Tên bệnh nhân:</label>
						<input
							type="text"
							name="name"
							value={patientData.name}
							onChange={handleInputChange}
							className="w-full border text-black border-gray-300 rounded px-4 py-2"
						/>
					</div>
					<div className="mb-4">
						<label className="block text-black mb-2">CCCD:</label>
						<input
							type="text"
							name="idCard"
							value={patientData.idCard}
							onChange={handleInputChange}
							className="w-full border text-black border-gray-300 rounded px-4 py-2"
						/>
					</div>
					<div className="mb-4">
						<label className="block text-black mb-2">SĐT:</label>
						<input
							type="text"
							name="phone"
							value={patientData.phone}
							onChange={handleInputChange}
							className="w-full border text-black border-gray-300 rounded px-4 py-2"
						/>
					</div>
					<div className="flex justify-end">
						<button
							type="button"
							className="bg-gray-300 text-black px-4 py-2 rounded mr-2"
							onClick={onClose}
						>
							Hủy
						</button>
						<button
							type="submit"
							className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
						>
							OK
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default AddPatientModalBox

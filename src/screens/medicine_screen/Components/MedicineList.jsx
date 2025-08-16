// import React from 'react'

const PatientList = ({
	benhNhanList,
	handleDelete,
	handleEdit,
}) => {
	return (
		<div className="overflow-y-auto max-h-96 border border-gray-300">
			<table className="w-full border-collapse border border-gray-300">
				<thead>
					<tr className="bg-gray-100">
						<th className="border border-gray-300 p-2 text-black">ID</th>
						<th className="border border-gray-300 p-2 text-black">Tên</th>
						<th className="border border-gray-300 p-2 text-black">Số điện thoại</th>
						<th className="border border-gray-300 p-2 text-black">CCCD</th>
						<th className="border border-gray-300 p-2 text-black">Hành động</th>
					</tr>
				</thead>
				<tbody>
					{benhNhanList.map((patient) => (
						<tr key={patient.id} className="odd:bg-white even:bg-gray-50">
							<td className="border border-gray-300 p-2 text-center text-black">{patient.id}</td>
							<td className="border border-gray-300 p-2 text-black">{patient.name}</td>
							<td className="border border-gray-300 p-2 text-black">{patient.phone}</td>
							<td className="border border-gray-300 p-2 text-black">{patient.idCard}</td>
							<td className="border border-gray-300 p-2 text-center">
								<button className="bg-green-500 text-white px-4 py-1 rounded mr-2 hover:bg-green-600"
									onClick={() => handleEdit(patient.id)}
								>
									Sửa
								</button>
								<button
									onClick={() => handleDelete(patient.id)}
									className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600">
									Xóa
								</button>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	)
}

export default PatientList

// import React from 'react'

const PatientList = ({
	patients,
	benhnhanIsLoading,
	onClick,
}) => {
	return (
		<div className="h-[100%]">

			<table className="table-auto w-full bg-white shadow-md rounded-lg overflow-auto">
				<thead>
					<tr className="bg-pink-600 text-white">
						<th className="px-4 py-2">Họ Tên</th>
						<th className="px-4 py-2">Ngày sinh</th>
						<th className="px-4 py-2">Số điện thoại</th>
						{/* <th className="px-4 py-2">Giới tính</th> */}
						<th className="px-4 py-2">Địa chỉ</th>
						{/* <th className="px-4 py-2">Ngày khám</th> */}
						{/* <th className="px-4 py-2">Hành động</th> */}
					</tr>
				</thead>
				<tbody>
					{benhnhanIsLoading ? (
						<tr>
							<td colSpan="7" className="text-center py-4">
								Loading...
							</td>
						</tr>
					) : (
						patients.length > 0 ? (
							patients.map((p) => (
								<tr key={p.id} 
									className="border-b" 
									onClick={() => onClick(p.id)}
								>
									<td className="px-4 text-center py-2">{p.name}</td>
									<td className="px-4 text-center py-2">{p.birthday}</td>
									<td className="px-4 text-center py-2">{p.phone}</td>
									{/* <td className="px-4 text-center py-2">{p.sex}</td> */}
									<td className="px-4 text-center py-2">{p.address}</td>
									{/* <td className="px-4 text-center py-2">{p.day}</td> */}
									{/* <td className="px-4 justify-center py-2 flex gap-2">
											<button
												onClick={() => {
													setIsEdit(true)
													handleEditPatient(p.id)
												}}
												className="bg-blue-500 text-white px-2 py-1 rounded"
											>
												Edit
											</button>
											<button
												onClick={() => handleDeletePatient(p.id)}
												className="bg-red-500 text-white px-2 py-1 rounded"
											>
												Delete
											</button>
										</td> */}
								</tr>
							))
						) : (
							<tr>
								<td colSpan="7" className="text-center py-4">
									Không có bệnh nhân nào.
								</td>
							</tr>
						)
					)}
				</tbody>
			</table>
		</div>
	)
}

export default PatientList

// import React from 'react'

const ExamineRoomList = ({
	rooms,
	phongkhamIsLoading,
	onClick,
}) => {
	
	return (
		<div className="h-[100%]">
			<table className="table-auto w-full bg-white shadow-md rounded-lg">
				<thead>
					<tr className="bg-pink-600 text-white">
						<th className="px-4 py-2">Tên phòng khám</th>
						<th className="px-4 py-2">Khoa</th>
					</tr>
				</thead>
				<tbody>
					{phongkhamIsLoading ? (
						<tr>
							<td colSpan="7" className="text-center py-4">
								Loading...
							</td>
						</tr>
					) : (
						rooms.length > 0 ? (
							rooms.map((p) => (
								<tr key={p.id} 
									className="border-b" 
									onClick={() => onClick(p.id)}
								>
									<td className="px-4 text-center py-2">{p.roomName}</td>
									<td className="px-4 text-left py-2">{p.khoa}</td>
								</tr>
							))
						) : (
							<tr>
								<td colSpan="7" className="text-center py-4">
									Không có phòng khám nào.
								</td>
							</tr>
						)
					)}
				</tbody>
			</table>
		</div>
	)
}

export default ExamineRoomList

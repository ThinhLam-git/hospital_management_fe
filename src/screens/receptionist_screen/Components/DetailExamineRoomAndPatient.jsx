import React from 'react'

const DetailExamineRoomAndPatient = ({
	selectedPatient, selectedRoom, 
	onUnselectPatient, onUnselectRoom,
	onSubmit
}) => {
	return (
		<div className="h-[100%] flex flex-col gap-4 border p-4 bg-white">
			{/* Thông tin bệnh nhân */}
			<div className="flex-1 border p-2">
				<h3 className="font-bold text-lg mb-2">Thông tin bệnh nhân</h3>
				{selectedPatient ? (
					<>
						<p><strong>ID:</strong> {selectedPatient.id}</p>
						<p><strong>Tên:</strong> {selectedPatient.name}</p>
						<p><strong>Ngày sinh:</strong> {selectedPatient.birthday}</p>
						<p><strong>Ngày khám:</strong> {selectedPatient.day}</p>
						<p><strong>Số điện thoại:</strong> {selectedPatient.phone}</p>
						<p><strong>Địa chỉ:</strong> {selectedPatient.address}</p>
						<p><strong>Ghi chú:</strong> {selectedPatient.note}</p>
						<p><strong>Giới tính:</strong> {selectedPatient.sex}</p>
						<p><strong>CMND:</strong> {selectedPatient.idCard}</p>
					</>
				) : (
					<p>Chưa chọn bệnh nhân.</p>
				)}
			</div>

			{/* Thông tin phòng khám */}
			<div className="flex-1 border p-2 w-[100%]">
				<h3 className="font-bold text-lg mb-2">Thông tin phòng khám</h3>
				{selectedRoom ? (
					<>
						<p><strong>ID:</strong> {selectedRoom.id}</p>
						<p><strong>Tên phòng:</strong> {selectedRoom.roomName}</p>
						<p><strong>Vị trí:</strong> {selectedRoom.position}</p>
						<p><strong>Khoa:</strong> {selectedRoom.khoa}</p>
					</>
				) : (
					<p>Chưa chọn phòng khám.</p>
				)}
			</div>

			{/* Button */}
			<div className="flex flex-col gap-4">
				{/* Nút Hủy chọn bệnh nhân và Hủy chọn phòng khám */}
				<div className="flex justify-between gap-4">
					<button
						className="bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600"
						onClick={onUnselectPatient}
					>
						Hủy chọn bệnh nhân
					</button>
					<button
						className="bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600"
						onClick={onUnselectRoom}
					>
						Hủy chọn phòng khám
					</button>
				</div>

				{/* Nút Thực hiện */}
				<button
					className="bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600 w-full"
					onClick={onSubmit}
				>
					Đưa bệnh nhân tới phòng khám
				</button>
			</div>

		</div>
	)
}

export default DetailExamineRoomAndPatient

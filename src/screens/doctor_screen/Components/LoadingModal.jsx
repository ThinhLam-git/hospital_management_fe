import React from "react";
import { FaCheckCircle } from "react-icons/fa";

const LoadingModal = ({ setIsNew, isComplete, setShowModal }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg flex flex-col items-center">
        {!isComplete ? (
          <>
            <div className="loader border-t-2 border-green-600 w-16 h-16 rounded-full animate-spin mb-4"></div>
            <p className="text-lg text-gray-700 font-semibold">Đang thêm hồ sơ bệnh án...</p>
          </>
        ) : (
          <>
            <FaCheckCircle className="text-green-600 text-6xl mb-4" />
            <p className="text-lg text-gray-700 font-semibold">Thêm thành công!</p>
          </>
        )}
        <button
          onClick={() => {
            if (isComplete) {
              setShowModal(false);
              setIsNew(false);
            }
          }}
          disabled={!isComplete} // Disable button if not complete
          className={`mt-4 px-6 py-2 rounded bg-green-600 text-white ${!isComplete ? 'cursor-not-allowed opacity-50' : ''}`}
        >
          Xác nhận
        </button>
      </div>
    </div>
  );
};

export default LoadingModal;

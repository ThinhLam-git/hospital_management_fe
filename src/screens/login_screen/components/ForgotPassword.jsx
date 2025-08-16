import React, { useState } from 'react';

const ForgotPassword = ({ setIsForgotPassword }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleForgotPassword = (e) => {
    e.preventDefault();
    if (email === '') {
      setError('Vui lòng nhập email của bạn!');
    } else {
      setError('');
      // Xử lý khôi phục mật khẩu (ví dụ: gửi email khôi phục)
      alert('Đã gửi email khôi phục mật khẩu!');
      setIsForgotPassword(false); // Quay lại màn hình đăng nhập
    }
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-center text-green-600">Khôi Phục Mật Khẩu</h2>
      {error && <div className="text-red-500 text-sm text-center mb-4">{error}</div>}
      <form onSubmit={handleForgotPassword}>
        <div className="mb-4">
          <label htmlFor="email" className="block text-gray-700 mt-5">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            className="w-full p-3 mt-2 border border-gray-300 rounded-md"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Nhập email của bạn"
          />
        </div>
        <button type="submit" className="w-full bg-green-600 text-white py-3 rounded-md hover:bg-green-700">
          Gửi liên kết khôi phục
        </button>
        <div className="mt-4 text-center">
          <button
            onClick={() => setIsForgotPassword(false)}
            className="text-green-600 hover:underline"
          >
            Quay lại đăng nhập
          </button>
        </div>
      </form>
    </div>
  );
};

export default ForgotPassword;

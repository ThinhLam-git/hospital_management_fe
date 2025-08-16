import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ForgotPassword from './components/ForgotPassword';
import { useQuery } from '@tanstack/react-query'
import { fetchData } from '../../utils/FetchData';

const userDatabase = [
    {
        id: 1,
        name: "Admin User",
        email: "admin@example.com",
        role: "1",
        password: "admin123" // Trong thực tế, mật khẩu phải được mã hóa
    },
    {
        id: 2,
        name: "Doctor Tâm",
        email: "tamvh@bv.com",
        role: "2",
        password: "doctor123"
    },
    {
        id: 3,
        name: "Lễ Tân",
        email: "staff@example.com",
        role: "3",
        password: "staff123"
    },
    {
        id: 4,
        name: "Dược sĩ",
        email: "ds@bv.com",
        role: "4",
        password: "pharmacist123"
    }
];

const ROLE_ROUTES = {
    "1": "/admin",
    "2": "/doctor",
    "3": "/reception",
    "4": "/pharmacy"
};

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isForgotPassword, setIsForgotPassword] = useState(false);
    const [userData, setUserData] = useState([])
    const navigate = useNavigate();


    const { data:userDataApi, error:userError, isLoading } = useQuery({
        queryKey: ['login', 'all'],
        queryFn: () => fetchData("/api/login"),
        staleTime: 1000 * 60 * 5, // Dữ liệu được coi là "mới" trong 5 phút
        cacheTime: 1000 * 60 * 10, // Lưu trữ dữ liệu trong cache trong 10 phút
        refetchOnWindowFocus: false,
    })

    useEffect(() => {
        if (userDataApi) {
          const user = userDataApi.map(item => item);
          setUserData(user)
        }
      }, [userDataApi]);
    //   console.log("🚀 ~ Login ~ userData:", userData)


    const handleLogin = (e) => {
        e.preventDefault();
        if (!email || !password) {
            setError('Vui lòng nhập đầy đủ thông tin!');
            return;
        }

        const user = userData.find(u => u.email === email);
        console.log("🚀 ~ handleLogin ~ user:", user)

        if (!user || user.id !== parseInt(password)) {
            setError('Email hoặc mật khẩu không chính xác!');
            return;
        }

        // Lưu thông tin user vào localStorage
        localStorage.setItem('user', JSON.stringify({
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        }));

        // Điều hướng dựa trên role
        const route = ROLE_ROUTES[user.role];
        if (route) {
            navigate(route);
        }
    };

    return (
        <div className="h-screen flex items-center justify-center bg-blue-50">
            <div className="bg-white p-8 rounded-lg shadow-lg w-96">
                {isForgotPassword ? (
                    <ForgotPassword setIsForgotPassword={setIsForgotPassword} />
                ) : (
                    <div>
                        <h2 className="text-3xl font-bold text-center text-green-600">Đăng Nhập</h2>
                        {error && <div className="text-red-500 text-sm text-center mb-4">{error}</div>}
                        <form onSubmit={handleLogin}>
                            <div className="mb-4">
                                <label htmlFor="email" className="block mt-5 text-gray-700">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    className="w-full text-gray-700 p-3 mt-2 border border-gray-700 rounded-md"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Nhập email"
                                />
                            </div>

                            <div className="mb-6">
                                <label htmlFor="password" className="block text-gray-700">Mật khẩu</label>
                                <input
                                    type="password"
                                    id="password"
                                    name="password"
                                    className="w-full text-gray-700 p-3 mt-2 border border-gray-700 rounded-md"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Nhập mật khẩu"
                                />
                            </div>

                            <button type="submit" className="w-full bg-green-600 text-white py-3 rounded-md hover:bg-green-700">
                                Đăng nhập
                            </button>

                            <div className="mt-4 text-center">
                                <button
                                    type="button"
                                    onClick={() => setIsForgotPassword(true)}
                                    className="text-green-600 hover:underline"
                                >
                                    Quên mật khẩu?
                                </button>
                            </div>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Login;
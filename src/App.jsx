import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import DoctorScreen from './screens/doctor_screen/DoctorScreen.jsx';
import V2DoctorScreen from './screens/doctor_screen/V2DoctorScreen.jsx';
import ReceptionistScreen from './screens/receptionist_screen/ReceptionistScreen.jsx';
import LoginScreen from './screens/login_screen/LoginScreen.jsx';
import AdminScreen from './screens/admin_screen/AdminScreen.jsx';
import MedicineScreen from './screens/medicine_screen/MedicineScreen.jsx';
// import InvoiceScreen from './screens/invoice_screen/InvoiceScreen.jsx';
import InvoiceManagement from './screens/receptionist_screen/Components/InvoiceTable.jsx';

// Kiểm tra xác thực
const PrivateRoute = ({ children, allowedRoles }) => {
  const user = JSON.parse(localStorage.getItem('user'));
  
  if (!user) {
    return <Navigate to="/login" />;
  }
  
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" />;
  }
  
  return children;
};

function App() {
  return (
      <Routes>
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/admin/*" element={
          <PrivateRoute allowedRoles={["1"]}>
            <AdminScreen />
          </PrivateRoute>
        } />
        <Route path="/doctor/*" element={
          <PrivateRoute allowedRoles={["2"]}>
            <V2DoctorScreen />
          </PrivateRoute>
        } />
        <Route path="/reception/*" element={
          <PrivateRoute allowedRoles={["3"]}>
            <ReceptionistScreen />
          </PrivateRoute>
        } />
        <Route path="/pharmacy/*" element={
          <PrivateRoute allowedRoles={["4"]}>
            <MedicineScreen />
          </PrivateRoute>
        } />
        {/* <Route path="/invoice" element={
          <PrivateRoute allowedRoles={["3", "4"]}>
            <InvoiceScreen />
          </PrivateRoute>
        } /> */}
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>

  );
}

export default App;
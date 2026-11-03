import {BrowserRouter,Routes,Route} from "react-router-dom"
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Register from "./pages/auth/Register";
import VerifyOTP from "./pages/auth/VerifyOTP";
import Login from "./pages/auth/Login";
import Dashboard from "./pages/auth/admin/customer/Dashboard";
import Myorders from "./pages/auth/admin/customer/MyOrders";
import Profile from "./pages/auth/admin/customer/Profile";

function App(){
  return(
    <BrowserRouter>

    <Navbar/>

    <Routes>

      {/* Public */}
        <Route path="/" element={<Home/>} />

        {/* Auth */}
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/verify-otp" element={<VerifyOTP/>} />

        {/* Customer */}
        <Route path="/dashboard" element={<Dashboard/>} />
        <Route path="/my-orders" element={<Myorders/>} />

        {/* Profile */}
        <Route path="/profile" element={<Profile />} />
      

        {/* Admin */}
        <Route path="/admin" element={<h1>Admin Dashboard</h1>} />
        <Route path="/admin/orders" element={<h1>Admin Orders</h1>} />
        <Route path="/admin/users" element={<h1>Admin Users</h1>} />

    </Routes>
    
    <Footer/>

    </BrowserRouter>
  )
};

export default App;
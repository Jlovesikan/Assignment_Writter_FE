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
import About from "./pages/About";
import Team from "./pages/Team";
import Blog from "./pages/Blog";
import BlogDetails from "./pages/BlogDetails";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsConditions from "./pages/TermsConditions";
import Contact from "./components/Home/Contact";


function App(){
  return(
    <BrowserRouter>

    <Navbar/>

    <Routes>

      {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/team" element={<Team />} />
         <Route path="/blog" element={<Blog />}/>
         <Route path="/blog/:slug" element={<BlogDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy/>} />
         <Route path="/terms-and-conditions" element={<TermsConditions/>} />
         <Route path="/contactUs" element={<Contact/>} />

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
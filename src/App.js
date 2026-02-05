import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UserDashboard from "./components/UserDashboard";
import AdminDashboard from "./components/AdminDashboard";
import AddCategory from "./components/AddCategory";
import AddBookDetails from "./components/AddBookDetails";
import UserLogin from "./components/UserLogin";
import UserSignup from "./components/UserSignup";
import UserHelp from "./components/UserHelp";
import CustomerManagement from "./components/CustomerManagement";
import AboutUs from "./components/Aboutus";
import ViewInventory from "./components/ViewInventory";
import AdminLogin from "./components/Adminlogin";
import ForgotPassword from "./components/ForgotPassword";
import Account from "./components/Account";
import ContactUs from "./Contactus";
import TermsAndConditions from "./components/TermsConditions";
import PrivacyPolicy from "./components/Privacy";
import ReturnPolicy from "./components/ReturnPolicy";
import StoreLocator from "./StoreLoc";
import FAQ from "./components/FAQ's";




function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<UserDashboard />} />
        <Route path="/admindashboard" element={<AdminDashboard />} />
        <Route path="/adminlogin" element={<AdminLogin />} />
        <Route path="/addcategory" element={<AddCategory />} />
        <Route path="/addbookdetails" element={<AddBookDetails />} />
        <Route path="/userlogin" element={<UserLogin />} />
        <Route path="/usersignup" element={<UserSignup />} />
        <Route path="/help" element={<UserHelp />} />
        <Route path="/customermanagement" element={<CustomerManagement />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/viewinventory" element={<ViewInventory />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/login" element={<Account />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/terms-and-conditions.pdf" element={<TermsAndConditions />} />
        <Route path="/privacy-policy.pdf" element={<PrivacyPolicy />} />
        <Route path="/return-policy" element={<ReturnPolicy />} />
        <Route path="/store-locator" element={<StoreLocator />} />
        <Route path="/faq" element={<FAQ />} />


      </Routes>
    </Router>
  );
}

export default App;
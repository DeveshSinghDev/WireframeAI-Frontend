import './index.css'
import Home from './pages/Home';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from "./pages/About";
import ScrollToTop from "./components/ScrollToTop";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Termofuse from "./pages/Termofuse";
import Privacy from "./pages/Privacy"
import Console from './pages/Console';
import ForgotP from "./pages/ForgotP";
<<<<<<< Updated upstream
import ResetPassword from "./pages/ResetPassword";
import Pricing from "./components/Pricing";
=======
import Pricing from "./pages/Pricing";
>>>>>>> Stashed changes
import Tryit from "./components/Tryit";
import Test from "./pages/Testhome";
import Demo from "./pages/Viewdemo";
import Precision from "./components/Features";
import Blog from "./pages/Blog";
import DashboardPage from './pages/Dashboard';
import Support from "./pages/Support";
import OAuthError from "./pages/OAuthError";
import Protected from './components/Auth/Protected';

function App() {

  return (
    <>
      <ScrollToTop />
      <Routes>

        {/* Home page */}
        <Route path="/" element={<Home />} />

        {/* About page */}
        <Route path="/about" element={<About />} />

        {/* Login */}
        <Route path="/login" element={<Login />} />

        <Route path="/auth/error" element={<OAuthError />} />
        <Route path="/oauth/error" element={<OAuthError />} />

        {/* Signup */}
        <Route path="/Signup" element={<Signup />} />

        {/* Termofuse */}
        <Route path="/term" element={<Termofuse />} />

        {/* Privacy */}
        <Route path="/Privacy" element={<Privacy />} />

        {/* Console  */}
        <Route path="/w/:id/" element={<Protected><Console /></Protected>} />

        {/* Dashboard  */}
        <Route path="/dashboard" element={<Protected><DashboardPage /></Protected>} />


        {/* Forgot Password */}
        <Route path="/forgot-password" element={<ForgotP />} />

        {/* Reset Password */}
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Pricing */}

        <Route path="/test" element={<Test />} />

        <Route path="/blog" element={<Blog />} />

        <Route path="/support" element={<Support />} />


      </Routes>

    </>
  );
}
export default App

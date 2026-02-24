import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LandingPage from "./pages/LandingPage";
import SignInPage from "./pages/SignInPage";
import SignUpPage from "./pages/SignUpPage";

/* Hide Navbar + Footer on auth pages */
const authPrefixes = ["/signin", "/signup"];

function Layout() {
  const { pathname } = useLocation();
  const isAuth = authPrefixes.some((p) => pathname.startsWith(p));

  return (
    <>
      {!isAuth && <Navbar />}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/signin" element={<SignInPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/signup/:step" element={<SignUpPage />} />
      </Routes>
      {!isAuth && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;

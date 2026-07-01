import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Clients from "./pages/Clients";
import Documents from "./pages/Documents";
import Services from "./pages/Services";

function App() {
    return (
        <BrowserRouter>

            <Navbar />

            <div className="container mx-auto p-6">

                <Routes>

                    <Route path="/" element={<Home />} />

                    <Route path="/about" element={<About />} />

                    <Route path="/login" element={<Login />} />

                    <Route path="/clients" element={<Clients />} />

                    <Route path="/documents" element={<Documents />} />

                    <Route path="/services" element={<Services />} />

                </Routes>

            </div>

        </BrowserRouter>
    );
}

export default App;
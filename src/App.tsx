import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import Items from "./pages/Items";
import Reports from "./pages/Reports";
import LoadingPage from "./components/LoadingPage"; // 👈 tambahkan ini

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulasi proses loading (misalnya fetching data atau animasi intro)
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  // 👇 tampilkan loading sebelum halaman utama
  if (loading) {
    return <LoadingPage />;
  }

  // 👇 tampilkan aplikasi utama setelah loading selesai
  return (
    <Router>
      <div className="flex h-screen">
        <Sidebar />
        <div className="flex-1 flex flex-col bg-gray-50">
          <Header />
          <main className="flex-1 overflow-y-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/items" element={<Items />} />
              <Route path="/reports" element={<Reports />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";
import PrivateRoute from "./routes/PrivateRoute";

/* ===== PÁGINAS PÚBLICAS ===== */
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

/* ===== LAYOUT PRINCIPAL ===== */
import Dashboard from "./pages/Dashboard";
import RoleDashboard from "./pages/RoleDashboard";

/* ===== MUSICIAN ===== */
import Musics from "./pages/Musics";
import UploadMusica from "./pages/UploadMusica";
import Wallet from "./pages/Wallet";
import Library from "./pages/Library";

/* ===== BEATMAKER ===== */
import Beats from "./pages/Beats";
import UploadBeat from "./pages/UploadBeat";
import Licenses from "./pages/Licenses";

/* ===== PRODUCER ===== */
import Artists from "./pages/Artists";
import Distribution from "./pages/Distribution";
import Reports from "./pages/Reports";

/* ===== LISTENER ===== */
import Explore from "./pages/Explore";
import Purchases from "./pages/Purchases";
import Favorites from "./pages/Favorites";
import Profile from "./pages/Profile";

/* ===== MARKETPLACE ===== */
import BeatsMarketplace from "./pages/BeatsMarketplace";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ===== ROTAS PÚBLICAS ===== */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ===== DASHBOARD PROTEGIDO ===== */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        >

          {/* Página inicial dinâmica */}
          <Route index element={<RoleDashboard />} />

          {/* ===== MUSICIAN ===== */}
          <Route path="musics" element={<Musics />} />
          <Route path="upload" element={<UploadMusica />} />
          <Route path="wallet" element={<Wallet />} />
          <Route path="library" element={<Library />} />

          {/* ===== BEATMAKER ===== */}
          <Route path="beats" element={<Beats />} />
          <Route path="upload-beat" element={<UploadBeat />} />
          <Route path="licenses" element={<Licenses />} />

          {/* ===== PRODUCER ===== */}
          <Route path="artists" element={<Artists />} />
          <Route path="distribution" element={<Distribution />} />
          <Route path="reports" element={<Reports />} />

          {/* ===== LISTENER ===== */}
          <Route path="explore" element={<Explore />} />
          <Route path="purchases" element={<Purchases />} />
          <Route path="favorites" element={<Favorites />} />
          <Route path="profile" element={<Profile />} />

          {/* ===== MARKETPLACE ===== */}
          <Route path="beats-marketplace" element={<BeatsMarketplace />} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}
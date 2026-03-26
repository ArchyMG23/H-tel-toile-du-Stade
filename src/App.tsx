import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import AdminPage from './pages/AdminPage';
import { ReservationProvider } from './context/ReservationContext';

export default function App() {
  return (
    <ReservationProvider>
      <Router>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<HomePage />} />
          </Route>
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </Router>
    </ReservationProvider>
  );
}

import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import { AuthProvider } from './context/AuthContext';
import { CoinProvider } from './context/CoinContext';
import { ToastProvider } from './context/ToastContext';

import { useAuth } from './hooks/useAuth';

import StudentLayout from './components/layout/StudentLayout';
import AdminLayout from './components/layout/AdminLayout';

import RoleSelect from './pages/auth/RoleSelect';
import StudentLogin from './pages/auth/StudentLogin';
import AdminLogin from './pages/auth/AdminLogin';

import Home from './pages/student/Home';
import Lessons from './pages/student/Lessons';
import LessonDetail from './pages/student/LessonDetail';
import CoinShop from './pages/student/CoinShop';
import Profile from './pages/student/Profile';
import About from './pages/student/About';

import Dashboard from './pages/admin/Dashboard';
import Students from './pages/admin/Students';
import Statistics from './pages/admin/Statistics';
import Settings from './pages/admin/Settings';
import LessonsManage from './pages/admin/LessonsManage';
import ShopManage from './pages/admin/ShopManage';
import Notifications from './pages/admin/Notifications';

const ProtectedStudentRoute = ({ children }) => {
  const { isStudent } = useAuth();
  if (!isStudent) {
    return <Navigate to="/student/login" replace />;
  }
  return children;
};

const ProtectedAdminRoute = ({ children }) => {
  const { isAdmin } = useAuth();
  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
};

const GuestOnlyRoute = ({ children, redirectTo }) => {
  const { isAuthenticated, isStudent, isAdmin } = useAuth();

  if (isAuthenticated) {
    if (isStudent && redirectTo === 'student') {
      return <Navigate to="/student/home" replace />;
    }
    if (isAdmin && redirectTo === 'admin') {
      return <Navigate to="/admin/dashboard" replace />;
    }
  }

  return children;
};

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <GuestOnlyRoute redirectTo="student">
              <RoleSelect />
            </GuestOnlyRoute>
          }
        />

        <Route
          path="/student/login"
          element={
            <GuestOnlyRoute redirectTo="student">
              <StudentLogin />
            </GuestOnlyRoute>
          }
        />
        <Route
          path="/admin/login"
          element={
            <GuestOnlyRoute redirectTo="admin">
              <AdminLogin />
            </GuestOnlyRoute>
          }
        />

        <Route
          path="/student"
          element={
            <ProtectedStudentRoute>
              <StudentLayout />
            </ProtectedStudentRoute>
          }
        >
          <Route index element={<Navigate to="/student/home" replace />} />
          <Route path="home" element={<Home />} />
          <Route path="lessons" element={<Lessons />} />
          <Route path="lessons/:categoryId" element={<LessonDetail />} />
          <Route path="lessons/:categoryId/:lessonId" element={<LessonDetail />} />
          <Route path="shop" element={<CoinShop />} />
          <Route path="profile" element={<Profile />} />
          <Route path="about" element={<About />} />
        </Route>

        <Route
          path="/admin"
          element={
            <ProtectedAdminRoute>
              <AdminLayout />
            </ProtectedAdminRoute>
          }
        >
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="students" element={<Students />} />
          <Route path="statistics" element={<Statistics />} />
          <Route path="settings" element={<Settings />} />
          <Route path="lessons" element={<LessonsManage />} />
          <Route path="shop" element={<ShopManage />} />
          <Route path="notifications" element={<Notifications />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <CoinProvider>
            <AnimatedRoutes />
          </CoinProvider>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
};

export default App;
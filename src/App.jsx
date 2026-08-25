import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Crown, Sparkles } from 'lucide-react';

// Context Providers
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth, USER_ROLES } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import { HotelProvider, useHotel } from './context/HotelContext';

// Layout & Wizard
import { AppLayout } from './components/layout/AppLayout';
import { OwnerSetupWizard } from './components/wizard/OwnerSetupWizard';

// Auth Pages
import { Login } from './pages/auth/Login';
import { Register } from './pages/auth/Register';
import { ForgotPassword } from './pages/auth/ForgotPassword';
import { ResetPassword } from './pages/auth/ResetPassword';
import { OtpVerification } from './pages/auth/OtpVerification';

// Specialized Dashboards
import { OwnerDashboard } from './pages/dashboards/OwnerDashboard';
import { AdminDashboard } from './pages/dashboards/AdminDashboard';
import { ReceptionistDashboard } from './pages/dashboards/ReceptionistDashboard';
import { AccountantDashboard } from './pages/dashboards/AccountantDashboard';
import { HRDashboard } from './pages/dashboards/HRDashboard';
import { ManagerDashboard } from './pages/dashboards/ManagerDashboard';
import { HousekeepingDashboard } from './pages/dashboards/HousekeepingDashboard';
import { MaintenanceDashboard } from './pages/dashboards/MaintenanceDashboard';
import { RestaurantDashboard } from './pages/dashboards/RestaurantDashboard';
import { LaundryDashboard } from './pages/dashboards/LaundryDashboard';
import { SecurityDashboard } from './pages/dashboards/SecurityDashboard';
import { CustomerDashboard } from './pages/dashboards/CustomerDashboard';

// Core Operational Pages
import { RoomList } from './pages/rooms/RoomList';
import { BookingList } from './pages/bookings/BookingList';
import { CustomerList } from './pages/customers/CustomerList';
import { EmployeeList } from './pages/hr/EmployeeList';
import { HousekeepingTasks } from './pages/operations/HousekeepingTasks';
import { MaintenanceTickets } from './pages/operations/MaintenanceTickets';
import { RestaurantOrders } from './pages/operations/RestaurantOrders';
import { LaundryTracker } from './pages/operations/LaundryTracker';
import { SecurityLogs } from './pages/operations/SecurityLogs';
import { InvoiceList } from './pages/billing/InvoiceList';
import { ReportsAnalytics } from './pages/reports/ReportsAnalytics';
import { UserProfile } from './pages/profile/UserProfile';
import { SystemSettings } from './pages/settings/SystemSettings';
import { RoomBrowser } from './pages/guest/RoomBrowser';

// ImperialStay Auth Verification Loading Screen (Part 4)
const AuthLoadingScreen = () => (
  <div className="flex-center" style={{ minHeight: '100vh', background: 'var(--bg-primary)', flexDirection: 'column', gap: '16px' }}>
    <div style={{ color: 'var(--gold-primary)', background: 'rgba(212, 175, 55, 0.15)', padding: '20px', borderRadius: 'var(--radius-sm)' }}>
      <Crown size={48} className="animate-spin" style={{ animationDuration: '3s' }} />
    </div>
    <h2 className="gold-text-gradient" style={{ fontSize: '1.8rem', fontFamily: 'var(--font-luxury)', letterSpacing: '1px' }}>
      IMPERIALSTAY
    </h2>
    <div className="flex-center" style={{ gap: '8px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
      <Sparkles size={16} style={{ color: 'var(--gold-primary)' }} />
      <span>Verifying secure session...</span>
    </div>
  </div>
);

// Dynamic Dashboard Resolver Component
const DynamicDashboardResolver = () => {
  const { user } = useAuth();
  const { hotelData } = useHotel();

  // If Owner & Hotel not configured, redirect to setup wizard
  if (user?.role === USER_ROLES.OWNER && hotelData && hotelData.isSetupCompleted === false) {
    return <Navigate to="/setup-wizard" replace />;
  }

  switch (user?.role) {
    case USER_ROLES.OWNER:
      return <OwnerDashboard />;
    case USER_ROLES.SUPER_ADMIN:
    case USER_ROLES.ADMIN:
      return <AdminDashboard />;
    case USER_ROLES.RECEPTIONIST:
      return <ReceptionistDashboard />;
    case USER_ROLES.ACCOUNTANT:
      return <AccountantDashboard />;
    case USER_ROLES.HR_MANAGER:
      return <HRDashboard />;
    case USER_ROLES.HOTEL_MANAGER:
      return <ManagerDashboard />;
    case USER_ROLES.HOUSEKEEPING:
      return <HousekeepingDashboard />;
    case USER_ROLES.MAINTENANCE:
      return <MaintenanceDashboard />;
    case USER_ROLES.RESTAURANT_MANAGER:
      return <RestaurantDashboard />;
    case USER_ROLES.LAUNDRY_STAFF:
      return <LaundryDashboard />;
    case USER_ROLES.SECURITY:
      return <SecurityDashboard />;
    case USER_ROLES.CUSTOMER:
      return <CustomerDashboard />;
    default:
      return <OwnerDashboard />;
  }
};

// Protected Route Guard (Requires Valid Authentication)
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, authLoading } = useAuth();

  if (authLoading) {
    return <AuthLoadingScreen />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

// Public Route Guard (Restricted to Unauthenticated Guests)
const PublicRoute = ({ children }) => {
  const { isAuthenticated, authLoading } = useAuth();

  if (authLoading) {
    return <AuthLoadingScreen />;
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

// Role-Based RBAC Route Protection Component (Part 3)
const RoleProtectedRoute = ({ allowedRoles, children }) => {
  const { user, isAuthenticated, authLoading } = useAuth();

  if (authLoading) {
    return <AuthLoadingScreen />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export function App() {
  return (
    <ThemeProvider>
      <HotelProvider>
        <AuthProvider>
          <NotificationProvider>
            <Toaster position="top-right" toastOptions={{ duration: 4000 }} />

            <Routes>
              {/* Public Auth Routes */}
              <Route
                path="/login"
                element={
                  <PublicRoute>
                    <Login />
                  </PublicRoute>
                }
              />
              <Route
                path="/register"
                element={
                  <PublicRoute>
                    <Register />
                  </PublicRoute>
                }
              />
              <Route
                path="/forgot-password"
                element={
                  <PublicRoute>
                    <ForgotPassword />
                  </PublicRoute>
                }
              />
              <Route
                path="/reset-password"
                element={
                  <PublicRoute>
                    <ResetPassword />
                  </PublicRoute>
                }
              />
              <Route
                path="/verify-otp"
                element={
                  <PublicRoute>
                    <OtpVerification />
                  </PublicRoute>
                }
              />

              {/* Owner Initialization Wizard */}
              <Route
                path="/setup-wizard"
                element={
                  <ProtectedRoute>
                    <OwnerSetupWizard />
                  </ProtectedRoute>
                }
              />

              {/* Protected Application Frame */}
              <Route
                element={
                  <ProtectedRoute>
                    <AppLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<DynamicDashboardResolver />} />

                {/* Role Protected Operations */}
                <Route path="/rooms" element={<RoomList />} />
                <Route path="/bookings" element={<BookingList />} />
                <Route path="/customers" element={<CustomerList />} />
                <Route
                  path="/hr"
                  element={
                    <RoleProtectedRoute allowedRoles={[USER_ROLES.OWNER, USER_ROLES.SUPER_ADMIN, USER_ROLES.ADMIN, USER_ROLES.HR_MANAGER, USER_ROLES.HOTEL_MANAGER]}>
                      <EmployeeList />
                    </RoleProtectedRoute>
                  }
                />
                <Route path="/housekeeping" element={<HousekeepingTasks />} />
                <Route path="/maintenance" element={<MaintenanceTickets />} />
                <Route path="/restaurant" element={<RestaurantOrders />} />
                <Route path="/laundry" element={<LaundryTracker />} />
                <Route path="/security" element={<SecurityLogs />} />
                <Route
                  path="/billing"
                  element={
                    <RoleProtectedRoute allowedRoles={[USER_ROLES.OWNER, USER_ROLES.SUPER_ADMIN, USER_ROLES.ADMIN, USER_ROLES.ACCOUNTANT, USER_ROLES.RECEPTIONIST, USER_ROLES.HOTEL_MANAGER]}>
                      <InvoiceList />
                    </RoleProtectedRoute>
                  }
                />
                <Route path="/reports" element={<ReportsAnalytics />} />
                <Route path="/profile" element={<UserProfile />} />
                <Route
                  path="/settings"
                  element={
                    <RoleProtectedRoute allowedRoles={[USER_ROLES.OWNER, USER_ROLES.SUPER_ADMIN, USER_ROLES.ADMIN]}>
                      <SystemSettings />
                    </RoleProtectedRoute>
                  }
                />
                <Route path="/browse-rooms" element={<RoomBrowser />} />
              </Route>

              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </NotificationProvider>
        </AuthProvider>
      </HotelProvider>
    </ThemeProvider>
  );
}

export default App;

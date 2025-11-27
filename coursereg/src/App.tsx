import { StrictMode, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import CourseList from './pages/listdata';
import AddCourse from './pages/AddCourse';
import LoginPage from './pages/LoginPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  const [serverDown, setServerDown] = useState(false);
  const [dataReloadVersion, setDataReloadVersion] = useState(0);

  // Heartbeat effect
  useEffect(() => {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080';
    const intervalMs = 10000;
    const maxMisses = 3;

    let wasDown = false;
    let failureCount = 0;

    const checkHeartbeat = async () => {
      try {
        const response = await fetch(`${apiBaseUrl}/api/heartbeat`, {
          method: 'GET',
          credentials: 'include',
          cache: 'no-store',
        });

        if (!response.ok) {
          throw new Error(`Heartbeat failed with status ${response.status}`);
        }

        // Successful heartbeat
        failureCount = 0;
        setServerDown(false);

        if (wasDown) {
          setDataReloadVersion((v) => v + 1);
          wasDown = false;
        }
      } catch (err) {
        console.error('Heartbeat check failed', err);
        failureCount += 1;
        if (failureCount >= maxMisses) {
          setServerDown(true);
          wasDown = true;
        }
      }
    };

    const id = window.setInterval(checkHeartbeat, intervalMs);
    // Run once immediately so we reflect status quickly
    checkHeartbeat();

    return () => {
      window.clearInterval(id);
    };
  }, []);

  return (
    <StrictMode>
      <Router>
        <AppRoutes serverDown={serverDown} dataReloadVersion={dataReloadVersion} />
      </Router>
    </StrictMode>
  );
}

function AppRoutes({ serverDown, dataReloadVersion }: { serverDown: boolean; dataReloadVersion: number }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear any stored authentication state
    localStorage.removeItem('isAuthenticated');
    // Navigate to login and replace the history to prevent going back
    navigate('/login', { replace: true });
  };

  const handleLoginSuccess = () => {
    navigate('/courses', { replace: true });
  };

  if (serverDown) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem' }}>
        <h2>Server is currently unavailable</h2>
        <p>Please try again later.</p>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route 
        path="/login" 
        element={
          <LoginPage 
            onLoginSuccess={handleLoginSuccess}
          />
        } 
      />
      <Route 
        path="/courses" 
        element={
          <CourseList
            onAddCourse={() => navigate('/courses/add')}
            onLogout={handleLogout}
          />
        } 
      />
      <Route 
        path="/courses/add" 
        element={
          <AddCourse
            onBack={() => navigate('/courses')}
          />
        } 
      />
      <Route 
        path="/oauth2/redirect" 
        element={
          <CourseList
            onAddCourse={() => navigate('/courses/add')}
            onLogout={handleLogout}
          />
        } 
      />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
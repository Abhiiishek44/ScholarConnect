import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Header, NotificationBanner, ProtectedRoute } from './components';
import { 
  HomePage, 
  Scholarships, 
  About, 
  Contact, 
  SignIn, 
  SignUp,
  Dashboard, 
  NotificationsPage 
} from './pages';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="bg-gradient-to-br from-blue-100 to-purple-100 min-h-screen flex flex-col">
          <Header />
          <NotificationBanner />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/scholarships" element={
                <ProtectedRoute>
                  <Scholarships />
                </ProtectedRoute>
              } />
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } />
              <Route path="/notifications" element={
                <ProtectedRoute>
                  <NotificationsPage />
                </ProtectedRoute>
              } />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/signin" element={<SignIn />} />
              <Route path="/signup" element={<SignUp />} />
            </Routes>
          </main>
          <footer className="bg-white py-6 md:py-8 shadow-inner mt-8 md:mt-10">
            <div className="container mx-auto px-4 text-center text-gray-500">
              <p className="text-sm md:text-base">&copy; 2025 ScholarConnect. All rights reserved.</p>
            </div>
          </footer>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;

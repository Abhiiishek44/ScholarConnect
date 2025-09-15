import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import HomePage from './HomePage';
import Scholarships from './Scholarships';
import About from './About';
import Contact from './Contact';
import SignIn from './SignIn';
import Dashboard from './Dashboard';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="bg-gradient-to-br from-blue-100 to-purple-100 min-h-screen flex flex-col">
          <Header />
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
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/signin" element={<SignIn />} />
            </Routes>
          </main>
          <footer className="bg-white py-4 shadow-inner mt-10">
            <div className="container mx-auto px-4 text-center text-gray-500">
              &copy; 2025 ScholarConnect. All rights reserved.
            </div>
          </footer>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;

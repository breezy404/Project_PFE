import { Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import EventList from './pages/EventList';
import EventDetails from './pages/EventDetails';
import Dashboard from './pages/Dashboard';
import CreateEvent from './pages/CreateEvent';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <Navbar />
      <main className="flex-grow pt-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/events" element={<EventList />} />
          <Route path="/events/:id" element={<EventDetails />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute allowedRoles={['USER', 'ORGANISATEUR', 'ADMIN']} />}>
            <Route path="/dashboard" element={<Dashboard />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['ORGANISATEUR', 'ADMIN']} />}>
            <Route path="/create-event" element={<CreateEvent />} />
          </Route>
        </Routes>
      </main>

      <footer className="bg-white border-t border-slate-100 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <div className="bg-indigo-600 p-2 rounded-xl">
                  <span className="text-white font-bold">EM</span>
                </div>
                <span className="text-2xl font-bold text-slate-900">EventMaster</span>
              </div>
              <p className="text-slate-500 max-w-sm leading-relaxed">
                Leading the way in digital event management. Join thousands of organizers and attendees in creating unforgettable experiences.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-6">Platform</h4>
              <ul className="space-y-4 text-slate-500 text-sm">
                <li><Link to="/events" className="hover:text-indigo-600 transition">Browse Events</Link></li>
                <li><Link to="/register" className="hover:text-indigo-600 transition">Host an Event</Link></li>
                <li><Link to="/login" className="hover:text-indigo-600 transition">Account</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-6">Support</h4>
              <ul className="space-y-4 text-slate-500 text-sm">
                <li><a href="#" className="hover:text-indigo-600 transition">Help Center</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition">Terms of Service</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-400 text-sm">
              &copy; {new Date().getFullYear()} EventMaster Inc. Built with passion for creators.
            </p>
            <div className="flex items-center space-x-6">
              {/* Add social icons if needed */}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

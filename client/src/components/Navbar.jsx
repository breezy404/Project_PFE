import { useContext, useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { FaBars, FaTimes, FaUserCircle, FaSignOutAlt, FaRocket } from 'react-icons/fa';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const isActive = (path) => location.pathname === path;

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-lg shadow-sm border-b' : 'bg-transparent py-2'
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center space-x-2 group">
                            <div className="bg-indigo-600 p-2 rounded-xl group-hover:rotate-12 transition-transform">
                                <FaRocket className="text-white text-xl" />
                            </div>
                            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
                                EventMaster
                            </span>
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/" className={`font-medium transition ${isActive('/') ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600'
                            }`}>Home</Link>
                        <Link to="/events" className={`font-medium transition ${isActive('/events') ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600'
                            }`}>Events</Link>

                        {user ? (
                            <>
                                <Link to="/dashboard" className={`font-medium transition ${isActive('/dashboard') ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600'
                                    }`}>Dashboard</Link>
                                {user.role === 'ORGANISATEUR' && (
                                    <Link to="/create-event" className="btn-primary py-2 text-sm">
                                        Create Event
                                    </Link>
                                )}
                                <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
                                <div className="flex items-center space-x-3 bg-slate-50 px-3 py-1.5 rounded-full border">
                                    <FaUserCircle className="text-indigo-600 text-xl" />
                                    <span className="text-slate-800 font-semibold text-sm">{user.prenom}</span>
                                    <button
                                        onClick={handleLogout}
                                        className="text-slate-400 hover:text-red-500 transition ml-2"
                                        title="Logout"
                                    >
                                        <FaSignOutAlt />
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <Link to="/login" className="text-slate-600 font-medium hover:text-indigo-600 transition">Login</Link>
                                <Link to="/register" className="btn-primary">Get Started</Link>
                            </div>
                        )}
                    </div>

                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-slate-700 text-2xl focus:outline-none">
                            {isOpen ? <FaTimes /> : <FaBars />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`md:hidden absolute top-full left-0 w-full bg-white border-b shadow-lg transition-all duration-300 ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
                }`}>
                <div className="px-4 py-6 space-y-4">
                    <Link to="/" className="block text-lg font-medium text-slate-700" onClick={() => setIsOpen(false)}>Home</Link>
                    <Link to="/events" className="block text-lg font-medium text-slate-700" onClick={() => setIsOpen(false)}>Events</Link>
                    {user ? (
                        <>
                            <Link to="/dashboard" className="block text-lg font-medium text-slate-700" onClick={() => setIsOpen(false)}>Dashboard</Link>
                            <button onClick={handleLogout} className="w-full btn-secondary text-red-600 border-red-100 hover:bg-red-50">Logout</button>
                        </>
                    ) : (
                        <div className="flex flex-col space-y-3">
                            <Link to="/login" className="btn-secondary text-center" onClick={() => setIsOpen(false)}>Login</Link>
                            <Link to="/register" className="btn-primary text-center" onClick={() => setIsOpen(false)}>Register</Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

import { useContext, useEffect, useState } from 'react';
import AuthContext from '../context/AuthContext';
import api from '../api/axios';
import { Link } from 'react-router-dom';
import { FaCheckCircle, FaTimesCircle, FaClock, FaPlus, FaCalendarAlt, FaEuroSign, FaUsers, FaClipboardList, FaDownload, FaRocket } from 'react-icons/fa';

const Dashboard = () => {
    const { user } = useContext(AuthContext);

    if (!user) return (
        <div className="flex justify-center items-center min-h-[400px]">
            <div className="h-8 w-8 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
        </div>
    );

    return (
        <div className="max-w-7xl mx-auto px-4 py-12 animate-in pt-32">
            <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <div className="inline-flex items-center text-xs font-black text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full mb-4">
                        Account Space
                    </div>
                    <h1 className="text-5xl font-black text-slate-900 tracking-tight">
                        Hey, <span className="text-indigo-600">{user.prenom}</span>
                    </h1>
                    <p className="text-slate-500 mt-2 text-lg">Manage your {user.role.toLowerCase()} activities effortlessly.</p>
                </div>

                {user.role === 'ORGANISATEUR' && (
                    <Link to="/create-event" className="btn-primary flex items-center shadow-lg shadow-indigo-100">
                        <FaPlus className="mr-2" /> Create New Event
                    </Link>
                )}
            </header>

            {user.role === 'ADMIN' && <AdminDashboard />}
            {user.role === 'ORGANISATEUR' && <OrganizerDashboard />}
            {user.role === 'USER' && <UserDashboard />}
        </div>
    );
};

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    useEffect(() => {
        api.get('/admin/stats').then(res => setStats(res.data)).catch(console.error);
    }, []);

    if (!stats) return <div className="animate-pulse flex space-x-4"><div className="flex-1 space-y-4 py-1"><div className="h-4 bg-slate-200 rounded w-3/4"></div></div></div>;

    const cards = [
        { label: 'Total Users', value: stats.totalUsers, icon: <FaUsers />, color: 'text-blue-600', bg: 'bg-blue-50' },
        { label: 'Total Events', value: stats.totalEvents, icon: <FaRocket />, color: 'text-green-600', bg: 'bg-green-50' },
        { label: 'Reservations', value: stats.totalReservations, icon: <FaClipboardList />, color: 'text-purple-600', bg: 'bg-purple-50' },
        { label: 'Total Revenue', value: `${parseFloat(stats.totalRevenue || 0).toFixed(2)}€`, icon: <FaEuroSign />, color: 'text-indigo-600', bg: 'bg-indigo-50' }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {cards.map((card, i) => (
                <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center text-center group hover-lift transition-all">
                    <div className={`${card.bg} ${card.color} w-16 h-16 rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform`}>
                        {card.icon}
                    </div>
                    <h3 className="text-slate-500 font-bold uppercase tracking-widest text-xs mb-2">{card.label}</h3>
                    <p className="text-4xl font-black text-slate-900">{card.value}</p>
                </div>
            ))}
        </div>
    );
};

const OrganizerDashboard = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/events/my/events').then(res => {
            setEvents(res.data);
            setLoading(false);
        }).catch(err => {
            console.error(err);
            setLoading(false);
        });
    }, []);

    const handlePublish = async (id) => {
        try {
            await api.put(`/events/${id}/publish`);
            setEvents(events.map(e => e.id === id ? { ...e, status: 'published' } : e));
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="bg-slate-50 border-b border-slate-100 px-8 py-6">
                <h2 className="text-xl font-black text-slate-900">Portfolio of Events</h2>
            </div>
            <div className="overflow-x-auto text-left">
                <table className="w-full">
                    <thead>
                        <tr className="text-slate-400 text-xs font-black uppercase tracking-widest border-b border-slate-50">
                            <th className="p-8">Title</th>
                            <th className="p-8">Date</th>
                            <th className="p-8">Status</th>
                            <th className="p-8 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {events.map(event => (
                            <tr key={event.id} className="hover:bg-slate-50/50 transition-colors group">
                                <td className="p-8">
                                    <div className="font-black text-slate-800 group-hover:text-indigo-600 transition-colors">{event.titre}</div>
                                    <div className="text-slate-400 text-xs font-semibold">{event.lieu}</div>
                                </td>
                                <td className="p-8 text-slate-600 font-medium">
                                    {new Date(event.date_event).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                </td>
                                <td className="p-8">
                                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm ${event.status === 'draft' ? 'bg-slate-100 text-slate-500' :
                                            event.status === 'published' ? 'bg-blue-50 text-blue-600' :
                                                'bg-green-50 text-green-600'
                                        }`}>
                                        {event.status}
                                    </span>
                                </td>
                                <td className="p-8 text-right">
                                    <div className="flex items-center justify-end space-x-4">
                                        {event.status === 'draft' && (
                                            <button onClick={() => handlePublish(event.id)} className="text-indigo-600 font-black text-xs uppercase tracking-widest hover:underline">Publish</button>
                                        )}
                                        <Link to={`/events/${event.id}`} className="btn-secondary py-1.5 px-4 text-xs">View</Link>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {!loading && events.length === 0 && (
                    <div className="p-20 text-center flex flex-col items-center">
                        <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center text-slate-300 text-3xl mb-6">
                            <FaRocket />
                        </div>
                        <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">No events published yet</p>
                        <Link to="/create-event" className="mt-6 text-indigo-600 font-black hover:underline">Launch your first event &rarr;</Link>
                    </div>
                )}
            </div>
        </div>
    );
};

const UserDashboard = () => {
    const [reservations, setReservations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/reservations/my').then(res => {
            setReservations(res.data);
            setLoading(false);
        }).catch(err => {
            console.error(err);
            setLoading(false);
        });
    }, []);

    return (
        <div className="space-y-10">
            <h2 className="text-2xl font-black text-slate-900 flex items-center">
                <FaClipboardList className="mr-3 text-indigo-600" /> Recent Bookings
            </h2>

            <div className="grid grid-cols-1 gap-8">
                {reservations.map(res => (
                    <div key={res.id} className="group bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-xl transition-shadow border-l-[6px] border-l-indigo-600">
                        <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                            <div>
                                <div className="text-slate-400 text-[10px] font-black uppercase tracking-[2px] mb-1">Reservation ID</div>
                                <h3 className="font-black text-slate-900 text-xl tracking-tight">#{res.id.toString().padStart(5, '0')}</h3>
                                <p className="text-slate-400 text-sm font-medium mt-1">Booked on {new Date(res.date_reservation).toLocaleDateString()}</p>
                            </div>

                            <div className="flex items-center space-x-6">
                                <div className="text-right">
                                    <div className="text-slate-400 text-[10px] font-black uppercase tracking-[2px] mb-1">Total Paid</div>
                                    <div className="text-2xl font-black text-slate-900">{parseFloat(res.total).toFixed(2)}€</div>
                                </div>
                                <div className={`flex items-center px-4 py-2 rounded-2xl text-xs font-black uppercase tracking-widest shadow-sm ${res.statut === 'payee' ? 'bg-green-50 text-green-600' :
                                        res.statut === 'en_attente' ? 'bg-yellow-50 text-yellow-600' : 'bg-red-50 text-red-600'
                                    }`}>
                                    {res.statut === 'payee' ? <FaCheckCircle className="mr-2" /> :
                                        res.statut === 'en_attente' ? <FaClock className="mr-2" /> : <FaTimesCircle className="mr-2" />}
                                    {res.statut.replace('_', ' ')}
                                </div>
                            </div>
                        </div>

                        {/* Tickets List */}
                        <div className="p-8 bg-slate-50/30">
                            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">Confirmed Tickets</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {res.tickets.map(ticket => (
                                    <div key={ticket.id} className="bg-white p-5 rounded-2xl border border-slate-100 flex justify-between items-center hover:border-indigo-100 transition-colors shadow-sm">
                                        <div className="flex items-center">
                                            <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mr-4">
                                                <FaTicketAlt />
                                            </div>
                                            <div>
                                                <p className="font-black text-slate-800 text-sm leading-tight">{ticket.ticketType?.event?.titre}</p>
                                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">{ticket.ticketType?.nom}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-3">
                                            <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-lg ${ticket.statut === 'valide' ? 'bg-green-50 text-green-600' : 'bg-slate-100 text-slate-400'}`}>
                                                {ticket.statut}
                                            </span>
                                            <a
                                                href={`http://localhost:5000/${ticket.pdf_path}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="btn-secondary h-10 w-10 p-0 flex items-center justify-center rounded-xl"
                                                title="Download E-Ticket"
                                            >
                                                <FaDownload />
                                            </a>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}

                {!loading && reservations.length === 0 && (
                    <div className="py-20 bg-white rounded-3xl border border-dashed border-slate-200 text-center">
                        <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center text-slate-200 text-3xl mx-auto mb-6">
                            <FaCalendarAlt />
                        </div>
                        <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">No reservations yet</p>
                        <Link to="/events" className="mt-6 inline-block bg-indigo-600 text-white px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-100">Browse Events</Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;

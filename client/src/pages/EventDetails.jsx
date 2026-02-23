import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import AuthContext from '../context/AuthContext';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import CheckoutForm from '../components/CheckoutForm';
import { FaMapMarkerAlt, FaCalendarAlt, FaEuroSign, FaClock, FaTicketAlt, FaInfoCircle } from 'react-icons/fa';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const EventDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);

    const [event, setEvent] = useState(null);
    const [ticketTypes, setTicketTypes] = useState([]);
    const [quantities, setQuantities] = useState({});
    const [loading, setLoading] = useState(true);
    const [reservation, setReservation] = useState(null);
    const [clientSecret, setClientSecret] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        window.scrollTo(0, 0);
        const fetchData = async () => {
            try {
                const eventRes = await api.get(`/events/${id}`);
                setEvent(eventRes.data);

                const typesRes = await api.get(`/ticket-types/event/${id}`);
                setTicketTypes(typesRes.data);

                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };
        fetchData();
    }, [id]);

    const handleQuantityChange = (typeId, delta) => {
        setQuantities(prev => {
            const current = prev[typeId] || 0;
            const newVal = Math.max(0, current + delta);
            return { ...prev, [typeId]: newVal };
        });
    };

    const calculateTotal = () => {
        return ticketTypes.reduce((acc, type) => {
            return acc + (parseFloat(type.prix) * (quantities[type.id] || 0));
        }, 0);
    };

    const handleReserve = async () => {
        if (!user) {
            navigate('/login');
            return;
        }

        const tickets = Object.entries(quantities)
            .filter(([_, qty]) => qty > 0)
            .map(([typeId, qty]) => ({ ticketTypeId: parseInt(typeId), quantity: qty }));

        if (tickets.length === 0) {
            setError('Please select at least one ticket.');
            return;
        }

        try {
            setError('');
            const resRes = await api.post('/reservations', {
                event_id: event.id,
                tickets
            });
            setReservation(resRes.data.reservation);

            const intentRes = await api.post('/reservations/create-payment-intent', {
                reservation_id: resRes.data.reservation.id,
                tickets
            });
            setClientSecret(intentRes.data.clientSecret);

        } catch (err) {
            console.error(err);
            setError('Failed to initiate booking. Please try again.');
        }
    };

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <div className="h-12 w-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
        </div>
    );

    if (!event) return <div className="text-center mt-20">Event not found.</div>;

    const imageUrl = event.images && event.images.length > 0
        ? `http://localhost:5000/${event.images[0].image_path.replace(/\\/g, '/')}`
        : 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=1200';

    return (
        <div className="animate-in">
            {/* Dynamic Header/Hero */}
            <div className="relative h-[480px]">
                <img src={imageUrl} alt={event.titre} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 w-full pb-16">
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="inline-flex items-center space-x-2 bg-indigo-600 px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-widest mb-4">
                            <FaTag className="mr-1.5" /> {event.categorie || 'General'}
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black text-white mb-6 uppercase tracking-tight">{event.titre}</h1>
                        <div className="flex flex-wrap gap-6 text-slate-200 font-medium">
                            <div className="flex items-center"><FaCalendarAlt className="mr-2 text-indigo-400" /> {new Date(event.date_event).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
                            <div className="flex items-center"><FaClock className="mr-2 text-indigo-400" /> {new Date(event.date_event).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}</div>
                            <div className="flex items-center"><FaMapMarkerAlt className="mr-2 text-indigo-400" /> {event.lieu}</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Main Info */}
                    <div className="lg:col-span-2 space-y-12">
                        <section className="bg-white p-10 rounded-3xl border border-slate-100 shadow-sm">
                            <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center">
                                <FaInfoCircle className="mr-3 text-indigo-600" />
                                About this Event
                            </h2>
                            <p className="text-slate-600 text-lg leading-relaxed whitespace-pre-line">
                                {event.description}
                            </p>
                        </section>

                        <section className="bg-slate-900 text-white p-10 rounded-3xl shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-8 opacity-10">
                                <FaTicketAlt className="text-[120px] rotate-12" />
                            </div>
                            <h2 className="text-2xl font-black mb-8 relative z-10">Check-in Information</h2>
                            <ul className="space-y-4 relative z-10 text-slate-300">
                                <li className="flex items-start">
                                    <span className="h-2 w-2 bg-indigo-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                                    Digital QR code required for entry
                                </li>
                                <li className="flex items-start">
                                    <span className="h-2 w-2 bg-indigo-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                                    Doors open 45 minutes before start time
                                </li>
                                <li className="flex items-start">
                                    <span className="h-2 w-2 bg-indigo-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                                    Parking available on-site
                                </li>
                            </ul>
                        </section>
                    </div>

                    {/* Booking Sidebar */}
                    <div className="lg:col-span-1">
                        <div className={`sticky top-32 glass-card p-8 border-slate-200 ${clientSecret ? 'ring-2 ring-indigo-600 ring-offset-4 ring-offset-slate-50' : ''}`}>
                            <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center">
                                <FaTicketAlt className="mr-3 text-indigo-600" /> Tickets
                            </h3>

                            {error && <div className="bg-red-50 border border-red-100 text-red-600 p-4 rounded-xl mb-6 text-sm font-semibold">{error}</div>}

                            {!clientSecret ? (
                                <>
                                    <div className="space-y-4 mb-8">
                                        {ticketTypes.map(type => (
                                            <div key={type.id} className="group flex justify-between items-center p-4 rounded-2xl bg-slate-50 border border-transparent transition-all hover:bg-indigo-50 hover:border-indigo-100">
                                                <div>
                                                    <h4 className="font-bold text-slate-900">{type.nom}</h4>
                                                    <p className="text-indigo-600 font-black text-lg">{type.prix}€</p>
                                                </div>
                                                <div className="flex items-center space-x-3 bg-white p-2 rounded-xl border border-slate-200 group-hover:border-indigo-200">
                                                    <button
                                                        className="w-8 h-8 rounded-lg bg-slate-100 text-slate-900 transition hover:bg-indigo-600 hover:text-white flex items-center justify-center font-black"
                                                        onClick={() => handleQuantityChange(type.id, -1)}
                                                    >-</button>
                                                    <span className="w-6 text-center font-black text-slate-900">{quantities[type.id] || 0}</span>
                                                    <button
                                                        className="w-8 h-8 rounded-lg bg-slate-100 text-slate-900 transition hover:bg-indigo-600 hover:text-white flex items-center justify-center font-black"
                                                        onClick={() => handleQuantityChange(type.id, 1)}
                                                    >+</button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex justify-between items-center bg-slate-900 p-6 rounded-2xl mb-8">
                                        <span className="text-slate-400 font-bold uppercase tracking-widest text-xs">Total Amount</span>
                                        <span className="text-3xl font-black text-white">{calculateTotal().toFixed(2)}€</span>
                                    </div>

                                    <button
                                        onClick={handleReserve}
                                        className="w-full btn-primary py-5 text-xl shadow-xl shadow-indigo-100"
                                    >
                                        {user ? 'Confirm Reservation' : 'Login to Continue'}
                                    </button>
                                </>
                            ) : (
                                <div className="animate-in">
                                    <div className="mb-6 flex items-center justify-between">
                                        <h4 className="font-bold text-slate-900">Secure Payment</h4>
                                        <button onClick={() => setClientSecret('')} className="text-xs text-slate-400 hover:text-indigo-600 font-bold uppercase">Change tickets</button>
                                    </div>
                                    <Elements stripe={stripePromise} options={{ clientSecret, appearance: { theme: 'stripe' } }}>
                                        <CheckoutForm reservationId={reservation.id} onSuccess={() => navigate('/dashboard')} />
                                    </Elements>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetails;

import { useState, useEffect } from 'react';
import api from '../api/axios';
import EventCard from '../components/EventCard';
import { FaSearch, FaFilter, FaCalendarAlt } from 'react-icons/fa';

const EventList = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [category, setCategory] = useState('');

    useEffect(() => {
        fetchEvents();
    }, [searchTerm, category]);

    const fetchEvents = async () => {
        try {
            const res = await api.get(`/events?search=${searchTerm}&category=${category}`);
            setEvents(res.data);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching events", error);
            setLoading(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-12 animate-in">
            <div className="flex flex-col items-center mb-16">
                <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">Discover Amazing Events</h1>
                <p className="text-slate-500 text-lg max-w-2xl text-center">Find the best experiences, from music festivals to tech conferences, all in one place.</p>
            </div>

            {/* Search & Filter Bar */}
            <div className="glass-card p-4 mb-12 flex flex-col md:flex-row gap-4">
                <div className="flex-grow relative group">
                    <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search events by title or location..."
                        className="input-field pl-12 border-none bg-slate-50/50"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="md:w-64 relative group">
                    <FaFilter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                    <select
                        className="input-field pl-12 border-none bg-slate-50/50 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%236366f1%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22/%3E%3C/svg%3E')] bg-[length:12px_12px] bg-[right_1rem_center] bg-no-repeat"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="">All Categories</option>
                        <option value="Music">Music</option>
                        <option value="Tech">Tech</option>
                        <option value="Business">Business</option>
                        <option value="Sports">Sports</option>
                    </select>
                </div>
            </div>

            {loading ? (
                <div className="flex flex-col items-center justify-center py-20">
                    <div className="h-12 w-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
                    <p className="text-slate-500 font-medium tracking-wide">Fetching the latest events...</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {events.length > 0 ? (
                        events.map(event => (
                            <EventCard key={event.id} event={event} />
                        ))
                    ) : (
                        <div className="col-span-full py-20 bg-white rounded-3xl border border-dashed border-slate-200 text-center">
                            <p className="text-slate-400 text-lg">No events matching your search were found.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default EventList;

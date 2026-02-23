import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaCalendarAlt, FaArrowRight, FaTag } from 'react-icons/fa';

const EventCard = ({ event }) => {
    const imageUrl = event.images && event.images.length > 0
        ? `http://localhost:5000/${event.images[0].image_path.replace(/\\/g, '/')}`
        : 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=800&auto=format&fit=crop';

    return (
        <div className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-indigo-100 transition-all duration-500 hover-lift">
            <div className="relative h-56 overflow-hidden">
                <img
                    src={imageUrl}
                    alt={event.titre}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur py-1.5 px-3 rounded-full text-xs font-bold text-indigo-600 shadow-sm flex items-center">
                        <FaTag className="mr-1.5" />
                        {event.categorie || 'General'}
                    </span>
                </div>
            </div>

            <div className="p-6">
                <div className="flex items-center text-indigo-600 text-xs font-bold uppercase tracking-wider mb-2">
                    <FaCalendarAlt className="mr-2" />
                    {new Date(event.date_event).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                </div>

                <h3 className="text-xl font-bold mb-3 text-slate-800 line-clamp-1 group-hover:text-indigo-600 transition-colors">
                    {event.titre}
                </h3>

                <p className="text-slate-500 text-sm mb-5 line-clamp-2 leading-relaxed">
                    {event.description}
                </p>

                <div className="flex items-center text-slate-400 text-sm mb-6 pb-6 border-b border-slate-50">
                    <FaMapMarkerAlt className="mr-2 text-slate-300" />
                    <span className="truncate">{event.lieu}</span>
                </div>

                <div className="flex justify-between items-center">
                    <div className="flex flex-col">
                        <span className="text-xs text-slate-400 font-medium">Starting from</span>
                        <span className="text-2xl font-black text-slate-900 group-hover:text-indigo-600 transition-colors">
                            {event.prix_base}€
                        </span>
                    </div>

                    <Link
                        to={`/events/${event.id}`}
                        className="flex items-center justify-center w-12 h-12 rounded-2xl bg-slate-50 text-slate-900 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300"
                    >
                        <FaArrowRight />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default EventCard;

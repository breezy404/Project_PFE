import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { FaImage, FaCalendarPlus, FaMapMarkerAlt, FaUsers, FaArrowLeft, FaEuroSign } from 'react-icons/fa';

const CreateEvent = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        titre: '',
        description: '',
        date_event: '',
        lieu: '',
        categorie: '',
        capacite: '',
        prix_base: ''
    });
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setImage(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const data = new FormData();
        Object.keys(formData).forEach(key => data.append(key, formData[key]));
        if (image) data.append('image', image);

        try {
            await api.post('/events', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setLoading(false);
            navigate('/dashboard');
        } catch (err) {
            console.error(err);
            setLoading(false);
            alert('Failed to create event');
        }
    };

    return (
        <div className="max-w-3xl mx-auto px-4 py-32 animate-in">
            <button
                onClick={() => navigate(-1)}
                className="flex items-center text-slate-400 hover:text-indigo-600 font-bold text-xs uppercase tracking-widest mb-10 transition-colors"
            >
                <FaArrowLeft className="mr-2" /> Back
            </button>

            <header className="mb-12">
                <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">Host an <span className="text-indigo-600">Event</span></h1>
                <p className="text-slate-500 text-lg">Provide the details below to launch your next experience.</p>
            </header>

            <div className="glass-card p-10">
                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 ml-1">Event Title</label>
                        <input
                            type="text"
                            name="titre"
                            placeholder="e.g. Summer Music Festival 2026"
                            onChange={handleChange}
                            required
                            className="input-field"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 ml-1">Event Description</label>
                        <textarea
                            name="description"
                            placeholder="Tell your attendees what to expect..."
                            onChange={handleChange}
                            required
                            className="input-field h-40"
                        ></textarea>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 ml-1 flex items-center">
                                <FaCalendarPlus className="mr-2 text-indigo-600" /> Date & Time
                            </label>
                            <input
                                type="datetime-local"
                                name="date_event"
                                onChange={handleChange}
                                required
                                className="input-field"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 ml-1 flex items-center">
                                <FaMapMarkerAlt className="mr-2 text-indigo-600" /> Location
                            </label>
                            <input
                                type="text"
                                name="lieu"
                                placeholder="City, Venue, or Online"
                                onChange={handleChange}
                                required
                                className="input-field"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 ml-1">Category</label>
                            <input
                                type="text"
                                name="categorie"
                                placeholder="Tech, Music, etc."
                                onChange={handleChange}
                                className="input-field"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 ml-1 flex items-center">
                                <FaUsers className="mr-2 text-indigo-600" /> Capacity
                            </label>
                            <input
                                type="number"
                                name="capacite"
                                placeholder="Max attendance"
                                onChange={handleChange}
                                required
                                className="input-field"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 ml-1 flex items-center">
                                <FaEuroSign className="mr-2 text-indigo-600" /> Standard Price
                            </label>
                            <input
                                type="number"
                                step="0.01"
                                name="prix_base"
                                placeholder="0.00"
                                onChange={handleChange}
                                required
                                className="input-field"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 ml-1 flex items-center">
                            <FaImage className="mr-2 text-indigo-600" /> Header Image
                        </label>
                        <div className="relative group overflow-hidden bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center transition-all hover:border-indigo-400">
                            <input
                                type="file"
                                onChange={handleFileChange}
                                className="absolute inset-0 opacity-0 cursor-pointer z-10"
                            />
                            <FaImage className="text-4xl text-slate-300 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                            <p className="text-slate-500 font-medium">{image ? image.name : 'Click or Drag & Drop to upload'}</p>
                            <p className="text-[10px] text-slate-400 mt-2 font-bold uppercase tracking-widest">JPG, PNG up to 10MB</p>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary py-5 text-xl shadow-xl shadow-indigo-100 flex items-center justify-center h-[72px]"
                    >
                        {loading ? (
                            <div className="h-6 w-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        ) : 'Publish Event'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateEvent;

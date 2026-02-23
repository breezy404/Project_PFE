import { Link } from 'react-router-dom';
import { FaArrowRight, FaCalendarCheck, FaRegLightbulb, FaShieldAlt } from 'react-icons/fa';

const Home = () => {
    return (
        <div className="space-y-24 pb-20">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] pointer-events-none -z-10">
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-400/20 blur-[120px] rounded-full animate-pulse"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-400/20 blur-[120px] rounded-full animate-pulse delay-700"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 text-center">
                    <div className="inline-flex items-center space-x-2 bg-indigo-50 border border-indigo-100 px-4 py-2 rounded-full mb-8 animate-in">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                        </span>
                        <span className="text-sm font-bold text-indigo-600 uppercase tracking-wider">The Ultimate Event Experience</span>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-black text-slate-900 mb-8 tracking-tight animate-in leading-[1.1]">
                        Create Memories <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                            In Every Moment
                        </span>
                    </h1>

                    <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed animate-in text-balance">
                        Connect with the most exciting events around the world. Whether you're an organizer or a guest, EventMaster makes every step seamless and professional.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center items-center gap-6 animate-in">
                        <Link to="/events" className="btn-primary px-10 py-5 text-lg shadow-xl shadow-indigo-200 flex items-center group">
                            Explore Events
                            <FaArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link to="/register" className="btn-secondary px-10 py-5 text-lg bg-white/50 backdrop-blur border-slate-200">
                            Start Hosting
                        </Link>
                    </div>

                    <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-60 animate-in">
                        <div className="flex flex-col items-center">
                            <span className="text-4xl font-black text-slate-900">50k+</span>
                            <span className="text-sm text-slate-500 uppercase font-bold tracking-widest">Users</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-4xl font-black text-slate-900">1.2k+</span>
                            <span className="text-sm text-slate-500 uppercase font-bold tracking-widest">Events</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-4xl font-black text-slate-900">99.9%</span>
                            <span className="text-sm text-slate-500 uppercase font-bold tracking-widest">Reliability</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-4xl font-black text-slate-900">24/7</span>
                            <span className="text-sm text-slate-500 uppercase font-bold tracking-widest">Support</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-black text-slate-900 mb-4">Why Choose EventMaster?</h2>
                    <p className="text-slate-500 text-lg">We provide the tools you need to succeed.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-10">
                    {[
                        {
                            title: 'Secure Payments',
                            desc: 'Seamless Stripe integration for safe and fast transactions worldwide.',
                            icon: <FaShieldAlt className="text-3xl text-indigo-500" />,
                            color: 'bg-indigo-50'
                        },
                        {
                            title: 'Smart Ticketing',
                            desc: 'Automated PDF generation and QR code verification for every booking.',
                            icon: <FaCalendarCheck className="text-3xl text-purple-500" />,
                            color: 'bg-purple-50'
                        },
                        {
                            title: 'Role-Based Access',
                            desc: 'Powerful dashboards tailored for users, organizers, and administrators.',
                            icon: <FaRegLightbulb className="text-3xl text-blue-500" />,
                            color: 'bg-blue-50'
                        }
                    ].map((f, i) => (
                        <div key={i} className="p-10 rounded-3xl bg-white border border-slate-100 hover:shadow-xl transition-shadow group">
                            <div className={`${f.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                                {f.icon}
                            </div>
                            <h3 className="text-2xl font-bold mb-4 text-slate-800">{f.title}</h3>
                            <p className="text-slate-500 leading-relaxed">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;

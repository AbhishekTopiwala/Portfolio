import React, { useState, useEffect } from 'react';
import {
    Menu, X, Mail, Phone, MapPin, Linkedin, Globe,
    Bug, Terminal, Cpu, Gamepad2, CheckCircle2,
    Download, ChevronRight, ExternalLink, Activity,
    Smartphone, Monitor
} from 'lucide-react';

const App = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [scrolled, setScrolled] = useState(false);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    // Handle scroll effects
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
            const sections = ['home', 'about', 'experience', 'skills', 'education', 'contact'];
            const current = sections.find(section => {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    return rect.top >= -200 && rect.top <= 400;
                }
                return false;
            });
            if (current) setActiveSection(current);
        };

        const handleMouseMove = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('mousemove', handleMouseMove);
        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    const scrollToSection = (id) => {
        setIsMenuOpen(false);
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen bg-[#0f172a] text-slate-200 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">

            {/* Dynamic Background */}
            <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
                <div className="absolute w-[800px] h-[800px] bg-cyan-500/10 rounded-full blur-[100px] -top-40 -left-40 animate-pulse"
                    style={{ transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)` }}></div>
                <div className="absolute w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px] top-1/2 right-0 animate-pulse delay-700"
                    style={{ transform: `translate(${mousePosition.x * -0.02}px, ${mousePosition.y * -0.02}px)` }}></div>
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
            </div>

            {/* Navigation */}
            <nav className={`fixed w-full z-50 transition-all duration-500 border-b ${scrolled
                ? 'bg-[#0f172a]/80 backdrop-blur-xl border-slate-800 py-4 shadow-[0_4px_30px_rgba(0,0,0,0.1)]'
                : 'bg-transparent border-transparent py-6'
                }`}>
                <div className="container mx-auto px-6 flex justify-between items-center">
                    <div className="group flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('home')}>
                        <div className="relative">
                            <div className="absolute inset-0 bg-cyan-500 blur-lg opacity-40 group-hover:opacity-60 transition-opacity"></div>
                            <Bug className="w-8 h-8 text-cyan-400 relative z-10" />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-white">
                            Abhishek<span className="text-cyan-400">.qa</span>
                        </span>
                    </div>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center space-x-1">
                        {['Home', 'About', 'Experience', 'Skills', 'Education', 'Contact'].map((item) => {
                            const id = item.toLowerCase();
                            return (
                                <button
                                    key={item}
                                    onClick={() => scrollToSection(id)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 relative overflow-hidden group ${activeSection === id ? 'text-cyan-400' : 'text-slate-400 hover:text-white'
                                        }`}
                                >
                                    <span className="relative z-10">{item}</span>
                                    {activeSection === id && (
                                        <span className="absolute inset-0 bg-cyan-500/10 rounded-full"></span>
                                    )}
                                </button>
                            );
                        })}
                        <a
                            href="/Abhishek_Topiwala_Resume.pdf"
                            download="Abhishek_Topiwala_Resume.pdf"
                            className="ml-4 px-6 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all duration-300 transform hover:-translate-y-0.5"
                        >
                            Resume
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <button className="md:hidden text-white p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>

                {/* Mobile Nav Overlay */}
                <div className={`md:hidden absolute top-full left-0 w-full bg-[#0f172a]/95 backdrop-blur-xl border-b border-slate-800 transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-96' : 'max-h-0'
                    }`}>
                    <div className="flex flex-col p-6 space-y-4">
                        {['Home', 'About', 'Experience', 'Skills', 'Education', 'Contact'].map((item) => (
                            <button
                                key={item}
                                onClick={() => scrollToSection(item.toLowerCase())}
                                className="text-left text-slate-300 hover:text-cyan-400 py-2 border-b border-slate-800"
                            >
                                {item}
                            </button>
                        ))}
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative z-10">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
                        <div className="lg:w-1/2 space-y-8 text-center lg:text-left">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium animate-fade-in-up">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                                </span>
                                Available for opportunities
                            </div>

                            <div className="space-y-4">
                                <h2 className="text-slate-400 text-xl font-medium">Hello, I'm</h2>
                                <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-white leading-tight">
                                    Abhishek <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 animate-gradient-x">
                                        Topiwala
                                    </span>
                                </h1>
                            </div>

                            <p className="text-lg text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                                A detail-oriented <span className="text-white font-semibold">QA Engineer</span> specializing
                                in manual, API, and regression testing. I break code to ensure your users don't have to.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
                                <button
                                    onClick={() => scrollToSection('contact')}
                                    className="px-8 py-4 bg-white text-slate-900 font-bold rounded-xl hover:bg-cyan-50 transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.2)]"
                                >
                                    Hire Me
                                </button>
                                <a
                                    href="/Abhishek_Topiwala_Resume.pdf"
                                    download="Abhishek_Topiwala_Resume.pdf"
                                    className="px-8 py-4 bg-slate-800/50 backdrop-blur-sm text-white font-semibold rounded-xl border border-slate-700 hover:bg-slate-800 transition-all hover:border-cyan-500/50 flex items-center justify-center gap-2 group"
                                >
                                    <Download size={18} className="group-hover:translate-y-1 transition-transform" />
                                    Download CV
                                </a>
                            </div>

                            <div className="flex items-center justify-center lg:justify-start gap-6 pt-6 text-slate-500">
                                <a
                                    href="https://linkedin.com/in/abhishek-topiwala-b086b9247"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-cyan-400 hover:-translate-y-1 transition-all duration-300 p-2 hover:bg-slate-800/50 rounded-lg"
                                    aria-label="LinkedIn Profile"
                                >
                                    <Linkedin size={24} />
                                </a>
                                <a
                                    href="mailto:atopiwala01@gmail.com"
                                    className="hover:text-cyan-400 hover:-translate-y-1 transition-all duration-300 p-2 hover:bg-slate-800/50 rounded-lg"
                                    aria-label="Email"
                                >
                                    <Mail size={24} />
                                </a>
                                <a
                                    href="https://abhishektopiwala.github.io/qa-website/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-cyan-400 hover:-translate-y-1 transition-all duration-300 p-2 hover:bg-slate-800/50 rounded-lg"
                                    aria-label="QA Portfolio Website"
                                >
                                    <Globe size={24} />
                                </a>
                            </div>
                        </div>

                        <div className="lg:w-1/2 flex justify-center perspective-1000">
                            <div className="relative w-72 h-72 sm:w-96 sm:h-96 group">
                                {/* Decorative circles */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded-full blur-[80px] opacity-40 animate-pulse"></div>

                                {/* Main Card */}
                                <div className="relative w-full h-full bg-slate-900/80 backdrop-blur-xl rounded-3xl border border-slate-700/50 p-8 shadow-2xl transform transition-transform duration-500 group-hover:rotate-2">
                                    <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 rounded-3xl"></div>

                                    <div className="h-full flex flex-col items-center justify-center relative z-10 border border-slate-700/30 rounded-2xl bg-slate-800/30">
                                        <div className="w-24 h-24 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-2xl mb-6 flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-500">
                                            <Bug className="w-12 h-12 text-white" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-white mb-1">QA Engineer</h3>
                                        <p className="text-cyan-400 font-medium text-sm tracking-widest uppercase">Expertise</p>

                                        <div className="mt-6 flex flex-wrap gap-2 justify-center">
                                            <div className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-600 text-xs text-slate-300 font-medium whitespace-nowrap">Manual Testing</div>
                                            <div className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-600 text-xs text-slate-300 font-medium whitespace-nowrap">API Testing</div>
                                            <div className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-600 text-xs text-slate-300 font-medium whitespace-nowrap">Automation</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Floating Elements */}
                                <div className="absolute -top-6 -right-6 bg-slate-800/90 backdrop-blur-md p-4 rounded-2xl border border-slate-700 shadow-xl animate-bounce delay-100">
                                    <Activity className="text-green-400 w-6 h-6" />
                                </div>
                                <div className="absolute -bottom-6 -left-6 bg-slate-800/90 backdrop-blur-md p-4 rounded-2xl border border-slate-700 shadow-xl animate-bounce delay-300">
                                    <Terminal className="text-cyan-400 w-6 h-6" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-10 border-y border-slate-800/50 bg-slate-900/30 backdrop-blur-sm relative z-10">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { label: "Years Exp", value: "2+" },
                            { label: "Projects", value: "15+" },
                            { label: "Bugs Found", value: "500+" },
                            { label: "Tools", value: "10+" }
                        ].map((stat, idx) => (
                            <div key={idx} className="space-y-1">
                                <div className="text-3xl md:text-4xl font-bold text-white">{stat.value}</div>
                                <div className="text-sm text-cyan-500 font-medium uppercase tracking-wider">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="py-24 relative z-10">
                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div className="relative">
                            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl blur-lg opacity-20"></div>
                            <div className="relative bg-slate-800/50 p-8 rounded-2xl border border-slate-700 backdrop-blur-sm">
                                <h3 className="text-2xl font-bold text-white mb-6">Personal Details</h3>
                                <div className="space-y-4">
                                    {[
                                        { icon: MapPin, label: "Location", value: "Ahmedabad, India" },
                                        { icon: Mail, label: "Email", value: "atopiwala01@gmail.com" },
                                        { icon: Phone, label: "Phone", value: "+91 7227801023" },
                                        { icon: Globe, label: "Languages", value: "English, Hindi, Gujarati" }
                                    ].map((item, idx) => (
                                        <div key={idx} className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-700/50 transition-colors">
                                            <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-cyan-400 border border-slate-700">
                                                <item.icon size={18} />
                                            </div>
                                            <div>
                                                <div className="text-xs text-slate-400 uppercase tracking-wide">{item.label}</div>
                                                <div className="text-white font-medium">{item.value}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <h2 className="text-3xl md:text-5xl font-bold text-white">
                                About <span className="text-cyan-400">Me</span>
                            </h2>
                            <p className="text-slate-400 leading-relaxed text-lg">
                                I am a passionate Quality Assurance Engineer based in Ahmedabad, India, with a strong
                                background in ensuring software reliability and user satisfaction. My expertise lies in
                                testing complex systems, from high-traffic live streaming platforms to engaging multiplayer
                                mobile games.
                            </p>
                            <p className="text-slate-400 leading-relaxed text-lg">
                                Currently working at <span className="text-cyan-400 font-semibold">intelliMedia Networks Inc.</span>, I specialize in manual and API testing, always looking for ways to optimize the QA process.
                            </p>

                            <div className="flex flex-wrap gap-3 pt-4">
                                {['Live Streaming Platforms', 'Manual Testing', 'API Testing', 'Load Testing', 'JIRA', 'Agile', 'Selenium', 'REST API', 'Postman'].map(skill => (
                                    <span
                                        key={skill}
                                        className="px-4 py-2 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-sm hover:border-cyan-500 hover:text-cyan-400 transition-all cursor-default"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            {/* Experience Section */}
            <section id="experience" className="py-24 bg-[#0B1120] relative z-10">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
                        <div>
                            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Work Experience</h2>
                            <div className="h-1 w-20 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full"></div>
                        </div>
                        <div className="text-slate-500">My professional journey so far</div>
                    </div>

                    <div className="space-y-8">
                        {/* Experience Card 1 */}
                        <div className="group relative bg-slate-800/30 rounded-3xl p-1 overflow-hidden transition-all hover:-translate-y-1 duration-300">
                            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            <div className="relative bg-[#0f172a] rounded-[22px] p-8 md:p-10 flex flex-col md:flex-row gap-8">
                                <div className="md:w-1/3 flex flex-col justify-between">
                                    <div>
                                        <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">QA Engineer</h3>
                                        <div className="text-lg text-slate-400 mt-2 font-medium">intelliMedia Networks Inc.</div>
                                    </div>
                                    <div className="mt-6 md:mt-0 inline-flex items-center gap-2 text-sm text-cyan-500 font-bold bg-cyan-950/30 px-4 py-2 rounded-lg w-fit border border-cyan-500/20">
                                        <Activity size={16} /> Jan 2025 - Present
                                    </div>
                                </div>
                                <div className="md:w-2/3 border-l border-slate-800 pl-8 md:pl-10 space-y-4">
                                    <p className="text-slate-300 leading-relaxed">
                                        Focusing on live streaming platforms and protocol testing (RTMP/SRT). Responsible
                                        for ensuring seamless video delivery and robust API performance.
                                    </p>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {['Manual testing of streaming platforms', 'RTMP/SRT/RTSP testing', 'API testing (Postman)', 'Load testing', 'Defect tracking in Zoho', 'Agile collaboration'].map((item, i) => (
                                            <li key={i} className="flex items-start gap-2 text-slate-400 text-sm">
                                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-500 flex-shrink-0"></span>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Experience Card 2 */}
                        <div className="group relative bg-slate-800/30 rounded-3xl p-1 overflow-hidden transition-all hover:-translate-y-1 duration-300">
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            <div className="relative bg-[#0f172a] rounded-[22px] p-8 md:p-10 flex flex-col md:flex-row gap-8">
                                <div className="md:w-1/3 flex flex-col justify-between">
                                    <div>
                                        <h3 className="text-2xl font-bold text-white group-hover:text-purple-400 transition-colors">Junior QA Engineer</h3>
                                        <div className="text-lg text-slate-400 mt-2 font-medium">Capermint Technologies</div>
                                    </div>
                                    <div className="mt-6 md:mt-0 inline-flex items-center gap-2 text-sm text-purple-500 font-bold bg-purple-950/30 px-4 py-2 rounded-lg w-fit border border-purple-500/20">
                                        <Smartphone size={16} /> Aug 2022 - Nov 2024
                                    </div>
                                </div>
                                <div className="md:w-2/3 border-l border-slate-800 pl-8 md:pl-10 space-y-4">
                                    <p className="text-slate-300 leading-relaxed">
                                        Specialized in mobile game testing, ensuring smooth gameplay, correct event logic,
                                        and multiplayer synchronization.
                                    </p>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {['Mobile game manual testing', 'Event & Reward system logic', 'Multiplayer scoring validation', 'Regression testing', 'Detailed bug reporting', 'User experience focus'].map((item, i) => (
                                            <li key={i} className="flex items-start gap-2 text-slate-400 text-sm">
                                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-500 flex-shrink-0"></span>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Experience Card 3 */}
                        <div className="group relative bg-slate-800/30 rounded-3xl p-1 overflow-hidden transition-all hover:-translate-y-1 duration-300">
                            <div className="absolute inset-0 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            <div className="relative bg-[#0f172a] rounded-[22px] p-8 md:p-10 flex flex-col md:flex-row gap-8">
                                <div className="md:w-1/3 flex flex-col justify-between">
                                    <div>
                                        <h3 className="text-2xl font-bold text-white group-hover:text-green-400 transition-colors">QA Intern</h3>
                                        <div className="text-lg text-slate-400 mt-2 font-medium">Internship</div>
                                    </div>
                                    <div className="mt-6 md:mt-0 inline-flex items-center gap-2 text-sm text-green-500 font-bold bg-green-950/30 px-4 py-2 rounded-lg w-fit border border-green-500/20">
                                        <Monitor size={16} /> Jan 2024 - Aug 2024
                                    </div>
                                </div>
                                <div className="md:w-2/3 border-l border-slate-800 pl-8 md:pl-10 space-y-4">
                                    <p className="text-slate-300 leading-relaxed">
                                        Started my journey by leading QA on 3 major projects, demonstrating strong
                                        leadership and technical skills early on.
                                    </p>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {['Led QA for 3 projects', 'Tested endless runner games', 'Identified critical bugs', 'Received A-star rating'].map((item, i) => (
                                            <li key={i} className="flex items-start gap-2 text-slate-400 text-sm">
                                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0"></span>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Skills Grid */}
            <section id="skills" className="py-24 relative z-10">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-2xl mx-auto mb-20">
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Technical Arsenal</h2>
                        <p className="text-slate-400 text-lg">
                            A comprehensive toolbelt ensuring quality at every layer of the application stack.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {/* Skill Card 1 */}
                        <div className="bg-slate-800/20 backdrop-blur-md rounded-2xl p-8 border border-slate-700/50 hover:border-cyan-500/50 hover:bg-slate-800/40 transition-all group">
                            <div className="w-14 h-14 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
                                <Bug className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">Core Testing</h3>
                            <div className="space-y-3">
                                {['Manual Testing', 'Regression Testing', 'Exploratory Testing', 'Defect Tracking', 'Test Case Design'].map(skill => (
                                    <div key={skill} className="flex items-center justify-between group/item">
                                        <span className="text-slate-400 group-hover/item:text-slate-200 transition-colors">{skill}</span>
                                        <div className="w-full max-w-[80px] h-1.5 bg-slate-700 rounded-full overflow-hidden">
                                            <div className="h-full bg-cyan-500 w-[90%]"></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Skill Card 2 */}
                        <div className="bg-slate-800/20 backdrop-blur-md rounded-2xl p-8 border border-slate-700/50 hover:border-purple-500/50 hover:bg-slate-800/40 transition-all group">
                            <div className="w-14 h-14 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
                                <Terminal className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">Tools & Tech</h3>
                            <div className="space-y-3">
                                {['API Testing (Postman)', 'Jira', 'TestRail / Xray', 'Video Streaming (VLC / FFmpeg)', 'Excel'].map(skill => (
                                    <div key={skill} className="flex items-center justify-between group/item">
                                        <span className="text-slate-400 group-hover/item:text-slate-200 transition-colors">{skill}</span>
                                        <div className="w-full max-w-[80px] h-1.5 bg-slate-700 rounded-full overflow-hidden">
                                            <div className="h-full bg-purple-500 w-[85%]"></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Skill Card 3 */}
                        <div className="bg-slate-800/20 backdrop-blur-md rounded-2xl p-8 border border-slate-700/50 hover:border-green-500/50 hover:bg-slate-800/40 transition-all group">
                            <div className="w-14 h-14 rounded-xl bg-green-500/10 flex items-center justify-center text-green-400 mb-6 group-hover:scale-110 transition-transform">
                                <Gamepad2 className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">Domains</h3>
                            <div className="space-y-3">
                                {['Live Streaming', 'Mobile Games', 'Multiplayer Systems', 'Event Logic', 'Scrum'].map(skill => (
                                    <div key={skill} className="flex items-center justify-between group/item">
                                        <span className="text-slate-400 group-hover/item:text-slate-200 transition-colors">{skill}</span>
                                        <div className="w-full max-w-[80px] h-1.5 bg-slate-700 rounded-full overflow-hidden">
                                            <div className="h-full bg-green-500 w-[95%]"></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Education */}
            <section id="education" className="py-24 bg-slate-900/30 border-y border-slate-800/50 relative z-10">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-bold text-white mb-12 text-center">Education History</h2>
                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        <div className="bg-slate-800 p-8 rounded-2xl border-l-4 border-cyan-500 shadow-lg hover:shadow-cyan-500/10 transition-all">
                            <div className="text-4xl font-bold text-slate-700 mb-4 opacity-50">01</div>
                            <h3 className="text-xl font-bold text-white">Master of Computer Applications</h3>
                            <p className="text-cyan-400 mt-1">CHARUSAT University</p>
                            <p className="text-slate-400 text-sm mt-4">Post Graduation • Advanced Computing</p>
                        </div>
                        <div className="bg-slate-800 p-8 rounded-2xl border-l-4 border-blue-500 shadow-lg hover:shadow-blue-500/10 transition-all">
                            <div className="text-4xl font-bold text-slate-700 mb-4 opacity-50">02</div>
                            <h3 className="text-xl font-bold text-white">Bachelor of Computer Applications</h3>
                            <p className="text-blue-400 mt-1">SS Agrawal College</p>
                            <p className="text-slate-400 text-sm mt-4">Graduation • Computer Science Fundamentals</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="py-24 relative z-10">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto bg-slate-800/50 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-slate-700 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                        <div className="text-center mb-10 relative z-10">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Let's Connect</h2>
                            <p className="text-slate-400">Ready to ensure the highest quality for your next project?</p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-12 relative z-10">
                            <div className="space-y-6">
                                <div className="flex items-center gap-4 text-slate-300 hover:text-white transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-slate-700/50 flex items-center justify-center text-cyan-400">
                                        <Mail size={20} />
                                    </div>
                                    <div>
                                        <div className="text-sm text-slate-500">Email Me</div>
                                        <div className="font-medium">atopiwala01@gmail.com</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 text-slate-300 hover:text-white transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-slate-700/50 flex items-center justify-center text-cyan-400">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <div className="text-sm text-slate-500">Call Me</div>
                                        <div className="font-medium">+91 7227801023</div>
                                    </div>
                                </div>
                                <a
                                    href="https://linkedin.com/in/abhishek-topiwala-b086b9247"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-4 text-slate-300 hover:text-white transition-colors"
                                >
                                    <div className="w-12 h-12 rounded-full bg-slate-700/50 flex items-center justify-center text-cyan-400">
                                        <Linkedin size={20} />
                                    </div>
                                    <div>
                                        <div className="text-sm text-slate-500">LinkedIn</div>
                                        <div className="font-medium">Connect with me</div>
                                    </div>
                                </a>
                                <div className="flex items-center gap-4 text-slate-300 hover:text-white transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-slate-700/50 flex items-center justify-center text-cyan-400">
                                        <Globe size={20} />
                                    </div>
                                    <div>
                                        <div className="text-sm text-slate-500">QA Learning Hub</div>
                                        <a
                                            href="https://abhishektopiwala.github.io/qa-website/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="font-medium hover:text-cyan-400 transition-colors"
                                        >
                                            Learn QA Fundamentals
                                        </a>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <a
                                    href="https://wa.me/917227801023?text=Hi%20Abhishek,%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect!"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-green-500/20 hover:shadow-green-500/40 transition-all transform hover:-translate-y-1 text-center"
                                >
                                    💬 Message on WhatsApp
                                </a>
                                <a
                                    href="mailto:atopiwala01@gmail.com"
                                    className="block w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all transform hover:-translate-y-1 text-center"
                                >
                                    ✉️ Send Email
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-[#0B1120] border-t border-slate-800 py-12 relative z-10">
                <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <span className="text-xl font-bold text-white tracking-tight">
                            Abhishek<span className="text-cyan-400">.qa</span>
                        </span>
                        <p className="text-slate-500 text-sm mt-2">© 2026 Abhishek Topiwala. Built with React & Tailwind.</p>
                    </div>
                    <div className="flex gap-6">
                        <a href="https://linkedin.com/in/abhishek-topiwala-b086b9247" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">LinkedIn</a>
                        <a href="https://github.com/AbhishekTopiwala" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">GitHub</a>
                        <a href="https://abhishektopiwala.github.io/qa-website/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">QA Hub</a>
                        <a href="mailto:atopiwala01@gmail.com" className="text-slate-400 hover:text-white transition-colors">Email</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default App;

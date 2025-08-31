import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Phone, 
  Calendar,
  Linkedin,
  Github,
  MapPin,
  Download,
  ExternalLink,
  Award,
  BookOpen,
  Briefcase,
  GraduationCap,
  Code,
  Users,
  Target,
  Star,
  ChevronDown,
  Menu,
  X
} from 'lucide-react';

const App = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'education', 'skills', 'experience', 'projects', 'publications', 'achievements', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const personalInfo = {
    name: "MOUNAVIHA S",
    title: "Electronics & Instrumentation Engineering",
    phone: "9894332036",
    email: "mounaviha2004sm@gmail.com",
    linkedin: "linkedin.com/in/mounaviha-s-a06247259/",
    dob: "11-10-2004",
    location: "Tamil Nadu, India"
  };

  const skills = [
    { name: "MATLAB", level: 90, category: "Software" },
    { name: "Proteus", level: 85, category: "Software" },
    { name: "Keil", level: 80, category: "Software" },
    { name: "C Programming", level: 85, category: "Programming" },
    { name: "Java", level: 75, category: "Programming" },
    { name: "Digital Logic Circuits", level: 90, category: "Technical" },
    { name: "DCS & PLC", level: 80, category: "Technical" },
    { name: "Sensor Technologies", level: 85, category: "Technical" },
    { name: "Git & GitHub", level: 75, category: "Tools" }
  ];

  const projects = [
    {
      title: "Suction-Based Flush System",
      description: "Innovative water conservation system presented at Internal Smart India Hackathon",
      technologies: ["IoT", "Sensor Technology", "Water Management"],
      category: "Innovation"
    },
    {
      title: "Sign Language Recognition System",
      description: "ML-based system for sign language interpretation presented at Ruby Year Celebrations",
      technologies: ["Machine Learning", "Computer Vision", "Python"],
      category: "AI/ML"
    },
    {
      title: "IoT Predictive Maintenance System",
      description: "Smart maintenance system presented at Yukthi'24, PSG iTech",
      technologies: ["IoT", "Predictive Analytics", "Sensors"],
      category: "IoT"
    }
  ];

  const publications = [
    {
      title: "Monitoring Textile Wastewater Treatment using Natural Resources",
      venue: "Gyanith 2K24, National Institute of Technology, Karaikal",
      type: "Conference Paper",
      achievement: "Won First Prize at Instrrol, KEC"
    },
    {
      title: "IoT Based Predictive Maintenance System",
      venue: "Yukthi'24, PSG iTech, Coimbatore",
      type: "Technical Paper"
    }
  ];

  const achievements = [
    "Academic Excellence Award from The Kongu Welfare Trust (2022-2023)",
    "First Prize for Paper on Textile Wastewater Treatment at Instrrol, KEC",
    "Active member of ISOI Students Chapter",
    "Active member of ISTE Students Chapter"
  ];

  const industrialExposure = [
    "5-day training at Agni Steels, Perundurai",
    "9-day training at Sakthi Sugars, Appakudal",
    "Visited Fluid Control Research Institute, Palakkad (Nov'23)"
  ];

  const navigation = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'publications', label: 'Publications' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
              Mounaviha S
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden lg:flex space-x-8">
              {navigation.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    activeSection === item.id
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Navigation Toggle */}
            <button
              className="lg:hidden p-2 rounded-md text-gray-600 hover:text-blue-600 hover:bg-blue-50"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-md shadow-lg">
            <div className="px-4 py-2 space-y-1">
              {navigation.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    activeSection === item.id
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-fade-in">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 bg-clip-text text-transparent">
                  {personalInfo.name}
                </span>
              </h1>
              <p className="text-xl sm:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
                {personalInfo.title}
              </p>
              <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto leading-relaxed">
                Passionate engineering student focused on innovative solutions in electronics, 
                instrumentation, and emerging technologies. Dedicated to contributing to technological advancement 
                while continuously expanding professional expertise.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <Mail size={20} className="mr-2" />
                Get In Touch
              </a>
              <a
                href={`https://${personalInfo.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-white text-blue-600 border-2 border-blue-600 rounded-lg hover:bg-blue-50 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <Linkedin size={20} className="mr-2" />
                LinkedIn Profile
              </a>
            </div>

            <div className="animate-bounce">
              <ChevronDown size={32} className="text-gray-400 mx-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-emerald-600 mx-auto"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Career Objective</h3>
              <p className="text-gray-600 leading-relaxed mb-8">
                To obtain a role in a reputable organization where I can utilize my skills to contribute 
                to company success, while continuously learning and advancing my professional growth in 
                the field of Electronics & Instrumentation Engineering.
              </p>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl">
                  <Calendar className="text-blue-600 mb-3" size={24} />
                  <p className="text-sm text-gray-500">Date of Birth</p>
                  <p className="font-semibold text-gray-900">{personalInfo.dob}</p>
                </div>
                <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-6 rounded-xl">
                  <MapPin className="text-emerald-600 mb-3" size={24} />
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="font-semibold text-gray-900">{personalInfo.location}</p>
                </div>
              </div>
            </div>

            <div className="lg:pl-12">
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-2xl">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Quick Contact</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Phone className="text-blue-600 mr-3" size={20} />
                    <span className="text-gray-600">{personalInfo.phone}</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="text-blue-600 mr-3" size={20} />
                    <a 
                      href={`mailto:${personalInfo.email}`}
                      className="text-gray-600 hover:text-blue-600 transition-colors"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                  <div className="flex items-center">
                    <Linkedin className="text-blue-600 mr-3" size={20} />
                    <a 
                      href={`https://${personalInfo.linkedin}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-600 hover:text-blue-600 transition-colors"
                    >
                      LinkedIn Profile
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Education</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-emerald-600 mx-auto"></div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8 transform hover:scale-105 transition-transform duration-300">
              <div className="flex items-start space-x-6">
                <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-4 rounded-xl">
                  <GraduationCap className="text-white" size={32} />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Bachelor of Engineering
                  </h3>
                  <p className="text-lg text-blue-600 font-semibold mb-2">
                    Electronics & Instrumentation Engineering
                  </p>
                  <p className="text-gray-600 mb-4">
                    Kongu Engineering College
                  </p>
                  <p className="text-gray-500">
                    Currently pursuing with focus on advanced electronics, instrumentation systems, 
                    and emerging technologies in the field.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Skills & Expertise</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-emerald-600 mx-auto"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Skills Categories */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Technical Skills</h3>
              <div className="space-y-6">
                {skills.map((skill, index) => (
                  <div key={index} className="bg-gradient-to-r from-gray-50 to-gray-100 p-6 rounded-xl">
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-semibold text-gray-900">{skill.name}</span>
                      <span className="text-sm text-gray-500">{skill.category}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className="h-3 rounded-full bg-gradient-to-r from-blue-600 to-emerald-600 transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                    <div className="text-right mt-1">
                      <span className="text-sm font-medium text-gray-600">{skill.level}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Areas of Interest */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Areas of Interest</h3>
              <div className="grid grid-cols-1 gap-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl border-l-4 border-blue-600">
                  <Code className="text-blue-600 mb-3" size={24} />
                  <h4 className="font-bold text-gray-900 mb-2">Programming</h4>
                  <p className="text-gray-600">C Programming, Java Development</p>
                </div>
                <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-6 rounded-xl border-l-4 border-emerald-600">
                  <Target className="text-emerald-600 mb-3" size={24} />
                  <h4 className="font-bold text-gray-900 mb-2">Digital Logic Circuits</h4>
                  <p className="text-gray-600">Design and Analysis of Digital Systems</p>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl border-l-4 border-purple-600">
                  <Users className="text-purple-600 mb-3" size={24} />
                  <h4 className="font-bold text-gray-900 mb-2">Professional Memberships</h4>
                  <div className="text-gray-600">
                    <p>• ISOI Students Chapter</p>
                    <p>• ISTE Students Chapter</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-gradient-to-br from-gray-50 to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Industrial Exposure</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-emerald-600 mx-auto"></div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {industrialExposure.map((experience, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg p-6 transform hover:scale-105 transition-all duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 p-3 rounded-lg">
                      <Briefcase className="text-white" size={24} />
                    </div>
                    <div className="flex-1">
                      <p className="text-lg text-gray-900 font-medium">{experience}</p>
                      <p className="text-gray-500 mt-1">Hands-on industrial training experience</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Projects</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-emerald-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                      {project.category}
                    </span>
                    <ExternalLink className="text-gray-400 hover:text-blue-600 transition-colors" size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{project.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Publications Section */}
      <section id="publications" className="py-20 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Publications & Papers</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-emerald-600 mx-auto"></div>
          </div>

          <div className="space-y-8 max-w-4xl mx-auto">
            {publications.map((publication, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8 transform hover:scale-105 transition-all duration-300">
                <div className="flex items-start space-x-6">
                  <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 p-4 rounded-xl">
                    <BookOpen className="text-white" size={28} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{publication.title}</h3>
                    <p className="text-emerald-600 font-semibold mb-2">{publication.venue}</p>
                    <p className="text-gray-500 mb-2">{publication.type}</p>
                    {publication.achievement && (
                      <div className="inline-flex items-center px-3 py-1 bg-gold-100 text-orange-800 text-sm font-medium rounded-full">
                        <Award size={16} className="mr-1" />
                        {publication.achievement}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Achievements</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-emerald-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {achievements.map((achievement, index) => (
              <div key={index} className="bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-xl border-l-4 border-orange-400 transform hover:scale-105 transition-all duration-300">
                <div className="flex items-start space-x-4">
                  <Star className="text-orange-500 mt-1" size={24} />
                  <p className="text-gray-800 font-medium leading-relaxed">{achievement}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-slate-900 to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Get In Touch</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-emerald-400 mx-auto"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Let's Connect</h3>
              <p className="text-gray-300 mb-8 leading-relaxed">
                I'm always interested in discussing new opportunities, innovative projects, 
                and collaborations in the field of Electronics & Instrumentation Engineering.
              </p>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-600 p-3 rounded-lg">
                    <Mail className="text-white" size={24} />
                  </div>
                  <div>
                    <p className="text-white font-semibold">Email</p>
                    <a 
                      href={`mailto:${personalInfo.email}`}
                      className="text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-emerald-600 p-3 rounded-lg">
                    <Phone className="text-white" size={24} />
                  </div>
                  <div>
                    <p className="text-white font-semibold">Phone</p>
                    <p className="text-gray-300">{personalInfo.phone}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-purple-600 p-3 rounded-lg">
                    <Linkedin className="text-white" size={24} />
                  </div>
                  <div>
                    <p className="text-white font-semibold">LinkedIn</p>
                    <a 
                      href={`https://${personalInfo.linkedin}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-purple-400 hover:text-purple-300 transition-colors"
                    >
                      Connect on LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    placeholder="What's this about?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
                    placeholder="Your message here..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-emerald-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-blue-700 hover:to-emerald-700 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent mb-4">
              Mounaviha S
            </div>
            <p className="text-gray-400 mb-6">
              Electronics & Instrumentation Engineering Student
            </p>
            <div className="flex justify-center space-x-6 mb-8">
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Mail size={24} />
              </a>
              <a
                href={`https://${personalInfo.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Linkedin size={24} />
              </a>
              <a
                href={`tel:${personalInfo.phone}`}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Phone size={24} />
              </a>
            </div>
            <div className="border-t border-gray-700 pt-6">
              <p className="text-gray-400 text-sm">
                © 2025 Mounaviha S. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
      `}</style>
    </div>
  );
};

export default App;
import React, { useState } from 'react';
import {
  MapPin,
  Leaf,
  Clock,
  Zap,
  Cpu,
  Database,
  Code,
  Users,
  BarChart2,
  Bell,
  Search,
  Menu,
  X
} from 'lucide-react';

// --- Data based on SIH Deliverables, Requirements, and Tech Stack PDFs ---

const projectData = {
  name: "Krishi AI",
  tagline: "AI-Powered Crop Health Monitoring. Predict, Protect, and Maximize Yield.",
  description: "A unified software platform integrating multispectral/hyperspectral imaging and sensor data to provide timely, field-level insights on crop health, soil conditions, and pest risks using advanced Deep Learning models.",
  features: [
    {
      icon: MapPin,
      title: "Geospatial Health Mapping",
      detail: "Leverage Sentinel-2 and Landsat data, processed for indices like NDVI and NDWI, to visualize crop stress and health variations across your entire field.",
      bg: "bg-emerald-50"
    },
    {
      icon: Clock,
      title: "Time-Series Risk Forecasting (LSTM)",
      detail: "Utilize LSTM/time-series models with historical data and sensor readings (temp, moisture) to predict future pest outbreaks or vegetation stress up to 7 days in advance.",
      bg: "bg-yellow-50"
    },
    {
      icon: Leaf,
      title: "Precision Disease Detection (CNN)",
      detail: "Employ deep Convolutional Neural Networks (CNNs) to classify specific crop health issues (healthy vs. stressed/diseased) using high-resolution image analysis.",
      bg: "bg-red-50"
    },
    {
      icon: Zap,
      title: "Data Fusion & Zone Alerts",
      detail: "Merge spectral features (spatial) with sensor features (temporal) for enhanced accuracy. Trigger zone-specific alerts via notification systems (Firebase/Email).",
      bg: "bg-blue-50"
    },
  ],
  metrics: [
    { value: "95%", label: "Detection Accuracy (CNN)" },
    { value: "7 Days", label: "Early Warning Window (LSTM)" },
    { value: "3000+ Ha", label: "Field Area Analyzed" },
  ],
  techStack: [
    { icon: Code, name: "React.js + Tailwind", purpose: "Responsive, modern web dashboard.", color: "text-blue-600" },
    { icon: Database, name: "PostgreSQL/PostGIS", purpose: "Geospatial data storage and structured records.", color: "text-indigo-600" },
    { icon: Cpu, name: "Python (TF/PyTorch)", purpose: "AI/ML core for CNN and LSTM model execution.", color: "text-amber-600" },
    { icon: BarChart2, name: "Node.js (API)", purpose: "REST APIs to serve processed insights to frontend.", color: "text-green-600" },
  ],
};

// --- Custom Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = ["Features", "Technology", "Metrics", "Contact"];

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <Leaf className="h-6 w-6 text-emerald-600 mr-2" />
            <span className="font-extrabold text-xl text-gray-900">{projectData.name}</span>
          </div>
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <a
                key={item}
                href={`${item.toLowerCase()}`}
                className="text-gray-600 hover:text-emerald-600 transition duration-150 ease-in-out font-medium"
              >
                {item}
              </a>
            ))}
          </nav>
          <div className="hidden md:flex items-center">
            <button className="ml-4 inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-emerald-600 hover:bg-emerald-700 transition duration-150 ease-in-out shadow-lg">
              Get Started
            </button>
          </div>
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-gray-500 hover:text-emerald-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-emerald-500"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-start">
            {navItems.map((item) => (
              <a
                key={item}
                href={`${item.toLowerCase()}`}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-lg text-base font-medium text-gray-700 hover:text-emerald-600 hover:bg-gray-50 w-full text-left"
              >
                {item}
              </a>
            ))}
             <button className="mt-3 w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-emerald-600 hover:bg-emerald-700 transition duration-150 ease-in-out shadow-lg">
              Get Started
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

const MetricCard = ({ value, label }) => (
  <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-xl transition-all hover:shadow-2xl hover:scale-[1.02]">
    <p className="text-4xl sm:text-5xl font-extrabold text-emerald-600 mb-1">{value}</p>
    <p className="text-sm sm:text-base font-medium text-gray-500 text-center">{label}</p>
  </div>
);

const FeatureCard = ({ icon: Icon, title, detail, bg }) => (
  <div className={`p-6 ${bg} border-2 border-emerald-100 rounded-xl shadow-lg flex flex-col h-full transition duration-300 hover:shadow-xl hover:bg-white`}>
    <div className="p-3 inline-flex items-center justify-center rounded-full bg-emerald-500 text-white shadow-md mb-4">
      <Icon className="h-6 w-6" />
    </div>
    <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-600 text-base">{detail}</p>
  </div>
);

const TechCard = ({ icon: Icon, name, purpose, color }) => (
  <div className="flex items-start space-x-4 p-5 bg-white rounded-xl shadow-lg border border-gray-100 transition hover:shadow-xl">
    <Icon className={`h-6 w-6 flex-shrink-0 ${color}`} />
    <div>
      <h4 className="text-lg font-semibold text-gray-900">{name}</h4>
      <p className="text-sm text-gray-500 mt-1">{purpose}</p>
    </div>
  </div>
);

// --- Main App Component ---

const App = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-inter antialiased pt-16">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-16 sm:pt-24 lg:pt-32 pb-12" id="home">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:grid lg:grid-cols-12 lg:gap-8">
              <div className="col-span-6 flex flex-col justify-center">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 leading-tight">
                  {projectData.tagline}
                </h1>
                <p className="mt-4 text-xl text-gray-600 max-w-lg">
                  {projectData.description}
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <button className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-emerald-600 hover:bg-emerald-700 shadow-lg transition duration-150 ease-in-out transform hover:scale-[1.02]">
                    View Live Demo
                  </button>
                  <a href="features" className="inline-flex items-center justify-center px-8 py-3 text-base font-medium rounded-xl text-emerald-600 bg-white border border-emerald-200 hover:bg-emerald-50 transition duration-150 ease-in-out shadow-md">
                    Explore Features
                  </a>
                </div>
              </div>

              {/* Mock Visualization Dashboard */}
              <div className="col-span-6 mt-12 lg:mt-0 relative">
                <div className="p-4 bg-white rounded-3xl shadow-[0_15px_40px_-5px_rgba(0,0,0,0.2)] border-b-4 border-emerald-500">
                  <div className="flex justify-between items-center mb-4 pb-2 border-b">
                    <h2 className="text-lg font-semibold text-gray-800">Field Health Dashboard</h2>
                    <span className="text-xs font-medium text-emerald-600 px-3 py-1 rounded-full bg-emerald-100 flex items-center">
                      <Bell className="h-3 w-3 mr-1" />
                      4 Active Alerts
                    </span>
                  </div>
                  <div className="h-64 bg-gray-100 rounded-xl flex items-center justify-center p-4">
                    {/* Mock Map View */}
                    <div className="w-full h-full bg-gradient-to-br from-green-300 to-green-600 rounded-lg relative overflow-hidden">
                      <p className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white font-bold text-lg opacity-80">
                        {/* Mock NDVI Map Visualization */}
                        NDVI MAP VISUALIZATION HERE
                      </p>
                      <div className="absolute bottom-2 right-2 text-xs text-white bg-black/30 p-1 rounded-md">
                        NDVI: 0.85 (High)
                      </div>
                    </div>
                  </div>
                  {/* Mock Metrics Bar */}
                  <div className="grid grid-cols-3 gap-3 mt-4">
                    <div className="p-2 bg-red-50 rounded-lg text-center">
                      <p className="text-sm font-bold text-red-600">Pest Risk</p>
                      <p className="text-xs text-gray-700">High (Zone 3)</p>
                    </div>
                    <div className="p-2 bg-blue-50 rounded-lg text-center">
                      <p className="text-sm font-bold text-blue-600">Soil Moisture</p>
                      <p className="text-xs text-gray-700">45% (Optimal)</p>
                    </div>
                    <div className="p-2 bg-yellow-50 rounded-lg text-center">
                      <p className="text-sm font-bold text-yellow-600">Stress Forecast</p>
                      <p className="text-xs text-gray-700">Moderate (48 Hrs)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Metrics/Stats Section */}
        <section className="py-16 bg-white" id="metrics">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Driven by Data. Validated by Results.</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {projectData.metrics.map((metric, index) => (
                <MetricCard key={index} value={metric.value} label={metric.label} />
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-gray-50" id="features">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-900">Core AI & Fusion Capabilities</h2>
            <p className="text-xl text-gray-600 text-center mt-3 mb-16 max-w-3xl mx-auto">
              Our platform unifies spatial, temporal, and sensor data using specialized Deep Learning models for unparalleled predictive accuracy.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {projectData.features.map((feature, index) => (
                <FeatureCard key={index} {...feature} />
              ))}
            </div>
          </div>
        </section>

        {/* Technology Stack Section */}
        <section className="py-20 bg-white border-t" id="technology">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-900">Robust Technology Stack</h2>
            <p className="text-xl text-gray-600 text-center mt-3 mb-16 max-w-3xl mx-auto">
              Built using industry-standard tools to ensure scalability, performance, and maintainability for your SIH solution.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {projectData.techStack.map((tech, index) => (
                <TechCard key={index} {...tech} />
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action (CTA) Section */}
        <section className="py-20 bg-emerald-600" id="contact">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-extrabold text-white">Ready to Transform Precision Agriculture?</h2>
            <p className="mt-4 text-xl text-emerald-100 max-w-3xl mx-auto">
              Contact us to discuss implementation, data integration, and future AI model scaling.
            </p>
            <button className="mt-8 inline-flex items-center justify-center px-10 py-4 border border-transparent text-lg font-bold rounded-xl text-emerald-600 bg-white hover:bg-gray-100 transition duration-150 ease-in-out shadow-2xl transform hover:scale-[1.05]">
              Contact Our Team
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 py-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center items-center mb-4">
            <Leaf className="h-6 w-6 text-emerald-400 mr-2" />
            <span className="font-bold text-xl text-white">{projectData.name}</span>
          </div>
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} {projectData.name}. All rights reserved.
          </p>
          <div className="mt-4 space-x-4">
            <a href="features" className="text-gray-400 hover:text-emerald-400 text-sm">Features</a>
            <span className="text-gray-600">|</span>
            <a href="technology" className="text-gray-400 hover:text-emerald-400 text-sm">Tech Stack</a>
            <span className="text-gray-600">|</span>
            <a href="contact" className="text-gray-400 hover:text-emerald-400 text-sm">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;

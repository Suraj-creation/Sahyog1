'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Mic, Eye, MapPin, Briefcase, AlertCircle, BookOpen, Heart, FileText } from 'lucide-react';
import VoiceAssistant from '@/components/VoiceAssistant';
import PictureMode from '@/components/PictureMode';
import Dashboard from '@/components/Dashboard';

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isPictureMode, setIsPictureMode] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [userPhone, setUserPhone] = useState('');

  useEffect(() => {
    const savedPhone = localStorage.getItem('userPhone');
    if (savedPhone) {
      setUserPhone(savedPhone);
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = (phone: string) => {
    localStorage.setItem('userPhone', phone);
    setUserPhone(phone);
    setIsLoggedIn(true);
    setCurrentPage('dashboard');
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  if (isPictureMode) {
    return <PictureMode onExit={() => setIsPictureMode(false)} userPhone={userPhone} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <VoiceAssistant userPhone={userPhone} />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">SAHAYOG</h1>
          <p className="text-xl text-gray-600">Rural Employment Empowerment Platform</p>
          <p className="text-sm text-gray-500 mt-2">Powered by SATHI - Your AI Assistant</p>
        </div>

        {/* Navigation */}
        <div className="flex justify-center gap-4 mb-8 flex-wrap">
          <Button
            onClick={() => setCurrentPage('dashboard')}
            variant={currentPage === 'dashboard' ? 'default' : 'outline'}
            className="gap-2"
          >
            <Briefcase className="w-4 h-4" />
            Dashboard
          </Button>
          <Button
            onClick={() => setCurrentPage('opportunities')}
            variant={currentPage === 'opportunities' ? 'default' : 'outline'}
            className="gap-2"
          >
            <MapPin className="w-4 h-4" />
            Job Opportunities
          </Button>
          <Button
            onClick={() => setCurrentPage('grievances')}
            variant={currentPage === 'grievances' ? 'default' : 'outline'}
            className="gap-2"
          >
            <AlertCircle className="w-4 h-4" />
            Grievances
          </Button>
          <Button
            onClick={() => setCurrentPage('skills')}
            variant={currentPage === 'skills' ? 'default' : 'outline'}
            className="gap-2"
          >
            <BookOpen className="w-4 h-4" />
            Skills
          </Button>
          <Button
            onClick={() => setCurrentPage('wellbeing')}
            variant={currentPage === 'wellbeing' ? 'default' : 'outline'}
            className="gap-2"
          >
            <Heart className="w-4 h-4" />
            Wellbeing
          </Button>
          <Button
            onClick={() => setIsPictureMode(true)}
            variant="outline"
            className="gap-2"
          >
            <Eye className="w-4 h-4" />
            Picture Mode
          </Button>
        </div>

        {/* Main Content */}
        {currentPage === 'dashboard' && <Dashboard userPhone={userPhone} />}
        {currentPage === 'opportunities' && <OpportunitiesPage userPhone={userPhone} />}
        {currentPage === 'grievances' && <GrievancesPage userPhone={userPhone} />}
        {currentPage === 'skills' && <SkillsPage userPhone={userPhone} />}
        {currentPage === 'wellbeing' && <WellbeingPage userPhone={userPhone} />}

        {/* Logout */}
        <div className="text-center mt-12">
          <Button
            onClick={() => {
              localStorage.removeItem('userPhone');
              setIsLoggedIn(false);
              setCurrentPage('home');
            }}
            variant="ghost"
            className="text-red-600 hover:text-red-700"
          >
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
}

function LoginPage({ onLogin }: { onLogin: (phone: string) => void }) {
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [language, setLanguage] = useState('hi');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone_number: phone, name, language }),
      });
      if (response.ok) {
        onLogin(phone);
      }
    } catch (error) {
      console.error('Login error:', error);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">SAHAYOG</h1>
          <p className="text-gray-600">Welcome to Rural Employment Empowerment</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="10-digit phone number"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Language
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="hi">Hindi</option>
              <option value="en">English</option>
              <option value="ta">Tamil</option>
              <option value="te">Telugu</option>
              <option value="kn">Kannada</option>
              <option value="ml">Malayalam</option>
              <option value="mr">Marathi</option>
              <option value="gu">Gujarati</option>
              <option value="bn">Bengali</option>
              <option value="pa">Punjabi</option>
            </select>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            {loading ? 'Logging in...' : 'Login / Register'}
          </Button>
        </form>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-gray-700">
            <strong>Demo Credentials:</strong><br />
            Phone: 9876543210<br />
            Name: Demo User
          </p>
        </div>
      </Card>
    </div>
  );
}

function OpportunitiesPage({ userPhone }: { userPhone: string }) {
  const [opportunities, setOpportunities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOpportunities();
  }, []);

  const fetchOpportunities = async () => {
    try {
      const response = await fetch(`/api/opportunities?phone=${userPhone}`);
      const data = await response.json();
      setOpportunities(data);
    } catch (error) {
      console.error('Error fetching opportunities:', error);
    }
    setLoading(false);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {opportunities.map((opp) => (
        <Card key={opp.id} className="p-6 hover:shadow-lg transition-shadow">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">{opp.title}</h3>
          <p className="text-gray-600 text-sm mb-4">{opp.description}</p>
          <div className="space-y-2 text-sm">
            <p><strong>Wage:</strong> ₹{opp.wage_per_day}/day</p>
            <p><strong>Duration:</strong> {opp.duration_days} days</p>
            <p><strong>Location:</strong> {opp.location}</p>
          </div>
          <Button className="w-full mt-4 bg-green-600 hover:bg-green-700">
            Apply Now
          </Button>
        </Card>
      ))}
    </div>
  );
}

function GrievancesPage({ userPhone }: { userPhone: string }) {
  const [grievances, setGrievances] = useState<any[]>([]);

  useEffect(() => {
    fetchGrievances();
  }, []);

  const fetchGrievances = async () => {
    try {
      const response = await fetch(`/api/grievances?phone=${userPhone}`);
      const data = await response.json();
      setGrievances(data);
    } catch (error) {
      console.error('Error fetching grievances:', error);
    }
  };

  return (
    <div className="space-y-4">
      <Card className="p-6 bg-blue-50">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">5-Day Grievance Promise</h3>
        <p className="text-gray-700">All grievances are resolved within 5 days with full transparency and escalation support.</p>
      </Card>
      {grievances.map((g) => (
        <Card key={g.id} className="p-6">
          <div className="flex justify-between items-start mb-2">
            <h4 className="font-semibold text-gray-900">{g.title}</h4>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              g.status === 'resolved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
            }`}>
              {g.status}
            </span>
          </div>
          <p className="text-gray-600 text-sm">{g.description}</p>
        </Card>
      ))}
    </div>
  );
}

function SkillsPage({ userPhone }: { userPhone: string }) {
  const [modules, setModules] = useState<any[]>([]);

  useEffect(() => {
    fetchModules();
  }, []);

  const fetchModules = async () => {
    try {
      const response = await fetch(`/api/skills?phone=${userPhone}`);
      const data = await response.json();
      setModules(data);
    } catch (error) {
      console.error('Error fetching modules:', error);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {modules.map((module) => (
        <Card key={module.id} className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">{module.title}</h3>
          <p className="text-gray-600 text-sm mb-4">{module.description}</p>
          <p className="text-sm text-gray-500 mb-4">Duration: {module.duration_hours} hours</p>
          <Button className="w-full bg-purple-600 hover:bg-purple-700">
            Start Learning
          </Button>
        </Card>
      ))}
    </div>
  );
}

function WellbeingPage({ userPhone }: { userPhone: string }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card className="p-6 bg-gradient-to-br from-pink-50 to-red-50">
        <Heart className="w-8 h-8 text-red-500 mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Mental Health Support</h3>
        <p className="text-gray-600 text-sm mb-4">Access counseling and mental wellbeing resources</p>
        <Button className="w-full bg-red-600 hover:bg-red-700">Learn More</Button>
      </Card>
      <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50">
        <FileText className="w-8 h-8 text-green-500 mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Government Schemes</h3>
        <p className="text-gray-600 text-sm mb-4">Discover benefits and assistance programs</p>
        <Button className="w-full bg-green-600 hover:bg-green-700">Explore Schemes</Button>
      </Card>
    </div>
  );
}

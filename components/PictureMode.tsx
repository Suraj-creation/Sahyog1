'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { X, Briefcase, AlertCircle, BookOpen, Heart } from 'lucide-react';

interface PictureModeProps {
  onExit: () => void;
  userPhone: string;
}

export default function PictureMode({ onExit, userPhone }: PictureModeProps) {
  const [currentPage, setCurrentPage] = useState('home');

  const IconButton = ({ icon: Icon, label, onClick }: any) => (
    <button
      onClick={onClick}
      className="flex flex-col items-center justify-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95"
    >
      <Icon className="w-16 h-16 text-blue-600 mb-4" />
      <span className="text-lg font-bold text-gray-900 text-center">{label}</span>
    </button>
  );

  if (currentPage === 'home') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">SAHAYOG</h1>
          <button
            onClick={onExit}
            className="p-3 bg-red-500 text-white rounded-full hover:bg-red-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-6 max-w-2xl mx-auto">
          <IconButton
            icon={Briefcase}
            label="नौकरियां"
            onClick={() => setCurrentPage('jobs')}
          />
          <IconButton
            icon={AlertCircle}
            label="शिकायत"
            onClick={() => setCurrentPage('grievances')}
          />
          <IconButton
            icon={BookOpen}
            label="कौशल"
            onClick={() => setCurrentPage('skills')}
          />
          <IconButton
            icon={Heart}
            label="स्वास्थ्य"
            onClick={() => setCurrentPage('health')}
          />
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 text-lg">
            बड़े बटन दबाएं • बोलकर बताएं • चित्र देखें
          </p>
        </div>
      </div>
    );
  }

  if (currentPage === 'jobs') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4">
        <button
          onClick={() => setCurrentPage('home')}
          className="mb-8 px-6 py-3 bg-gray-600 text-white rounded-full text-lg font-bold hover:bg-gray-700"
        >
          ← वापस
        </button>

        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">उपलब्ध नौकरियां</h1>

        <div className="space-y-6 max-w-2xl mx-auto">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="p-8 bg-white shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">खेती का काम {i}</h3>
              <p className="text-xl text-gray-700 mb-4">₹500 प्रति दिन</p>
              <p className="text-lg text-gray-600 mb-6">5 दिन का काम</p>
              <button className="w-full py-4 bg-green-600 text-white text-xl font-bold rounded-lg hover:bg-green-700">
                आवेदन करें
              </button>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (currentPage === 'grievances') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 p-4">
        <button
          onClick={() => setCurrentPage('home')}
          className="mb-8 px-6 py-3 bg-gray-600 text-white rounded-full text-lg font-bold hover:bg-gray-700"
        >
          ← वापस
        </button>

        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">शिकायत दर्ज करें</h1>

        <div className="max-w-2xl mx-auto space-y-6">
          <Card className="p-8 bg-white shadow-lg">
            <p className="text-xl text-gray-700 mb-6">
              5 दिन में समाधान का वादा
            </p>
            <button className="w-full py-4 bg-red-600 text-white text-xl font-bold rounded-lg hover:bg-red-700">
              नई शिकायत दर्ज करें
            </button>
          </Card>

          <Card className="p-8 bg-white shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">मेरी शिकायतें</h3>
            <p className="text-lg text-gray-600">कोई शिकायत नहीं</p>
          </Card>
        </div>
      </div>
    );
  }

  if (currentPage === 'skills') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-4">
        <button
          onClick={() => setCurrentPage('home')}
          className="mb-8 px-6 py-3 bg-gray-600 text-white rounded-full text-lg font-bold hover:bg-gray-700"
        >
          ← वापस
        </button>

        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">कौशल सीखें</h1>

        <div className="space-y-6 max-w-2xl mx-auto">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="p-8 bg-white shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">कौशल {i}</h3>
              <p className="text-lg text-gray-600 mb-6">10 घंटे की ट्रेनिंग</p>
              <button className="w-full py-4 bg-purple-600 text-white text-xl font-bold rounded-lg hover:bg-purple-700">
                शुरू करें
              </button>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (currentPage === 'health') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-rose-100 p-4">
        <button
          onClick={() => setCurrentPage('home')}
          className="mb-8 px-6 py-3 bg-gray-600 text-white rounded-full text-lg font-bold hover:bg-gray-700"
        >
          ← वापस
        </button>

        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">स्वास्थ्य सहायता</h1>

        <div className="space-y-6 max-w-2xl mx-auto">
          <Card className="p-8 bg-white shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">मानसिक स्वास्थ्य</h3>
            <p className="text-lg text-gray-600 mb-6">परामर्श और सहायता</p>
            <button className="w-full py-4 bg-pink-600 text-white text-xl font-bold rounded-lg hover:bg-pink-700">
              जानकारी प्राप्त करें
            </button>
          </Card>

          <Card className="p-8 bg-white shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">सरकारी योजनाएं</h3>
            <p className="text-lg text-gray-600 mb-6">लाभ और सहायता</p>
            <button className="w-full py-4 bg-pink-600 text-white text-xl font-bold rounded-lg hover:bg-pink-700">
              योजनाएं देखें
            </button>
          </Card>
        </div>
      </div>
    );
  }

  return null;
}

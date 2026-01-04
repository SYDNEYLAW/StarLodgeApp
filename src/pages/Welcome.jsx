import data from '../data.json';
import { Wifi, Phone, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Welcome = () => {
  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="bg-blue-100 rounded-2xl p-6 text-center shadow-sm">
        <h2 className="text-2xl font-bold text-blue-900 mb-2">Welcome, Guest!</h2>
        <p className="text-gray-700 leading-relaxed">
          {data.branding.welcomeMessage}
        </p>
      </div>

      {/* Quick Info Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
          <Wifi className="text-blue-600 mb-2" size={28} />
          <h3 className="font-semibold text-gray-900">Wi-Fi</h3>
          <p className="text-sm text-gray-500 mt-1">Free Access</p>
          <Link to="/info" className="text-xs text-blue-600 font-medium mt-2">View Details</Link>
        </div>
        
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
          <Clock className="text-blue-600 mb-2" size={28} />
          <h3 className="font-semibold text-gray-900">Check-out</h3>
          <p className="text-sm text-gray-500 mt-1">{data.guestInfo.timings.checkOut}</p>
        </div>
      </div>

      {/* Reception Contact */}
      <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-gray-900">Reception</h3>
          <p className="text-sm text-gray-500">Open {data.guestInfo.reception.hours}</p>
        </div>
        <a 
          href={`tel:${data.guestInfo.reception.phone.replace(/\s/g, '')}`} 
          className="bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 transition-colors"
        >
          <Phone size={24} />
        </a>
      </div>

      {/* Explore Section */}
      <div>
        <h3 className="text-lg font-bold text-gray-800 mb-3">Explore Narrandera</h3>
        <Link to="/guide">
          <div className="bg-gray-200 h-32 rounded-xl flex items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10"></div>
            {/* Placeholder for an image */}
            <div className="absolute inset-0 bg-gray-300"></div> 
            <span className="relative z-20 text-white font-bold text-xl">Local Guide</span>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Welcome;

import data from '../data.json';
import { Wifi, Clock, AlertCircle, Phone } from 'lucide-react';

const GuestInfo = () => {
  const { wifi, timings, rules, reception } = data.guestInfo;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Guest Information</h2>

      {/* Wi-Fi Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-blue-50 p-4 border-b border-blue-100 flex items-center">
          <Wifi className="text-blue-600 mr-3" size={24} />
          <h3 className="font-semibold text-blue-900">Wi-Fi Connection</h3>
        </div>
        <div className="p-4 space-y-3">
          <div className="flex justify-between border-b border-gray-50 pb-2">
            <span className="text-gray-500">Network</span>
            <span className="font-medium text-gray-900">{wifi.network}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Password</span>
            <span className="font-mono bg-gray-100 px-2 py-1 rounded text-gray-800 select-all">{wifi.password}</span>
          </div>
        </div>
      </div>

      {/* Timings */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-orange-50 p-4 border-b border-orange-100 flex items-center">
          <Clock className="text-orange-600 mr-3" size={24} />
          <h3 className="font-semibold text-orange-900">Check-in / Check-out</h3>
        </div>
        <div className="p-4 grid grid-cols-2 gap-4">
          <div className="text-center">
            <p className="text-gray-500 text-sm">Check-in</p>
            <p className="font-bold text-xl text-gray-900">{timings.checkIn}</p>
          </div>
          <div className="text-center border-l border-gray-100">
            <p className="text-gray-500 text-sm">Check-out</p>
            <p className="font-bold text-xl text-gray-900">{timings.checkOut}</p>
          </div>
        </div>
      </div>

      {/* House Rules */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex items-center mb-4">
          <AlertCircle className="text-gray-600 mr-2" size={24} />
          <h3 className="font-semibold text-gray-900">House Rules</h3>
        </div>
        <ul className="space-y-2">
          {rules.map((rule, index) => (
            <li key={index} className="flex items-start text-gray-700">
              <span className="mr-2 text-blue-500">•</span>
              <span>{rule}</span>
            </li>
          ))}
        </ul>
      </div>
      
       {/* Reception */}
       <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex items-center mb-4">
          <Phone className="text-green-600 mr-2" size={24} />
          <h3 className="font-semibold text-gray-900">Reception</h3>
        </div>
        <p className="text-gray-700 mb-2">Hours: {reception.hours}</p>
        <a 
          href={`tel:${reception.phone.replace(/\s/g, '')}`} 
          className="block w-full text-center bg-green-500 text-white py-2 rounded-lg font-medium hover:bg-green-600 transition"
        >
          Call Reception
        </a>
      </div>
    </div>
  );
};

export default GuestInfo;

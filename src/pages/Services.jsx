import data from '../data.json';
import { Coffee, Shirt, Car, ShieldAlert } from 'lucide-react';

const Services = () => {
  const { services } = data;

  // Helper to get icon based on title
  const getIcon = (title) => {
    if (title.includes('Amenities')) return <Coffee className="text-amber-600" size={24} />;
    if (title.includes('Laundry')) return <Shirt className="text-blue-400" size={24} />;
    if (title.includes('Parking')) return <Car className="text-gray-600" size={24} />;
    if (title.includes('Emergency')) return <ShieldAlert className="text-red-600" size={24} />;
    return null;
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Services & Amenities</h2>

      <div className="space-y-4">
        {services.map((service, index) => (
          <div key={index} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-start">
              <div className="p-3 bg-gray-50 rounded-lg mr-4">
                {getIcon(service.title)}
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;

import data from '../data.json';
import { MapPin } from 'lucide-react';

const LocalGuide = () => {
  const { localGuide } = data;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Local Guide</h2>
      <p className="text-gray-600 mb-4">Discover the best of Narrandera.</p>

      <div className="space-y-8">
        {localGuide.map((category, index) => (
          <div key={index}>
            <h3 className="text-lg font-bold text-blue-900 mb-3 border-b border-blue-100 pb-2">
              {category.category}
            </h3>
            <div className="grid gap-4">
              {category.items.map((item, itemIndex) => (
                <div key={itemIndex} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-start">
                   <MapPin className="text-red-500 mr-3 shrink-0 mt-1" size={20} />
                   <div>
                     <h4 className="font-semibold text-gray-900">{item.name}</h4>
                     <p className="text-gray-600 text-sm mt-1">{item.description}</p>
                   </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LocalGuide;

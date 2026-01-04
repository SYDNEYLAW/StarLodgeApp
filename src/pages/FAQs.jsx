import data from '../data.json';
import { HelpCircle } from 'lucide-react';

const FAQs = () => {
  const { faqs } = data;

  return (
    <div className="space-y-6">
      <div className="text-center py-4">
        <HelpCircle className="mx-auto text-blue-500 mb-2" size={48} />
        <h2 className="text-2xl font-bold text-gray-900">Common Questions</h2>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <details className="group">
              <summary className="flex justify-between items-center font-medium cursor-pointer list-none p-4 bg-gray-50 text-gray-900">
                <span>{faq.question}</span>
                <span className="transition group-open:rotate-180">
                  <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                </span>
              </summary>
              <div className="text-gray-600 p-4 border-t border-gray-100 text-sm leading-relaxed">
                {faq.answer}
              </div>
            </details>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQs;

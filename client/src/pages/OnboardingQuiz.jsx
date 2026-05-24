import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { updatePreferences } from '../services/api';
import toast from 'react-hot-toast';

const OnboardingQuiz = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [prefs, setPrefs] = useState({
    budget: '', preferredCity: '', listingType: 'rent',
    bhk: '', lifestyle: '', amenities: [],
  });

  const steps = [
    { key: 'listingType', question: 'Are you looking to rent or buy?', options: ['rent', 'buy'] },
    { key: 'preferredCity', question: 'Which city do you prefer?', options: ['Mumbai', 'Bangalore', 'Delhi', 'Pune'] },
    { key: 'budget', question: 'What is your budget (₹)?', type: 'number' },
    { key: 'bhk', question: 'How many BHK?', options: ['1', '2', '3', '4'] },
    { key: 'lifestyle', question: 'Describe your lifestyle', options: ['urban', 'suburban', 'student', 'family', 'professional'] },
  ];

  const amenityOptions = ['Parking', 'Gym', 'WiFi', 'Lift', 'Power Backup', 'Swimming Pool', 'Security', 'Meals'];

  const handleNext = () => {
    if (step < steps.length - 1) setStep(step + 1);
    else setStep(steps.length); // amenities step
  };

  const handleSubmit = async () => {
    try {
      await updatePreferences({
        ...prefs,
        budget: Number(prefs.budget),
        bhk: Number(prefs.bhk),
      });
      toast.success('Preferences saved! Getting your recommendations...');
      navigate('/recommendations');
    } catch {
      toast.error('Failed to save preferences');
    }
  };

  const current = steps[step];

  return (
    <Layout>
      <div className="max-w-lg mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl border p-8 shadow-sm">
          <div className="mb-6">
            <div className="h-2 bg-gray-100 rounded-full">
              <div className="h-2 bg-primary-600 rounded-full transition-all"
                style={{ width: `${((step + 1) / (steps.length + 1)) * 100}%` }} />
            </div>
            <p className="text-sm text-gray-500 mt-2">Step {step + 1} of {steps.length + 1}</p>
          </div>

          {step < steps.length ? (
            <>
              <h2 className="text-xl font-bold mb-6">{current.question}</h2>
              {current.type === 'number' ? (
                <input type="number" value={prefs[current.key]}
                  onChange={(e) => setPrefs({ ...prefs, [current.key]: e.target.value })}
                  className="w-full border rounded-lg px-4 py-3 text-lg" placeholder="Enter amount" />
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  {current.options.map((opt) => (
                    <button key={opt} type="button"
                      onClick={() => setPrefs({ ...prefs, [current.key]: opt })}
                      className={`p-4 rounded-xl border-2 capitalize font-medium transition ${
                        prefs[current.key] === opt ? 'border-primary-600 bg-primary-50 text-primary-700' : 'border-gray-200 hover:border-primary-300'
                      }`}>{opt}</button>
                  ))}
                </div>
              )}
              <button onClick={handleNext} disabled={!prefs[current.key]}
                className="w-full mt-6 bg-primary-600 text-white py-3 rounded-lg font-medium disabled:opacity-50">
                Next →
              </button>
            </>
          ) : (
            <>
              <h2 className="text-xl font-bold mb-4">Select preferred amenities</h2>
              <div className="flex flex-wrap gap-2 mb-6">
                {amenityOptions.map((a) => (
                  <button key={a} type="button"
                    onClick={() => setPrefs((prev) => ({
                      ...prev,
                      amenities: prev.amenities.includes(a)
                        ? prev.amenities.filter((x) => x !== a)
                        : [...prev.amenities, a],
                    }))}
                    className={`px-4 py-2 rounded-full border text-sm ${
                      prefs.amenities.includes(a) ? 'bg-primary-600 text-white border-primary-600' : 'border-gray-200'
                    }`}>{a}</button>
                ))}
              </div>
              <button onClick={handleSubmit}
                className="w-full bg-primary-600 text-white py-3 rounded-lg font-medium">
                Get My Recommendations 🎯
              </button>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default OnboardingQuiz;

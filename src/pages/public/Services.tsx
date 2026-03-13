import { 
  Stethoscope, Syringe, Scissors, Heart, 
  Bone, Eye, Activity, Pill, Microscope, Ambulance
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export default function Services() {
  const services = [
    {
      icon: Stethoscope,
      title: 'General Checkups',
      description: 'Regular health examinations to monitor your pet overall health and catch any potential issues early.',
      features: ['Physical examination', 'Weight monitoring', 'Health assessments', 'Preventive care advice'],
    },
    {
      icon: Syringe,
      title: 'Vaccinations',
      description: 'Comprehensive vaccination programs to protect your pets from common and serious diseases.',
      features: ['Core vaccines', 'Non-core vaccines', 'Vaccination schedules', 'Booster reminders'],
    },
    {
      icon: Scissors,
      title: 'Surgery',
      description: 'State-of-the-art surgical facilities for both routine and complex procedures.',
      features: ['Spay/neuter', 'Tumor removal', 'Orthopedic surgery', 'Emergency surgery'],
    },
    {
      icon: Heart,
      title: 'Dental Care',
      description: 'Complete dental services to maintain your pet oral health and prevent dental diseases.',
      features: ['Teeth cleaning', 'Dental X-rays', 'Extractions', 'Oral surgery'],
    },
    {
      icon: Bone,
      title: 'Orthopedics',
      description: 'Specialized care for bone, joint, and muscle conditions in pets.',
      features: ['Fracture repair', 'Joint surgery', 'Arthritis management', 'Rehabilitation'],
    },
    {
      icon: Eye,
      title: 'Ophthalmology',
      description: 'Expert eye care services to diagnose and treat various eye conditions.',
      features: ['Eye exams', 'Cataract surgery', 'Glaucoma treatment', 'Corneal procedures'],
    },
    {
      icon: Activity,
      title: 'Diagnostic Imaging',
      description: 'Advanced imaging technology for accurate diagnosis of various conditions.',
      features: ['Digital X-rays', 'Ultrasound', 'CT scans', 'MRI'],
    },
    {
      icon: Pill,
      title: 'Pharmacy',
      description: 'In-house pharmacy providing prescribed medications and preventive products.',
      features: ['Prescription medications', 'Flea/tick preventives', 'Heartworm prevention', 'Nutritional supplements'],
    },
    {
      icon: Microscope,
      title: 'Laboratory Services',
      description: 'In-house laboratory for quick and accurate test results.',
      features: ['Blood tests', 'Urine analysis', 'Fecal exams', 'Biopsies'],
    },
    {
      icon: Ambulance,
      title: 'Emergency Care',
      description: '24/7 emergency services for critical situations requiring immediate attention.',
      features: ['24/7 availability', 'Critical care', 'Trauma treatment', 'Poison control'],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-[#2c3f50] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Our Services
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Comprehensive veterinary care services for your beloved pets
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div 
                  key={index}
                  className="group p-8 bg-[#f4f7f6] rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-[#ff6b6b]/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#ff6b6b] transition-colors">
                      <Icon className="w-7 h-7 text-[#ff6b6b] group-hover:text-white transition-colors" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-[#2c3f50] mb-2">{service.title}</h3>
                      <p className="text-[#666666] mb-4">{service.description}</p>
                      <ul className="grid grid-cols-2 gap-2">
                        {service.features.map((feature, fIndex) => (
                          <li key={fIndex} className="flex items-center gap-2 text-sm text-[#666666]">
                            <div className="w-1.5 h-1.5 bg-[#ff6b6b] rounded-full" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-[#f4f7f6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#ff6b6b] font-medium">Pricing</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#2c3f50] mt-2">
              Transparent Pricing
            </h2>
            <p className="text-[#666666] mt-4 max-w-2xl mx-auto">
              We believe in transparent pricing. Here are our starting prices for common services.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Basic Checkup',
                price: 'Rs 500',
                description: 'Perfect for routine health monitoring',
                features: ['Physical examination', 'Weight check', 'Basic consultation', 'Health advice'],
              },
              {
                name: 'Comprehensive Care',
                price: 'Rs 1,500',
                description: 'Complete health assessment for your pet',
                features: ['Full physical exam', 'Blood work', 'Vaccination', 'Dental check', 'Nutrition advice'],
                popular: true,
              },
              {
                name: 'Premium Package',
                price: 'Rs 3,000',
                description: 'Complete care with advanced diagnostics',
                features: ['Everything in Comprehensive', 'X-rays', 'Ultrasound', 'Specialist consultation', 'Follow-up visit'],
              },
            ].map((plan, index) => (
              <div 
                key={index}
                className={`bg-white rounded-2xl p-8 shadow-sm ${
                  plan.popular ? 'ring-2 ring-[#ff6b6b] relative' : ''
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#ff6b6b] text-white text-xs font-medium px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-semibold text-[#2c3f50]">{plan.name}</h3>
                <div className="mt-4 mb-6">
                  <span className="text-4xl font-bold text-[#2c3f50]">{plan.price}</span>
                  <span className="text-[#666666]">/visit</span>
                </div>
                <p className="text-[#666666] mb-6">{plan.description}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-2 text-sm text-[#666666]">
                      <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="w-3 h-3 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link to="/book-appointment">
                  <Button 
                    className={`w-full ${
                      plan.popular 
                        ? 'bg-[#ff6b6b] hover:bg-[#ff5252] text-white' 
                        : 'bg-[#2c3f50] hover:bg-[#1a252f] text-white'
                    }`}
                  >
                    Book Now
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#ff6b6b]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Need a Custom Treatment Plan?
          </h2>
          <p className="text-white/90 mb-8 text-lg">
            Contact us to discuss your pet specific needs and get a personalized treatment plan.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <Button size="lg" className="bg-white text-[#ff6b6b] hover:bg-gray-100">
                Contact Us
              </Button>
            </Link>
            <Link to="/book-appointment">
              <Button size="lg" className="bg-white text-[#ff6b6b] hover:bg-gray-100">
                Book Appointment
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { 
  Stethoscope, Syringe, Scissors, Heart, 
  Star, ArrowRight, CheckCircle2
} from 'lucide-react';

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simple entrance animation
    const hero = heroRef.current;
    if (hero) {
      hero.style.opacity = '0';
      hero.style.transform = 'translateY(20px)';
      setTimeout(() => {
        hero.style.transition = 'all 0.8s ease-out';
        hero.style.opacity = '1';
        hero.style.transform = 'translateY(0)';
      }, 100);
    }
  }, []);

  const services = [
    {
      icon: Stethoscope,
      title: 'General Checkups',
      description: 'Comprehensive health examinations for your pets to ensure they stay healthy and happy.',
    },
    {
      icon: Syringe,
      title: 'Vaccinations',
      description: 'Keep your pets protected with our complete vaccination programs and reminders.',
    },
    {
      icon: Scissors,
      title: 'Surgery',
      description: 'State-of-the-art surgical facilities with experienced veterinary surgeons.',
    },
    {
      icon: Heart,
      title: 'Dental Care',
      description: 'Professional dental cleaning and care to maintain your pet oral health.',
    },
  ];

  const stats = [
    { value: '10+', label: 'Years Experience' },
    { value: '5000+', label: 'Happy Pets' },
    { value: '50+', label: 'Expert Vets' },
    { value: '24/7', label: 'Emergency Care' },
  ];

  const testimonials = [
    {
      name: 'John Davis',
      role: 'Dog Owner',
      content: 'The best veterinary clinic I have ever been to. The staff is incredibly caring and professional.',
      rating: 5,
    },
    {
      name: 'Sarah Mitchell',
      role: 'Cat Owner',
      content: 'They saved my cat life during an emergency. I am forever grateful to the amazing team at VetCare.',
      rating: 5,
    },
    {
      name: 'Michael Brown',
      role: 'Pet Parent',
      content: 'Excellent service and very knowledgeable doctors. Highly recommend for all pet owners!',
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#f4f7f6] to-white py-20 lg:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={heroRef} className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#ff6b6b]/10 rounded-full">
                <Star className="w-4 h-4 text-[#ff6b6b]" />
                <span className="text-sm font-medium text-[#ff6b6b]">Trusted by 5000+ Pet Owners</span>
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-[#2c3f50] leading-tight">
                Expert Veterinary Care for Your{' '}
                <span className="text-[#ff6b6b]">Furry Friends</span>
              </h1>
              <p className="text-lg text-[#666666] max-w-lg">
                We provide the best medical care for your pets with state-of-the-art facilities 
                and a team of experienced veterinarians who truly care.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/book-appointment">
                  <Button size="lg" className="bg-[#ff6b6b] hover:bg-[#ff5252] text-white">
                    Book Appointment
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link to="/services">
                  <Button size="lg" variant="outline" className="border-[#2c3f50] text-[#2c3f50]">
                    Our Services
                  </Button>
                </Link>
              </div>
              <div className="flex items-center gap-6 pt-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span className="text-sm text-[#666666]">Certified Vets</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span className="text-sm text-[#666666]">24/7 Support</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span className="text-sm text-[#666666]">Modern Equipment</span>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative">
              <div className="relative z-10 bg-white rounded-3xl shadow-2xl p-4 lg:p-8">
                <img 
                  src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?w=800&h=800&fit=crop"
                  alt="Veterinarian with pet"
                  className="rounded-2xl w-full object-cover"
                />
                {/* Floating Card */}
                <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-4 flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Heart className="w-6 h-6 text-green-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-[#2c3f50]">5000+</p>
                    <p className="text-sm text-[#666666]">Happy Pets</p>
                  </div>
                </div>
              </div>
              {/* Background Decoration */}
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-[#ff6b6b]/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-[#2c3f50]/10 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-[#2c3f50]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-4xl lg:text-5xl font-bold text-white mb-2">{stat.value}</p>
                <p className="text-gray-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#ff6b6b] font-medium">Our Services</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#2c3f50] mt-2">
              Comprehensive Pet Care Services
            </h2>
            <p className="text-[#666666] mt-4 max-w-2xl mx-auto">
              We offer a wide range of veterinary services to keep your pets healthy and happy 
              throughout their lives.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div 
                  key={index}
                  className="group p-6 bg-[#f4f7f6] rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100"
                >
                  <div className="w-14 h-14 bg-[#ff6b6b]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#ff6b6b] transition-colors">
                    <Icon className="w-7 h-7 text-[#ff6b6b] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#2c3f50] mb-2">{service.title}</h3>
                  <p className="text-[#666666] text-sm">{service.description}</p>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link to="/services">
              <Button variant="outline" className="border-[#2c3f50] text-[#2c3f50]">
                View All Services
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-[#f4f7f6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=800&h=600&fit=crop"
                alt="Veterinary clinic"
                className="rounded-2xl shadow-xl w-full"
              />
              <div className="absolute -bottom-6 -right-6 bg-[#ff6b6b] text-white rounded-xl p-6 hidden lg:block">
                <p className="text-3xl font-bold">15+</p>
                <p className="text-sm">Years of Excellence</p>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6">
              <span className="text-[#ff6b6b] font-medium">Why Choose Us</span>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#2c3f50]">
                We Care About Your Pets as Much as You Do
              </h2>
              <p className="text-[#666666]">
                Our team of experienced veterinarians and support staff are dedicated to providing 
                the highest quality care for your beloved pets. We treat every pet as if they were our own.
              </p>

              <div className="space-y-4">
                {[
                  'Experienced and certified veterinarians',
                  'State-of-the-art medical equipment',
                  'Comfortable and clean facilities',
                  'Affordable pricing and payment plans',
                  'Emergency services available 24/7',
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                    </div>
                    <span className="text-[#333333]">{item}</span>
                  </div>
                ))}
              </div>

              <Link to="/about">
                <Button className="bg-[#2c3f50] hover:bg-[#1a252f] text-white mt-4">
                  Learn More About Us
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#ff6b6b] font-medium">Testimonials</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#2c3f50] mt-2">
              What Our Clients Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="p-6 bg-[#f4f7f6] rounded-2xl hover:shadow-lg transition-shadow"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-[#666666] mb-6">"{testimonial.content}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#2c3f50] rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-[#2c3f50]">{testimonial.name}</p>
                    <p className="text-sm text-[#666666]">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#ff6b6b]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Give Your Pet the Best Care?
          </h2>
          <p className="text-white/90 mb-8 text-lg">
            Book an appointment today and experience the difference of professional veterinary care.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/book-appointment">
              <Button size="lg" className="bg-white text-[#ff6b6b] hover:bg-gray-100">
                Book Appointment Now
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" className="bg-white text-[#ff6b6b] hover:bg-gray-100">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

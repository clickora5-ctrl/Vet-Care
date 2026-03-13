import { Heart, Award, Users, Clock, CheckCircle2 } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Heart,
      title: 'Compassion',
      description: 'We treat every pet with the love and care they deserve.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for the highest standards in veterinary medicine.',
    },
    {
      icon: Users,
      title: 'Teamwork',
      description: 'Our team works together to provide comprehensive care.',
    },
    {
      icon: Clock,
      title: 'Availability',
      description: 'We are here for you and your pets when you need us most.',
    },
  ];

  const team = [
    {
      name: 'Dr. Emily Johnson',
      role: 'Chief Veterinarian',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop',
    },
    {
      name: 'Dr. Michael Chen',
      role: 'Surgical Specialist',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop',
    },
    {
      name: 'Dr. Sarah Williams',
      role: 'Dental Care Specialist',
      image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop',
    },
    {
      name: 'Dr. James Brown',
      role: 'Emergency Care',
      image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-[#2c3f50] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            About VetCare
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Your trusted partner in pet healthcare since 2014
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800&h=600&fit=crop"
                alt="Our clinic"
                className="rounded-2xl shadow-xl w-full"
              />
            </div>
            <div className="space-y-6">
              <span className="text-[#ff6b6b] font-medium">Our Story</span>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#2c3f50]">
                Dedicated to Your Pet Health and Happiness
              </h2>
              <p className="text-[#666666]">
                Founded in 2014, VetCare has grown from a small clinic to one of the most trusted 
                veterinary practices in the region. Our journey began with a simple mission: to 
                provide exceptional veterinary care with compassion and professionalism.
              </p>
              <p className="text-[#666666]">
                Over the years, we have helped thousands of pets live healthier, happier lives. 
                Our state-of-the-art facility combined with our team of experienced veterinarians 
                ensures that your pets receive the best possible care.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span className="text-[#333333]">ISO Certified</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span className="text-[#333333]">Award Winning</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span className="text-[#333333]">24/7 Emergency</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span className="text-[#333333]">Expert Team</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-[#f4f7f6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#ff6b6b] font-medium">Our Values</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#2c3f50] mt-2">
              What We Stand For
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 bg-[#ff6b6b]/10 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-[#ff6b6b]" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#2c3f50] mb-2">{value.title}</h3>
                  <p className="text-[#666666] text-sm">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#ff6b6b] font-medium">Our Team</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#2c3f50] mt-2">
              Meet Our Expert Veterinarians
            </h2>
            <p className="text-[#666666] mt-4 max-w-2xl mx-auto">
              Our team of experienced veterinarians is dedicated to providing the best care for your pets.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="group">
                <div className="relative overflow-hidden rounded-2xl mb-4">
                  <img 
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-lg font-semibold text-[#2c3f50]">{member.name}</h3>
                <p className="text-[#ff6b6b] text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="py-20 bg-[#f4f7f6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-[#ff6b6b] font-medium">Our Facilities</span>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#2c3f50]">
                State-of-the-Art Medical Equipment
              </h2>
              <p className="text-[#666666]">
                Our clinic is equipped with the latest veterinary technology to ensure accurate 
                diagnoses and effective treatments for your pets.
              </p>
              <div className="space-y-4">
                {[
                  'Digital X-ray and ultrasound machines',
                  'In-house laboratory for quick test results',
                  'Modern surgical suites',
                  'Comfortable recovery wards',
                  'Dental care equipment',
                  'Pharmacy on-site',
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-[#ff6b6b]/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-[#ff6b6b]" />
                    </div>
                    <span className="text-[#333333]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=300&fit=crop"
                alt="Facility 1"
                className="rounded-xl shadow-md"
              />
              <img 
                src="https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=300&fit=crop"
                alt="Facility 2"
                className="rounded-xl shadow-md mt-8"
              />
              <img 
                src="https://images.unsplash.com/photo-1535930749574-1399327ce78f?w=400&h=300&fit=crop"
                alt="Facility 3"
                className="rounded-xl shadow-md"
              />
              <img 
                src="https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=400&h=300&fit=crop"
                alt="Facility 4"
                className="rounded-xl shadow-md mt-8"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

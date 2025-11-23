import { Code, Palette, Rocket, Settings, Zap, Users, CheckCircle, ArrowRight } from 'lucide-react';

export default function Service() {
  const services = [
    {
      icon: <Code size={40} />,
      title: 'Web Development',
      description: 'Custom websites and web applications built with modern technologies. From simple landing pages to complex enterprise solutions.',
      features: ['Responsive Design', 'Modern Frameworks', 'SEO Optimized', 'Fast Performance'],
      price: 'Starting at $2,999'
    },
    {
      icon: <Palette size={40} />,
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive interfaces that users love. We create designs that not only look great but also enhance user experience.',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Brand Identity'],
      price: 'Starting at $1,999'
    },
    {
      icon: <Rocket size={40} />,
      title: 'Digital Marketing',
      description: 'Comprehensive marketing strategies to grow your online presence. Reach your target audience and increase conversions.',
      features: ['SEO Strategy', 'Social Media', 'Content Marketing', 'Analytics'],
      price: 'Starting at $1,499/mo'
    },
    {
      icon: <Settings size={40} />,
      title: 'Maintenance & Support',
      description: 'Ongoing support and maintenance to keep your digital assets running smoothly. We ensure your systems stay updated and secure.',
      features: ['24/7 Monitoring', 'Regular Updates', 'Bug Fixes', 'Security Patches'],
      price: 'Starting at $499/mo'
    },
    {
      icon: <Zap size={40} />,
      title: 'Performance Optimization',
      description: 'Speed up your website and improve performance. Fast-loading sites lead to better user experience and higher conversions.',
      features: ['Speed Analysis', 'Code Optimization', 'CDN Setup', 'Caching Strategy'],
      price: 'Starting at $799'
    },
    {
      icon: <Users size={40} />,
      title: 'Consulting Services',
      description: 'Expert guidance for your digital transformation journey. Strategic planning and technical consultation tailored to your needs.',
      features: ['Strategy Planning', 'Tech Stack Selection', 'Team Training', 'Best Practices'],
      price: 'Starting at $299/hr'
    }
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Discovery',
      description: 'We begin by understanding your goals, challenges, and target audience to create a tailored strategy.'
    },
    {
      step: '02',
      title: 'Planning',
      description: 'Detailed project planning with timelines, milestones, and resource allocation for smooth execution.'
    },
    {
      step: '03',
      title: 'Execution',
      description: 'Our expert team brings your vision to life with regular updates and transparent communication.'
    },
    {
      step: '04',
      title: 'Delivery',
      description: 'Final testing, quality assurance, and deployment with comprehensive documentation and training.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Our Services
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto">
            Comprehensive digital solutions to help your business grow. From design to development, marketing to maintenance, we've got you covered.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group"
            >
              <div className="p-8">
                {/* Icon */}
                <div className="text-blue-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 mb-6">
                  {service.description}
                </p>

                {/* Features List */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <CheckCircle size={16} className="text-green-500 mr-2 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Price */}
                <div className="border-t border-gray-200 pt-6">
                  <p className="text-xl font-bold text-blue-600 mb-4">
                    {service.price}
                  </p>
                  <button className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-all duration-200 font-semibold flex items-center justify-center group-hover:shadow-lg">
                    Learn More
                    <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Process Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Process
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A streamlined approach to deliver exceptional results every time
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((item, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full text-2xl font-bold mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg text-blue-100 mb-8">
            Let's discuss how we can help bring your vision to life
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Get a Free Quote
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Schedule a Call
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
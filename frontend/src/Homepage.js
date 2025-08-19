import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Button } from './components/ui/button';
import { Card, CardContent } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Separator } from './components/ui/separator';
import { Camera, Mail, Phone, MapPin, Instagram, Facebook, Twitter, Star, Check, Loader2 } from 'lucide-react';
import { useToast } from './hooks/use-toast';
import { Toaster } from './components/ui/toaster';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Homepage = () => {
  // State management
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isLoaded, setIsLoaded] = useState(false);
  const [loading, setLoading] = useState({
    hero: true,
    portfolio: true,
    services: true,
    testimonials: true,
    businessInfo: true
  });
  
  // Data states
  const [heroData, setHeroData] = useState(null);
  const [portfolioData, setPortfolioData] = useState(null);
  const [servicesData, setServicesData] = useState(null);
  const [testimonialsData, setTestimonialsData] = useState(null);
  const [businessInfo, setBusinessInfo] = useState(null);
  
  // Contact form states
  const [contactForm, setContactForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    serviceInterest: 'Portrait Session',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { toast } = useToast();

  // API calls
  const fetchHeroData = async () => {
    try {
      const response = await axios.get(`${API}/hero`);
      setHeroData(response.data.data);
    } catch (error) {
      console.error('Failed to fetch hero data:', error);
      toast({
        title: "Error",
        description: "Failed to load hero section. Please refresh the page.",
        variant: "destructive"
      });
    } finally {
      setLoading(prev => ({ ...prev, hero: false }));
    }
  };

  const fetchPortfolio = async () => {
    try {
      const response = await axios.get(`${API}/portfolio`);
      setPortfolioData(response.data.data);
    } catch (error) {
      console.error('Failed to fetch portfolio:', error);
      toast({
        title: "Error", 
        description: "Failed to load portfolio. Please refresh the page.",
        variant: "destructive"
      });
    } finally {
      setLoading(prev => ({ ...prev, portfolio: false }));
    }
  };

  const fetchServices = async () => {
    try {
      const response = await axios.get(`${API}/services`);
      setServicesData(response.data.data);
    } catch (error) {
      console.error('Failed to fetch services:', error);
      toast({
        title: "Error",
        description: "Failed to load services. Please refresh the page.",
        variant: "destructive"
      });
    } finally {
      setLoading(prev => ({ ...prev, services: false }));
    }
  };

  const fetchTestimonials = async () => {
    try {
      const response = await axios.get(`${API}/testimonials`);
      setTestimonialsData(response.data.data);
    } catch (error) {
      console.error('Failed to fetch testimonials:', error);
      toast({
        title: "Error",
        description: "Failed to load testimonials. Please refresh the page.",
        variant: "destructive"
      });
    } finally {
      setLoading(prev => ({ ...prev, testimonials: false }));
    }
  };

  const fetchBusinessInfo = async () => {
    try {
      const response = await axios.get(`${API}/business-info`);
      setBusinessInfo(response.data.data);
    } catch (error) {
      console.error('Failed to fetch business info:', error);
      toast({
        title: "Error",
        description: "Failed to load business information. Please refresh the page.",
        variant: "destructive"
      });
    } finally {
      setLoading(prev => ({ ...prev, businessInfo: false }));
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!contactForm.firstName || !contactForm.lastName || !contactForm.email || !contactForm.message) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await axios.post(`${API}/contact`, contactForm);
      
      if (response.data.success) {
        toast({
          title: "Success!",
          description: response.data.message
        });
        
        // Reset form
        setContactForm({
          firstName: '',
          lastName: '',
          email: '',
          serviceInterest: 'Portrait Session',
          message: ''
        });
      }
    } catch (error) {
      console.error('Contact form submission error:', error);
      toast({
        title: "Error",
        description: error.response?.data?.detail || "Failed to send message. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setContactForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Load data on component mount
  useEffect(() => {
    const loadAllData = async () => {
      await Promise.all([
        fetchHeroData(),
        fetchPortfolio(), 
        fetchServices(),
        fetchTestimonials(),
        fetchBusinessInfo()
      ]);
      setIsLoaded(true);
    };
    
    loadAllData();
  }, []);

  // Portfolio filtering
  const filteredImages = selectedCategory === 'all' && portfolioData
    ? portfolioData.categories.flatMap(cat => cat.images)
    : portfolioData?.categories.find(cat => cat.id === selectedCategory)?.images || [];

  // Loading component
  const LoadingSpinner = () => (
    <div className="flex items-center justify-center py-12">
      <Loader2 className="w-8 h-8 animate-spin text-black" />
    </div>
  );

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Toaster />
      
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <Camera className="w-8 h-8 text-black" />
              <span className="text-2xl font-serif font-bold text-black">
                {heroData?.businessName || 'Sophographs'}
              </span>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#portfolio" className="text-sm font-medium text-gray-700 hover:text-black transition-colors">Portfolio</a>
              <a href="#services" className="text-sm font-medium text-gray-700 hover:text-black transition-colors">Services</a>
              <a href="#about" className="text-sm font-medium text-gray-700 hover:text-black transition-colors">About</a>
              <a href="#contact" className="text-sm font-medium text-gray-700 hover:text-black transition-colors">Contact</a>
            </nav>
            <Button variant="outline" className="hidden md:inline-flex border-black text-black hover:bg-black hover:text-white">
              Book Session
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className={`pt-24 pb-16 px-4 sm:px-6 lg:px-8 transform transition-all duration-1000 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
        <div className="max-w-7xl mx-auto text-center">
          {loading.hero ? (
            <LoadingSpinner />
          ) : heroData ? (
            <>
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-black mb-6 leading-tight">
                {heroData.businessName}
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-4 max-w-4xl mx-auto">
                {heroData.tagline}
              </p>
              <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto">
                {heroData.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-black text-white hover:bg-gray-800 px-8 py-3">
                  {heroData.ctaText}
                </Button>
                <Button variant="outline" size="lg" className="border-black text-black hover:bg-black hover:text-white px-8 py-3">
                  Get Quote
                </Button>
              </div>
            </>
          ) : (
            <p className="text-gray-500">Failed to load hero section</p>
          )}
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          {loading.portfolio ? (
            <LoadingSpinner />
          ) : portfolioData ? (
            <>
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-black mb-4">
                  {portfolioData.title}
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  {portfolioData.subtitle}
                </p>
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap justify-center gap-4 mb-12">
                <Button 
                  variant={selectedCategory === 'all' ? 'default' : 'outline'}
                  onClick={() => setSelectedCategory('all')}
                  className={selectedCategory === 'all' ? 'bg-black text-white' : 'border-gray-300 text-gray-700 hover:bg-black hover:text-white'}
                >
                  All Work
                </Button>
                {portfolioData.categories.map(category => (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? 'default' : 'outline'}
                    onClick={() => setSelectedCategory(category.id)}
                    className={selectedCategory === category.id ? 'bg-black text-white' : 'border-gray-300 text-gray-700 hover:bg-black hover:text-white'}
                  >
                    {category.name}
                  </Button>
                ))}
              </div>

              {/* Portfolio Grid */}
              {filteredImages.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredImages.map((image, index) => (
                    <div 
                      key={image.id}
                      className={`group relative overflow-hidden rounded-lg bg-gray-100 aspect-square transform transition-all duration-700 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                      style={{ transitionDelay: `${index * 100}ms` }}
                    >
                      <img 
                        src={image.imageUrl}
                        alt={image.alt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="text-center text-white">
                          <h3 className="text-lg font-semibold mb-2">{image.title}</h3>
                          <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                            View Details
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <Camera className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">Portfolio Coming Soon</h3>
                  <p className="text-gray-500 max-w-md mx-auto">
                    We're currently curating our best work to showcase here. Check back soon to see our amazing photography!
                  </p>
                </div>
              )}
            </>
          ) : (
            <p className="text-center text-gray-500">Failed to load portfolio</p>
          )}
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {loading.services ? (
            <LoadingSpinner />
          ) : servicesData ? (
            <>
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-black mb-4">
                  {servicesData.title}
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  {servicesData.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {servicesData.packages.map((pkg) => (
                  <Card key={pkg.id} className={`relative ${pkg.popular ? 'ring-2 ring-black' : ''} hover:shadow-lg transition-shadow duration-300`}>
                    {pkg.popular && (
                      <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-black text-white">
                        Most Popular
                      </Badge>
                    )}
                    <CardContent className="p-8">
                      <div className="text-center mb-6">
                        <h3 className="text-2xl font-serif font-bold mb-2">{pkg.name}</h3>
                        <div className="text-4xl font-bold text-black mb-1">{pkg.price}</div>
                        <p className="text-gray-500">{pkg.duration}</p>
                      </div>
                      <ul className="space-y-3 mb-8">
                        {pkg.features.map((feature, index) => (
                          <li key={index} className="flex items-center">
                            <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                            <span className="text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Button className={`w-full ${pkg.popular ? 'bg-black text-white hover:bg-gray-800' : 'border-black text-black hover:bg-black hover:text-white'}`} variant={pkg.popular ? 'default' : 'outline'}>
                        Choose Package
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          ) : (
            <p className="text-center text-gray-500">Failed to load services</p>
          )}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          {loading.businessInfo ? (
            <LoadingSpinner />
          ) : businessInfo ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-black mb-6">
                  {businessInfo.about.title}
                </h2>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  {businessInfo.about.description}
                </p>
                <div className="grid grid-cols-2 gap-6">
                  {businessInfo.about.stats.map((stat, index) => (
                    <div key={index} className="text-center">
                      <div className="text-3xl font-bold text-black mb-1">{stat.number}</div>
                      <div className="text-sm text-gray-500 uppercase tracking-wider">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-lg overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1585983549382-4e608379fc1b"
                    alt="About Sophographs"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          ) : (
            <p className="text-center text-gray-500">Failed to load about section</p>
          )}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {loading.testimonials ? (
            <LoadingSpinner />
          ) : testimonialsData ? (
            <>
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-black mb-4">
                  {testimonialsData.title}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {testimonialsData.reviews.map((review) => (
                  <Card key={review.id} className="hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-8">
                      <div className="flex items-center mb-4">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                        ))}
                      </div>
                      <p className="text-gray-600 mb-6 italic">"{review.text}"</p>
                      <div>
                        <div className="font-semibold text-black">{review.clientName}</div>
                        <div className="text-sm text-gray-500">{review.role}</div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          ) : (
            <p className="text-center text-gray-500">Failed to load testimonials</p>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          {loading.businessInfo ? (
            <LoadingSpinner />
          ) : businessInfo ? (
            <>
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-black mb-4">
                  {businessInfo.contact.title}
                </h2>
                <p className="text-lg text-gray-600">
                  {businessInfo.contact.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-black">Email</div>
                      <div className="text-gray-600">{businessInfo.contact.email}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-black">Phone</div>
                      <div className="text-gray-600">{businessInfo.contact.phone}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-black">Address</div>
                      <div className="text-gray-600">{businessInfo.contact.address}</div>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="font-semibold text-black mb-4">Follow Us</h3>
                    <div className="flex space-x-4">
                      <Button variant="outline" size="sm" className="border-gray-300 hover:bg-black hover:text-white hover:border-black">
                        <Instagram className="w-4 h-4 mr-2" />
                        Instagram
                      </Button>
                      <Button variant="outline" size="sm" className="border-gray-300 hover:bg-black hover:text-white hover:border-black">
                        <Facebook className="w-4 h-4 mr-2" />
                        Facebook
                      </Button>
                      <Button variant="outline" size="sm" className="border-gray-300 hover:bg-black hover:text-white hover:border-black">
                        <Twitter className="w-4 h-4 mr-2" />
                        Twitter
                      </Button>
                    </div>
                  </div>
                </div>

                <Card>
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-serif font-bold text-black mb-6">Get a Quote</h3>
                    <form onSubmit={handleContactSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                          <input 
                            type="text" 
                            name="firstName"
                            value={contactForm.firstName}
                            onChange={handleInputChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent" 
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                          <input 
                            type="text" 
                            name="lastName"
                            value={contactForm.lastName}
                            onChange={handleInputChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent" 
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                        <input 
                          type="email" 
                          name="email"
                          value={contactForm.email}
                          onChange={handleInputChange}
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent" 
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Service Interest</label>
                        <select 
                          name="serviceInterest"
                          value={contactForm.serviceInterest}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                        >
                          <option value="Portrait Session">Portrait Session</option>
                          <option value="Event Coverage">Event Coverage</option>
                          <option value="Commercial Shoot">Commercial Shoot</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Message *</label>
                        <textarea 
                          name="message"
                          value={contactForm.message}
                          onChange={handleInputChange}
                          required
                          rows={4} 
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                        />
                      </div>
                      <Button 
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-black text-white hover:bg-gray-800 disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Sending Message...
                          </>
                        ) : (
                          'Send Message'
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </>
          ) : (
            <p className="text-center text-gray-500">Failed to load contact section</p>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Camera className="w-8 h-8" />
              <span className="text-2xl font-serif font-bold">
                {heroData?.businessName || 'Sophographs'}
              </span>
            </div>
            <p className="text-gray-400 mb-6">
              {heroData?.tagline || 'Professional Photography at Affordable Prices'}
            </p>
            <div className="text-sm text-gray-500">
              <p>&copy; 2025 Sophographs. All rights reserved.</p>
              {businessInfo?.contact?.hours && (
                <p className="mt-2">
                  Business Hours: {businessInfo.contact.hours.weekdays} (Mon-Fri) | {businessInfo.contact.hours.weekends} (Weekends)
                </p>
              )}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;
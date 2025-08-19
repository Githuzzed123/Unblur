import React, { useState, useEffect } from 'react';
import { mockData } from './mock';
import { Button } from './components/ui/button';
import { Card, CardContent } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Separator } from './components/ui/separator';
import { Camera, Mail, Phone, MapPin, Instagram, Facebook, Twitter, Star, Check } from 'lucide-react';

const Homepage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const filteredImages = selectedCategory === 'all' 
    ? mockData.portfolio.categories.flatMap(cat => cat.images)
    : mockData.portfolio.categories.find(cat => cat.id === selectedCategory)?.images || [];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <Camera className="w-8 h-8 text-black" />
              <span className="text-2xl font-serif font-bold text-black">Sophographs</span>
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
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-black mb-6 leading-tight">
            {mockData.hero.businessName}
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-4 max-w-4xl mx-auto">
            {mockData.hero.tagline}
          </p>
          <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto">
            {mockData.hero.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-black text-white hover:bg-gray-800 px-8 py-3">
              {mockData.hero.ctaText}
            </Button>
            <Button variant="outline" size="lg" className="border-black text-black hover:bg-black hover:text-white px-8 py-3">
              Get Quote
            </Button>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-black mb-4">
              {mockData.portfolio.title}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {mockData.portfolio.subtitle}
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
            {mockData.portfolio.categories.map(category => (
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((image, index) => (
              <div 
                key={image.id}
                className={`group relative overflow-hidden rounded-lg bg-gray-100 aspect-square transform transition-all duration-700 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <img 
                  src={image.url}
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
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-black mb-4">
              {mockData.services.title}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {mockData.services.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {mockData.services.packages.map((pkg) => (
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
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-black mb-6">
                {mockData.about.title}
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {mockData.about.description}
              </p>
              <div className="grid grid-cols-2 gap-6">
                {mockData.about.stats.map((stat, index) => (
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
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-black mb-4">
              {mockData.testimonials.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {mockData.testimonials.reviews.map((review) => (
              <Card key={review.id} className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="flex items-center mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-6 italic">"{review.text}"</p>
                  <div>
                    <div className="font-semibold text-black">{review.name}</div>
                    <div className="text-sm text-gray-500">{review.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-black mb-4">
              {mockData.contact.title}
            </h2>
            <p className="text-lg text-gray-600">
              {mockData.contact.subtitle}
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
                  <div className="text-gray-600">{mockData.contact.email}</div>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-black">Phone</div>
                  <div className="text-gray-600">{mockData.contact.phone}</div>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-black">Address</div>
                  <div className="text-gray-600">{mockData.contact.address}</div>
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
                <form className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                      <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                      <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input type="email" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Service Interest</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent">
                      <option>Portrait Session</option>
                      <option>Event Coverage</option>
                      <option>Commercial Shoot</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                    <textarea rows={4} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"></textarea>
                  </div>
                  <Button className="w-full bg-black text-white hover:bg-gray-800">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Camera className="w-8 h-8" />
              <span className="text-2xl font-serif font-bold">Sophographs</span>
            </div>
            <p className="text-gray-400 mb-6">Professional Photography at Affordable Prices</p>
            <div className="text-sm text-gray-500">
              <p>&copy; 2025 Sophographs. All rights reserved.</p>
              <p className="mt-2">Business Hours: {mockData.contact.hours.weekdays} (Mon-Fri) | {mockData.contact.hours.weekends} (Weekends)</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;
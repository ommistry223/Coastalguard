import React, { useState, useEffect } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const CoastalImagery = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const coastalImages = [
    {
      src: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      alt: 'Coastal monitoring station with sensors',
      title: 'Real-time Monitoring',
      description: 'Advanced sensor networks provide 24/7 coastal threat detection'
    },
    {
      src: 'https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=1200',
      alt: 'Storm surge monitoring system',
      title: 'Storm Surge Protection',
      description: 'Early warning systems protect coastal communities from extreme weather'
    },
    {
      src: 'https://images.pixabay.com/photo/2016/11/29/05/45/astronomy-1867616_1280.jpg?auto=compress&cs=tinysrgb&w=1200',
      alt: 'Satellite monitoring of coastal areas',
      title: 'Satellite Integration',
      description: 'AI-powered analysis of satellite data for comprehensive threat assessment'
    },
    {
      src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      alt: 'Coastal erosion monitoring',
      title: 'Erosion Tracking',
      description: 'Monitor and predict coastal erosion patterns to protect infrastructure'
    }
  ];

  // Auto-rotate images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % coastalImages?.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [coastalImages?.length]);

  const currentImage = coastalImages?.[currentImageIndex];

  const handleImageNavigation = (direction) => {
    if (direction === 'prev') {
      setCurrentImageIndex((prev) => 
        prev === 0 ? coastalImages?.length - 1 : prev - 1
      );
    } else {
      setCurrentImageIndex((prev) => (prev + 1) % coastalImages?.length);
    }
  };

  return (
    <div className="relative h-full bg-gradient-to-br from-primary/10 to-secondary/10 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={currentImage?.src}
          alt={currentImage?.alt}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/60"></div>
      </div>
      {/* Content Overlay */}
      <div className="relative z-10 h-full flex flex-col justify-between p-8 text-white">
        {/* Top Section - System Benefits */}
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-heading font-bold">
              {currentImage?.title}
            </h2>
            <p className="text-lg opacity-90">
              {currentImage?.description}
            </p>
          </div>

          {/* Key Features */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <Icon name="Activity" size={16} />
              </div>
              <span className="text-sm">Real-time threat detection and alerts</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <Icon name="Map" size={16} />
              </div>
              <span className="text-sm">Interactive mapping and visualization</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <Icon name="Users" size={16} />
              </div>
              <span className="text-sm">Multi-stakeholder collaboration platform</span>
            </div>
          </div>
        </div>

        {/* Bottom Section - Navigation and Trust Signals */}
        <div className="space-y-6">
          {/* Image Navigation */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => handleImageNavigation('prev')}
              className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors duration-200"
              aria-label="Previous image"
            >
              <Icon name="ChevronLeft" size={20} />
            </button>

            {/* Image Indicators */}
            <div className="flex space-x-2">
              {coastalImages?.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-200 ${
                    index === currentImageIndex 
                      ? 'bg-white w-6' :'bg-white/50 hover:bg-white/70'
                  }`}
                  aria-label={`Go to image ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => handleImageNavigation('next')}
              className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors duration-200"
              aria-label="Next image"
            >
              <Icon name="ChevronRight" size={20} />
            </button>
          </div>

          {/* Trust Signals */}
          <div className="space-y-3">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Icon name="Shield" size={16} />
                <span className="text-xs">Government Certified</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Lock" size={16} />
                <span className="text-xs">Secure Access</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={16} />
                <span className="text-xs">24/7 Monitoring</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Globe" size={16} />
                <span className="text-xs">Multi-Language Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoastalImagery;
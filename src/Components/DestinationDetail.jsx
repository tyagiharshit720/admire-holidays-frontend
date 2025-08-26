import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaPhone, FaChevronLeft, FaChevronRight, FaMapMarkerAlt, FaCalendarAlt, FaRupeeSign } from 'react-icons/fa';
import BannerCarousel from './BannerCarousel';
import NavBar from './NavBar';
import Footer from './Footer';
import {getItenaryOFDomesticInternationalPages} from "../api/api"
import {getDestinationDetails} from '../api/api'
import img1 from '../../src/img2.png';
import PackageSlider from './PackageSlider';

const DestinationDetail = () => {
  const { slug } = useParams();
  
  const navigate = useNavigate();
  const [destination, setDestination] = useState(null);
  const [packages, setPackages]=useState([])
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);
  const [isAnimating, setIsAnimating] = useState(false);
  const [loading, setLoading]=useState(true)
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Sample data with more destinations and images

   console.log(slug)
   useEffect(() => {
    const fetchDomesticData = async () => {
      try {
        setLoading(true);
        const response = await getDestinationDetails(slug);
        console.log("response", response.data);
        setPackages(response.data.data)
        console.log(packages)
  
        
      } catch (error) {
        console.error("Error loading domestic data:", error);
        // setDestinations(internationalDestinations);
      } finally {
        setLoading(false);
      }
    };
  
    fetchDomesticData();
  }, [slug]);
  


//   useEffect(() => {
//   const found = destinations.find(dest => dest.slug === slug);
//   if (!found) {
//     navigate('/');
//     return;
//   }
//   setDestination(found);
// }, [slug, navigate]);

// useEffect(() => {
//   const handleResize = () => {
//     if (window.innerWidth < 640) {
//       setVisibleCards(1);
//     } else if (window.innerWidth < 1024) {
//       setVisibleCards(2);
//     } else {
//       setVisibleCards(3);
//     }
//   };

//   handleResize();
//   window.addEventListener('resize', handleResize);
//   return () => window.removeEventListener('resize', handleResize);
// }, []);

// const nextSlide = () => {
//   if (isAnimating) return;
//   setIsAnimating(true);
//   setCurrentIndex(prev => {
//     const nextIndex = prev + visibleCards;
//     return nextIndex >= (destination?.packages?.length || 0) ? 0 : nextIndex;
//   });
//   setTimeout(() => setIsAnimating(false), 500);
// };

// const prevSlide = () => {
//   if (isAnimating) return;
//   setIsAnimating(true);
//   setCurrentIndex(prev => {
//     const prevIndex = prev - visibleCards;
//     const total = destination?.packages?.length || 0;
//     return prevIndex < 0 ? Math.max(0, total - visibleCards) : prevIndex;
//   });
//   setTimeout(() => setIsAnimating(false), 500);
// };

// const getVisiblePackages = () => {
//   if (!destination?.packages) return [];
//   const totalPackages = destination.packages.length;
//   const endIndex = currentIndex + visibleCards;
  
//   // If we don't need to wrap around
//   if (endIndex <= totalPackages) {
//     return destination.packages.slice(currentIndex, endIndex);
//   }
  
//   // If we need to wrap around, only show remaining packages
//   return destination.packages.slice(currentIndex, totalPackages);
// };

// if (!destination) return <div className="text-center py-20">Loading destination...</div>;

return (
  <div className="bg-gray-50">
    <NavBar />
    
    <section className="pt-28 pb-12">
      <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
        {/* Destination Header */}
        <div className="text-center mb-12">
          {/* <h1 className="text-[#261F43] md:text-5xl text-3xl font-bold mb-4">{destination.name}</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">{destination.description}</p> */}
        </div>

        {/* Image Gallery */}
        {/* <div className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-3 h-96 rounded-xl overflow-hidden">
              <img 
                src={destination.images[activeImageIndex]} 
                alt={destination.name}
                className="w-full h-full object-cover transition-all duration-300"
              />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-1 gap-4">
              {destination.images.slice(0, 4).map((image, index) => (
                <div 
                  key={index} 
                  className={`h-44 rounded-lg overflow-hidden cursor-pointer transition-all ${activeImageIndex === index ? 'ring-4 ring-[#E69233]' : ''}`}
                  onClick={() => setActiveImageIndex(index)}
                >
                  <img 
                    src={image} 
                    alt={`${destination.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div> */}

        {/* Packages Section */}
        {/* <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Available Packages</h2>
          
          <div className="relative overflow-hidden">
            <button 
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white p-3 rounded-full shadow-lg hover:bg-gray-100 transition ml-2"
              aria-label="Previous slide"
            >
              <FaChevronLeft className="text-[#E69233] text-xl" />
            </button>
            
            <div className={`transition-all duration-500 ease-in-out ${isAnimating ? 'opacity-70' : 'opacity-100'}`}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {getVisiblePackages().map((pkg) => (
                  <div 
                    key={pkg.id}
                    className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition duration-300 h-full flex flex-col border border-gray-200 cursor-pointer"
                    onClick={() => navigate(`/destinations/${slug}/packages/${pkg.id}`)}
                  >
                    <div className="w-full h-64 overflow-hidden relative">
                      <img 
                        alt={pkg.name} 
                        loading="lazy"
                        className="object-cover w-full h-full transition-all duration-500 hover:scale-105"
                        src={destination.mainImage}
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                        <h3 className="text-xl font-bold text-white">{pkg.name}</h3>
                      </div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center mb-3">
                        <FaCalendarAlt className="text-[#E69233] mr-2" />
                        <span>{pkg.duration}</span>
                      </div>
                      <div className="flex items-center mb-4">
                        <FaRupeeSign className="text-[#E69233] mr-2" />
                        <span className="font-bold">{pkg.price}</span>
                      </div>
                      <div className="mb-4">
                        <h4 className="font-semibold mb-2">Highlights:</h4>
                        <ul className="space-y-1">
                          {pkg.highlights.map((item, i) => (
                            <li key={i} className="flex items-start">
                              <span className="text-[#E69233] mr-2">•</span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <p className="text-gray-600 mb-4">{pkg.description}</p>
                      <div className="mt-auto flex gap-4 items-center">
                        <button 
                          className="flex-1 px-4 py-3 bg-[#E69233] text-white font-semibold rounded-lg hover:bg-[#d5822b] transition flex items-center justify-center"
                          onClick={(e) => {
                            e.stopPropagation();
                            // Handle enquire now action
                          }}
                        >
                          <FaPhone className="mr-2" /> Enquire Now
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <button 
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white p-3 rounded-full shadow-lg hover:bg-gray-100 transition mr-2"
              aria-label="Next slide"
            >
              <FaChevronRight className="text-[#E69233] text-xl" />
            </button>
          </div> */}
        {/* </div> */}
        <PackageSlider
        title={`${packages.title}`}
        description="Curated packages designed to suit every traveler's needs"
        packages={packages}
        />


        {/* Destination Highlights */}
        {/* <div className="mb-16 bg-white rounded-xl p-8 shadow-md">
          <h2 className="text-3xl font-bold mb-6">Why Visit {destination.name}?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-3 text-[#E69233]">Cultural Experiences</h3>
              <p className="text-gray-600">
                Immerse yourself in the rich cultural heritage with traditional performances, 
                local festivals, and authentic cuisine that will leave you mesmerized.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3 text-[#E69233]">Natural Beauty</h3>
              <p className="text-gray-600">
                From pristine beaches to lush mountains, experience nature at its finest with 
                breathtaking landscapes and diverse wildlife.
              </p>
            </div>
          </div>
        </div> */}
      </div>
    </section>

    <BannerCarousel />
    <Footer />
  </div>
);
};

export default DestinationDetail;
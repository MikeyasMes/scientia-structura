import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Microscope, Binary, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center text-white overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105"
          style={{ backgroundImage: `url('https://storage.googleapis.com/dala-prod-public-storage/generated-images/8eb95e20-339e-47eb-a26a-ea18168453d4/computational-science-hero-ba0acb77-1771658303117.webp')` }}
        >
          <div className="absolute inset-0 bg-black/60" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            Natural and Computational Science
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-200 mb-8"
          >
            Advancing the frontiers of knowledge through innovation, research, and excellence in system structure management.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white gap-2">
              Explore Programs <ArrowRight size={20} />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Highlights */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="border-none shadow-xl bg-white/50 backdrop-blur">
            <CardContent className="pt-8 text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Microscope className="text-blue-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Research Excellence</h3>
              <p className="text-gray-600">State-of-the-art laboratories and facilities for cutting-edge scientific research.</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl bg-white/50 backdrop-blur">
            <CardContent className="pt-8 text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Binary className="text-green-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Computational Power</h3>
              <p className="text-gray-600">Advanced computing resources for modeling complex systems and data analysis.</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl bg-white/50 backdrop-blur">
            <CardContent className="pt-8 text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <GraduationCap className="text-purple-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Global Education</h3>
              <p className="text-gray-600">Diverse academic programs designed to prepare students for the future of science.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* News & Updates */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold">Latest Announcements</h2>
            <p className="text-gray-500">Stay updated with the latest happenings in our college.</p>
          </div>
          <Button variant="outline">View All</Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="relative rounded-2xl overflow-hidden group h-[400px]">
            <img 
              src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/8eb95e20-339e-47eb-a26a-ea18168453d4/science-college-campus-ea0860e3-1771658302482.webp" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
              alt="Campus"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8">
              <span className="text-blue-400 font-semibold mb-2">Academic</span>
              <h4 className="text-2xl font-bold text-white mb-2">New Semester Registration Open</h4>
              <p className="text-gray-300">Registration for the 2024 academic year starts next week. Check your portal.</p>
            </div>
          </div>
          
          <div className="relative rounded-2xl overflow-hidden group h-[400px]">
            <img 
              src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/8eb95e20-339e-47eb-a26a-ea18168453d4/research-excellence-5bfb4594-1771658302868.webp" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
              alt="Research"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8">
              <span className="text-green-400 font-semibold mb-2">Research</span>
              <h4 className="text-2xl font-bold text-white mb-2">Annual Science Symposium</h4>
              <p className="text-gray-300">Present your research at the upcoming College of Natural Science Symposium.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
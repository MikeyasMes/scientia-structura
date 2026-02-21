import React from 'react';
import { Card, CardContent } from '../components/ui/card';

const About: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">About the College</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-lg text-gray-700 mb-6 leading-relaxed">
            The College of Natural and Computational Sciences is a hub of scientific discovery and academic excellence. 
            Established with the vision of becoming a leader in research and education, our college provides a 
            vibrant environment for students and faculty alike.
          </p>
          <p className="text-lg text-gray-700 mb-6 leading-relaxed">
            We offer a wide range of programs across various disciplines, including Mathematics, Physics, 
            Biology, Chemistry, and Computer Science. Our curriculum is designed to challenge students 
            intellectually while providing them with the practical skills needed in today's world.
          </p>
          <div className="grid grid-cols-2 gap-6 mt-8">
            <div className="border-l-4 border-blue-600 pl-4">
              <h4 className="text-3xl font-bold">15+</h4>
              <p className="text-gray-500">Departments</p>
            </div>
            <div className="border-l-4 border-blue-600 pl-4">
              <h4 className="text-3xl font-bold">200+</h4>
              <p className="text-gray-500">Faculty Members</p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl overflow-hidden shadow-2xl">
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/8eb95e20-339e-47eb-a26a-ea18168453d4/science-college-campus-ea0860e3-1771658302482.webp" 
            alt="College Campus"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
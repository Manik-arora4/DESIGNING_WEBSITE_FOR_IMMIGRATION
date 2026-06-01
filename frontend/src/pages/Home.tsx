import React from 'react';
import { Link } from 'react-router-dom';
import { FiCheckCircle, FiClock, FiShield, FiUsers } from 'react-icons/fi';

const Home: React.FC = () => {
  return (
    <div className="bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Immigration Office Management System
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Streamline your visa and immigration applications with our modern platform
          </p>
          <div className="flex justify-center gap-4">
            <Link
              to="/register"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
            >
              Login
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-center mb-12">Our Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: <FiCheckCircle className="text-3xl text-blue-600" />,
              title: 'Easy Applications',
              description: 'Submit visa applications with a simple and intuitive form',
            },
            {
              icon: <FiClock className="text-3xl text-green-600" />,
              title: 'Track Progress',
              description: 'Real-time updates on your application status',
            },
            {
              icon: <FiShield className="text-3xl text-purple-600" />,
              title: 'Secure & Safe',
              description: 'Your data is encrypted and protected with industry standards',
            },
            {
              icon: <FiUsers className="text-3xl text-orange-600" />,
              title: '24/7 Support',
              description: 'Expert support team available round the clock',
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Apply?</h2>
          <p className="text-xl mb-8">Start your immigration journey today</p>
          <Link
            to="/register"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition inline-block"
          >
            Create Account Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;

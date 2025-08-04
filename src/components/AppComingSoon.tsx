'use client';

import React, { useState } from 'react';
import ticket from '@/assets/ticket.svg';
import apppic from '@/assets/app.png';

const AppComingSoon = () => {
  const [email, setEmail] = useState('');

  const handleRegisterClick = async () => {
    if (!email) {
      alert('Please enter a valid email address.');
      return;
    }

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        alert('Thank you for registering!');
        setEmail('');
      } else {
        alert('Failed to register. Please try again later.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred. Please try again later.');
    }
  };

  return (
    <div className="px-5 mx-5 my-6 bg-orangeKullaL rounded-lg min-h-[300px]">
      <div className="flex justify-between items-center gap-3 pb-1 pt-20">
        {/* Left content */}
        <div
          className="flex flex-col justify-center ml-20"
          style={{ width: `calc((100% - 350px) / 2)` }}
        >
          <p className="font-bold text-contentPrimary uppercase mb-4 text-[18px]">
            APP COMING SOON
          </p>
          <h2 className="font-semibold text-contentPrimary mb-4 text-5xl">
            Be the first to try the kulaa app!
          </h2>
          <p className="text-content mb-4 text-2xl">
            Discover the highest rated dishes near you, follow what your friends
            are eating and always order best!
          </p>
          <div className="flex items-center shadow-lg bg-white rounded-full mt-8 h-12">
            <input
              type="text"
              className="rounded-md mr-4 w-full focus:outline-none text-center"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button
              className="bg-purpleKulaa text-white h-full rounded-full px-6 ml-auto"
              onClick={handleRegisterClick}
            >
              Register
            </button>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center w-4 h-[100px] scale-90 transform translate-y-[-30px]">
          <div className="bg-purpleKulaa p-3 rounded-lg flex flex-col items-center shadow-md">
            <img src={ticket} alt="icon" className="mb-2" />
            <p className="text-center text-white text-sm">
              Get paid for contributing!
            </p>
          </div>
        </div>

        <div
          style={{ width: `calc((100% - 100px) / 2)` }}
          className="relative h-[480px]"
        >
          <img
            src={apppic}
            alt="App preview"
            className="-ml-24 scale-[0.6] -mt-96 h-[1280px] min-w-[650px] w-[650px]"
          />
        </div>
      </div>
    </div>
  );
};

export default AppComingSoon; 
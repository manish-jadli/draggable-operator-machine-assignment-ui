import React from 'react';
import { Factory } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header
      className="relative h-64 bg-cover bg-center flex items-center justify-center text-center text-white overflow-hidden rounded-b-xl shadow-lg"
      style={{ backgroundImage: "url('https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')" }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-secondary/80 backdrop-blur-sm"></div>
      <div className="relative z-10 p-4">
        <Factory className="w-16 h-16 mx-auto mb-4 text-white drop-shadow-lg" />
        <h1 className="text-5xl font-bold leading-tight mb-2 drop-shadow-lg">
          Dynamic Workforce Allocation
        </h1>
        <p className="text-lg text-textSecondary max-w-2xl mx-auto drop-shadow-md">
          Seamlessly assign operators to machines and manage your production line with intuitive drag-and-drop.
        </p>
      </div>
    </header>
  );
};

export default Header;

import React from "react";
import Image from "next/image";
const Navbar = () => {
  const myKama = () => {
    window.location.href = "./Hero";
  };
  const myKwarto = () => {
    window.location.href = "./kwarto";
  };
    const myBanyo = () => {
    window.location.href = "./banyo";
  };
  const myKusina = () => {
    window.location.href = "./kusina";
  };

  return (
    <header className="text-gray-600 body-font">
      <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
        <Image 
        src="/yap.png" alt="Logo" width={100} height={100} />
        
        <nav className="md:mr-auto md:ml-4 md:py-1 md:pl-4 md:border-l md:border-gray-400 flex flex-wrap items-center text-base justify-center">
             <button 
            onClick={myKama} 
            className="mr-5 hover:text-gray-900">Kama </button>
            <button 
            onClick={myKwarto} 
            className="mr-5 hover:text-gray-900">Buhay na kwarto </button>
          <button 
            onClick={myBanyo} 
            className="mr-5 hover:text-gray-900">Banyo</button>
          <button 
            onClick={myKusina} 
            className="mr-5 hover:text-gray-900">Kusina aka about </button>
        </nav>

      </div>
    </header>
  );
};

export default Navbar


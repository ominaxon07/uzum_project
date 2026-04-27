import React, { useState } from 'react';
import { DATA } from '../../mock';

const Banner = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className='w-full px-[100px] py-[20px] bg-white min-h-screen'>
      {selectedProduct && (
        <div className='mb-10 p-6 bg-gray-50 rounded-3xl border-2 border-purple-500 flex gap-8 animate-in fade-in zoom-in duration-300'>
         
          <div className='w-1/3'>
            <img 
              src={selectedProduct.url ? selectedProduct.url[0] : ""} 
              className='w-full h-[350px] object-contain rounded-2xl bg-white shadow-sm' 
              alt={selectedProduct.title} 
            />
          </div>

          
          <div className='flex-1 flex flex-col justify-center'>
            <button 
              onClick={() => setSelectedProduct(null)}
              className='text-purple-600 font-bold mb-4 w-fit hover:scale-105 transition'
            >
              ← Orqaga qaytish
            </button>
            <h1 className='text-3xl font-bold mb-2'>{selectedProduct.title}</h1>
            <p className='text-gray-600 mb-4'>{selectedProduct.description}</p>
            <div className='mb-6'>
              <span className='text-4xl font-black text-red-600'>{selectedProduct.price.toLocaleString()} so'm</span>
              <mark className='ml-4 bg-yellow-300 px-2 rounded-md font-bold'>{selectedProduct.model}</mark>
            </div>
            <button className='bg-purple-700 text-white py-3 px-10 rounded-xl font-bold hover:bg-purple-800 transition shadow-lg'>
              Savatga qo'shish
            </button>
          </div>
        </div>
      )}

      <h2 className='text-2xl font-bold mb-6 text-gray-800 border-l-4 border-purple-600 pl-4'>
        Barcha mahsulotlar ({DATA.length})
      </h2>
      
      <div className='grid grid-cols-5 gap-4'>
        {DATA.map(item => (
          <div 
            key={item.id}
            onClick={() => {
              setSelectedProduct(item);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className='border border-red-500 p-3 rounded-3xl cursor-pointer hover:shadow-xl hover:border-purple-500 transition-all duration-300 bg-white group'
          >
          
            <div className='overflow-hidden rounded-2xl bg-gray-50 h-[200px] flex items-center justify-center'>
              <img
                className='w-full h-full object-contain group-hover:scale-110 transition-transform duration-500' 
                src={item.url ? item.url[0] : "https://cdn.pixabay.com/photo/2017/05/11/16/40/emojis-2304720_1280.png"} 
                alt={item.title} 
              />
            </div>
           
            <div className='mt-3 space-y-2'>
              <h3 className='text-sm font-medium text-gray-800 line-clamp-2 h-10 group-hover:text-purple-600'>
                {item.title}
              </h3>
              
              <div className='flex flex-col gap-1'>
                <b className='text-lg font-extrabold text-gray-900'>
                  {item.price.toLocaleString()} so'm
                </b>
                <mark className='w-fit text-[10px] bg-yellow-200 px-1.5 py-0.5 rounded font-bold uppercase'>
                  {item.model}
                </mark>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Banner;
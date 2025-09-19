import React from 'react';

export default function Header({ logo, title, description, email, phone, layout }) {
  const orderClasses = {
    1: ['order-1','order-2','order-3'],
    2: ['order-2','order-1','order-3'],
    3: ['order-2','order-3','order-1']
  };
  const order = orderClasses[layout] || orderClasses[1];

  return (
    <header className="flex justify-around items-center h-[25%] border-b border-[#d1d5db] p-4 bg-[#ffffff] text-black">
      {logo && <img src={logo} alt="Logo" className={`h-16 w-16 object-contain ${order[0]}`} />}
      <div className={`text-center ${order[1]}`}>
        <h1 className="text-2xl font-bold">{title || 'Letter Title'}</h1>
        <p className="text-sm text-[#4b5563] text-center">{description || 'Short description'}</p>
      </div>
      <div className={`text-right text-sm ${order[2]}`}>
        <p>{email || 'email@example.com'}</p>
        <p>{phone || '+91 00000 00000'}</p>
      </div>
    </header>
  );
}

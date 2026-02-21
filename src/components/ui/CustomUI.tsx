import React from 'react';
import { motion } from 'framer-motion';

export const Button = ({ children, onClick, variant = 'primary', className = '', type = 'button' }: any) => {
  const baseStyles = "px-4 py-2 rounded-lg font-bold transition-all duration-200 flex items-center justify-center gap-2 text-sm";
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200",
    secondary: "bg-gray-100 text-gray-700 hover:bg-gray-200",
    danger: "bg-red-500 text-white hover:bg-red-600 shadow-lg shadow-red-200",
    ghost: "hover:bg-gray-100 text-gray-600",
    outline: "border border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300"
  };
  return (
    <button type={type} onClick={onClick} className={`${baseStyles} ${variants[variant as keyof typeof variants]} ${className}`}>
      {children}
    </button>
  );
};

export const Card = ({ children, title, icon: Icon, className = "" }: any) => (
  <div className={`bg-white rounded-2xl border border-gray-100 shadow-sm p-6 overflow-hidden ${className}`}>
    {title && (
      <div className="flex items-center gap-3 mb-6">
        {Icon && (
          <div className="p-2 bg-blue-50 rounded-lg">
            <Icon className="w-5 h-5 text-blue-600" />
          </div>
        )}
        <h3 className="font-black text-gray-800 text-lg tracking-tight">{title}</h3>
      </div>
    )}
    {children}
  </div>
);

export const Input = ({ label, className = "", ...props }: any) => (
  <div className={`space-y-1.5 w-full ${className}`}>
    {label && <label className="text-xs font-black text-gray-500 uppercase tracking-widest ml-1">{label}</label>}
    <input
      {...props}
      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-gray-50/50 text-sm placeholder:text-gray-400"
    />
  </div>
);

export const Modal = ({ isOpen, onClose, title, children }: any) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden"
      >
        <div className="px-8 py-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
          <h3 className="text-xl font-black text-gray-900 tracking-tight">{title}</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>
        <div className="p-8">{children}</div>
      </motion.div>
    </div>
  );
};
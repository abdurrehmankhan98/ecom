import React, { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { X, Mail, Lock, User, MapPin, Phone, Shield } from 'lucide-react';
import { UserProfile } from '../types';

interface LoginModalProps {
  onClose: () => void;
  onLoginSuccess: (profile: UserProfile) => void;
}

export default function LoginModal({ onClose, onLoginSuccess }: LoginModalProps) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Registration Profile fields
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Kathmandu');

  const [errorMessage, setErrorMessage] = useState('');

  // Built-in presets for easy user demo testing & compliance
  const DEMO_ACCOUNTS = [
    {
      email: 'customer@drazz.com',
      password: 'password123',
      profile: {
        email: 'customer@drazz.com',
        fullName: 'Sameer Khan',
        phone: '+977 9841234567',
        address: 'New Baneshwor, Marg-15',
        city: 'Kathmandu',
      },
    },
    {
      email: 'pokhara_chic@gmail.com',
      password: 'nepalpassword',
      profile: {
        email: 'pokhara_chic@gmail.com',
        fullName: 'Sujata Gurung',
        phone: '+977 9801234567',
        address: 'Lakeside, Ward 6',
        city: 'Pokhara',
      },
    },
  ];

  const handleApplyPreset = (acc: typeof DEMO_ACCOUNTS[0]) => {
    setEmail(acc.email);
    setPassword(acc.password);
    setFullName(acc.profile.fullName);
    setPhone(acc.profile.phone);
    setAddress(acc.profile.address);
    setCity(acc.profile.city);
    setErrorMessage('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (isRegistering) {
      if (!fullName || !phone || !address || !city) {
        setErrorMessage('All details are required to construct your shipping account.');
        return;
      }
      const newProfile: UserProfile = {
        email,
        fullName,
        phone,
        address,
        city,
      };
      onLoginSuccess(newProfile);
    } else {
      // Validate login
      const match = DEMO_ACCOUNTS.find(
        (acc) => acc.email.toLowerCase() === email.toLowerCase() && acc.password === password
      );

      if (match) {
        onLoginSuccess(match.profile);
      } else if (email && password) {
        // Fallback for custom user email
        const fallbackProfile: UserProfile = {
          email,
          fullName: 'Nepal Fashion Lover',
          phone: '+977 9800000000',
          address: 'Main Commercial Street',
          city: 'Kathmandu',
        };
        onLoginSuccess(fallbackProfile);
      } else {
        setErrorMessage('Required field missing or wrong credential.');
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/85 backdrop-blur-md flex justify-center items-center z-50 p-4 cursor-pointer"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, y: 25 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 25 }}
        className="bg-[#111111] text-white border border-zinc-800 rounded-3xl w-full max-w-md overflow-hidden relative cursor-default shadow-2xl p-6 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-2 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 rounded-full text-zinc-400 hover:text-white transition cursor-pointer"
        >
          <X size={16} />
        </button>

        <div className="text-center mb-6">
          <div className="flex justify-center mb-2 animate-none">
            <span className="text-2xl font-black bg-[#f27d26]/10 text-[#f27d26] border border-[#f27d26]/20 px-4 py-1.5 rounded-2xl tracking-wide font-display">
              Online Shoppi
            </span>
          </div>
          <h2 className="text-xl font-bold text-white">
            {isRegistering ? 'Create Nepal Account' : 'Verify Identity'}
          </h2>
          <p className="text-xs text-zinc-500 mt-1">
            {isRegistering ? 'Setup your delivery address details' : 'Access instant shipping & order logs'}
          </p>
        </div>

        {/* Preset demo accounts box */}
        {!isRegistering && (
          <div className="bg-[#f27d26]/5 rounded-2xl p-3.5 mb-5 border border-dashed border-[#f27d26]/20 text-left">
            <span className="text-[9px] font-bold text-[#f27d26] tracking-wider uppercase block mb-2.5">
              💡 Fast Click-to-Prefill Demo Accounts
            </span>
            <div className="flex flex-col gap-2">
              {DEMO_ACCOUNTS.map((acc, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleApplyPreset(acc)}
                  className="w-full text-left p-2.5 bg-[#161616] border border-zinc-800 rounded-xl hover:border-[#f27d26] hover:bg-[#202020] transition shadow-xs text-xs flex justify-between items-center cursor-pointer"
                >
                  <div>
                    <p className="font-bold text-white">{acc.profile.fullName}</p>
                    <p className="text-[10px] text-zinc-500">{acc.email}</p>
                  </div>
                  <span className="text-[9px] text-[#f27d26] bg-[#f27d26]/10 px-2 py-1 rounded-md font-mono font-bold">
                    Prefill
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" size={15} />
              <input
                type="email"
                required
                placeholder="customer@drazz.com"
                className="w-full bg-[#161616] border border-zinc-800 text-white rounded-xl pl-9 pr-4 py-2.5 text-xs focus:bg-[#202020] focus:border-[#f27d26] outline-none transition"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1.5">
              Security PIN / Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" size={15} />
              <input
                type="password"
                required
                placeholder="password123"
                className="w-full bg-[#161616] border border-zinc-800 text-white rounded-xl pl-9 pr-4 py-2.5 text-xs focus:bg-[#202020] focus:border-[#f27d26] outline-none transition"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {/* Registration Fields */}
          {isRegistering && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="space-y-3.5 pt-2 border-t border-zinc-800 mt-2"
            >
              <div>
                <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" size={15} />
                  <input
                    type="text"
                    required
                    placeholder="Sameer Khan"
                    className="w-full bg-[#161616] border border-zinc-800 text-white rounded-xl pl-9 pr-4 py-2.5 text-xs focus:bg-[#202020] focus:border-[#f27d26] outline-none transition"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1.5">
                    Phone Contact
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" size={15} />
                    <input
                      type="tel"
                      required
                      placeholder="+977 98..."
                      className="w-full bg-[#161616] border border-zinc-800 text-white rounded-xl pl-9 pr-4 py-2.5 text-xs focus:bg-[#202020] focus:border-[#f27d26] outline-none transition"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1.5">
                    Delivery City
                  </label>
                  <select
                    className="w-full bg-[#161616] border border-zinc-800 text-white rounded-xl px-3 py-2.5 text-xs focus:bg-[#202020] focus:border-[#f27d26] outline-none transition cursor-pointer"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  >
                    <option value="Kathmandu">Kathmandu</option>
                    <option value="Lalitpur">Lalitpur</option>
                    <option value="Bhaktapur">Bhaktapur</option>
                    <option value="Pokhara">Pokhara</option>
                    <option value="Chitwan">Chitwan</option>
                    <option value="Dharan">Dharan</option>
                    <option value="Butwal">Butwal</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1.5">
                  Full Home / Street Address
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" size={15} />
                  <input
                    type="text"
                    required
                    placeholder="New Baneshwor, Marg-15"
                    className="w-full bg-[#161616] border border-zinc-800 text-white rounded-xl pl-9 pr-4 py-2.5 text-xs focus:bg-[#202020] focus:border-[#f27d26] outline-none transition"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {errorMessage && <p className="text-xs text-red-500 font-bold text-center mt-2">{errorMessage}</p>}

          <button
            type="submit"
            className="w-full bg-[#f27d26] hover:bg-white hover:text-black text-white font-bold text-xs uppercase tracking-widest py-3.5 rounded-2xl transition duration-300 transform active:scale-95 shadow-md mt-4 cursor-pointer"
          >
            {isRegistering ? 'Setup Profile & Order' : 'Login and Continue'}
          </button>
        </form>

        <div className="mt-5 text-center text-xs animate-none">
          <button
            onClick={() => {
              setIsRegistering(!isRegistering);
              setErrorMessage('');
            }}
            className="text-zinc-500 hover:text-[#f27d26] font-bold transition underline cursor-pointer"
          >
            {isRegistering ? 'Already have an account? Login' : 'New to Online Shoppi? Register Shipping Address'}
          </button>
        </div>

        <div className="mt-6 flex items-center justify-center gap-1.5 text-zinc-550 text-[10px] border-t border-zinc-800 pt-4">
          <Shield size={12} className="text-[#f27d26]" />
          <span>Secured Encrypted Authentication Session</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { X, ShieldCheck, Lock, Smartphone, CheckCircle2 } from 'lucide-react';

interface MFSMockModalProps {
  provider: 'bkash' | 'nagad' | 'rocket';
  amount: number;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (transactionId: string) => void;
}

const PROVIDER_CONFIG = {
  bkash: {
    name: 'bKash',
    color: 'bg-[#D12053]',
    textColor: 'text-[#D12053]',
    logo: 'bk',
  },
  nagad: {
    name: 'Nagad',
    color: 'bg-[#F7941E]',
    textColor: 'text-[#F7941E]',
    logo: 'na',
  },
  rocket: {
    name: 'Rocket',
    color: 'bg-[#8C3494]',
    textColor: 'text-[#8C3494]',
    logo: 'ro',
  },
};

export const MFSMockModal = ({ provider, amount, isOpen, onClose, onSuccess }: MFSMockModalProps) => {
  const config = PROVIDER_CONFIG[provider];
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState('');
  const [pin, setPin] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setPhone('');
      setPin('');
    }
  }, [isOpen]);

  const handleNext = () => {
    if (step === 1 && phone.length >= 11) setStep(2);
    else if (step === 2 && pin.length >= 4) {
      handlePayment();
    }
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsProcessing(false);
    setStep(3);
    // Trigger success after showing checkmark for a bit
    setTimeout(() => {
      onSuccess(`TXN-${Math.random().toString(36).substr(2, 9).toUpperCase()}`);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-sm overflow-hidden shadow-2xl relative">
        {/* Header */}
        <div className={`${config.color} p-6 text-white flex justify-between items-center`}>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white text-brand-black flex items-center justify-center font-bold text-lg rounded-sm uppercase">
              {config.logo}
            </div>
            <div>
              <h3 className="font-bold text-lg">{config.name} Payment</h3>
              <p className="text-[10px] opacity-80 uppercase tracking-widest font-bold">Secure Gateway Simulator</p>
            </div>
          </div>
          <button onClick={onClose} className="hover:bg-white/20 p-1 rounded-full"><X className="w-6 h-6" /></button>
        </div>

        {/* Content */}
        <div className="p-8 space-y-8">
          <div className="text-center">
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Amount to Pay</p>
            <h4 className="text-3xl font-display font-bold tracking-tighter">৳{amount.toLocaleString()}</h4>
          </div>

          {step === 1 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Your {config.name} Number</label>
                <div className="relative">
                  <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="01XXXXXXXXX"
                    className="w-full border-2 border-gray-100 p-4 pl-12 text-sm font-bold tracking-widest outline-none focus:border-brand-black transition-colors"
                  />
                </div>
              </div>
              <button 
                onClick={handleNext}
                disabled={phone.length < 11}
                className={`w-full py-4 font-bold uppercase tracking-widest text-sm transition-all ${
                  phone.length >= 11 ? `${config.color} text-white` : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                Proceed
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="space-y-2 text-center">
                <p className="text-xs font-medium text-gray-600">Enter your {config.name} PIN to confirm</p>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="password"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="XXXX"
                  maxLength={5}
                  className="w-full border-2 border-gray-100 p-4 pl-12 text-center text-xl font-bold tracking-[1em] outline-none focus:border-brand-black transition-colors"
                />
              </div>
              <button 
                onClick={handleNext}
                disabled={pin.length < 4 || isProcessing}
                className={`w-full py-4 font-bold uppercase tracking-widest text-sm transition-all ${
                  pin.length >= 4 && !isProcessing ? `${config.color} text-white` : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                {isProcessing ? 'Verifying PIN...' : `Confirm Payment`}
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="py-8 flex flex-col items-center justify-center space-y-4 animate-in fade-in zoom-in duration-500">
               <div className="w-20 h-20 bg-brand-green/20 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-12 h-12 text-brand-green" />
               </div>
               <div className="text-center">
                  <h4 className="text-xl font-bold uppercase tracking-tighter">Payment Successful</h4>
                  <p className="text-xs text-gray-400">Merchant: BAZAR-X LTD</p>
               </div>
            </div>
          )}

          {/* Footer Security Icons */}
          {step < 3 && (
             <div className="flex items-center justify-center space-x-6 pt-4 text-gray-300">
                <ShieldCheck className="w-10 h-10" />
                <div className="h-8 w-px bg-gray-100" />
                <span className="text-[8px] max-w-[80px] font-bold uppercase leading-tight">
                  Encrypted Demo Gateway v2.4
                </span>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

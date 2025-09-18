'use client';
import React, { useEffect, useRef } from 'react';

export default function PaymentComponent() {

  const buttonRef = useRef<HTMLDivElement>(null);
  const buttonInstance = useRef<any>(null);
  const API_KEY = process.env.NEXT_PUBLIC_KIRAPAY_API_KEY || "";

  const loadKiraPaySDK = () => {
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/kirapay-merchant-sdk';
    script.onload = () => {
      const { ButtonDynamicPrice } = (window as any).kirapay;
      console.log("ButtonDynamicPrice", ButtonDynamicPrice);
      if(buttonRef.current) {
        buttonInstance.current = new ButtonDynamicPrice({
          price: 1,
          apiKey: API_KEY,
          title: "Pay with kira pay",
        });
        buttonRef.current.appendChild(buttonInstance.current.render());
      }

      console.log("Button created successfully!");
    };
    
    script.onerror = () => {
      console.error("Failed to load KiraPay SDK");
    };
    
    document.head.appendChild(script);
    return script;
  };


  useEffect(() => {
    const script = loadKiraPaySDK();

    return () => {
      if (buttonInstance.current) {
        buttonInstance.current.destroy();
      }
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center" ref={buttonRef}></div>
      </div>
  );
}

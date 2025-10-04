'use client';
import React, { useState, useEffect, useRef } from 'react';
import { ButtonDynamicPrice } from 'kirapay-merchant-sdk/dist/kirapay-merchant-sdk.esm.js';

interface PaymentButton {
  id: string;
  title: string;
  price: number;
  buttonInstance: any;
}

export default function PaymentComponent() {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [paymentButtons, setPaymentButtons] = useState<PaymentButton[]>([]);
  const [apiKey, setApiKey] = useState(process.env.NEXT_PUBLIC_KIRAPAY_API_KEY || '');

  const createPaymentButton = () => {
    if (!title.trim() || !price || Number(price) <= 0) {
      alert('Please enter a valid title and price');
      return;
    }

    if (!apiKey.trim()) {
      alert('Please set your KiraPay API key in the .env.local file');
      return;
    }

    const buttonInstance = new ButtonDynamicPrice({
      price: Number(price),
      apiKey: apiKey,
      title: `Pay $${price} - ${title}`,
      style: {
        backgroundColor: '#10b981',
        color: 'white',
        padding: '12px 24px',
        borderRadius: '8px',
        fontSize: '16px',
        fontWeight: '600',
        cursor: 'pointer',
        border: 'none',
        transition: 'all 0.2s ease'
      }
    });

    const newButton: PaymentButton = {
      id: Date.now().toString(),
      title: title,
      price: Number(price),
      buttonInstance: buttonInstance
    };

    setPaymentButtons([...paymentButtons, newButton]);
    setTitle('');
    setPrice('');
  };

  const removeButton = (id: string) => {
    const button = paymentButtons.find(b => b.id === id);
    if (button?.buttonInstance) {
      button.buttonInstance.destroy();
    }
    setPaymentButtons(paymentButtons.filter(b => b.id !== id));
  };

  useEffect(() => {
    return () => {
      paymentButtons.forEach(button => {
        if (button.buttonInstance) {
          button.buttonInstance.destroy();
        }
      });
    };
  }, []);

  const ButtonRenderer = ({ button }: { button: PaymentButton }) => {
    const buttonRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      if (buttonRef.current && button.buttonInstance) {
        buttonRef.current.innerHTML = '';
        buttonRef.current.appendChild(button.buttonInstance.render());
      }
    }, [button.buttonInstance]);

    return <div ref={buttonRef}></div>;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            KiraPay Next.js Starter
          </h1>
          <p className="text-gray-600 text-lg">
            Create and manage payment buttons with KiraPay SDK
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Create Payment Button Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Create Payment Button
            </h2>

            <div className="space-y-6">
              {/* API Key Display */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  API Key Status
                </label>
                <div className={`px-4 py-3 rounded-lg ${apiKey ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
                  <p className={`text-sm ${apiKey ? 'text-green-700' : 'text-red-700'}`}>
                    {apiKey ? '✓ API Key Configured' : '✗ API Key Missing - Add to .env.local'}
                  </p>
                </div>
              </div>

              {/* Title Input */}
              <div>
                <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-2">
                  Payment Title
                </label>
                <input
                  id="title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Premium Subscription"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                />
              </div>

              {/* Price Input */}
              <div>
                <label htmlFor="price" className="block text-sm font-semibold text-gray-700 mb-2">
                  Price (USD)
                </label>
                <input
                  id="price"
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="e.g., 99.99"
                  min="0"
                  step="0.01"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                />
              </div>

              {/* Create Button */}
              <button
                onClick={createPaymentButton}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
              >
                Create Payment Button
              </button>
            </div>
          </div>

          {/* Payment Buttons List */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Payment Buttons ({paymentButtons.length})
            </h2>

            {paymentButtons.length === 0 ? (
              <div className="text-center py-12">
                <svg
                  className="mx-auto h-12 w-12 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                  />
                </svg>
                <p className="mt-4 text-gray-500">No payment buttons created yet</p>
                <p className="text-sm text-gray-400 mt-1">Create your first button to get started</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[500px] overflow-y-auto">
                {paymentButtons.map((button) => (
                  <div
                    key={button.id}
                    className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition bg-gradient-to-br from-white to-gray-50"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{button.title}</h3>
                        <p className="text-2xl font-bold text-blue-600 mt-1">
                          ${button.price.toFixed(2)}
                        </p>
                      </div>
                      <button
                        onClick={() => removeButton(button.id)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition"
                        title="Remove button"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>
                    <div className="mt-3">
                      <ButtonRenderer button={button} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Info Footer */}
        <div className="mt-8 bg-white rounded-2xl shadow-xl p-6">
          <div className="flex items-start space-x-3">
            <svg
              className="w-6 h-6 text-blue-500 flex-shrink-0 mt-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Getting Started</h3>
              <p className="text-sm text-gray-600">
                1. Add your KiraPay API key to <code className="bg-gray-100 px-2 py-1 rounded text-xs">NEXT_PUBLIC_KIRAPAY_API_KEY</code> in <code className="bg-gray-100 px-2 py-1 rounded text-xs">.env.local</code>
                <br />
                2. Enter a title and price for your payment button
                <br />
                3. Click "Create Payment Button" to generate a new payment button
                <br />
                4. Click the payment button to test the checkout flow
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

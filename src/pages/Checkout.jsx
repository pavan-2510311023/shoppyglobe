// src/pages/Checkout.jsx
import React, { useState } from "react";

export default function Checkout() {
  const [step, setStep] = useState(1);

  const steps = ["Shipping", "Payment", "Review"];

  return (
    <div className="container mx-auto max-w-2xl p-6">
      {/* Steps Indicator */}
      <div className="flex justify-between mb-8">
        {steps.map((label, index) => {
          const isActive = step === index + 1;
          const isCompleted = step > index + 1;

          return (
            <div
              key={index}
              className="flex-1 flex flex-col items-center relative"
            >
              <div
                className={`w-10 h-10 flex items-center justify-center rounded-full border-2 ${
                  isActive
                    ? "border-blue-600 bg-blue-600 text-white"
                    : isCompleted
                    ? "border-green-600 bg-green-600 text-white"
                    : "border-gray-400 text-gray-500"
                }`}
              >
                {isCompleted ? "✓" : index + 1}
              </div>
              <span
                className={`mt-2 text-sm ${
                  isActive ? "font-semibold text-blue-600" : "text-gray-600"
                }`}
              >
                {label}
              </span>
              {index < steps.length - 1 && (
                <div className="absolute top-5 left-full w-full h-0.5 bg-gray-300"></div>
              )}
            </div>
          );
        })}
      </div>

      {/* Step Content */}
      <div className="border p-6 rounded-xl shadow bg-white">
        {step === 1 && (
          <div>
            <h2 className="text-xl font-bold mb-4">Shipping Information</h2>
            <input
              type="text"
              placeholder="Full Name"
              className="w-full border p-2 rounded mb-3"
            />
            <input
              type="text"
              placeholder="Address"
              className="w-full border p-2 rounded mb-3"
            />
            <input
              type="text"
              placeholder="City"
              className="w-full border p-2 rounded mb-3"
            />
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-xl font-bold mb-4">Payment Details</h2>
            <input
              type="text"
              placeholder="Card Number"
              className="w-full border p-2 rounded mb-3"
            />
            <input
              type="text"
              placeholder="Expiry Date"
              className="w-full border p-2 rounded mb-3"
            />
            <input
              type="text"
              placeholder="CVV"
              className="w-full border p-2 rounded mb-3"
            />
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-xl font-bold mb-4">Review Order</h2>
            <p className="mb-2">Name: John Doe</p>
            <p className="mb-2">Address: 123 Street, City</p>
            <p className="mb-2">Payment: **** **** **** 1234</p>
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-6">
        <button
          onClick={() => setStep(step - 1)}
          disabled={step === 1}
          className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400 disabled:opacity-50"
        >
          Back
        </button>
        {step < steps.length ? (
          <button
            onClick={() => setStep(step + 1)}
            className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
          >
            Next
          </button>
        ) : (
          <button className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700">
            Place Order
          </button>
        )}
      </div>
    </div>
  );
}

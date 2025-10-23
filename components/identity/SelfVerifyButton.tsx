"use client";

import { useState, useEffect } from "react";
import { SelfQRcodeWrapper, SelfAppBuilder, type SelfApp } from "@selfxyz/qrcode";
import { ethers } from "ethers";

export default function SelfVerifyButton() {
  const [selfApp, setSelfApp] = useState<SelfApp | null>(null);
  const [userId] = useState<string>(ethers.ZeroAddress);
  const [showQR, setShowQR] = useState(false);

  useEffect(() => {
    if (showQR) {
      try {
        const app = new SelfAppBuilder({
          version: 2,
          appName: "zkNomads",
          scope: "zknomads",
          endpoint: process.env.NEXT_PUBLIC_VERCEL_URL 
            ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}/api/verify`
            : "http://localhost:3000/api/verify",
          logoBase64: "https://i.postimg.cc/mrmVf9hm/self.png",
          userId: userId,
          endpointType: "https",
          userIdType: "hex",
          userDefinedData: "Join zkNomads as verified human",
          disclosures: { human: true },
        }).build();
        setSelfApp(app);
      } catch (error) {
        console.error("Failed to initialize Self app:", error);
      }
    }
  }, [showQR, userId]);

  const handleSuccess = () => {
    console.log("✅ Identity verified!");
    alert("Identity verified successfully!");
  };
  
  const handleError = () => {
    console.error("❌ Verification failed");
    alert("Verification failed. Please try again.");
  };

  if (!showQR) {
    return (
      <button
        onClick={() => setShowQR(true)}
        className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
      >
        🛡️ Verify Identity Privately
      </button>
    );
  }

  return (
    <div className="mt-6 p-4 bg-white rounded-lg shadow-lg">
      {selfApp ? (
        <>
          <p className="text-sm text-gray-600 mb-4">Scan with Self Protocol app:</p>
          <SelfQRcodeWrapper selfApp={selfApp} onSuccess={handleSuccess} onError={handleError} />
        </>
      ) : (
        <div className="text-gray-500">Loading verification...</div>
      )}
    </div>
  );
}

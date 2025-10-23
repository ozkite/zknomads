"use client";

import { useState, useEffect } from "react";
import { SelfQRcodeWrapper, SelfAppBuilder } from "@selfxyz/qrcode";
import type { SelfApp } from "@selfxyz/qrcode";
import { ethers } from "ethers";

export default function SelfVerifyButton() {
  const [selfApp, setSelfApp] = useState<SelfApp | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const app = new SelfAppBuilder({
        version: 2,
        appName: "zkNomads",
        scope: "zknomads",
        endpoint: "https://overdeep-valeria-figurally.ngrok-free.dev/api/verify",
        logoBase64: "https://i.postimg.cc/mrmVf9hm/self.png",
        userId: ethers.ZeroAddress,
        endpointType: "https",
        userIdType: "hex",
        userDefinedData: "Join zkNomads as verified human",
        disclosures: { human: true },
      }).build();
      
      console.log("✅ Self app initialized:", app);
      setSelfApp(app);
    } catch (error) {
      console.error("❌ Failed to initialize Self app:", error);
      setError(error instanceof Error ? error.message : "Unknown error");
    }
  }, []);

  const handleSuccess = () => {
    console.log("✅ Identity verified!");
    alert("🎉 Identity verified successfully!");
  };
  
  const handleError = (err: any) => {
    console.error("❌ Verification failed:", err);
    alert("❌ Verification failed. Please try again.");
  };

  if (error) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
        <p className="text-red-800">Error: {error}</p>
      </div>
    );
  }

  if (!selfApp) {
    return (
      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-blue-800">Loading verification QR code...</p>
      </div>
    );
  }

  return (
    <div className="p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-xl font-semibold mb-4">Scan with Self Protocol App</h2>
      <div className="flex justify-center">
        <SelfQRcodeWrapper
          selfApp={selfApp}
          onSuccess={handleSuccess}
          onError={handleError}
        />
      </div>
      <p className="mt-4 text-sm text-gray-600 text-center">
        Download Self Protocol app from App Store or Google Play
      </p>
    </div>
  );
}

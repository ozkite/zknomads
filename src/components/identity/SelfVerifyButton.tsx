"use client";

import { useState, useEffect } from "react";
import { SelfQRcodeWrapper, SelfAppBuilder, type SelfApp } from "@selfxyz/qrcode";
import { ethers } from "ethers";

export default function SelfVerifyButton() {
  const [selfApp, setSelfApp] = useState<SelfApp | null>(null);
  const [userId] = useState<string>(ethers.ZeroAddress);

  useEffect(() => {
    try {
      const app = new SelfAppBuilder({
        version: 2,
        appName: "zkNomads",
        scope: "zknomads",
        endpoint: "http://localhost:3000/api/verify",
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
  }, [userId]);

  const handleSuccess = () => console.log("✅ Identity verified!");
  const handleError = () => console.error("❌ Verification failed");

  return (
    <div className="mt-6">
      {selfApp ? (
        <SelfQRcodeWrapper selfApp={selfApp} onSuccess={handleSuccess} onError={handleError} />
      ) : (
        <div className="text-gray-500">Loading verification...</div>
      )}
    </div>
  );
}

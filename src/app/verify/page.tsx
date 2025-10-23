import SelfVerifyButton from "@/components/identity/SelfVerifyButton";

export default function VerifyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-4">
      <div className="max-w-2xl mx-auto pt-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🛡️ Verify Your Identity Privately
          </h1>
          <p className="text-lg text-gray-600">
            Complete your identity verification with Self Protocol to unlock access to verified hosts and exclusive stays
          </p>
        </div>
        
        <SelfVerifyButton />
        
        <div className="mt-12 pt-8 border-t border-gray-200 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Built with trusted partners
          </h2>
          <p className="text-gray-600">
            Powered by leading Web3 infrastructure and identity protocols
          </p>
        </div>
      </div>
    </div>
  );
}

import SelfVerifyButton from "@/components/identity/SelfVerifyButton";

export default function VerifyPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-50">
      <div className="max-w-md w-full text-center">
        <h1 className="text-2xl font-bold text-gray-900">🛡️ Verify Your Identity</h1>
        <p className="mt-2 text-gray-600">
          Prove you're a real human using zero-knowledge, privacy-preserving verification.
        </p>
        <SelfVerifyButton />
      </div>
    </div>
  );
}

import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "zkNomads | Build Different on Celo",
  description: "Celo is an Ethereum L2, scaling real-world solutions & leading a thriving new digital economy for all.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}

# zkNomads 🏠🔐

**The Privacy-First Accommodation Platform for Web3 Travelers**

<div align="center">

[![Built on Celo](https://img.shields.io/badge/Built%20on-Celo-35D07F?style=flat-square)](https://celo.org)
[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square)](https://nextjs.org)
[![ZK Privacy](https://img.shields.io/badge/ZK-Privacy-blueviolet?style=flat-square)](https://zkp.science/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square)](https://www.typescriptlang.org/)

[🔗 Karma Gap](https://gap.karmahq.xyz/project/zknomads) • [🚀 Celo Proof of Shipping](https://celo.org) • [🌐 zknomads.com](https://zknomads.com)

</div>

---

## 🌍 What is zkNomads?

**zkNomads is the Airbnb for Web3 natives, DGens, and privacy-conscious travelers.**

Book accommodations anonymously using stablecoins and zero-knowledge proofs. No surveillance, no data harvesting, no 15%+ platform fees. Just secure, private, peer-to-peer stays with crypto payments and multi-signature escrow protection.

### 💡 The Vision

Traditional accommodation platforms:
- ❌ Take 15-20% from hosts
- ❌ Charge 10-15% guest fees
- ❌ Collect and monetize your personal data
- ❌ Require unnecessary identity verification
- ❌ Control your payment flow
- ❌ Can ban you without recourse

**zkNomads offers:**
- ✅ **3-5% platform fees** (vs 15-20%)
- ✅ **Zero-knowledge identity** – prove you're trustworthy without revealing who you are
- ✅ **Crypto payments** – stablecoins for instant, global transactions
- ✅ **Multi-sig escrow** – secure payments protected by Safe Global
- ✅ **Anonymous bookings** – optional privacy for sensitive situations
- ✅ **Decentralized** – no single point of control or censorship

---

## ✨ Core Features

- **🔐 ZK Identity** – Prove reputation without exposing identity
- **💰 Stablecoin Payments** – Book with cUSD, cEUR, USDC on Celo
- **🛡️ Safe Global Escrow** – Funds locked until check-out
- **👻 Anonymous Bookings** – Full privacy option
- **🏠 P2P Direct** – No intermediaries, no markups
- **📱 Web2 & Web3 Access** – Email login or wallet connect (ThirdWeb)
- **⚡ Instant Settlement** – Auto-release after stay
- **🌐 Global Reach** – Accept guests from anywhere
- **📊 Reputation NFTs** – On-chain trust, soulbound
- **🔍 Flexible KYC** – Choose privacy level (anonymous → verified)

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS + Shadcn/ui
- **Web3**: ThirdWeb SDK, Wagmi, Viem
- **Deployment**: Vercel

### Backend
- **API**: Next.js API Routes
- **Database**: PostgreSQL (encrypted)
- **Storage**: IPFS (property images, encrypted metadata)
- **Caching**: Redis

### Blockchain & Privacy
- **Network**: Celo (Mainnet & Alfajores Testnet)
- **Privacy Layer**: Zero-Knowledge Proofs (zk-SNARKs via Circom/snarkjs)
- **Smart Contracts**: Solidity ^0.8.20
- **Escrow**: Safe Global Smart Accounts
- **Identity**: Self Protocol (KYC/anonymous verification)

### Key Integrations
- **Celo**: Gas-efficient, mobile-first L2
- **Safe Global**: Multi-sig escrow for bookings
- **ThirdWeb**: Wallet onboarding & session management
- **Self Protocol**: Privacy-preserving identity
- **IPFS**: Decentralized property data
- **Chainlink** (future): Price feeds for multi-currency support

---

## 🚀 Quick Start (Dev)

### Prerequisites
```bash
Node.js >= 18.x
npm >= 9.x (or pnpm)
Git
```

### Installation
```bash
# Clone the repository
git clone https://github.com/ozkite/zknomads.git
cd zknomads

# Install dependencies
npm install

# Set up environment
cp .env.example .env.local

# Configure .env.local with:
# - ThirdWeb Client ID
# - Celo RPC URL
# - Safe Global API Key
# - Self Protocol API Key
# - IPFS Pinning Service
# - Database & Redis URLs

# Run dev server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

---

## 🎯 Target Users

- **Web3 Natives**: Crypto travelers, DGens, DAO contributors
- **Privacy Advocates**: Those avoiding surveillance capitalism
- **Global South Hosts**: Earn stable USD/EUR income
- **Digital Nomads**: Pay in crypto, stay anywhere
- **Event Attendees**: ETHGlobal, hackathons, conferences

---

## 🏆 Recognition

- ✅ **Celo Proof of Shipping Program**
- 🌟 **[Karma Gap Profile](https://gap.karmahq.xyz/project/zknomads)** – endorse us!

---

## 📄 License

MIT License — because travel freedom starts with open code.

---

## 🙏 Built With Support From

- [Celo](https://celo.org) – Mobile-first, carbon-negative blockchain
- [Safe Global](https://safe.global) – Battle-tested escrow infrastructure
- [ThirdWeb](https://thirdweb.com) – Web3 developer tools
- [Self Protocol](https://selfprotocol.com) – Flexible identity layer
- [zkP Science](https://zkp.science/) – Zero-knowledge research

---

<div align="center">

**Made with 🔐 by the zkNomads Community**

*Travel freely. Stay privately. Pay securely.*

</div>

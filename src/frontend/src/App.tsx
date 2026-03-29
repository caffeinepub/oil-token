import {
  ArrowLeftRight,
  ArrowRight,
  Coins,
  Link,
  Lock,
  PieChart,
  Send,
  TrendingUp,
  Twitter,
  Wallet,
} from "lucide-react";
import { useEffect } from "react";

const LOGO =
  "/assets/uploads/img_4539-019d38ea-508f-7122-b285-0e771d37d656-1.jpeg";

const BANNER =
  "/assets/uploads/img_4546-019d3921-8106-7328-88f1-00be815d9e0a-1.jpeg";

// Scroll reveal hook
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        }
      },
      { threshold: 0.1 },
    );
    const els = document.querySelectorAll(".reveal");
    for (const el of els) {
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);
}

function Navbar() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4">
      <nav
        data-ocid="nav.panel"
        className="oil-glass flex items-center justify-between w-full max-w-6xl px-6 py-3 rounded-full"
        style={{
          boxShadow:
            "0 8px 32px oklch(0.14 0.02 60 / 0.12), inset 0 1px 0 oklch(1 0 0 / 0.6), 0 0 0 1.5px oklch(0.20 0.03 60 / 0.12)",
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img
            src={LOGO}
            alt="OIL"
            className="w-9 h-9 rounded-full object-cover"
          />
          <span className="font-display font-extrabold text-xl tracking-tight oil-gradient-text">
            OIL
          </span>
        </div>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: "Home", id: "hero" },
            { label: "Tokenomics", id: "tokenomics" },
            { label: "How to Buy", id: "how-to-buy" },
            { label: "Community", id: "community" },
          ].map((link) => (
            <button
              key={link.id}
              type="button"
              data-ocid="nav.link"
              onClick={() => scrollTo(link.id)}
              className="text-sm font-body font-medium text-[oklch(0.28_0.03_65)] hover:text-[oklch(0.78_0.19_65)] transition-colors duration-200"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* CTA */}
        <a
          href="https://raydium.io"
          target="_blank"
          rel="noopener noreferrer"
          data-ocid="nav.primary_button"
          className="oil-gradient-bg text-[oklch(0.10_0.02_60)] font-display font-bold text-xs md:text-sm px-4 md:px-6 py-2.5 rounded-full tracking-wide hover:opacity-90 transition-opacity duration-200 whitespace-nowrap"
        >
          BUY $OIL ON RAYDIUM
        </a>
      </nav>
    </header>
  );
}

function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "oklch(0.91 0.04 80)" }}
    >
      {/* Subtle warm texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 70% 50%, oklch(0.78 0.19 65 / 0.10) 0%, transparent 70%), radial-gradient(ellipse 50% 80% at 20% 80%, oklch(0.83 0.16 82 / 0.08) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pt-28 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: copy */}
          <div className="space-y-8">
            <div className="space-y-2">
              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-body font-medium tracking-widest uppercase mb-4"
                style={{
                  background: "oklch(0.78 0.19 65 / 0.15)",
                  border: "1.5px solid oklch(0.78 0.19 65 / 0.40)",
                  color: "oklch(0.45 0.15 60)",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full oil-gradient-bg animate-pulse" />
                LAUNCHING ON RAYDIUM
              </div>
              <h1 className="font-display font-black text-[clamp(2.8rem,6vw,4.5rem)] leading-[1.0] tracking-tighter uppercase">
                <span
                  className="text-[oklch(0.14_0.02_60)]"
                  style={{ display: "block" }}
                >
                  POWERING THE
                </span>
                <span
                  className="text-[oklch(0.14_0.02_60)]"
                  style={{ display: "block" }}
                >
                  DAPP REVOLUTION:
                </span>
                <span
                  className="oil-gradient-text"
                  style={{ display: "block" }}
                >
                  $OIL TOKEN.
                </span>
              </h1>
            </div>
            <p className="font-body text-[oklch(0.35_0.04_68)] text-lg leading-relaxed max-w-md">
              The fuel that powers decentralized applications on Solana.
              <br />
              Slippery by nature. Unstoppable by design.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://raydium.io"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="hero.primary_button"
                className="oil-gradient-bg text-[oklch(0.10_0.02_60)] font-display font-bold px-8 py-4 rounded-full flex items-center gap-2 hover:opacity-90 transition-all duration-200 text-sm tracking-wide"
                style={{ boxShadow: "0 4px 20px oklch(0.78 0.19 65 / 0.35)" }}
              >
                <ArrowRight className="w-4 h-4" />
                BUY ON RAYDIUM
              </a>
              <a
                href="https://t.me/OIL_hq"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="hero.secondary_button"
                className="font-body font-semibold px-8 py-4 rounded-full text-[oklch(0.14_0.02_60)] border-2 border-[oklch(0.20_0.03_60/0.25)] bg-[oklch(0.87_0.04_78)] hover:border-[oklch(0.78_0.19_65)] hover:text-[oklch(0.10_0.02_60)] transition-all duration-200 text-sm tracking-wide"
              >
                JOIN THE COMMUNITY
              </a>
            </div>
          </div>

          {/* Right: token logo */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, oklch(0.78 0.19 65 / 0.20) 0%, transparent 70%)",
                  filter: "blur(30px)",
                  transform: "scale(1.2)",
                }}
              />
              <img
                src={LOGO}
                alt="OIL Token"
                className="oil-logo-anim relative z-10 w-full h-full object-cover rounded-full drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BannerSection() {
  return (
    <section className="relative overflow-hidden">
      <img
        src={BANNER}
        alt="$OIL Token Banner"
        className="w-full object-cover"
        style={{ maxHeight: "420px" }}
      />
    </section>
  );
}

function TokenomicsSection() {
  const cards = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      label: "Total Supply",
      value: "1,000,000,000",
      sub: "$OIL Tokens",
      detail: "Fixed supply. No minting. No inflation. Pure scarcity.",
      delay: "reveal-delay-1",
    },
    {
      icon: <Lock className="w-8 h-8" />,
      label: "Liquidity",
      value: "60% LOCKED",
      sub: "Raydium LP",
      detail: "Majority of liquidity locked for investor confidence.",
      delay: "reveal-delay-2",
    },
    {
      icon: <PieChart className="w-8 h-8" />,
      label: "Allocations",
      value: "80% COMMUNITY",
      sub: "Fair Launch",
      detail: "Marketing 10% · Team 10% · Community 80%",
      delay: "reveal-delay-3",
    },
  ];

  return (
    <section
      id="tokenomics"
      className="relative py-28 px-6"
      style={{ background: "oklch(0.87 0.04 78)" }}
    >
      {/* subtle warm pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 0%, oklch(0.78 0.19 65 / 0.08) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p className="text-xs font-body font-semibold tracking-[0.25em] uppercase text-[oklch(0.42_0.04_70)] mb-3">
            TOKENOMICS
          </p>
          <h2 className="font-display font-black text-[clamp(2rem,4vw,3rem)] uppercase tracking-tighter text-[oklch(0.14_0.02_60)]">
            THE PETROLEUM PROTOCOL
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <div
              key={card.label}
              data-ocid="tokenomics.card"
              className={`reveal ${card.delay} rounded-2xl p-8 flex flex-col gap-4 transition-all duration-300 group border-2 border-[oklch(0.20_0.03_60/0.12)] hover:border-[oklch(0.78_0.19_65/0.5)]`}
              style={{
                background: "oklch(0.92 0.035 80)",
                boxShadow: "0 4px 24px oklch(0.14 0.02 60 / 0.08)",
              }}
            >
              <div className="w-14 h-14 rounded-xl oil-gradient-bg flex items-center justify-center text-[oklch(0.10_0.02_60)] group-hover:opacity-90 transition-all duration-300">
                {card.icon}
              </div>
              <div>
                <p className="text-xs font-body font-semibold tracking-[0.2em] uppercase text-[oklch(0.42_0.04_70)] mb-1">
                  {card.label}
                </p>
                <p className="font-display font-black text-2xl text-[oklch(0.14_0.02_60)] leading-tight">
                  {card.value}
                </p>
                <p className="font-body text-sm text-[oklch(0.50_0.15_60)] font-semibold mt-0.5">
                  {card.sub}
                </p>
              </div>
              <p className="font-body text-sm text-[oklch(0.38_0.04_68)] leading-relaxed">
                {card.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowToBuySection() {
  const steps = [
    {
      icon: <Wallet className="w-7 h-7" />,
      num: "01",
      title: "Install Phantom",
      desc: "Download the Phantom wallet browser extension or mobile app to get started on Solana.",
      delay: "reveal-delay-1",
    },
    {
      icon: <Coins className="w-7 h-7" />,
      num: "02",
      title: "Buy SOL",
      desc: "Purchase Solana (SOL) on any major exchange like Coinbase, Binance, or Kraken.",
      delay: "reveal-delay-2",
    },
    {
      icon: <Link className="w-7 h-7" />,
      num: "03",
      title: "Connect to Raydium",
      desc: "Visit raydium.io and connect your Phantom wallet to access the swap interface.",
      delay: "reveal-delay-3",
    },
    {
      icon: <ArrowLeftRight className="w-7 h-7" />,
      num: "04",
      title: "Swap for $OIL",
      desc: "Swap your SOL for $OIL tokens. Welcome to the slickest community in crypto.",
      delay: "reveal-delay-4",
    },
  ];

  return (
    <section
      id="how-to-buy"
      className="relative py-28 px-6"
      style={{ background: "oklch(0.91 0.04 80)" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 100%, oklch(0.78 0.19 65 / 0.07) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p className="text-xs font-body font-semibold tracking-[0.25em] uppercase text-[oklch(0.42_0.04_70)] mb-3">
            HOW TO BUY $OIL
          </p>
          <h2 className="font-display font-black text-[clamp(2rem,4vw,3rem)] uppercase tracking-tighter">
            <span className="text-[oklch(0.14_0.02_60)]">HOW TO </span>
            <span className="oil-gradient-text">BUY $OIL</span>
          </h2>
          <p className="font-body text-[oklch(0.38_0.04_68)] mt-3 text-lg">
            FUELING YOUR WALLET IN 4 STEPS
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div
              key={step.num}
              data-ocid="how-to-buy.card"
              className={`reveal ${step.delay} rounded-2xl p-7 flex flex-col gap-4 transition-all duration-300 group border-2 border-[oklch(0.20_0.03_60/0.12)] hover:border-[oklch(0.78_0.19_65/0.5)]`}
              style={{
                background: "oklch(0.92 0.035 80)",
                boxShadow: "0 4px 24px oklch(0.14 0.02 60 / 0.07)",
              }}
            >
              <div className="flex items-start justify-between">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-[oklch(0.50_0.15_60)] group-hover:text-[oklch(0.10_0.02_60)] transition-all duration-300"
                  style={{
                    background: "oklch(0.87 0.07 72 / 0.5)",
                    border: "1.5px solid oklch(0.78 0.19 65 / 0.25)",
                  }}
                >
                  {step.icon}
                </div>
                <span className="font-display font-black text-3xl text-[oklch(0.78_0.19_65/0.3)] leading-none">
                  {step.num}
                </span>
              </div>
              <div>
                <h3 className="font-display font-bold text-[oklch(0.14_0.02_60)] text-lg mb-2">
                  {step.title}
                </h3>
                <p className="font-body text-sm text-[oklch(0.38_0.04_68)] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 reveal reveal-delay-4">
          <a
            href="https://raydium.io"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="how-to-buy.primary_button"
            className="oil-gradient-bg text-[oklch(0.10_0.02_60)] font-display font-bold px-10 py-4 rounded-full inline-flex items-center gap-2 hover:opacity-90 transition-all duration-200 text-sm tracking-wide"
            style={{ boxShadow: "0 4px 20px oklch(0.78 0.19 65 / 0.35)" }}
          >
            <ArrowRight className="w-4 h-4" />
            BUY $OIL NOW
          </a>
        </div>
      </div>
    </section>
  );
}

function CommunitySection() {
  return (
    <section
      id="community"
      className="relative py-28 px-6"
      style={{ background: "oklch(0.87 0.04 78)" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 50% 50%, oklch(0.78 0.19 65 / 0.09) 0%, transparent 65%)",
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center reveal">
        <p className="text-xs font-body font-semibold tracking-[0.25em] uppercase text-[oklch(0.42_0.04_70)] mb-3">
          COMMUNITY
        </p>
        <h2 className="font-display font-black text-[clamp(2rem,4vw,3rem)] uppercase tracking-tighter text-[oklch(0.14_0.02_60)] mb-4">
          JOIN THE SPILL
        </h2>
        <p className="font-body text-[oklch(0.38_0.04_68)] text-lg mb-10 leading-relaxed">
          Follow us for the latest updates, memes, and early access info. The
          OIL community is growing fast — don&apos;t miss the slick.
        </p>
        <div className="flex justify-center gap-4">
          <a
            href="https://twitter.com/oiltoken_sol"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="community.primary_button"
            className="flex items-center gap-3 px-6 py-4 rounded-2xl transition-all duration-200 group border-2 border-[oklch(0.20_0.03_60/0.15)] hover:border-[oklch(0.78_0.19_65/0.6)]"
            style={{ background: "oklch(0.92 0.035 80)" }}
          >
            <Twitter className="w-5 h-5 text-[oklch(0.50_0.15_60)]" />
            <div className="text-left">
              <p className="font-display font-bold text-[oklch(0.14_0.02_60)] text-sm">
                Follow on X
              </p>
            </div>
          </a>
          <a
            href="https://t.me/OIL_hq"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="community.secondary_button"
            className="flex items-center gap-3 px-6 py-4 rounded-2xl transition-all duration-200 group border-2 border-[oklch(0.20_0.03_60/0.15)] hover:border-[oklch(0.78_0.19_65/0.6)]"
            style={{ background: "oklch(0.92 0.035 80)" }}
          >
            <Send className="w-5 h-5 text-[oklch(0.50_0.15_60)]" />
            <div className="text-left">
              <p className="font-display font-bold text-[oklch(0.14_0.02_60)] text-sm">
                Telegram
              </p>
              <p className="font-body text-xs text-[oklch(0.42_0.04_70)]">
                @OIL_hq
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="relative py-14 px-6"
      style={{ background: "oklch(0.84 0.045 76)" }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, oklch(0.20 0.03 60 / 0.15), transparent)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-10">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <div className="flex items-center gap-2">
              <img
                src={LOGO}
                alt="OIL"
                className="w-10 h-10 rounded-full object-cover"
              />
              <span className="font-display font-extrabold text-2xl oil-gradient-text">
                OIL
              </span>
            </div>
            <p className="font-body text-sm text-[oklch(0.42_0.04_70)] max-w-xs text-center md:text-left">
              The fuel of the Solana ecosystem. Coming soon on Raydium.
            </p>
          </div>

          {/* Nav links */}
          <div className="flex flex-col items-center gap-3">
            <p className="font-body text-xs font-semibold uppercase tracking-widest text-[oklch(0.42_0.04_70)]">
              Navigation
            </p>
            {[
              { label: "Home", id: "hero" },
              { label: "Tokenomics", id: "tokenomics" },
              { label: "How to Buy", id: "how-to-buy" },
              { label: "Community", id: "community" },
            ].map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollTo(link.id)}
                className="font-body text-sm text-[oklch(0.35_0.04_68)] hover:text-[oklch(0.78_0.19_65)] transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Socials */}
          <div className="flex flex-col items-center gap-4">
            <p className="font-body text-xs font-semibold uppercase tracking-widest text-[oklch(0.42_0.04_70)]">
              Community
            </p>
            <div className="flex gap-3">
              <a
                href="https://twitter.com/oiltoken_sol"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.link"
                className="w-10 h-10 rounded-xl flex items-center justify-center text-[oklch(0.42_0.04_70)] hover:text-[oklch(0.78_0.19_65)] border border-[oklch(0.20_0.03_60/0.18)] hover:border-[oklch(0.78_0.19_65/0.5)] transition-all"
                style={{ background: "oklch(0.89 0.04 78)" }}
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://t.me/OIL_hq"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.link"
                className="w-10 h-10 rounded-xl flex items-center justify-center text-[oklch(0.42_0.04_70)] hover:text-[oklch(0.78_0.19_65)] border border-[oklch(0.20_0.03_60/0.18)] hover:border-[oklch(0.78_0.19_65/0.5)] transition-all"
                style={{ background: "oklch(0.89 0.04 78)" }}
              >
                <Send className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 pt-6 flex items-center justify-center"
          style={{
            borderTop: "1px solid oklch(0.20 0.03 60 / 0.12)",
          }}
        >
          <p className="font-body text-xs text-[oklch(0.42_0.04_70)]">
            © {new Date().getFullYear()} OIL Token. Not financial advice. DYOR.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  useScrollReveal();

  return (
    <div className="min-h-screen" style={{ background: "oklch(0.91 0.04 80)" }}>
      <Navbar />
      <main>
        <HeroSection />
        <BannerSection />
        <TokenomicsSection />
        <HowToBuySection />
        <CommunitySection />
      </main>
      <Footer />
    </div>
  );
}

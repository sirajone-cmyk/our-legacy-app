/**
 * OUR LEGACY — Support Our Mission
 * Contribution screens with five cause categories and EFT banking details.
 *
 * AUTHORISED BANKING DETAILS (do not modify without Project Lead approval):
 *   Bank:            Standard Bank of South Africa
 *   Account Holder:  SirajOne Holdings
 *   Account Number:  10280868047
 *   Reference:       Your Name & Surname
 *
 * Phase 5 — Premium Contribution Experience
 * Project Lead approved: 2026-11-23
 */

import {
  ArrowLeft,
  CheckCircle,
  ChevronRight,
  Copy,
  Droplets,
  GraduationCap,
  Heart,
  Home,
  Layers,
} from "lucide-react";
import { useState } from "react";
import { ContributionMedia } from "./ContributionMedia";

// ── Banking details — LOCKED ──────────────────────────────────────────────
const BANKING = {
  bank:      "Standard Bank of South Africa",
  holder:    "SirajOne Holdings",
  account:   "10280868047",
  reference: "Your Name & Surname",
} as const;

// ── Cause definitions ─────────────────────────────────────────────────────
export type CauseId =
  | "our-legacy"
  | "sponsor-student"
  | "build-masjid"
  | "borehole-water"
  | "food-poor";

type Cause = {
  id: CauseId;
  icon: React.ElementType;
  title: string;
  subtitle: string;
  description: string;
  /** Short, honest motivational message shown above payment instructions */
  motivation: string;
  hadithText: string;
  hadithSource: string;
  accentColor: string;
};

const CAUSES: Cause[] = [
  {
    id: "our-legacy",
    icon: Layers,
    title: "OUR LEGACY Development",
    subtitle: "Sadaqah Jāriyah for Islamic Education",
    description:
      "Support the ongoing development of OUR LEGACY — the Sīrah reader, lesson companions, library, and family learning tools. Every contribution funds new content, verification, design, and platform development so this knowledge reaches more families, students, and classrooms.",
    motivation:
      "Your generosity can help preserve authentic Islamic knowledge and make it accessible to future generations. Every sincere contribution, whether small or large, is appreciated.",
    hadithText:
      "When a person dies, his deeds come to an end, except for three: ongoing charity, knowledge that is benefited from, and a righteous child who prays for him.",
    hadithSource: "Ṣaḥīḥ Muslim, 1631",
    accentColor: "#12332f",
  },
  {
    id: "sponsor-student",
    icon: GraduationCap,
    title: "Sponsor a Student",
    subtitle: "Invest in the Next Generation",
    description:
      "Sponsor a student's Islamic education — covering madrassa fees, learning materials, or digital access for a child from a family that cannot afford it. Your sponsorship keeps a student in learning when they might otherwise have to leave.",
    motivation:
      "Sponsoring a student's education is an investment that extends far beyond the classroom. The knowledge they carry may be passed on to their families and communities for generations to come.",
    hadithText:
      "The best of you are those who learn the Qur'ān and teach it.",
    hadithSource: "Ṣaḥīḥ al-Bukhārī, 5027",
    accentColor: "#1a4a3a",
  },
  {
    id: "build-masjid",
    icon: Home,
    title: "Build a Masjid",
    subtitle: "A House of Allah",
    description:
      "Contribute towards the construction or upkeep of a masjid. The Prophet ﷺ promised that whoever builds a house of Allah, Allah will build for him a house in Jannah. Even a small share in a masjid earns this tremendous reward.",
    motivation:
      "A masjid is a place of worship, learning, and community for every Muslim who enters it. Your contribution, however modest, becomes part of something that serves the community long after you.",
    hadithText:
      "Whoever builds a masjid for the sake of Allah, Allah will build for him a house in Jannah.",
    hadithSource: "Ṣaḥīḥ al-Bukhārī, 450; Ṣaḥīḥ Muslim, 533",
    accentColor: "#2d5a27",
  },
  {
    id: "borehole-water",
    icon: Droplets,
    title: "Borehole & Water Projects",
    subtitle: "Life-Giving Sadaqah Jāriyah",
    description:
      "Fund a borehole, well, or clean water project for a community in need. Providing access to clean water can bring lasting benefit to communities. When such a project continues benefiting people, we hope that Allah grants ongoing reward to those who supported it sincerely.",
    motivation:
      "Clean water changes lives. Every time someone is able to drink, to purify themselves, or to perform ṣalāh because of a water source that exists — we hope that sincere contributors receive a share of that good.",
    hadithText:
      "The best Sadaqah is giving water.",
    hadithSource: "Sunan Abī Dāwūd, 1681; graded Ḥasan by al-Albānī",
    accentColor: "#1a3a5c",
  },
  {
    id: "food-poor",
    icon: Heart,
    title: "Food for the Poor",
    subtitle: "Feed the Hungry, Earn Reward",
    description:
      "Provide food for families, orphans, widows, and the poor in your community and beyond. Feeding the hungry is among the most praised acts in the Qur'ān and Sunnah, and even a single meal shared for the sake of Allah brings enormous reward.",
    motivation:
      "Feeding those in need is one of the most direct acts of generosity. When a hungry person is fed through your contribution, something real and immediate changes in their day — and in their dignity.",
    hadithText:
      "They give food, in spite of their love for it, to the needy, the orphan, and the captive.",
    hadithSource: "Qur'ān, Sūrah al-Insān 76:8",
    accentColor: "#5c2d1a",
  },
];

// ── Copy-to-clipboard hook ────────────────────────────────────────────────
function useCopy(text: string): [boolean, () => void] {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback for restricted clipboard environments
      const el = document.createElement("textarea");
      el.value = text;
      el.style.cssText = "position:fixed;opacity:0;pointer-events:none;";
      document.body.appendChild(el);
      el.select();
      try { document.execCommand("copy"); } catch { /* silent */ }
      document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return [copied, copy];
}

// ── Banking row with copy ─────────────────────────────────────────────────
function BankRow({
  label,
  value,
  prominent = false,
}: {
  label: string;
  value: string;
  prominent?: boolean;
}) {
  const [copied, copy] = useCopy(value);
  return (
    <div className={`cb-bank-row${prominent ? " cb-bank-row--prominent" : ""}`}>
      <div className="cb-bank-info">
        <span className="cb-bank-label">{label}</span>
        <span className="cb-bank-value">{value}</span>
      </div>
      <button
        className={`cb-copy-btn${copied ? " cb-copy-btn--copied" : ""}`}
        onClick={copy}
        type="button"
        aria-label={copied ? `${label} copied` : `Copy ${label}`}
        aria-live="polite"
      >
        {copied ? (
          <>
            <CheckCircle size={13} aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy size={13} aria-hidden="true" />
            <span>Copy</span>
          </>
        )}
      </button>
    </div>
  );
}

// ── Banking details screen ────────────────────────────────────────────────
function BankingScreen({ cause, onBack }: { cause: Cause; onBack: () => void }) {
  return (
    <div className="cb-screen cb-banking-screen">
      <button className="cb-back-btn" onClick={onBack} type="button" aria-label="Back">
        <ArrowLeft size={16} aria-hidden="true" />
        <span>Back</span>
      </button>

      {/* Cause identification header */}
      <header className="cb-banking-header" style={{ borderColor: cause.accentColor }}>
        <p className="cb-banking-eyebrow">Contributing to</p>
        <h1 className="cb-banking-title" style={{ color: cause.accentColor }}>
          {cause.title}
        </h1>
      </header>

      {/* Cause-specific motivational message */}
      <p className="cb-banking-motivation">{cause.motivation}</p>

      {/* Payment panel */}
      <section className="cb-banking-panel" aria-label="Banking details">
        <p className="cb-banking-intro">
          Please make an EFT payment to the following account and use your name as
          the payment reference so we can acknowledge your contribution.
        </p>

        <div className="cb-bank-rows">
          <BankRow label="Bank"           value={BANKING.bank} />
          <BankRow label="Account Holder" value={BANKING.holder} />
          <BankRow label="Account Number" value={BANKING.account} prominent />
          <BankRow label="Reference"      value={BANKING.reference} />
        </div>

        <div className="cb-banking-after">
          <p>
            After payment, please send proof of payment via WhatsApp to{" "}
            <a href="https://wa.me/27676340225" className="cb-link">
              +27 67 634 0225
            </a>{" "}
            with the cause you are supporting.
          </p>
        </div>
      </section>

      {/* Hadith relevant to this cause */}
      <blockquote className="cb-hadith">
        <p className="cb-hadith-text">"{cause.hadithText}"</p>
        <cite className="cb-hadith-source">{cause.hadithSource}</cite>
      </blockquote>

      <p className="cb-dua">
        May Allah accept your contribution, purify your wealth, place barakah in
        what you have given, and make it a Sadaqah Jāriyah for you and your
        family. Āmīn.
      </p>
    </div>
  );
}

// ── Individual cause card ─────────────────────────────────────────────────
function CauseCard({ cause, onSelect }: { cause: Cause; onSelect: (c: Cause) => void }) {
  const Icon = cause.icon;
  return (
    <button
      className="cb-cause-card"
      onClick={() => onSelect(cause)}
      type="button"
      aria-label={`Support: ${cause.title}`}
      style={{ "--cause-accent": cause.accentColor } as React.CSSProperties}
    >
      <span className="cb-cause-icon" aria-hidden="true">
        <Icon size={20} />
      </span>
      <span className="cb-cause-text">
        <span className="cb-cause-title">{cause.title}</span>
        <span className="cb-cause-subtitle">{cause.subtitle}</span>
      </span>
      <ChevronRight size={15} className="cb-cause-arrow" aria-hidden="true" />
    </button>
  );
}

// ── Cause detail screen ───────────────────────────────────────────────────
function CauseDetailScreen({
  cause,
  onBack,
  onContribute,
}: {
  cause: Cause;
  onBack: () => void;
  onContribute: () => void;
}) {
  const Icon = cause.icon;
  return (
    <div className="cb-screen cb-detail-screen">
      <button className="cb-back-btn" onClick={onBack} type="button" aria-label="Back">
        <ArrowLeft size={16} aria-hidden="true" />
        <span>Back</span>
      </button>

      <ContributionMedia key={cause.id} causeId={cause.id} title={cause.title} icon={Icon} />

      <h1 className="cb-detail-title">{cause.title}</h1>
      <p className="cb-detail-subtitle">{cause.subtitle}</p>

      <p className="cb-detail-description">{cause.description}</p>

      <blockquote className="cb-hadith">
        <p className="cb-hadith-text">"{cause.hadithText}"</p>
        <cite className="cb-hadith-source">{cause.hadithSource}</cite>
      </blockquote>

      <button
        className="cb-contribute-btn"
        onClick={onContribute}
        type="button"
        style={{ background: cause.accentColor }}
      >
        Contribute to This Cause
      </button>
    </div>
  );
}

// ── Main ContributionPage ─────────────────────────────────────────────────
type ContribView =
  | { screen: "menu" }
  | { screen: "cause-detail"; cause: Cause }
  | { screen: "banking"; cause: Cause };

export function ContributionPage({ onBack, causeId, stage, onViewChange, onStepBack }: {
  onBack: () => void;
  causeId?: CauseId;
  stage?: "detail" | "banking";
  onViewChange?: (causeId?: CauseId, stage?: "detail" | "banking") => void;
  onStepBack?: (causeId?: CauseId, stage?: "detail" | "banking") => void;
}) {
  const [localView, setLocalView] = useState<ContribView>({ screen: "menu" });
  const selected = CAUSES.find(cause => cause.id === causeId);
  const view: ContribView = onViewChange
    ? selected ? { screen: stage === "banking" ? "banking" : "cause-detail", cause: selected } : { screen: "menu" }
    : localView;
  const setView = (next: ContribView) => {
    if (onViewChange) onViewChange(next.screen === "menu" ? undefined : next.cause.id, next.screen === "banking" ? "banking" : "detail");
    else setLocalView(next);
  };
  const backTo = (next: ContribView) => {
    if (onStepBack) onStepBack(next.screen === "menu" ? undefined : next.cause.id, next.screen === "banking" ? "banking" : "detail");
    else setView(next);
  };

  if (view.screen === "cause-detail") {
    return (
      <CauseDetailScreen
        cause={view.cause}
        onBack={() => backTo({ screen: "menu" })}
        onContribute={() => setView({ screen: "banking", cause: view.cause })}
      />
    );
  }

  if (view.screen === "banking") {
    return (
      <BankingScreen
        cause={view.cause}
        onBack={() => backTo({ screen: "cause-detail", cause: view.cause })}
      />
    );
  }

  // ── Cause selection menu ──────────────────────────────────────────────
  return (
    <div className="cb-screen cb-menu-screen">
      <button className="cb-back-btn" onClick={onBack} type="button" aria-label="Back">
        <ArrowLeft size={16} aria-hidden="true" />
        <span>Back</span>
      </button>

      <header className="cb-menu-header">
        <span className="cb-menu-emblem" aria-hidden="true">
          <Heart size={24} />
        </span>
        <h1 className="cb-menu-title">Support Our Mission</h1>
        <p className="cb-menu-lead">
          Choose a cause to support. Every contribution, large or small, is a
          seed planted for the Ākhirah.
        </p>
      </header>

      <nav aria-label="Contribution causes">
        <ul className="cb-causes-list" role="list">
          {CAUSES.map((cause) => (
            <li key={cause.id} role="listitem">
              <CauseCard
                cause={cause}
                onSelect={(c) => setView({ screen: "cause-detail", cause: c })}
              />
            </li>
          ))}
        </ul>
      </nav>

      <blockquote className="cb-hadith cb-menu-hadith">
        <p className="cb-hadith-text">
          "The example of those who spend their wealth in the way of Allah is like
          a seed of grain that sprouts seven ears, and in each ear there are a
          hundred grains."
        </p>
        <cite className="cb-hadith-source">Qur'ān, Sūrah al-Baqarah 2:261</cite>
      </blockquote>

      <footer className="cb-menu-footer">
        <p>Standard Bank · SirajOne Holdings · Account 10280868047</p>
        <p>© 2026 OUR LEGACY · SirajOne · Durban, South Africa</p>
      </footer>
    </div>
  );
}

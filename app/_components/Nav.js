"use client";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";

const GROUPS = [
  {
    label: "Product",
    items: [
      {
        href: "/#demo",
        label: "Live demo",
        desc: "Try Agni right now — no signup",
      },
      {
        href: "/#languages",
        label: "Languages",
        desc: "10+ Indian languages & dialects",
      },
      {
        href: "/#features",
        label: "Why Agni",
        desc: "What makes us different",
      },
      {
        href: "/#usecases",
        label: "Use cases",
        desc: "Sales, collections, support",
      },
    ],
  },
  { label: "Pricing", href: "/pricing" },
  { label: "Case Studies", href: "/case-studies" },
  {
    label: "Resources",
    items: [
      { href: "/blog", label: "Blog", desc: "Voice AI insights for India" },
      {
        href: "/integrations",
        label: "Integrations",
        desc: "GoHighLevel, Twilio & more",
      },
      {
        href: "/roi-calculator",
        label: "ROI calculator",
        desc: "Estimate your savings",
      },
      {
        href: "https://docs.ravan.ai/",
        label: "API docs",
        desc: "Developer documentation",
        external: true,
      },
    ],
  },
  {
    label: "Company",
    items: [
      { href: "/faq", label: "FAQ", desc: "Common questions answered" },
      { href: "/press", label: "Press", desc: "Media & press kit" },
      { href: "/terms", label: "Legal", desc: "Terms, privacy & refund" },
    ],
  },
];

/* ─── Shared Components ─────────────────────────────────────── */

const Chevron = () => (
  <svg
    className="nav-chevron"
    width="10"
    height="6"
    viewBox="0 0 10 6"
    fill="none"
  >
    <path
      d="M1 1l4 4 4-4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Smart Link Router Wrapper to handle conditional navigation types cleanly
function NavSmartLink({ item, className, onClick, children }) {
  if (item.external) {
    return (
      <a
        href={item.href}
        className={className}
        target="_blank"
        rel="noopener"
        onClick={onClick}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={item.href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

/* ─── Desktop Components ────────────────────────────────────── */

function DesktopNavItem({ group, activeGroup, onToggle, onClose }) {
  if (group.href) {
    return (
      <Link href={group.href} className="nav-direct-link">
        {group.label}
      </Link>
    );
  }

  const isOpen = activeGroup === group.label;

  return (
    <div className={`nav-group${isOpen ? " nav-group-open" : ""}`}>
      <button
        className="nav-group-btn"
        onClick={() => onToggle(group.label)}
        aria-expanded={isOpen}
      >
        {group.label}
        <Chevron />
      </button>
      {isOpen && (
        <div className="nav-dropdown" onClick={onClose}>
          {group.items.map((item) => (
            <NavSmartLink
              key={item.href}
              item={item}
              className="nav-dropdown-item"
            >
              <span className="nav-dd-label">{item.label}</span>
              <span className="nav-dd-desc">{item.desc}</span>
            </NavSmartLink>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Mobile Components ─────────────────────────────────────── */

function MobileNavItem({ group, expanded, onToggle, onClose }) {
  if (group.href) {
    return (
      <Link href={group.href} className="nav-mobile-direct" onClick={onClose}>
        {group.label}
      </Link>
    );
  }

  return (
    <div className="nav-mobile-group">
      <button
        className={`nav-mobile-group-btn${expanded ? " expanded" : ""}`}
        onClick={() => onToggle(group.label)}
      >
        {group.label}
        <Chevron />
      </button>
      {expanded && (
        <div className="nav-mobile-sub">
          {group.items.map((item) => (
            <NavSmartLink
              key={item.href}
              item={item}
              className="nav-mobile-sub-item"
              onClick={onClose}
            >
              <span className="nav-dd-label">{item.label}</span>
              <span className="nav-dd-desc">{item.desc}</span>
            </NavSmartLink>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Main Component ────────────────────────────────────────── */

export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeGroup, setActiveGroup] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const navRef = useRef(null);

  /* lock body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  /* close desktop dropdown when clicking outside */
  useEffect(() => {
    function handleClick(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActiveGroup(null);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function toggleDesktopGroup(label) {
    setActiveGroup((prev) => (prev === label ? null : label));
  }

  function toggleMobileGroup(label) {
    setMobileExpanded((prev) => (prev === label ? null : label));
  }

  function closeMobile() {
    setMobileOpen(false);
    setMobileExpanded(null);
  }

  return (
    <nav ref={navRef}>
      {/* Logo */}
      <Link href="/" className="nav-logo" style={{ textDecoration: "none" }}>
        <span className="name">agni</span>
        <span className="by">by ravan.ai · india</span>
      </Link>

      {/* Desktop nav */}
      <div className="nav-links-desktop">
        {GROUPS.map((group) => (
          <DesktopNavItem
            key={group.label}
            group={group}
            activeGroup={activeGroup}
            onToggle={toggleDesktopGroup}
            onClose={() => setActiveGroup(null)}
          />
        ))}
      </div>

      <div className="nav-right">
        {/* External app link stays anchor */}
        <a
          href="https://app.ravan.ai/"
          className="nav-cta"
          target="_blank"
          rel="noopener"
        >
          start free
        </a>
      </div>

      {/* Hamburger */}
      <button
        className={`nav-burger${mobileOpen ? " open" : ""}`}
        onClick={() => setMobileOpen((o) => !o)}
        aria-label={mobileOpen ? "Close menu" : "Open menu"}
      >
        <span />
        <span />
        <span />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="nav-mobile-overlay" onClick={closeMobile}>
          <div className="nav-mobile-menu" onClick={(e) => e.stopPropagation()}>
            {GROUPS.map((group) => (
              <MobileNavItem
                key={group.label}
                group={group}
                expanded={mobileExpanded === group.label}
                onToggle={toggleMobileGroup}
                onClose={closeMobile}
              />
            ))}
            {/* External app link stays anchor */}
            <a
              href="https://app.ravan.ai/"
              className="nav-mobile-cta"
              target="_blank"
              rel="noopener"
              onClick={closeMobile}
            >
              start free →
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

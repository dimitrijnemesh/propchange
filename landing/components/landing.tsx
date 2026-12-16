"use client";
import { useEffect, useState } from "react";
import { copy, isLang, PROTOTYPE_URL, type Lang } from "@/lib/copy";
import { FeedbackForm } from "./feedback-form";
import { FeedbackWidget } from "./feedback-widget";
import { IntroSplash } from "./intro-splash";
import { LangMenu } from "./lang-menu";
import { LiveCards } from "./live-cards";
import { Mark } from "./mark";
import { WaitlistForm } from "./waitlist-form";

const X_URL = "https://x.com/propchange_io";
const IG_URL = "https://www.instagram.com/propchange.io";
const DEVNET_URL = `${PROTOTYPE_URL}/seats/alt-momentum-x#devnet-guide`;
const ESCROW_URL = "https://explorer.solana.com/address/FMpGes9KgWbSn1oisHyXawiiGcMvZddx6JbcqNDa4HRL?cluster=devnet";

function HeroArt({ live }: { live: (typeof copy)["en"]["live"] }) {
  return (
    <div className="hero-art">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-floor" aria-hidden="true" />
      <img src="/brand/v2/seat-3d-periwinkle.png" alt="" aria-hidden="true" className="hero-seat" width={640} height={640} />
      <LiveCards t={live} />
    </div>
  );
}

function Concept({ t }: { t: (typeof copy)["en"]["concept"] }) {
  return (
    <div className="concept" aria-hidden="true">
      <div className="node">
        <div className="avatar big">
          <span className="head" />
          <span className="body" />
        </div>
        <span>{t.trader}</span>
      </div>
      <div className="arrow">
        <small>{t.tokenized}</small>
        <i />
      </div>
      <div className="node">
        <div className="token">
          <small>{t.token}</small>
          <div className="seats">
            {Array.from({ length: 10 }, (_, i) => (
              <b key={i} className={i < 7 ? "taken" : ""} />
            ))}
          </div>
        </div>
        <span>{t.seats}</span>
      </div>
      <div className="arrow">
        <small>{t.buy}</small>
        <i />
      </div>
      <div className="node">
        <div className="users">
          {[0, 1, 2].map((i) => (
            <div key={i} className="avatar">
              <span className="head" />
              <span className="body" />
            </div>
          ))}
        </div>
        <span>{t.users}</span>
      </div>
      <div className="outcomes">
        <span className="pill kept">✓ {t.kept}</span>
        <span className="pill broken">✕ {t.broken}</span>
      </div>
    </div>
  );
}

export function Landing() {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("pc_lang");
      if (isLang(saved)) setLang(saved);
      else {
        const nav = navigator.language.toLowerCase().split("-")[0];
        if (isLang(nav)) setLang(nav);
      }
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  // save only an explicit choice from the language menu (an effect here would overwrite the saved
  // language with the initial "en" before it is read, e.g. under React StrictMode)
  const chooseLang = (l: Lang) => {
    setLang(l);
    try {
      localStorage.setItem("pc_lang", l);
    } catch {}
  };

  const t = copy[lang];

  return (
    <>
      <IntroSplash powered="Powered by Solana" />
      <header className="top">
        <div className="wrap top-in">
          <a href="#" className="brand" aria-label="PropChange home" data-intro-target="">
            <Mark size={18} />
            <span>PropChange</span>
          </a>
          <nav className="links" aria-label="Main">
            <a href="#how">{t.nav.how}</a>
            <a href="#why">{t.nav.why}</a>
            <a href="#devnet">Devnet</a>
            <a href="#faq">{t.nav.faq}</a>
            <a href="#feedback">{t.nav.feedback}</a>
          </nav>
          <div className="top-actions">
            <LangMenu lang={lang} onChange={chooseLang} label={t.nav.language} />
            <a href={PROTOTYPE_URL} target="_blank" rel="noopener noreferrer" className="btn ghost sm proto-btn">
              {t.nav.proto} ↗
            </a>
            <a href="#join" className="btn primary sm">
              {t.nav.join}
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="hero" id="join">
          <div className="wrap hero-in">
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="dot" />
                {t.hero.eyebrow}
              </p>
              <h1>
                {t.hero.title1}
                <br />
                <span className="accent">{t.hero.title2}</span>
              </h1>
              <p className="lead">{t.hero.sub}</p>
              <WaitlistForm t={t.form} lang={lang} source="hero" id="hero" privacyLink={t.footer.privacy} />
              <p className="note">
                {t.hero.note}{" "}
                <a href={PROTOTYPE_URL} target="_blank" rel="noopener noreferrer" className="inline-link">
                  {t.hero.proto}
                </a>
              </p>
            </div>
            <HeroArt live={t.live} />
          </div>
        </section>

        <section className="sec" id="problem">
          <div className="wrap">
            <p className="eyebrow">{t.problem.eyebrow}</p>
            <h2>{t.problem.title}</h2>
            <div className="problem">
              <div className="stat">
                <strong>{t.problem.stat}</strong>
                <p>{t.problem.statText}</p>
                <small>{t.problem.statSrc}</small>
              </div>
              <ul className="xlist">
                {t.problem.items.map(([h, d]) => (
                  <li key={h}>
                    <span className="x" aria-hidden="true">
                      ✕
                    </span>
                    <div>
                      <b>{h}</b>
                      <span>{d}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="sec alt" id="how">
          <div className="wrap">
            <p className="eyebrow">{t.how.eyebrow}</p>
            <h2>{t.how.title}</h2>
            <Concept t={t.concept} />
            <ol className="steps">
              {t.how.steps.map(([h, d], i) => (
                <li key={h} className={i === 1 ? "hl lift" : "lift"}>
                  <span className="n">0{i + 1}</span>
                  <b>{h}</b>
                  <p>{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="sec" id="why">
          <div className="wrap">
            <p className="eyebrow">{t.why.eyebrow}</p>
            <h2>{t.why.title}</h2>
            <div className="grid3">
              {t.why.items.map(([h, d], i) => (
                <div key={h} className={i === 0 || i === 2 ? "card hl lift" : "card lift"}>
                  <span className="n">0{i + 1}</span>
                  <b>{h}</b>
                  <p>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sec alt">
          <div className="wrap">
            <p className="eyebrow">{t.winwin.eyebrow}</p>
            <h2>{t.winwin.title}</h2>
            <div className="grid2">
              {[t.winwin.users, t.winwin.traders].map(([h, d]) => (
                <div key={h} className="card lift">
                  <b>{h}</b>
                  <p>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sec" id="prototype">
          <div className="wrap">
            <div className="proto">
              <div>
                <p className="eyebrow">{t.proto.eyebrow}</p>
                <h2>{t.proto.title}</h2>
                <p className="lead">{t.proto.text}</p>
                <div className="proto-actions">
                  <a href={PROTOTYPE_URL} target="_blank" rel="noopener noreferrer" className="btn primary">
                    {t.proto.open} ↗
                  </a>
                  <a href="#feedback" className="btn outline">
                    {t.proto.give}
                  </a>
                </div>
              </div>
              <a href={PROTOTYPE_URL} target="_blank" rel="noopener noreferrer" className="proto-shot" aria-label={t.proto.open}>
                <img src="/prototype.jpg" alt="" loading="lazy" width={1600} height={1000} />
              </a>
            </div>
          </div>
        </section>

        <section className="sec" id="feedback">
          <div className="wrap">
            <div className="fb-panel cta-banner">
              <div className="cta-grid" aria-hidden="true" />
              <div className="fb-copy">
                <p className="eyebrow light">
                  <span className="dot" />
                  {t.feedback.eyebrow}
                </p>
                <h2>{t.feedback.title}</h2>
                <p className="lead">{t.feedback.sub}</p>
                <img src="/brand/v2/chart-periwinkle.png" alt="" className="fb-art hero-item" aria-hidden="true" />
              </div>
              <div className="fb-card">
                <FeedbackForm t={t.feedback} lang={lang} privacyLink={t.footer.privacy} idPrefix="fbs" />
              </div>
            </div>
          </div>
        </section>

        <section className="sec" id="devnet">
          <div className="wrap">
            <div className="soon">
              <div className="soon-copy">
                <p className="eyebrow live">
                  <span className="dot" />
                  {t.soon.eyebrow}
                </p>
                <h2>{t.soon.title}</h2>
                <p className="lead">{t.soon.text}</p>
                <div className="proto-actions">
                  <a href={DEVNET_URL} target="_blank" rel="noopener noreferrer" className="btn primary">
                    {t.soon.cta} ↗
                  </a>
                  <a href={ESCROW_URL} target="_blank" rel="noopener noreferrer" className="btn outline">
                    Solana Explorer ↗
                  </a>
                </div>
                <p className="note">{t.soon.note}</p>
              </div>
              <ol className="soon-steps">
                {t.soon.steps.map(([h, d], i) => (
                  <li key={h} className={i === 0 ? "s-buy" : i === 1 ? "s-kept" : "s-broken"}>
                    <span className="n">0{i + 1}</span>
                    <b>{h}</b>
                    <p>{d}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="sec alt" id="faq">
          <div className="wrap narrow">
            <h2>{t.faq.title}</h2>
            <div className="faq">
              {t.faq.items.map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="sec final">
          <div className="wrap">
            <div className="final-panel cta-banner">
              <div className="cta-grid" aria-hidden="true" />
              <div className="final-copy">
                <h2>{t.final.title}</h2>
                <p className="lead">{t.final.sub}</p>
                <WaitlistForm t={t.form} lang={lang} source="footer" id="final" privacyLink={t.footer.privacy} />
              </div>
              <img src="/brand/v2/seat-3d-periwinkle.png" alt="" className="final-seat hero-seat" aria-hidden="true" width={420} height={420} />
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot-in">
          <div className="brand">
            <Mark size={18} />
            <span>PropChange</span>
          </div>
          <div className="social">
            <a href={X_URL} target="_blank" rel="noopener noreferrer" aria-label="PropChange on X">
              X · @propchange_io
            </a>
            <a href={IG_URL} target="_blank" rel="noopener noreferrer" aria-label="PropChange on Instagram">
              Instagram · @propchange.io
            </a>
          </div>
        </div>
        <div className="wrap">
          <p className="disc">{t.footer.disclaimer}</p>
          <p className="disc">
            © {new Date().getFullYear()} PropChange. {t.footer.rights} ·{" "}
            <a href="/privacy" className="foot-link">
              {t.footer.privacyTitle}
            </a>
          </p>
        </div>
      </footer>
      <FeedbackWidget t={t.feedback} label={t.nav.feedback} lang={lang} privacyLink={t.footer.privacy} />
    </>
  );
}

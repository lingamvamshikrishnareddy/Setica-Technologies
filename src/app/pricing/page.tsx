'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import PricingSection from '@/components/sections/PricingSection';

export default function PricingPage() {
  const router = useRouter();

  useEffect(() => {
    document.body.classList.add('loaded');
  }, []);

  return (
    <>
      {/* Hero Section */}
      <header
        style={{
          minHeight: '55vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          position: 'relative',
          padding: '130px 5% 70px',
          background:
            'linear-gradient(135deg, #0b1120 0%, #151e34 50%, #1e293b 100%)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            maxWidth: '820px',
            margin: '0 auto',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              padding: '6px 16px',
              borderRadius: '999px',
              border: '1px solid rgba(129, 140, 248, 0.35)',
              background: 'rgba(74, 85, 255, 0.12)',
              color: '#a5b4fc',
              fontSize: '0.8rem',
              fontWeight: '700',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '18px',
            }}
          >
            services.setica.in · Transparent Packages
          </span>
          <h1
            style={{
              fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
              marginBottom: '1.2rem',
              background: 'linear-gradient(135deg, #fff 0%, #a5b4fc 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              fontWeight: '800',
            }}
          >
            AI Engineering &amp; Development Pricing
          </h1>
          <p
            style={{
              fontSize: '1.15rem',
              color: '#cbd5e1',
              maxWidth: '640px',
              margin: '0 auto',
            }}
          >
            Choose from data prep &amp; fine-tuning sprints, pre/post-training &amp;
            model deployment, Forward Deployment Engineers, or full-cycle app builds.
          </p>
        </div>
      </header>

      <PricingSection
        defaultTab="ai"
        showCurrencySelector={true}
        title="Plans Built for Every Stage"
        subtitle="Switch between AI & Enterprise, Development, and Maintenance plans with live USD, EUR, and INR conversion."
      />

      {/* FAQ / Contact CTA */}
      <section
        style={{
          padding: '60px 5% 90px',
          background: '#0a0a0a',
          textAlign: 'center',
        }}
      >
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2
            style={{
              fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)',
              marginBottom: '16px',
              color: '#fff',
            }}
          >
            Questions About Custom AI Scoping?
          </h2>
          <p
            style={{
              fontSize: '1.08rem',
              color: '#94a3b8',
              marginBottom: '32px',
            }}
          >
            Not sure whether you need dataset cleaning, DPO post-training, vLLM
            deployment, or an embedded Forward Deployment Engineer? Let&apos;s map it out.
          </p>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '16px',
              flexWrap: 'wrap',
            }}
          >
            <button
              type="button"
              onClick={() => router.push('/book-consultation')}
              style={{
                padding: '15px 36px',
                background: 'linear-gradient(135deg, #4A55FF, #ff6f00)',
                color: '#fff',
                border: 'none',
                borderRadius: '14px',
                fontWeight: '700',
                fontSize: '1rem',
                cursor: 'pointer',
              }}
            >
              Book Free Consultation
            </button>
            <button
              type="button"
              onClick={() => router.push('/contact')}
              style={{
                padding: '15px 36px',
                background: 'rgba(74, 85, 255, 0.1)',
                color: '#818cf8',
                border: '1px solid rgba(74, 85, 255, 0.35)',
                borderRadius: '14px',
                fontWeight: '700',
                fontSize: '1rem',
                cursor: 'pointer',
              }}
              className="contact-btn"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

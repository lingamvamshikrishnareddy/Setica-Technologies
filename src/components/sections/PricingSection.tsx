'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  PRICING_PACKAGES,
  type PricingCategory,
  type PricingPackage,
} from '@/data/servicesCatalog';

type Currency = 'USD' | 'EUR' | 'INR';

interface PricingSectionProps {
  defaultTab?: PricingCategory;
  showCurrencySelector?: boolean;
  title?: string;
  subtitle?: string;
}

const EXCHANGE_RATES: Record<Currency, number> = {
  USD: 1,
  EUR: 0.92,
  INR: 83.5,
};

const CURRENCY_SYMBOLS: Record<Currency, string> = {
  USD: '$',
  EUR: '€',
  INR: '₹',
};

const TAB_LABELS: { id: PricingCategory; label: string }[] = [
  { id: 'ai', label: 'AI & Enterprise' },
  { id: 'development', label: 'Development' },
  { id: 'maintenance', label: 'Maintenance' },
];

export default function PricingSection({
  defaultTab = 'ai',
  showCurrencySelector = true,
  title = 'Transparent Pricing',
  subtitle = 'Clear deliverables across AI engineering, custom development, and managed care.',
}: PricingSectionProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<PricingCategory>(defaultTab);
  const [currency, setCurrency] = useState<Currency>('USD');

  const formatPrice = (usdPrice: number): string => {
    const converted = usdPrice * EXCHANGE_RATES[currency];
    return currency === 'INR'
      ? Math.round(converted).toLocaleString('en-IN')
      : Math.round(converted).toLocaleString('en-US');
  };

  const packages: PricingPackage[] = PRICING_PACKAGES[activeTab];

  return (
    <section
      id="pricing"
      style={{
        padding: '90px 5%',
        background: 'linear-gradient(to bottom, var(--dark-card), var(--dark-bg))',
      }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h2
            style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              marginBottom: '16px',
              color: 'var(--text-color)',
            }}
          >
            {title}
          </h2>
          <p
            style={{
              fontSize: '1.15rem',
              color: 'var(--text-muted)',
              maxWidth: '720px',
              margin: '0 auto 32px',
            }}
          >
            {subtitle}
          </p>

          {showCurrencySelector && (
            <div
              style={{
                maxWidth: '500px',
                margin: '0 auto 24px',
                display: 'flex',
                justifyContent: 'center',
                gap: '12px',
                flexWrap: 'wrap',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  color: '#94a3b8',
                  fontSize: '0.95rem',
                  fontWeight: '600',
                }}
              >
                Currency:
              </div>
              {(['USD', 'EUR', 'INR'] as Currency[]).map((curr) => (
                <button
                  key={curr}
                  type="button"
                  onClick={() => setCurrency(curr)}
                  style={{
                    padding: '9px 20px',
                    borderRadius: '10px',
                    border:
                      currency === curr
                        ? '2px solid #4A55FF'
                        : '1px solid rgba(255, 255, 255, 0.1)',
                    background:
                      currency === curr
                        ? 'rgba(74, 85, 255, 0.15)'
                        : 'rgba(255, 255, 255, 0.05)',
                    color: currency === curr ? '#fff' : '#94a3b8',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                    fontSize: '0.9rem',
                  }}
                >
                  {CURRENCY_SYMBOLS[curr]} {curr}
                </button>
              ))}
            </div>
          )}

          {/* Category Toggle */}
          <div
            style={{
              maxWidth: '560px',
              margin: '0 auto',
              display: 'flex',
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '16px',
              padding: '6px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              gap: '4px',
              flexWrap: 'wrap',
            }}
          >
            {TAB_LABELS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                style={{
                  flex: '1 1 140px',
                  padding: '13px 18px',
                  borderRadius: '12px',
                  border: 'none',
                  background:
                    activeTab === tab.id
                      ? 'linear-gradient(135deg, #4A55FF, #ff6f00)'
                      : 'transparent',
                  color: activeTab === tab.id ? 'white' : '#cbd5e1',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  fontSize: '0.95rem',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: '32px',
            maxWidth: '1400px',
            margin: '0 auto',
          }}
        >
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              style={{
                position: 'relative',
                padding: '38px 28px',
                background: pkg.popular
                  ? 'linear-gradient(135deg, rgba(74, 85, 255, 0.12), rgba(255, 111, 0, 0.1))'
                  : 'rgba(255, 255, 255, 0.03)',
                backdropFilter: 'blur(10px)',
                borderRadius: '24px',
                border: pkg.popular
                  ? '2px solid rgba(74, 85, 255, 0.55)'
                  : '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.35s ease',
              }}
              className="pricing-card"
            >
              <div>
                {pkg.popular && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '-14px',
                      right: '26px',
                      padding: '7px 18px',
                      background: 'linear-gradient(135deg, #4A55FF, #ff6f00)',
                      borderRadius: '20px',
                      color: 'white',
                      fontWeight: '700',
                      fontSize: '0.8rem',
                      boxShadow: '0 5px 20px rgba(74, 85, 255, 0.4)',
                    }}
                  >
                    {activeTab === 'maintenance' ? 'MOST POPULAR' : 'RECOMMENDED'}
                  </div>
                )}

                <p
                  style={{
                    fontSize: '0.85rem',
                    color: '#94a3b8',
                    textTransform: 'uppercase',
                    fontWeight: '600',
                    letterSpacing: '0.06em',
                    marginBottom: '8px',
                  }}
                >
                  {pkg.description}
                </p>
                <h3
                  style={{
                    fontSize: '1.55rem',
                    color: '#fff',
                    fontWeight: '700',
                    marginBottom: '20px',
                  }}
                >
                  {pkg.name}
                </h3>

                <div style={{ marginBottom: '26px' }}>
                  <span
                    style={{
                      fontSize: '3rem',
                      fontWeight: '800',
                      background: 'linear-gradient(135deg, #4A55FF, #ff6f00)',
                      WebkitBackgroundClip: 'text',
                      backgroundClip: 'text',
                      color: 'transparent',
                    }}
                  >
                    {CURRENCY_SYMBOLS[currency]}
                    {formatPrice(pkg.priceUSD)}
                  </span>
                  <span
                    style={{
                      fontSize: '1rem',
                      color: '#94a3b8',
                      marginLeft: '8px',
                    }}
                  >
                    {pkg.billingUnit === 'month' ? '/month' : `${currency} / project`}
                  </span>
                </div>

                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: '0 0 28px 0',
                  }}
                >
                  {pkg.features.map((feature) => (
                    <li
                      key={feature}
                      style={{
                        padding: '11px 0',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '12px',
                        fontSize: '0.93rem',
                        color: '#cbd5e1',
                        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                      }}
                    >
                      <i
                        className="fas fa-check-circle"
                        style={{
                          color: '#4A55FF',
                          fontSize: '0.95rem',
                          minWidth: '18px',
                          marginTop: '3px',
                        }}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => router.push('/book-consultation')}
                style={{
                  width: '100%',
                  padding: '15px 28px',
                  background: pkg.popular
                    ? 'linear-gradient(135deg, #4A55FF, #ff6f00)'
                    : 'rgba(74, 85, 255, 0.12)',
                  color: pkg.popular ? 'white' : '#818cf8',
                  border: pkg.popular
                    ? 'none'
                    : '1px solid rgba(74, 85, 255, 0.35)',
                  borderRadius: '14px',
                  fontWeight: '700',
                  fontSize: '1rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
                className="pricing-cta"
              >
                {pkg.ctaLabel}
              </button>
            </div>
          ))}
        </div>

        {/* Custom Enterprise / FDE Callout */}
        <div
          style={{
            marginTop: '48px',
            padding: '32px',
            borderRadius: '20px',
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px',
          }}
        >
          <div style={{ maxWidth: '760px' }}>
            <h3
              style={{
                fontSize: '1.3rem',
                fontWeight: '700',
                color: '#fff',
                marginBottom: '8px',
              }}
            >
              Need Dedicated Forward Deployment Engineers or Custom Enterprise SLAs?
            </h3>
            <p style={{ color: '#94a3b8', fontSize: '0.98rem', lineHeight: '1.6' }}>
              We scope multi-team AI transformations, private VPC/on-premise model deployments, and dedicated pre/post-training GPU pipelines tailored to your security and compliance requirements.
            </p>
          </div>
          <button
            type="button"
            onClick={() => router.push('/book-consultation')}
            style={{
              padding: '14px 28px',
              borderRadius: '12px',
              border: 'none',
              background: 'linear-gradient(135deg, #4A55FF, #ff6f00)',
              color: '#fff',
              fontWeight: '700',
              cursor: 'pointer',
              fontSize: '0.95rem',
            }}
          >
            Scope Enterprise Engagement →
          </button>
        </div>
      </div>

      <style jsx>{`
        .pricing-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.45);
        }
        .pricing-cta:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(74, 85, 255, 0.4);
        }
      `}</style>
    </section>
  );
}

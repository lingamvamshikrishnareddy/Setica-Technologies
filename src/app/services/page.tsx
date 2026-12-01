'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase/firestore';
import PricingSection from '@/components/sections/PricingSection';
import {
  AI_DELIVERY_PIPELINE,
  AI_SERVICES,
  PRODUCT_SERVICES,
  SERVICES_SITE,
  WHY_US_STATS,
  type ServiceOffering,
} from '@/data/servicesCatalog';

function ServiceCard({
  service,
  onAction,
}: {
  service: ServiceOffering;
  onAction: () => void;
}) {
  return (
    <div className="service-card">
      <div style={{ position: 'relative', zIndex: 1 }}>
        {service.phase && (
          <p
            style={{
              fontSize: '0.75rem',
              fontWeight: '700',
              letterSpacing: '0.08em',
              color: '#818cf8',
              marginBottom: '12px',
            }}
          >
            {service.phase}
          </p>
        )}

        <div
          style={{
            width: '68px',
            height: '68px',
            marginBottom: '22px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '18px',
            background:
              'linear-gradient(135deg, rgba(74, 85, 255, 0.15), rgba(255, 111, 0, 0.15))',
            backdropFilter: 'blur(10px)',
            transition: 'all 0.4s ease',
          }}
          className="service-icon"
        >
          <i
            className={service.icon}
            style={{
              fontSize: '1.85rem',
              background: 'linear-gradient(135deg, #4A55FF, #ff6f00)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          />
        </div>

        <h3
          style={{
            fontSize: '1.45rem',
            marginBottom: '12px',
            color: 'var(--text-color)',
            fontWeight: '700',
          }}
        >
          {service.title}
        </h3>
        <p
          style={{
            fontSize: '0.95rem',
            lineHeight: '1.7',
            color: 'var(--text-muted)',
            marginBottom: '22px',
          }}
        >
          {service.description}
        </p>

        <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px 0' }}>
          {service.features.map((feature) => (
            <li
              key={feature}
              style={{
                padding: '9px 0',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
                fontSize: '0.9rem',
                color: 'var(--text-muted)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
              }}
            >
              <i
                className="fas fa-check-circle"
                style={{
                  color: '#4A55FF',
                  fontSize: '0.85rem',
                  minWidth: '16px',
                  marginTop: '4px',
                }}
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={onAction}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 24px',
            background: 'rgba(74, 85, 255, 0.1)',
            color: '#818cf8',
            borderRadius: '12px',
            fontWeight: '600',
            fontSize: '0.9rem',
            transition: 'all 0.3s ease',
            border: '1px solid rgba(74, 85, 255, 0.25)',
            cursor: 'pointer',
          }}
          className="service-cta"
        >
          Book Consultation <i className="fas fa-arrow-right" />
        </button>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  useEffect(() => {
    document.body.classList.add('loaded');
  }, []);

  const handleBookConsultation = () => {
    router.push('/book-consultation');
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');

    try {
      await addDoc(collection(db, 'contact-messages'), {
        name: formData.name,
        email: formData.email,
        message: formData.message,
        source: SERVICES_SITE.url,
        timestamp: serverTimestamp(),
        status: 'new',
      });

      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });

      setTimeout(() => {
        setSubmitStatus('');
      }, 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <header
        style={{
          minHeight: '72vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          position: 'relative',
          padding: '130px 5% 80px',
          background:
            'linear-gradient(135deg, #0b1120 0%, #151e34 50%, #1e293b 100%)',
          overflow: 'hidden',
        }}
        className="services-hero"
      >
        <div
          className="services-hero-content"
          style={{
            position: 'relative',
            zIndex: 2,
            maxWidth: '940px',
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
              marginBottom: '20px',
            }}
          >
            services.setica.in · Enterprise AI &amp; Engineering Services
          </span>
          <h1>AI Engineering, Model Deployment &amp; Development Services</h1>
          <p>
            From pre-training data prep and cleaning to fine-tuning, post-training alignment,
            production model deployment, and embedded Forward Deployment Engineers—we help
            enterprises ship reliable AI and software systems.
          </p>
          <div
            style={{
              marginTop: '30px',
              display: 'flex',
              justifyContent: 'center',
              gap: '14px',
              flexWrap: 'wrap',
            }}
          >
            <button
              type="button"
              onClick={handleBookConsultation}
              style={{
                padding: '14px 28px',
                borderRadius: '12px',
                border: 'none',
                background: 'linear-gradient(135deg, #4A55FF, #ff6f00)',
                color: '#fff',
                fontWeight: '700',
                cursor: 'pointer',
                fontSize: '0.98rem',
              }}
            >
              Book Free AI &amp; Engineering Consultation
            </button>
            <a
              href="#ai-services"
              style={{
                padding: '14px 28px',
                borderRadius: '12px',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#fff',
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '0.98rem',
              }}
            >
              Explore AI Services
            </a>
          </div>
        </div>
      </header>

      {/* Enterprise AI Delivery Pipeline */}
      <section
        style={{
          padding: '85px 5%',
          background: '#080b12',
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
        }}
      >
        <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2
              style={{
                fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
                marginBottom: '14px',
                color: 'var(--text-color)',
              }}
            >
              How We Deliver Enterprise AI
            </h2>
            <p
              style={{
                fontSize: '1.08rem',
                color: 'var(--text-muted)',
                maxWidth: '740px',
                margin: '0 auto',
              }}
            >
              A disciplined four-stage lifecycle taking your data from raw files to
              quantized, evaluated, and embedded production AI systems.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '24px',
            }}
          >
            {AI_DELIVERY_PIPELINE.map((item) => (
              <div
                key={item.step}
                style={{
                  padding: '28px',
                  borderRadius: '18px',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                }}
              >
                <span
                  style={{
                    fontSize: '0.85rem',
                    fontWeight: '800',
                    color: '#818cf8',
                    letterSpacing: '0.08em',
                  }}
                >
                  STEP {item.step}
                </span>
                <h3
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: '700',
                    color: '#fff',
                    marginTop: '10px',
                    marginBottom: '10px',
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.92rem',
                    color: 'var(--text-muted)',
                    lineHeight: '1.6',
                  }}
                >
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Engineering & Enterprise Services */}
      <section
        id="ai-services"
        style={{
          padding: '100px 5%',
          background:
            'linear-gradient(to bottom, var(--dark-bg), var(--dark-card))',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <h2
            style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              marginBottom: '16px',
              color: 'var(--text-color)',
            }}
          >
            AI Engineering &amp; Enterprise Services
          </h2>
          <p
            style={{
              fontSize: '1.1rem',
              color: 'var(--text-muted)',
              maxWidth: '760px',
              margin: '0 auto',
            }}
          >
            Specialized teams for data preparation, pre/post-training, fine-tuning,
            production deployment, and embedded Forward Deployment Engineers.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '34px',
            maxWidth: '1400px',
            margin: '0 auto',
          }}
          className="services-grid"
        >
          {AI_SERVICES.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onAction={handleBookConsultation}
            />
          ))}
        </div>
      </section>

      {/* Software & Digital Product Services */}
      <section
        id="product-services"
        style={{
          padding: '90px 5%',
          background:
            'linear-gradient(to bottom, var(--dark-card), var(--dark-bg))',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <h2
            style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              marginBottom: '16px',
              color: 'var(--text-color)',
            }}
          >
            App, Web &amp; Growth Engineering Services
          </h2>
          <p
            style={{
              fontSize: '1.1rem',
              color: 'var(--text-muted)',
              maxWidth: '700px',
              margin: '0 auto',
            }}
          >
            Full-cycle product development, automation, and launch media to bring
            your AI or software product to market.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '34px',
            maxWidth: '1400px',
            margin: '0 auto',
          }}
          className="services-grid"
        >
          {PRODUCT_SERVICES.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onAction={handleBookConsultation}
            />
          ))}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section
        style={{
          padding: '90px 5%',
          background: 'var(--dark-bg)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <h2
            style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              marginBottom: '16px',
              color: 'var(--text-color)',
            }}
          >
            Why Choose Setica Services?
          </h2>
          <p
            style={{
              fontSize: '1.15rem',
              color: 'var(--text-muted)',
              maxWidth: '700px',
              margin: '0 auto',
            }}
          >
            Proven track record shipping production software and applied AI systems.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '32px',
            maxWidth: '1200px',
            margin: '0 auto',
          }}
        >
          {WHY_US_STATS.map((stat) => (
            <div
              key={stat.label}
              style={{
                textAlign: 'center',
                padding: '38px 26px',
                background: 'rgba(255, 255, 255, 0.03)',
                backdropFilter: 'blur(10px)',
                borderRadius: '20px',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                transition: 'all 0.3s ease',
              }}
              className="stat-card"
            >
              <i
                className={stat.icon}
                style={{
                  fontSize: '2.75rem',
                  background: 'linear-gradient(135deg, #4A55FF, #ff6f00)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                  marginBottom: '18px',
                  display: 'block',
                }}
              />
              <h3
                style={{
                  fontSize: '2.75rem',
                  fontWeight: '800',
                  color: 'var(--text-color)',
                  marginBottom: '8px',
                }}
              >
                {stat.number}
              </h3>
              <p
                style={{
                  fontSize: '1.15rem',
                  fontWeight: '600',
                  color: '#818cf8',
                  marginBottom: '12px',
                }}
              >
                {stat.label}
              </p>
              <p
                style={{
                  fontSize: '0.9rem',
                  color: 'var(--text-muted)',
                  lineHeight: '1.6',
                }}
              >
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Shared Pricing Section */}
      <PricingSection defaultTab="ai" showCurrencySelector={false} />

      {/* CTA Section with Contact Form */}
      <section
        style={{
          padding: '80px 5%',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          position: 'relative',
        }}
      >
        <div
          style={{
            maxWidth: '800px',
            margin: '0 auto',
            textAlign: 'center',
          }}
        >
          <h2
            style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              marginBottom: '1rem',
              color: 'var(--text-color)',
            }}
          >
            Ready to Deploy AI &amp; Software That Scales?
          </h2>
          <p
            style={{
              fontSize: '1.15rem',
              color: 'var(--text-muted)',
              marginBottom: '2.5rem',
            }}
          >
            Tell us about your dataset, model deployment goals, Forward Deployment Engineer
            needs, or product build.
          </p>

          <form
            onSubmit={handleSubmit}
            style={{
              background: 'rgba(255, 255, 255, 0.03)',
              backdropFilter: 'blur(10px)',
              padding: '40px',
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              textAlign: 'left',
            }}
          >
            <div style={{ marginBottom: '22px' }}>
              <label
                style={{
                  display: 'block',
                  marginBottom: '8px',
                  color: 'var(--text-color)',
                  fontWeight: '600',
                  fontSize: '0.95rem',
                }}
              >
                Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                style={{
                  width: '100%',
                  padding: '14px 18px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                  color: 'var(--text-color)',
                  fontSize: '1rem',
                  outline: 'none',
                }}
              />
            </div>

            <div style={{ marginBottom: '22px' }}>
              <label
                style={{
                  display: 'block',
                  marginBottom: '8px',
                  color: 'var(--text-color)',
                  fontWeight: '600',
                  fontSize: '0.95rem',
                }}
              >
                Email *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                style={{
                  width: '100%',
                  padding: '14px 18px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                  color: 'var(--text-color)',
                  fontSize: '1rem',
                  outline: 'none',
                }}
              />
            </div>

            <div style={{ marginBottom: '28px' }}>
              <label
                style={{
                  display: 'block',
                  marginBottom: '8px',
                  color: 'var(--text-color)',
                  fontWeight: '600',
                  fontSize: '0.95rem',
                }}
              >
                Project / AI Service Scope *
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={5}
                placeholder="Share details on data prep, fine-tuning, pre/post-training, model deployment, FDE needs, or app build..."
                style={{
                  width: '100%',
                  padding: '14px 18px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                  color: 'var(--text-color)',
                  fontSize: '1rem',
                  outline: 'none',
                  resize: 'vertical',
                  fontFamily: 'inherit',
                }}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                width: '100%',
                padding: '16px 40px',
                background: isSubmitting
                  ? 'rgba(74, 85, 255, 0.5)'
                  : 'linear-gradient(135deg, #4A55FF, #ff6f00)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontWeight: '700',
                fontSize: '1.05rem',
                cursor: isSubmitting ? 'not-allowed' : 'pointer',
              }}
              className="submit-btn"
            >
              {isSubmitting ? 'SENDING...' : 'SEND INQUIRY →'}
            </button>

            {submitStatus === 'success' && (
              <div
                style={{
                  marginTop: '20px',
                  padding: '15px',
                  background: 'rgba(34, 197, 94, 0.1)',
                  border: '1px solid rgba(34, 197, 94, 0.3)',
                  borderRadius: '12px',
                  color: '#22c55e',
                  textAlign: 'center',
                  fontWeight: '600',
                }}
              >
                ✓ Message sent successfully! We&apos;ll get back to you within 24 hours.
              </div>
            )}

            {submitStatus === 'error' && (
              <div
                style={{
                  marginTop: '20px',
                  padding: '15px',
                  background: 'rgba(239, 68, 68, 0.1)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  borderRadius: '12px',
                  color: '#ef4444',
                  textAlign: 'center',
                  fontWeight: '600',
                }}
              >
                ✕ Something went wrong. Please try again or email us directly.
              </div>
            )}
          </form>

          <p
            style={{
              marginTop: '25px',
              color: 'var(--text-muted)',
              fontSize: '0.9rem',
            }}
          >
            Or email us directly at{' '}
            <a
              href={`mailto:${SERVICES_SITE.email}`}
              style={{
                color: '#818cf8',
                textDecoration: 'none',
                fontWeight: '600',
              }}
            >
              {SERVICES_SITE.email}
            </a>
          </p>
        </div>
      </section>

      <style jsx>{`
        .stat-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 60px rgba(74, 85, 255, 0.25);
          border-color: rgba(74, 85, 255, 0.3);
        }
        .service-cta:hover {
          background: rgba(74, 85, 255, 0.2) !important;
          border-color: rgba(74, 85, 255, 0.45) !important;
          transform: translateX(4px);
        }
        .submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(74, 85, 255, 0.4);
        }
        @media (max-width: 768px) {
          .services-grid {
            grid-template-columns: 1fr !important;
            gap: 26px !important;
          }
        }
      `}</style>
    </>
  );
}

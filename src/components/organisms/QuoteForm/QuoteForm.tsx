import React, { useState, useEffect } from 'react';
import { CONTENT } from '../../../constants/content';
import { Section } from '../../atoms/Section/Section';
import { Typography } from '../../atoms/Typography/Typography';
import { Button } from '../../atoms/Button/Button';
import { FormField } from '../../molecules/FormField/FormField';
import { Icon } from '../../atoms/Icon/Icon';
import { siteFeatures } from '../../../config/siteFeatures';

export const QuoteForm: React.FC = () => {
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    postcode: '',
    serviceNeeded: '',
    urgent: false,
    message: '',
    pageUrl: '',
    utm_source: '',
    utm_medium: '',
    utm_campaign: '',
    website: '', // Honeypot field
  });

  // UI State
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  // Populate metadata and UTMs on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      setFormData(prev => ({
        ...prev,
        pageUrl: window.location.href,
        utm_source: params.get('utm_source') || '',
        utm_medium: params.get('utm_medium') || '',
        utm_campaign: params.get('utm_campaign') || '',
      }));
    }
  }, []);

  // Handlers
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === 'phone') {
      // Allow only digits, spaces, plus, minus, and parentheses
      const filteredValue = value.replace(/[^0-9+\s\-()]/g, '');
      setFormData(prev => ({ ...prev, [name]: filteredValue }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    setErrorMessage('');
  };

  const handleToggleUrgent = () => {
    setFormData(prev => ({ ...prev, urgent: !prev.urgent }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Client-side Validation
    const nameTrimmed = formData.name.trim();
    const phoneTrimmed = formData.phone.trim();
    
    if (!nameTrimmed || !phoneTrimmed) {
      setErrorMessage('Name and phone number are required.');
      return;
    }

    // Phone format validation (digits, spaces, +, -, and parentheses only, 5-20 characters)
    const phoneRegex = /^[0-9+\s\-()]{5,20}$/;
    if (!phoneRegex.test(phoneTrimmed)) {
      setErrorMessage('Please enter a valid phone number (digits, spaces, and symbols only, 5-20 characters).');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    const payload = {
      name: nameTrimmed,
      phone: phoneTrimmed,
      postcode: formData.postcode.trim(),
      serviceNeeded: formData.serviceNeeded.trim(),
      urgent: formData.urgent,
      message: formData.message.trim(),
      pageUrl: formData.pageUrl,
      utm_source: formData.utm_source,
      utm_medium: formData.utm_medium,
      utm_campaign: formData.utm_campaign,
      userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
      website: formData.website, // Honeypot
    };

    try {
      if (!siteFeatures.zapierWebhookUrl) {
        throw new Error('Zapier Webhook URL is not configured.');
      }

      // Submit data using POST to the Zapier Webhook endpoint.
      // Zapier has native CORS support and handles standard JSON payloads.
      const response = await fetch(siteFeatures.zapierWebhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Server returned status ${response.status}: ${response.statusText}`);
      }

      // Transition to success screen on successful POST
      setStatus('success');

    } catch (err) {
      console.error('Zapier webhook submission error:', err);
      setErrorMessage((err as Error).message || 'Failed to submit quote request. Please try calling directly.');
      setStatus('error');
    }
  };

  return (
    <Section id="quote" className="mb-[var(--spacing-section-padding-lg)] h-full">
      <div className="glass-card rounded-3xl p-8 border border-white/10 h-full flex flex-col min-h-[480px]">
        {/* Case 1: Form is Enabled */}
        {siteFeatures.quoteForm ? (
          <div className="flex flex-col h-full flex-grow">
            {status === 'idle' && (
              <>
                <Typography variant="h2" className="mb-2 text-white">{CONTENT.quote.title}</Typography>
                <Typography variant="body" className="text-[var(--color-on-primary-container)] mb-8">{CONTENT.quote.subtitle}</Typography>
                
                <form className="space-y-4 flex-grow" onSubmit={handleSubmit}>
                  {/* Honeypot field (hidden from screen readers & visual layout, but filled by bots) */}
                  <div 
                    style={{ position: 'absolute', opacity: 0, left: '-9999px', top: '-9999px', height: 0, width: 0, overflow: 'hidden' }} 
                    aria-hidden="true"
                  >
                    <label htmlFor="website">Leave this field blank</label>
                    <input 
                      id="website"
                      type="text" 
                      name="website" 
                      value={formData.website} 
                      onChange={handleChange} 
                      tabIndex={-1} 
                      autoComplete="off" 
                    />
                  </div>

                  <FormField 
                    label="Name *" 
                    placeholder="Enter your name" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    maxLength={80}
                  />
                  
                  <FormField 
                    label="Phone *" 
                    type="tel" 
                    placeholder="Enter your phone number" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    maxLength={30}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField 
                      label="Postcode" 
                      placeholder="e.g. FY1" 
                      name="postcode"
                      value={formData.postcode}
                      onChange={handleChange}
                      maxLength={20}
                    />
                    
                    <div className="flex flex-col">
                      <Typography variant="caption" className="text-[var(--color-secondary)] block mb-2">
                        Service Needed
                      </Typography>
                      <select
                        name="serviceNeeded"
                        value={formData.serviceNeeded}
                        onChange={handleChange}
                        className="w-full bg-[#121c33] border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[var(--color-secondary)] focus:ring-1 focus:ring-[var(--color-secondary)] outline-none transition-all appearance-none cursor-pointer"
                        style={{
                          backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
                          backgroundRepeat: 'no-repeat',
                          backgroundPosition: 'right 1rem center',
                          backgroundSize: '1.2em'
                        }}
                      >
                        <option value="" className="bg-[var(--color-deep-navy)] text-white/50">Select a service...</option>
                        {CONTENT.services.map((service, index) => (
                          <option key={index} value={service.title} className="bg-[var(--color-deep-navy)] text-white">
                            {service.title}
                          </option>
                        ))}
                        <option value="Other / Not Listed" className="bg-[var(--color-deep-navy)] text-white">Other / Not Listed</option>
                      </select>
                    </div>
                  </div>

                  {/* Dynamic Urgent Toggle */}
                  <div className="flex flex-col gap-2">
                    <Typography variant="caption" className="text-[var(--color-secondary)]">
                      Urgency
                    </Typography>
                    <button
                      type="button"
                      onClick={handleToggleUrgent}
                      className={`w-full flex items-center justify-between border rounded-xl px-4 py-3 transition-all ${
                        formData.urgent 
                          ? 'bg-red-500/10 border-red-500/40 text-red-200 shadow-[0_0_15px_rgba(239,68,68,0.1)]' 
                          : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
                      }`}
                    >
                      <span className="flex items-center gap-2 font-medium text-sm">
                        <Icon 
                          name={formData.urgent ? "alert-triangle" : "circle"} 
                          className={formData.urgent ? "text-red-500 animate-pulse" : "text-white/40"} 
                          size={18} 
                        />
                        Yes, this issue is urgent
                      </span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-bold ${
                        formData.urgent ? 'bg-red-500/20 text-red-400' : 'bg-white/10 text-white/60'
                      }`}>
                        {formData.urgent ? 'Urgent' : 'Standard'}
                      </span>
                    </button>
                  </div>

                  <FormField 
                    label="Message" 
                    type="textarea" 
                    placeholder="Briefly describe what you need help with" 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    maxLength={1000}
                  />

                  {errorMessage && (
                    <Typography variant="caption" className="text-red-400 block font-medium">
                      {errorMessage}
                    </Typography>
                  )}

                  <Button fullWidth className="mt-4 py-3.5" type="submit">
                    Submit Request
                  </Button>
                </form>

                <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
                  {CONTENT.quote.features.map((feature, idx) => (
                    <Typography key={idx} variant="label" className="flex items-center gap-2 text-[var(--color-on-primary-container)] normal-case tracking-normal">
                      <Icon name="check" size={20} className="text-[var(--color-secondary)]" />
                      {feature}
                    </Typography>
                  ))}
                </div>
              </>
            )}

            {/* loading state */}
            {status === 'loading' && (
              <div className="flex flex-col items-center justify-center flex-grow py-12 text-center">
                <div className="w-12 h-12 border-4 border-[var(--color-secondary)]/20 border-t-[var(--color-secondary)] rounded-full animate-spin mb-6"></div>
                <Typography variant="h3" className="text-white mb-2 font-semibold">Submitting Request</Typography>
                <Typography variant="body" className="text-[var(--color-on-primary-container)]">Please wait while we log your quote request...</Typography>
              </div>
            )}

            {/* success state */}
            {status === 'success' && (
              <div className="flex flex-col items-center justify-center flex-grow py-12 text-center">
                <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center text-emerald-400 mb-6 shadow-[0_0_20px_rgba(16,185,129,0.1)]">
                  <Icon name="check" size={32} />
                </div>
                <Typography variant="h3" className="text-white mb-4 font-semibold">Thank You!</Typography>
                <Typography variant="body" className="text-[var(--color-on-primary-container)] mb-8 max-w-md">
                  Thanks — your request has been sent. {CONTENT.company.name} will get back to you shortly. If it’s urgent, please call now.
                </Typography>
                <Button href={`tel:${CONTENT.company.phone}`} variant="primary" className="px-8 py-4 text-base font-semibold shadow-lg shadow-[var(--color-secondary)]/10">
                  <Icon name="phone" size={20} />
                  Call Now
                </Button>
              </div>
            )}

            {/* error state */}
            {status === 'error' && (
              <div className="flex flex-col items-center justify-center flex-grow py-12 text-center">
                <div className="w-16 h-16 bg-red-500/10 border border-red-500/30 rounded-full flex items-center justify-center text-red-400 mb-6 shadow-[0_0_20px_rgba(239,68,68,0.1)]">
                  <Icon name="alert-triangle" size={32} />
                </div>
                <Typography variant="h3" className="text-white mb-4 font-semibold">Submission Failed</Typography>
                <Typography variant="body" className="text-[var(--color-on-primary-container)] mb-4 max-w-md">
                  Something went wrong. Please call {CONTENT.company.name} directly.
                </Typography>
                {errorMessage && (
                  <Typography variant="caption" className="text-red-400/80 font-mono text-xs block mb-8 px-4 py-2 bg-red-500/5 border border-red-500/10 rounded-lg max-w-md break-all">
                    Error Detail: {errorMessage}
                  </Typography>
                )}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    type="button" 
                    onClick={() => {
                      setStatus('idle');
                      setErrorMessage('');
                    }} 
                    variant="white"
                    className="px-6 py-4"
                  >
                    Try Again
                  </Button>
                  <Button href={`tel:${CONTENT.company.phone}`} variant="primary" className="px-8 py-4 text-base font-semibold shadow-lg shadow-[var(--color-secondary)]/10">
                    <Icon name="phone" size={20} />
                    Call Now
                  </Button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Case 2: Phone-Only Fallback Card */
          <div className="flex flex-col justify-center h-full text-center md:text-left flex-grow">
            <Typography variant="h2" className="mb-4 text-white">Need support?</Typography>
            <Typography variant="body" className="text-[var(--color-on-primary-container)] mb-8">
              Call {CONTENT.company.name} directly for fast local support across {CONTENT.company.areaCovered}.
            </Typography>
            <div className="flex justify-center md:justify-start mb-8">
              <Button href={`tel:${CONTENT.company.phone}`} variant="primary" className="px-8 py-4 text-lg">
                <Icon name="phone" size={24} />
                Call Now
              </Button>
            </div>
            <div className="space-y-2 mt-auto border-t border-white/10 pt-6">
              <div className="flex items-center gap-2 text-sm text-[var(--color-secondary)]">
                <Icon name="check-circle" size={16} /> Free estimates available
              </div>
              {siteFeatures.oapRatesBadge && (
                <div className="flex items-center gap-2 text-sm text-[var(--color-secondary)]">
                  <Icon name="check-circle" size={16} /> OAP special rates available
                </div>
              )}
              {siteFeatures.cardPaymentsBadge && (
                <div className="flex items-center gap-2 text-sm text-[var(--color-secondary)]">
                  <Icon name="credit-card" size={16} /> Card payments accepted
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </Section>
  );
};

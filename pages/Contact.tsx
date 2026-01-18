
import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, Twitter, Linkedin, Facebook, Instagram, Youtube, Loader2 } from 'lucide-react';
import { PostService } from '../lib/postService';
import { SiteSettings } from '../types';

export const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    setSettings(PostService.getSettings());
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('https://formspree.io/f/xojjerwn', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        alert('There was an issue sending your message. Please try again or contact us directly via email.');
      }
    } catch (error) {
      alert('A network error occurred. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!settings) return null;

  const socialLinks = [
    { icon: Twitter, url: settings.twitterUrl, label: 'Twitter', color: 'hover:text-blue-400' },
    { icon: Linkedin, url: settings.linkedinUrl, label: 'LinkedIn', color: 'hover:text-blue-700' },
    { icon: Facebook, url: settings.facebookUrl, label: 'Facebook', color: 'hover:text-blue-800' },
    { icon: Instagram, url: settings.instagramUrl, label: 'Instagram', color: 'hover:text-pink-600' },
    { icon: Youtube, url: settings.youtubeUrl, label: 'YouTube', color: 'hover:text-red-600' },
  ].filter(link => link.url);

  return (
    <div className="min-h-screen pt-20 pb-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">Get in Touch</h1>
          <p className="text-lg text-slate-600">
            Have a question about our research or interested in contributing? We'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 space-y-8">
              <h3 className="text-2xl font-bold text-slate-900">Contact Info</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-3 rounded-xl">
                    <Mail className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 uppercase tracking-wide">Email</p>
                    <p className="text-slate-600 font-medium">{settings.contactEmail}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-emerald-100 p-3 rounded-xl">
                    <Phone className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 uppercase tracking-wide">Phone</p>
                    <p className="text-slate-600">{settings.contactPhone}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-rose-100 p-3 rounded-xl">
                    <MapPin className="h-6 w-6 text-rose-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 uppercase tracking-wide">Office</p>
                    <p className="text-slate-600 whitespace-pre-line">{settings.contactAddress}</p>
                  </div>
                </div>
              </div>

              {socialLinks.length > 0 && (
                <div className="pt-8 border-t border-slate-100">
                   <p className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-4">Follow Us</p>
                   <div className="flex space-x-4">
                      {socialLinks.map((social, idx) => {
                        const Icon = social.icon;
                        return (
                          <a 
                            key={idx} 
                            href={social.url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className={`text-slate-400 transition-colors ${social.color}`}
                            aria-label={social.label}
                          >
                            <Icon className="h-6 w-6" />
                          </a>
                        );
                      })}
                   </div>
                </div>
              )}
            </div>

            <div className="bg-blue-600 p-8 rounded-[2rem] shadow-lg text-white">
              <h4 className="text-xl font-bold mb-4">Support Our Research</h4>
              <p className="text-blue-100 text-sm leading-relaxed mb-6">
                Your contributions help us maintain independent healthcare analysis. Consider subscribing to our Premium Executive Hub.
              </p>
              <button className="w-full bg-white text-blue-600 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors">
                Learn More
              </button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-sm border border-slate-100">
              {submitted ? (
                <div className="text-center py-20 space-y-6">
                  <div className="flex justify-center">
                    <CheckCircle className="h-20 w-20 text-emerald-500" />
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900">Message Sent!</h3>
                  <p className="text-slate-600 max-w-md mx-auto">
                    Thank you for reaching out. Your inquiry has been routed to <strong>{settings.contactEmail}</strong>. A member of our editorial team will respond within 24-48 hours.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-md"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label htmlFor="full_name" className="text-sm font-bold text-slate-700 uppercase tracking-wide">Full Name</label>
                      <input 
                        required
                        id="full_name"
                        name="full_name"
                        type="text" 
                        placeholder="John Doe" 
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-bold text-slate-700 uppercase tracking-wide">Work Email</label>
                      <input 
                        required
                        id="email"
                        name="email"
                        type="email" 
                        placeholder="john@hospital.org" 
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-bold text-slate-700 uppercase tracking-wide">Subject</label>
                    <select 
                      id="subject"
                      name="subject"
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    >
                      <option>General Inquiry</option>
                      <option>Editorial Partnership</option>
                      <option>Advertising / Sponsorship</option>
                      <option>Report a Bug</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-bold text-slate-700 uppercase tracking-wide">Message</label>
                    <textarea 
                      required
                      id="message"
                      name="message"
                      rows={6} 
                      placeholder="How can we help you?" 
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
                    ></textarea>
                  </div>
                  <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full md:w-auto px-10 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 disabled:bg-blue-400 transition-all shadow-lg flex items-center justify-center space-x-2"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="h-5 w-5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

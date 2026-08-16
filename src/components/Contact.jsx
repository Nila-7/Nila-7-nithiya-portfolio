import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle, Sparkles, Copy, ExternalLink } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { Github, Linkedin } from './BrandIcons';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    // Client-side validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill out all required fields (Name, Email, and Message).');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    try {
      if (!serviceId || !templateId || !publicKey) {
        throw new Error('EmailJS environment variables are missing. Please check your .env file.');
      }

      // Format submission time for template
      const submissionTime = new Date().toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      });

      // Send email via EmailJS with exact matching template parameters
      const templateParams = {
        name: formData.name,
        email: formData.email,
        title: formData.subject || 'Portfolio Contact Inquiry',
        message: formData.message,
        time: submissionTime,
        // Standard aliases for safety
        from_name: formData.name,
        from_email: formData.email,
        reply_to: formData.email,
        subject: formData.subject || 'Portfolio Contact Inquiry',
        to_email: 'nithiyanilasivakumar@gmail.com',
      };

      const response = await emailjs.send(serviceId, templateId, templateParams, publicKey);
      console.log('EmailJS submission response:', response.status, response.text);

      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error('EmailJS submit error:', error);
      setStatus('error');
      setErrorMessage(error?.text || error?.message || 'Failed to send email. Please try again or email directly.');
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-3 mb-16"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8b5cf6]/10 border border-[#8b5cf6]/20 text-xs font-semibold text-[#a855f7]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Get in Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-poppins text-white">
            Let's Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-[#8b5cf6]">Together</span>
          </h2>
          <p className="text-[#9ca3af] text-sm sm:text-base max-w-xl mx-auto">
            Available for web development, frontend implementation, React projects, or software engineering roles.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Direct Contact Cards Column */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-6">
              <h3 className="text-xl font-bold font-poppins text-white">Direct Communication</h3>
              <p className="text-xs text-[#9ca3af] leading-relaxed">
                Feel free to email me directly or connect via LinkedIn & GitHub. I typically respond within 24 hours.
              </p>

              {/* Contact Item: Email */}
              <div className="p-4 rounded-xl bg-[#12121e] border border-white/10 flex items-center justify-between gap-3 group hover:border-[#8b5cf6]/40 transition-colors">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="p-2.5 rounded-lg bg-[#8b5cf6]/15 text-[#8b5cf6] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="truncate">
                    <span className="text-[11px] text-[#9ca3af] block uppercase tracking-wider">Email Address</span>
                    <a 
                      href={`mailto:${personalInfo.email}`} 
                      className="text-xs sm:text-sm font-semibold text-white hover:text-[#8b5cf6] truncate block transition-colors"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-[#9ca3af] hover:text-white transition-colors shrink-0"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Contact Item: LinkedIn */}
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-[#12121e] border border-white/10 flex items-center justify-between gap-3 group hover:border-[#8b5cf6]/40 transition-colors block"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-[#8b5cf6]/15 text-[#8b5cf6] shrink-0">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] text-[#9ca3af] block uppercase tracking-wider">LinkedIn Profile</span>
                    <span className="text-xs sm:text-sm font-semibold text-white group-hover:text-[#8b5cf6] transition-colors">
                      linkedin.com/in/nithiyanila-sivakumar
                    </span>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#9ca3af] group-hover:text-white transition-colors" />
              </a>

              {/* Contact Item: GitHub */}
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-[#12121e] border border-white/10 flex items-center justify-between gap-3 group hover:border-[#8b5cf6]/40 transition-colors block"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-[#8b5cf6]/15 text-[#8b5cf6] shrink-0">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] text-[#9ca3af] block uppercase tracking-wider">GitHub Profile</span>
                    <span className="text-xs sm:text-sm font-semibold text-white group-hover:text-[#8b5cf6] transition-colors">
                      github.com/Nila_7
                    </span>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#9ca3af] group-hover:text-white transition-colors" />
              </a>

              {/* Contact Item: Location */}
              <div className="p-4 rounded-xl bg-[#12121e] border border-white/10 flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-[#8b5cf6]/15 text-[#8b5cf6] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] text-[#9ca3af] block uppercase tracking-wider">Location</span>
                  <span className="text-xs sm:text-sm font-semibold text-white">
                    {personalInfo.location} (Remote Worldwide)
                  </span>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Right Contact Form Column */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 relative overflow-hidden"
          >
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold font-poppins text-white">Send a Message</h3>
                <p className="text-xs text-[#9ca3af] mt-1">
                  Fill out the form below. Messages are sent directly via EmailJS to nithiyanilasivakumar@gmail.com.
                </p>
              </div>

              {/* Success Banner */}
              {status === 'success' && (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 flex items-center gap-3 text-xs sm:text-sm animate-in fade-in duration-300">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>Thank you! Your message has been sent successfully to nithiyanilasivakumar@gmail.com.</span>
                </div>
              )}

              {/* Error Banner */}
              {status === 'error' && (
                <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 flex items-center gap-3 text-xs sm:text-sm animate-in fade-in duration-300">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span>{errorMessage || 'Failed to send message. Please try again.'}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#e5e5e5]" htmlFor="name">
                      Your Name <span className="text-[#8b5cf6]">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Alex Johnson"
                      className="w-full px-4 py-3 rounded-xl bg-[#0a0a0f] border border-white/10 text-white text-xs sm:text-sm placeholder-[#9ca3af]/50 focus:outline-none focus:border-[#8b5cf6] focus:ring-1 focus:ring-[#8b5cf6] transition-all"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#e5e5e5]" htmlFor="email">
                      Your Email <span className="text-[#8b5cf6]">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="e.g. alex@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#0a0a0f] border border-white/10 text-white text-xs sm:text-sm placeholder-[#9ca3af]/50 focus:outline-none focus:border-[#8b5cf6] focus:ring-1 focus:ring-[#8b5cf6] transition-all"
                    />
                  </div>
                </div>

                {/* Subject Input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#e5e5e5]" htmlFor="subject">
                    Subject / Topic
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. React Frontend Project"
                    className="w-full px-4 py-3 rounded-xl bg-[#0a0a0f] border border-white/10 text-white text-xs sm:text-sm placeholder-[#9ca3af]/50 focus:outline-none focus:border-[#8b5cf6] focus:ring-1 focus:ring-[#8b5cf6] transition-all"
                  />
                </div>

                {/* Message Textarea */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#e5e5e5]" htmlFor="message">
                    Project Details / Message <span className="text-[#8b5cf6]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Describe your project, timeline, or message..."
                    className="w-full px-4 py-3 rounded-xl bg-[#0a0a0f] border border-white/10 text-white text-xs sm:text-sm placeholder-[#9ca3af]/50 focus:outline-none focus:border-[#8b5cf6] focus:ring-1 focus:ring-[#8b5cf6] transition-all resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-poppins font-bold text-sm text-white bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] hover:from-[#9353d3] hover:to-[#6d28d9] shadow-lg shadow-purple-600/30 hover:shadow-purple-600/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'submitting' ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Sending Email...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

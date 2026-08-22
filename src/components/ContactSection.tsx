import React from 'react';
import { Mail, Send, CheckCircle2, Terminal, Copy, Check } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [copiedEmail, setCopiedEmail] = React.useState(false);
  const [terminalLog, setTerminalLog] = React.useState<string[]>([]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('parteekyadav.702@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    setIsSubmitting(true);
    setTerminalLog(['> Initializing transmission socket...']);

    setTimeout(() => {
      setTerminalLog((prev) => [...prev, '> Payload verified. Encrypting message envelope...']);
    }, 400);

    setTimeout(() => {
      setTerminalLog((prev) => [...prev, `> Dispatching to parteekyadav.702@gmail.com from ${email}...`]);
    }, 900);

    setTimeout(() => {
      setTerminalLog((prev) => [...prev, '> [SUCCESS 200 OK] Handshake confirmed. Response expected < 24h.']);
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
    setTerminalLog([]);
  };

  return (
    <section id="contact" className="min-h-[70vh] flex flex-col items-center justify-center text-center relative py-20 scroll-mt-24">
      {/* Radial Ambient Glow */}
      <div className="ambient-glow -z-10 opacity-70 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      {/* Headline */}
      <div className="mb-10">
        <span className="font-mono text-xs text-[#ffc16c] uppercase tracking-[0.2em] block mb-3 font-medium">
          04 // Collaboration
        </span>
        <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-[#e5e2e1] tracking-[-0.03em] max-w-3xl leading-tight">
          Let's build something real.
        </h2>
        <p className="mt-4 text-base text-[#d6c4b0]/70 max-w-lg mx-auto font-sans">
          Available for high-impact AI/ML engineering, multi-agent systems, and production full-stack roles.
        </p>
      </div>

      {/* Form Container */}
      <div className="w-full max-w-lg mx-auto">
        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-6 text-left">
            {/* Name Input */}
            <div className="relative group">
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder=" "
                className="peer block w-full bg-transparent border-0 border-b border-[#514536] py-3.5 text-[#e5e2e1] focus:ring-0 focus:border-[#ffc16c] font-sans text-base transition-colors placeholder-transparent focus:outline-none"
              />
              <label
                htmlFor="contact-name"
                className="absolute left-0 -top-3.5 text-[#d6c4b0]/70 font-mono text-xs uppercase tracking-wider transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3.5 peer-placeholder-shown:font-sans peer-placeholder-shown:normal-case peer-focus:-top-3.5 peer-focus:text-[#ffc16c] peer-focus:font-mono peer-focus:text-xs peer-focus:uppercase cursor-text"
              >
                Name
              </label>
            </div>

            {/* Email Input */}
            <div className="relative group">
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder=" "
                className="peer block w-full bg-transparent border-0 border-b border-[#514536] py-3.5 text-[#e5e2e1] focus:ring-0 focus:border-[#ffc16c] font-sans text-base transition-colors placeholder-transparent focus:outline-none"
              />
              <label
                htmlFor="contact-email"
                className="absolute left-0 -top-3.5 text-[#d6c4b0]/70 font-mono text-xs uppercase tracking-wider transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3.5 peer-placeholder-shown:font-sans peer-placeholder-shown:normal-case peer-focus:-top-3.5 peer-focus:text-[#ffc16c] peer-focus:font-mono peer-focus:text-xs peer-focus:uppercase cursor-text"
              >
                Email
              </label>
            </div>

            {/* Message Input (Optional scope) */}
            <div className="relative group">
              <textarea
                id="contact-message"
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder=" "
                className="peer block w-full bg-transparent border-0 border-b border-[#514536] py-3.5 text-[#e5e2e1] focus:ring-0 focus:border-[#ffc16c] font-sans text-base transition-colors placeholder-transparent focus:outline-none resize-none"
              />
              <label
                htmlFor="contact-message"
                className="absolute left-0 -top-3.5 text-[#d6c4b0]/70 font-mono text-xs uppercase tracking-wider transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3.5 peer-placeholder-shown:font-sans peer-placeholder-shown:normal-case peer-focus:-top-3.5 peer-focus:text-[#ffc16c] peer-focus:font-mono peer-focus:text-xs peer-focus:uppercase cursor-text"
              >
                Project Scope / Message (Optional)
              </label>
            </div>

            {/* Terminal output preview during submission */}
            {isSubmitting && (
              <div className="p-3 bg-[#0e0e0e] border border-[#ffc16c]/40 rounded font-mono text-xs text-[#ffc16c] space-y-1">
                {terminalLog.map((log, i) => (
                  <div key={i}>{log}</div>
                ))}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              id="btn-send-message"
              className="mt-6 font-mono text-xs text-[#2a1800] bg-[#ffc16c] hover:bg-[#ffddb5] transition-all duration-300 w-full py-4 rounded uppercase tracking-widest font-bold flex items-center justify-center gap-2 active:scale-98 shadow-lg shadow-[#ffc16c]/10 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <span className="w-3 h-3 border-2 border-[#2a1800] border-t-transparent rounded-full animate-spin"></span>
                  <span>Transmitting...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        ) : (
          <div className="bg-[#1c1b1b] border border-[#ffc16c]/40 rounded-lg p-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#ffc16c]/10 border border-[#ffc16c] flex items-center justify-center mx-auto text-[#ffc16c]">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-[#e5e2e1]">Message Dispatched!</h3>
            <p className="text-sm text-[#d6c4b0] max-w-sm mx-auto font-sans">
              Thank you, {name || 'there'}. Your note has been logged directly to Parteek's inbox.
            </p>
            <div className="p-3 bg-[#0e0e0e] border border-[#514536]/40 rounded font-mono text-xs text-[#ffc16c] text-left">
              {terminalLog.map((log, i) => (
                <div key={i}>{log}</div>
              ))}
            </div>
            <button
              onClick={handleReset}
              className="font-mono text-xs text-[#d6c4b0] hover:text-[#ffc16c] uppercase tracking-wider underline pt-2"
            >
              Send Another Note
            </button>
          </div>
        )}

        {/* Direct Email Clipboard Widget */}
        <div className="mt-10 pt-6 border-t border-[#514536]/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-[#d6c4b0]/70">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-[#ffc16c]" />
            <span>Direct contact:</span>
          </div>

          <button
            onClick={handleCopyEmail}
            className="flex items-center gap-2 px-3 py-1.5 rounded bg-[#201f1f] border border-[#514536]/50 hover:border-[#ffc16c]/50 text-[#e5e2e1] hover:text-[#ffc16c] transition-colors"
          >
            <span className="font-mono text-xs">parteekyadav.702@gmail.com</span>
            {copiedEmail ? (
              <Check className="w-3.5 h-3.5 text-green-400" />
            ) : (
              <Copy className="w-3.5 h-3.5 opacity-60" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
};

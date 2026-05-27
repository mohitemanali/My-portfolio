import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "../components/SectionHeader";
import { FiMail, FiPhone, FiMapPin, FiLinkedin, FiGithub, FiSend, FiCheckCircle } from "react-icons/fi";
import confetti from "canvas-confetti";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMsg("All fields are required.");
      return;
    }
    
    setIsSubmitting(true);
    setErrorMsg("");

    // Simulate sending email
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: "", email: "", message: "" });
      
      // Trigger premium celebration confetti
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#7c6aff", "#d946ef", "#06b6d4", "#e8c97a"]
      });
    }, 1200);
  };

  return (
    <section id="contact" className="py-20 md:py-28 px-6 md:px-12 relative overflow-hidden bg-bgDark">
      {/* Background Grids */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="absolute top-[10%] left-[20%] w-[350px] h-[350px] bg-accentViolet/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="Get In Touch"
          title="Connect With Me"
          subtitle="Let's build intelligent algorithms or build modern applications together"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
          
          {/* Direct Details & Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <h3 className="font-syne text-xl font-bold text-white mb-6">
                Contact Information
              </h3>
              
              <div className="space-y-6">
                
                {/* Email Info */}
                <a
                  href="mailto:mohitemanali327@gmail.com"
                  className="flex items-center gap-4 p-4 rounded-xl bg-surfaceDark border border-white/5 hover:border-accentViolet/30 transition-all group"
                >
                  <div className="p-3 rounded-lg bg-surfaceDark2 text-accentViolet group-hover:scale-110 transition-transform">
                    <FiMail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-textMuted block">Email Address</span>
                    <span className="font-mono text-sm text-textLight">mohitemanali327@gmail.com</span>
                  </div>
                </a>

                {/* Phone Info */}
                <a
                  href="tel:+916366801124"
                  className="flex items-center gap-4 p-4 rounded-xl bg-surfaceDark border border-white/5 hover:border-accentCyan/30 transition-all group"
                >
                  <div className="p-3 rounded-lg bg-surfaceDark2 text-accentCyan group-hover:scale-110 transition-transform">
                    <FiPhone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-textMuted block">Phone Number</span>
                    <span className="font-mono text-sm text-textLight">6366801124</span>
                  </div>
                </a>

                {/* Location Info */}
                <div className="flex items-center gap-4 p-4 rounded-xl bg-surfaceDark border border-white/5 hover:border-accentGold/30 transition-all group">
                  <div className="p-3 rounded-lg bg-surfaceDark2 text-accentGold group-hover:scale-110 transition-transform">
                    <FiMapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-textMuted block">Work Location</span>
                    <span className="font-mono text-sm text-textLight">Bangalore, India</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Socials Connection */}
            <div className="mt-10 pt-8 border-t border-white/5">
              <h4 className="font-mono text-[10px] uppercase text-textMuted tracking-widest mb-4">
                Social Networks:
              </h4>
              <div className="flex gap-4">
                <a
                  href="https://linkedin.com/in/manalimohite"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/5 bg-surfaceDark font-mono text-xs text-textMuted hover:text-accentViolet hover:border-accentViolet/50 transition-all"
                >
                  <FiLinkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://github.com/manalimohite"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/5 bg-surfaceDark font-mono text-xs text-textMuted hover:text-accentCyan hover:border-accentCyan/50 transition-all"
                >
                  <FiGithub className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form Pane */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 glass-card p-8 md:p-10 rounded-2xl border border-white/5 relative overflow-hidden"
          >
            {/* Corner glowing strip */}
            <div className="absolute top-0 right-0 w-full h-[2px] bg-gradient-to-r from-accentCyan via-accentFuchsia to-accentViolet" />

            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <h3 className="font-syne text-xl font-bold text-white mb-2">
                    Send Me A Message
                  </h3>
                  
                  {errorMsg && (
                    <div className="text-xs font-mono text-red-400 bg-red-400/5 border border-red-400/20 p-3 rounded">
                      {errorMsg}
                    </div>
                  )}

                  {/* Name field */}
                  <div className="relative">
                    <input
                      type="text"
                      name="name"
                      id="form-name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder=" "
                      className="block w-full px-4 py-3 bg-surfaceDark border border-white/5 rounded-xl text-sm text-white focus:outline-none focus:border-accentViolet focus:ring-1 focus:ring-accentViolet peer transition-all"
                    />
                    <label
                      htmlFor="form-name"
                      className="absolute left-4 top-3 text-textMuted text-xs font-mono uppercase tracking-wider pointer-events-none origin-[0] transform -translate-y-7 scale-75 z-10 select-none transition-all peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-7 peer-focus:text-accentViolet"
                    >
                      Your Name
                    </label>
                  </div>

                  {/* Email field */}
                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      id="form-email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder=" "
                      className="block w-full px-4 py-3 bg-surfaceDark border border-white/5 rounded-xl text-sm text-white focus:outline-none focus:border-accentCyan focus:ring-1 focus:ring-accentCyan peer transition-all"
                    />
                    <label
                      htmlFor="form-email"
                      className="absolute left-4 top-3 text-textMuted text-xs font-mono uppercase tracking-wider pointer-events-none origin-[0] transform -translate-y-7 scale-75 z-10 select-none transition-all peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-7 peer-focus:text-accentCyan"
                    >
                      Email Address
                    </label>
                  </div>

                  {/* Message field */}
                  <div className="relative">
                    <textarea
                      name="message"
                      id="form-message"
                      rows="4"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder=" "
                      className="block w-full px-4 py-3 bg-surfaceDark border border-white/5 rounded-xl text-sm text-white focus:outline-none focus:border-accentFuchsia focus:ring-1 focus:ring-accentFuchsia peer transition-all resize-none"
                    />
                    <label
                      htmlFor="form-message"
                      className="absolute left-4 top-3 text-textMuted text-xs font-mono uppercase tracking-wider pointer-events-none origin-[0] transform -translate-y-7 scale-75 z-10 select-none transition-all peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-7 peer-focus:text-accentFuchsia"
                    >
                      Your Message
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-premium flex items-center justify-center gap-2 px-6 py-3.5 bg-accentViolet text-white font-mono text-xs uppercase tracking-widest hover:shadow-neon-violet hover:bg-accentViolet/90 transition-all rounded-xl select-none"
                  >
                    <span>{isSubmitting ? "Sending..." : "Submit Message"}</span>
                    <FiSend className={`w-4 h-4 ${isSubmitting ? "animate-pulse" : ""}`} />
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-box"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-10 text-center"
                >
                  <div className="p-4 rounded-full bg-accentGold/10 text-accentGold border border-accentGold/20 mb-6 animate-bounce">
                    <FiCheckCircle className="w-12 h-12" />
                  </div>
                  <h3 className="font-syne text-2xl font-bold text-white mb-2">
                    Message Dispatched!
                  </h3>
                  <p className="font-poppins text-xs text-textMuted max-w-sm mb-8 leading-relaxed">
                    Thank you for reaching out. I have received your coordinates and will get in touch with you shortly.
                  </p>
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="font-mono text-xs uppercase tracking-wider px-5 py-2.5 rounded-lg border border-white/10 hover:border-accentCyan text-textLight hover:text-white transition-colors"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}

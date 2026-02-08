import React, { useState } from 'react';
import { PinContainer } from '../components/ui/3d-pin';
import { AuroraBackground } from '../components/ui/aurora-background';
import { Send, Phone, MapPin, Check } from 'lucide-react';

const Contact = () => {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <AuroraBackground showRadialGradient={false} className="h-screen bg-black text-white w-full overflow-hidden flex flex-col lg:flex-row relative">

      {/* Left Section - Info & Map */}
      <div className="w-full lg:w-1/2 flex flex-col p-8 lg:p-12 z-10 relative lg:border-r border-white/5 order-2 lg:order-1 h-full">

        {/* Top: Header & Info */}
        <div className="flex-shrink-0 mb-4 lg:mb-0">
          {/* Header: Smaller and One Line */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 tracking-wide lg:-mt-2">
            Get In <span className="text-red-600">Touch</span>.
          </h1>

          <div className="grid gap-5 text-zinc-400">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-zinc-900/50 rounded-lg border border-zinc-800">
                <MapPin className="w-5 h-5 text-red-500" />
              </div>
              <div className="leading-relaxed text-sm">
                <p className="font-semibold text-white mb-1">Visit Us</p>
                <p className="text-xs md:text-sm">D.J Sanghvi College of Engineering,<br />
                  JVPD Scheme, Vile Parle West, Mumbai-400056</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-2 bg-zinc-900/50 rounded-lg border border-zinc-800">
                <Phone className="w-5 h-5 text-red-500" />
              </div>
              <div className="text-sm">
                <p className="font-semibold text-white mb-1">Call Us</p>
                <p className="text-xs md:text-sm hover:text-red-400 transition-colors cursor-pointer">Vinil Shah: 93095 50693</p>
                <p className="text-xs md:text-sm hover:text-red-400 transition-colors cursor-pointer">Harshil Khara: 95299 49219</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-2 bg-zinc-900/50 rounded-lg border border-zinc-800">
                <Send className="w-5 h-5 text-red-500" />
              </div>
              <div className="text-sm">
                <p className="font-semibold text-white mb-1">Email Us</p>
                <a
                  href="mailto:tedxdjsce2324@gmail.com"
                  className="text-xs md:text-sm hover:text-red-400 transition-colors cursor-pointer"
                >
                  tedxdjsce2324@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom: Map Container - Wider and Color */}
        <div className="flex-1 flex items-end justify-center lg:pb-8">
          <div className="scale-[0.80] lg:scale-[0.9] origin-bottom transform translate-y-4 lg:translate-y-0">
            <PinContainer
              title="Open in Maps"
              href="https://www.google.com/maps?q=Dwarkadas+J.+Sanghvi+College+of+Engineering,+JVPD+Scheme,+Vile+Parle+West,+Mumbai"
              containerClassName="h-[16rem] w-[24rem]"
            >
              <div className="flex basis-full flex-col p-4 tracking-tight text-slate-100/50 w-[22rem] h-[16rem]">
                <h3 className="max-w-xs !pb-2 !m-0 font-bold text-base text-slate-100">
                  We're Here
                </h3>
                <div className="flex flex-1 w-full rounded-lg mt-4 bg-zinc-900 overflow-hidden border border-white/10 relative">
                  <iframe
                    src="https://www.google.com/maps?q=Dwarkadas+J.+Sanghvi+College+of+Engineering,+JVPD+Scheme,+Vile+Parle+West,+Mumbai&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    className="opacity-100 transition-all duration-500"
                  ></iframe>
                </div>
              </div>
            </PinContainer>
          </div>
        </div>
      </div>

      {/* Right Section - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 z-10 relative order-1 lg:order-2 h-full">
        <form className="w-full max-w-[32rem] flex flex-col gap-5 bg-white/5 backdrop-blur-xl p-8 lg:p-10 rounded-3xl border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]">

          <h2 className="text-3xl font-bold text-white mb-2">Send Us a Message</h2>

          <div className="space-y-5">
            <div className="group">
              <label className="block text-xs font-medium text-zinc-400 mb-1.5 ml-1 group-focus-within:text-red-500 transition-colors">Your Name</label>
              <input
                type="text"
                className="w-full bg-black/20 border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-red-600/50 focus:bg-black/40 transition-all text-sm rounded-xl placeholder:text-zinc-600"
                placeholder="What's your name?"
              />
            </div>

            <div className="group">
              <label className="block text-xs font-medium text-zinc-400 mb-1.5 ml-1 group-focus-within:text-red-500 transition-colors">Your Email</label>
              <input
                type="email"
                className="w-full bg-black/20 border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-red-600/50 focus:bg-black/40 transition-all text-sm rounded-xl placeholder:text-zinc-600"
                placeholder="Where can we reach you?"
              />
            </div>

            <div className="group">
              <label className="block text-xs font-medium text-zinc-400 mb-1.5 ml-1 group-focus-within:text-red-500 transition-colors">Your Message</label>
              <textarea
                rows="4"
                className="w-full bg-black/20 border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-red-600/50 focus:bg-black/40 transition-all text-sm rounded-xl resize-none placeholder:text-zinc-600"
                placeholder="Tell us about your project..."
              ></textarea>
            </div>
          </div>

          <div
            className="flex items-center gap-2 cursor-pointer group py-1"
            onClick={() => setIsChecked(!isChecked)}
          >
            <div className={`w-4 h-4 rounded border border-zinc-600 flex items-center justify-center transition-colors ${isChecked ? 'bg-red-600 border-red-600' : 'bg-transparent group-hover:border-zinc-400'}`}>
              {isChecked && <Check className="w-3 h-3 text-white" />}
            </div>
            <span className="text-zinc-400 text-xs select-none group-hover:text-white transition-colors">I need a quick reply</span>
          </div>

          <button
            type="button"
            className="group flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-red-900/20 mt-2"
          >
            <span className="uppercase tracking-widest text-xs">Send Message</span>
            <Send className="w-3.5 h-3.5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>

        </form>
      </div>
    </AuroraBackground>
  );
};

export default Contact;

import React from 'react';
import fightStableLogo from '@assets/Final_File_03_2_(2)_1779688967231.png';
import igIcon from '@assets/objects_1779442133579.png';
import fbIcon from '@assets/Vector_(1)_1779442133579.png';
import xIcon from '@assets/Vector_(2)_1779442133579.png';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/5">
      {/* Main footer grid */}
      <div className="w-full max-w-6xl mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Col 1: Logo + description */}
          <div className="md:col-span-1">
            <a href="/" className="inline-block mb-5">
              <img
                src={fightStableLogo}
                alt="FightStable"
                className="h-12 w-auto object-contain"
              />
            </a>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              The all-in-one platform for Combat Sports Gym/clubs and coaches. Membership, payments, and communication – in one place.
            </p>
          </div>

          {/* Col 2: Product */}
          <div>
            <h4 className="font-bebas text-lg tracking-[0.15em] text-white mb-5 uppercase">
              Product
            </h4>
            <ul className="space-y-3">
              {['Features', 'Pricing', 'Reviews'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-white/40 text-sm hover:text-white transition-colors flex items-center gap-2"
                  >
                    <span className="text-white/20">·</span> {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Resources */}
          <div>
            <h4 className="font-bebas text-lg tracking-[0.15em] text-white mb-5 uppercase">
              Resources
            </h4>
            <ul className="space-y-3">
              {['Help Center', 'Privacy Policy', 'Terms of Service'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-white/40 text-sm hover:text-white transition-colors flex items-center gap-2"
                  >
                    <span className="text-white/20">·</span> {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Follow Us */}
          <div>
            <h4 className="font-bebas text-lg tracking-[0.15em] text-white mb-5 uppercase">
              Follow Us
            </h4>
            <div className="flex gap-3">
              {/* Instagram */}
              <a
                href="#"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-opacity hover:opacity-80"
                style={{ background: '#CC1313' }}
              >
                <img src={igIcon} alt="Instagram" className="w-5 h-5 object-contain" />
              </a>
              {/* Facebook */}
              <a
                href="#"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-opacity hover:opacity-80"
                style={{ background: '#CC1313' }}
              >
                <img src={fbIcon} alt="Facebook" className="w-4 h-4 object-contain" />
              </a>
              {/* X / Twitter */}
              <a
                href="#"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-opacity hover:opacity-80"
                style={{ background: '#CC1313' }}
              >
                <img src={xIcon} alt="X" className="w-4 h-4 object-contain" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom copyright bar */}
      <div style={{ background: '#1a0a0a' }} className="py-4">
        <div className="w-full max-w-6xl mx-auto px-4 md:px-6">
          <p className="text-white/30 text-xs">
            Copyright &copy; 2026 All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

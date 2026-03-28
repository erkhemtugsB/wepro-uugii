import React from 'react';
import { Mail, MapPin, Facebook, Instagram } from 'lucide-react';

const Footer = () => (
  <footer className="bg-surface border-t border-outline/10 pt-20 pb-12">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-20">
        <div>
          <div className="text-4xl font-normal font-signature mb-8">Wepro Uugii</div>
          <p className="text-on-surface-variant max-w-sm leading-relaxed mb-10">
            Архитектурын үнэнч зарчим, тусгайлсан үйлчилгээнд тулгуурлан байгуулагдсан. Дэлхийн хамгийн үнэ цэнтэй орон сууцуудыг зохих хүндэтгэлтэйгээр төлөөлдөг.
          </p>
          <div className="flex gap-6">
            <a
              href="https://www.facebook.com/uugii.uugii.15600"
              target="_blank"
              rel="noreferrer"
              className="inline-flex"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5 text-outline hover:text-primary cursor-pointer transition-colors" />
            </a>
            <Instagram className="w-5 h-5 text-outline hover:text-primary cursor-pointer transition-colors" />
            <Mail className="w-5 h-5 text-outline hover:text-primary cursor-pointer transition-colors" />
            <MapPin className="w-5 h-5 text-outline hover:text-primary cursor-pointer transition-colors" />
          </div>
        </div>

        <div>
          <h4 className="font-bold text-[10px] uppercase tracking-[0.2em] mb-8">Туршлага</h4>
          <ul className="space-y-4 text-sm text-on-surface-variant">
            <li><a href="#" className="hover:text-primary transition-colors">Үл хөдлөхүүд</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Сэтгүүл</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Хувийн хайлт</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Урлаг ба дизайн</a></li>
          </ul>
        </div>
      </div>

      <div className="pt-12 border-t border-outline/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-outline">
        <p>© 2026 Wepro Uugii. Үл хөдлөхөд архитектурын үнэнч зарчим.</p>
      </div>
    </div>
  </footer>
);

export default Footer;

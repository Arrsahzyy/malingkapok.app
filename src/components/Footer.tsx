import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Mail, Phone, Youtube } from "lucide-react";

// TikTok Icon Component
const TikTokIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const Footer = () => {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="space-y-4 md:col-span-2 lg:col-span-1">
            <div className="flex items-center space-x-2">
              <img src="/logo.png" alt="Maling Kapok Logo" className="h-8 w-8 object-contain" />
              <span className="font-heading text-xl font-bold">Maling Kapok</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              Sistem keamanan proaktif hemat energi. Lacak dan hentikan curanmor real-time.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="https://www.youtube.com/channel/UC53JzLJbYZju6m9SWaYGmv" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="YouTube">
                <Youtube size={20} />
              </a>
              <a href="https://www.tiktok.com/@malingkapok?_t=ZS-90TU3SiJ9xn&_r=1" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="TikTok">
                <TikTokIcon size={20} />
              </a>
              <a href="https://www.instagram.com/malingkapok.co?igsh=MXF3cWg2cjNocHgyZg==" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Produk */}
          <div className="space-y-4">
            <h3 className="font-semibold text-base">Produk</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link to="/produk" className="hover:text-primary transition-colors inline-block">
                  Modul Sensor
                </Link>
              </li>
              <li>
                <Link to="/produk" className="hover:text-primary transition-colors inline-block">
                  Aplikasi Web
                </Link>
              </li>
              <li>
                <Link to="/cara-kerja" className="hover:text-primary transition-colors inline-block">
                  Cara Kerja
                </Link>
              </li>
              <li>
                <Link to="/harga" className="hover:text-primary transition-colors inline-block">
                  Harga & Paket
                </Link>
              </li>
            </ul>
          </div>

          {/* Perusahaan */}
          <div className="space-y-4">
            <h3 className="font-semibold text-base">Perusahaan</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link to="/tentang" className="hover:text-primary transition-colors inline-block">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-primary transition-colors inline-block">
                  Blog & Update
                </Link>
              </li>
              <li>
                <Link to="/karir" className="hover:text-primary transition-colors inline-block">
                  Karir
                </Link>
              </li>
              <li>
                <Link to="/kontak" className="hover:text-primary transition-colors inline-block">
                  Kontak
                </Link>
              </li>
            </ul>
          </div>

          {/* Kontak */}
          <div className="space-y-4">
            <h3 className="font-semibold text-base">Hubungi Kami</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start space-x-3">
                <MapPin size={16} className="mt-1 flex-shrink-0 text-primary/70" />
                <span>Jl. Terusan Ryacudu, Way Huwi, Kec. Jati Agung, Kabupaten Lampung Selatan, Lampung 35365, Indonesia</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={16} className="flex-shrink-0 text-primary/70" />
                <a href="mailto:malingkapok19@gmail.com" className="hover:text-primary transition-colors">
                  malingkapok19@gmail.com
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={16} className="flex-shrink-0 text-primary/70" />
                <a href="tel:+6281234567890" className="hover:text-primary transition-colors">
                  +62 812-3456-7890
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-4 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              © 2025 Maling Kapok. Semua hak dilindungi.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
              <Link to="/kebijakan-privasi" className="hover:text-primary transition-colors">
                Kebijakan Privasi
              </Link>
              <Link to="/syarat-layanan" className="hover:text-primary transition-colors">
                Syarat Layanan
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

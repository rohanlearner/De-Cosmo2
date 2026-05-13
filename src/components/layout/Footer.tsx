import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-400 to-pink-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">D</span>
              </div>
              <span className="text-xl font-bold text-white">D Cosmo</span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Professional-grade cosmetics exclusively for licensed beauty professionals. Elevating your craft with premium formulations.
            </p>
            <div className="flex gap-4 mt-6">
              {[Mail, Phone, MapPin].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-rose-500 transition-colors">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-white font-semibold mb-4">Shop</h3>
            <ul className="space-y-2 text-sm">
              {["Skincare", "Haircare", "Makeup", "Nail Care", "Tools & Accessories", "New Arrivals"].map((item) => (
                <li key={item}>
                  <Link href={`/products?category=${item.toLowerCase().replace(/ /g, "-")}`} className="hover:text-rose-400 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="text-white font-semibold mb-4">Account</h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Register as Professional", href: "/auth/register" },
                { label: "Sign In", href: "/auth/login" },
                { label: "My Orders", href: "/orders" },
                { label: "Profile Settings", href: "/profile" },
                { label: "FAQ", href: "/faq" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="hover:text-rose-400 transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Mail size={15} className="text-rose-400 flex-shrink-0" />
                <span>hello@dcosmo.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={15} className="text-rose-400 flex-shrink-0" />
                <span>+1 (800) D-COSMO</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={15} className="text-rose-400 flex-shrink-0 mt-0.5" />
                <span>123 Beauty Blvd, Suite 400<br />Los Angeles, CA 90001</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} D Cosmo. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-rose-400 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-rose-400 transition-colors">Terms of Service</Link>
            <Link href="/shipping" className="hover:text-rose-400 transition-colors">Shipping Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

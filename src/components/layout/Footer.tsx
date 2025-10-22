import Link from 'next/link';
import { EnvelopeIcon, PhoneIcon, MapPinIcon } from '@heroicons/react/24/outline';

const navigation = {
  main: [
    { name: 'O Zakladi', href: '/o-zakladi' },
    { name: 'Akti', href: '/akti' },
    { name: 'Stipendije', href: '/stipendije' },
    { name: 'Novosti', href: '/novosti' },
    { name: 'Kontakt', href: '/kontakti' },
  ],
  legal: [
    { name: 'Pravila privatnosti', href: '/privacy' },
    { name: 'Uvjeti korištenja', href: '/terms' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Zaklada Dr. Viktor Ružić</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Zaklada posvećena promociji znanosti, obrazovanja i kulture u čast dr. Viktora Ružića.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Brze poveznice</h3>
            <ul className="space-y-2">
              {navigation.main.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Kontakt</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <EnvelopeIcon className="h-5 w-5 text-gray-400 mt-0.5" />
                <a
                  href="mailto:info@zaklada-ruzic.hr"
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  info@zaklada-ruzic.hr
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <PhoneIcon className="h-5 w-5 text-gray-400 mt-0.5" />
                <span className="text-gray-400 text-sm">+385 1 234 5678</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPinIcon className="h-5 w-5 text-gray-400 mt-0.5" />
                <span className="text-gray-400 text-sm">
                  Zagreb, Hrvatska
                </span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Newsletter</h3>
            <p className="text-gray-400 text-sm">
              Prijavite se za naše obavijesti
            </p>
            <form className="space-y-2">
              <input
                type="email"
                placeholder="Vaša email adresa"
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
              />
              <button
                type="submit"
                className="w-full btn-primary text-sm"
              >
                Pretplati se
              </button>
            </form>
          </div>
        </div>

        {/* Bottom section */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Zaklada Dr. Viktor Ružić. Sva prava pridržana.
            </p>
            <div className="flex space-x-6">
              {navigation.legal.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'O Zakladi',
  description: 'Informacije o Zakladi Dr. Viktor Ružić, njenoj misiji, viziji i djelovanju.',
};

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 to-secondary-600 text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">O Zakladi</h1>
          <p className="text-xl text-primary-50 max-w-3xl mx-auto">
            Posvećeni promociji znanosti, obrazovanja i kulture
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <article className="prose-custom space-y-8">
            {/* Introduction */}
            <div className="space-y-4">
              <h2>Naša Misija</h2>
              <p className="text-lg leading-relaxed text-gray-700">
                Zaklada Dr. Viktor Ružić osnovana je s ciljem promocije znanosti, obrazovanja i kulture
                u čast istaknutog hrvatskog znanstvenika i humanista dr. Viktora Ružića. Naša misija je
                poduprijeti izvrsnost u akademskom radu i doprinijeti razvoju znanstvene zajednice u Hrvatskoj.
              </p>
            </div>

            {/* Vision */}
            <div className="space-y-4">
              <h2>Naša Vizija</h2>
              <p className="text-lg leading-relaxed text-gray-700">
                Stremimo ka društvu u kojem znanje, znanost i obrazovanje zauzimaju središnje mjesto,
                gdje mladi znanstvenici i studenti imaju jednake mogućnosti za razvoj svojih potencijala,
                i gdje je akademska izvrsnost prepoznata i nagrađena.
              </p>
            </div>

            {/* About Dr. Viktor Ruzic */}
            <div className="space-y-4">
              <h2>Dr. Viktor Ružić</h2>
              <div className="bg-gray-50 p-6 rounded-xl">
                <p className="text-lg leading-relaxed text-gray-700">
                  Dr. Viktor Ružić (1923-2005) bio je istaknuti hrvatski znanstvenik, profesor i humanist.
                  Cijeli svoj život posvetio je promociji znanosti i obrazovanja, i odigrao ključnu ulogu
                  u razvoju znanstvene zajednice u Hrvatskoj. Njegov doprinos znanosti i društvu ostaje
                  trajno zabilježen, a ova zaklada nastavlja njegov rad i njeguje njegove vrijednosti.
                </p>
              </div>
            </div>

            {/* Activities */}
            <div className="space-y-4">
              <h2>Naše Djelovanje</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-primary-50 p-6 rounded-xl">
                  <h3 className="text-xl font-bold text-primary-900 mb-2">Stipendiranje</h3>
                  <p className="text-gray-700">
                    Dodjeljivanje stipendija izvrsnim studentima i mladim znanstvenicima
                  </p>
                </div>
                <div className="bg-secondary-50 p-6 rounded-xl">
                  <h3 className="text-xl font-bold text-secondary-900 mb-2">Istraživanje</h3>
                  <p className="text-gray-700">
                    Podrška znanstvenim istraživanjima i projektima
                  </p>
                </div>
                <div className="bg-green-50 p-6 rounded-xl">
                  <h3 className="text-xl font-bold text-green-900 mb-2">Edukacija</h3>
                  <p className="text-gray-700">
                    Organizacija predavanja, radionica i edukativnih programa
                  </p>
                </div>
                <div className="bg-orange-50 p-6 rounded-xl">
                  <h3 className="text-xl font-bold text-orange-900 mb-2">Suradnja</h3>
                  <p className="text-gray-700">
                    Povezivanje znanstvene i poslovne zajednice
                  </p>
                </div>
              </div>
            </div>

            {/* Values */}
            <div className="space-y-4">
              <h2>Naše Vrijednosti</h2>
              <ul className="space-y-3 text-lg text-gray-700">
                <li className="flex items-start">
                  <span className="text-primary-600 mr-3 text-2xl">•</span>
                  <span><strong>Izvrsnost:</strong> Težimo najvišim standardima u svemu što radimo</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-3 text-2xl">•</span>
                  <span><strong>Integritet:</strong> Postupamo transparentno, pošteno i etično</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-3 text-2xl">•</span>
                  <span><strong>Inovativnost:</strong> Podupiremo nove ideje i kreativne pristupe</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-3 text-2xl">•</span>
                  <span><strong>Odgovornost:</strong> Odgovorno upravljamo povjerenim resursima</span>
                </li>
              </ul>
            </div>

            {/* Contact CTA */}
            <div className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white p-8 rounded-xl text-center">
              <h3 className="text-2xl font-bold mb-3">Želite saznati više?</h3>
              <p className="mb-6">Kontaktirajte nas za dodatne informacije o našem radu</p>
              <a
                href="/kontakti"
                className="inline-block bg-white text-primary-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
              >
                Kontaktiraj nas
              </a>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}

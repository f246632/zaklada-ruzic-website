import Link from 'next/link';
import Image from 'next/image';
import NewsCard from '@/components/ui/NewsCard';
import Button from '@/components/ui/Button';
import { ArrowRightIcon, AcademicCapIcon, DocumentTextIcon, NewspaperIcon } from '@heroicons/react/24/outline';

// Static featured news - will be replaced with API calls when backend is running
const featuredNewsData = [
  {
    id: 1,
    slug: "natjecaj-za-dodjelu-stipendija-za-2025-2026-godinu",
    title: "Natječaj za dodjelu stipendija za 2025/2026 godinu",
    date: "2025-09-17",
    author: "Zaklada Dr. Viktor Ružić",
    category: "Natječaji",
    excerpt: "Zaklada Dr. Viktor Ružić raspisala je natječaj za dodjelu stipendija za akademsku godinu 2025/2026.",
    featured: true
  },
  {
    id: 2,
    slug: "potpisani-ugovori-o-stipendiranju-7-nadarenih-ucenika-i-studenata",
    title: "Potpisani ugovori o stipendiranju 7 nadarenih učenika i studenata",
    date: "2024-11-12",
    author: "Zaklada Dr. Viktor Ružić",
    category: "Novosti",
    excerpt: "Zaklada je potpisala ugovore o stipendiranju sa sedam nadarenih učenika i studenata za akademsku godinu 2024/2025.",
    featured: true
  }
];

export default async function HomePage() {
  const featuredNews = featuredNewsData;

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 to-secondary-600 text-white section-padding overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero/zaklada-pecat-home.jpg"
            alt="Zaklada Dr. Viktor Ružić"
            fill
            className="object-cover opacity-20"
            priority
          />
        </div>
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6 animate-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
              Zaklada Dr. Viktor Ružić
            </h1>
            <p className="text-xl md:text-2xl text-primary-50">
              Promocija znanosti, obrazovanja i kulture
            </p>
            <p className="text-lg text-primary-100 leading-relaxed">
              Zaklada osnovana u čast dr. Viktora Ružića, istaknutog hrvatskog znanstvenika i humaniste,
              posvećena je podupiranju izvrsnosti u obrazovanju i znanosti.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/o-zakladi">
                <Button variant="secondary" size="lg">
                  Saznaj više o nama
                </Button>
              </Link>
              <Link href="/stipendije">
                <Button variant="outline" size="lg" className="bg-white/10 border-white text-white hover:bg-white/20">
                  Pogledaj stipendije
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Scholarships */}
            <div className="card p-8 text-center space-y-4 hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto">
                <AcademicCapIcon className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Stipendije</h3>
              <p className="text-gray-600">
                Informacije o dostupnim stipendijama i kriterijima prijave
              </p>
              <Link href="/stipendije" className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium">
                Saznaj više <ArrowRightIcon className="h-4 w-4 ml-2" />
              </Link>
            </div>

            {/* Documents */}
            <div className="card p-8 text-center space-y-4 hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto">
                <DocumentTextIcon className="h-8 w-8 text-secondary-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Akti Zaklade</h3>
              <p className="text-gray-600">
                Statut, pravilnici i ostali važni dokumenti
              </p>
              <Link href="/akti" className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium">
                Pregledaj dokumente <ArrowRightIcon className="h-4 w-4 ml-2" />
              </Link>
            </div>

            {/* News */}
            <div className="card p-8 text-center space-y-4 hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <NewspaperIcon className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Novosti</h3>
              <p className="text-gray-600">
                Najnovije vijesti i najave naših aktivnosti
              </p>
              <Link href="/novosti" className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium">
                Čitaj novosti <ArrowRightIcon className="h-4 w-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured News */}
      {featuredNews.length > 0 && (
        <section className="section-padding">
          <div className="container-custom">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Istaknute novosti
              </h2>
              <Link href="/novosti" className="text-primary-600 hover:text-primary-700 font-medium">
                Sve novosti →
              </Link>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {featuredNews.map((article: any) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* About Preview with Villa Image */}
      <section className="section-padding bg-gray-900 text-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">
                O Zakladi Dr. Viktor Ružić
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                Dr. Viktor Ružić bio je istaknuti hrvatski znanstvenik, profesor i humanist koji je
                cijeli svoj život posvetio promociji znanosti i obrazovanja. Zaklada osnovana u njegovu
                čast nastavlja njegov rad podupiranjem mladih znanstvenika i studenata.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Zaklada je smještena u povijesnoj Rotary Palači Ružić u Rijeci, koja je simbol
                dugogodišnje tradicije humanitarnog rada i podrške obrazovanju u regiji.
              </p>
              <Link href="/o-zakladi">
                <Button variant="secondary" size="lg">
                  Opširnije o Zakladi
                </Button>
              </Link>
            </div>
            <div className="relative h-80 lg:h-96 rounded-xl overflow-hidden shadow-2xl">
              <Image
                src="/images/hero/vila-ruzic-home.jpg"
                alt="Rotary Palača Ružić"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
        <div className="container-custom text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">
            Želite saznati više?
          </h2>
          <p className="text-xl text-primary-50 max-w-2xl mx-auto">
            Kontaktirajte nas za dodatne informacije o našim programima i aktivnostima
          </p>
          <Link href="/kontakti">
            <Button variant="secondary" size="lg">
              Kontaktiraj nas
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

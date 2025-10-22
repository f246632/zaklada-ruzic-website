import { Metadata } from 'next';
import NewsCard from '@/components/ui/NewsCard';

export const metadata: Metadata = {
  title: 'Novosti',
  description: 'Najnovije vijesti i najave aktivnosti Zaklade Dr. Viktor Ružić.',
};

// Static news data - will be replaced with API calls when backend is running
const newsArticles = [
  {
    id: 1,
    slug: "natjecaj-za-dodjelu-stipendija-za-2025-2026-godinu",
    title: "Natječaj za dodjelu stipendija za 2025/2026 godinu",
    date: "2025-09-17",
    author: "Zaklada Dr. Viktor Ružić",
    category: "Natječaji",
    excerpt: "Zaklada Dr. Viktor Ružić raspisala je natječaj za dodjelu stipendija za akademsku godinu 2025/2026.",
    coverImage: "/images/hero/zaklada-pecat-home.jpg",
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
    coverImage: "/images/news/stipendisti-2024.jpg",
    featured: true
  },
  {
    id: 3,
    slug: "natjecaj-za-dodjelu-stipendija-24-25",
    title: "Natječaj za dodjelu stipendija 24./25.",
    date: "2024-09-25",
    author: "Zaklada Dr. Viktor Ružić",
    category: "Natječaji",
    excerpt: "Objavljen natječaj za dodjelu stipendija za akademsku godinu 2024/2025.",
    coverImage: "/images/hero/zaklada-pecat-home.jpg",
    featured: false
  },
  {
    id: 4,
    slug: "najboljoj-studentici-pravnog-fakulteta-urucena-nagrada-mr-sc-tomislav-sabljar",
    title: "Najboljoj studentici Pravnog fakulteta uručena nagrada \"Mr. sc. Tomislav Sabljar\"",
    date: "2023-12-22",
    author: "Zaklada Dr. Viktor Ružić",
    category: "Novosti",
    excerpt: "Viviani Andreani, najbolja studentica Pravnog fakulteta Sveučilišta u Rijeci, primila je prestižnu nagradu.",
    coverImage: "/images/news/nagrada-studentica-2023.jpg",
    featured: false
  },
  {
    id: 5,
    slug: "potpisani-ugovori-o-stipendiranju-8-nadarenih-ucenika-i-studenata-2023",
    title: "Potpisani ugovori o stipendiranju 8 nadarenih učenika i studenata",
    date: "2023-11-07",
    author: "Zaklada Dr. Viktor Ružić",
    category: "Novosti",
    excerpt: "U studenom 2023. godine Zaklada je potpisala ugovore s osmero nadarenih učenika i studenata.",
    coverImage: "/images/news/potpisivanje-2023.jpg",
    featured: false
  },
  {
    id: 6,
    slug: "odluka-o-odabiru-stipendista-23-24",
    title: "Odluka o odabiru stipendista 23./24.",
    date: "2023-10-25",
    author: "Zaklada Dr. Viktor Ružić",
    category: "Odluke",
    excerpt: "Objavljena odluka o odabiru stipendista za akademsku godinu 2023/2024.",
    coverImage: "/images/hero/vila-ruzic-home.jpg",
    featured: false
  }
];

export default async function NewsPage() {
  const news = newsArticles;
  const featured = news.filter((article: any) => article.featured);
  const regular = news.filter((article: any) => !article.featured);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 to-secondary-600 text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Novosti</h1>
          <p className="text-xl text-primary-50 max-w-3xl mx-auto">
            Pratite najnovije vijesti i najave naših aktivnosti
          </p>
        </div>
      </section>

      {/* Featured News */}
      {featured.length > 0 && (
        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Istaknuto</h2>
            <div className="space-y-8">
              {featured.map((article: any) => (
                <NewsCard key={article.id} article={article} featured />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Regular News */}
      <section className="section-padding">
        <div className="container-custom">
          {regular.length > 0 ? (
            <>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Sve novosti</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {regular.map((article: any) => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">Trenutno nema dostupnih novosti.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { CalendarIcon, UserIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';

interface NewsDetailPageProps {
  params: {
    slug: string;
  };
}

// Static news data with full content - will be replaced with API calls when backend is running
const newsArticles = [
  {
    id: 1,
    slug: "natjecaj-za-dodjelu-stipendija-za-2025-2026-godinu",
    title: "Natječaj za dodjelu stipendija za 2025/2026 godinu",
    date: "2025-09-17",
    publishedAt: "2025-09-17",
    author: "Zaklada Dr. Viktor Ružić",
    category: "Natječaji",
    excerpt: "Zaklada Dr. Viktor Ružić raspisala je natječaj za dodjelu stipendija za akademsku godinu 2025/2026.",
    coverImage: "/images/hero/zaklada-pecat-home.jpg",
    content: `<p>Zaklada "Dr. Viktor Ružić" sa sjedištem u Rijeci raspisuje natječaj za dodjelu stipendija za srednjoškolce i studente.</p>

<h3>Uvjeti natječaja</h3>
<p>Kandidati moraju biti redoviti učenici srednjih škola ili studenti upisani u visokoškolske ustanove na području Primorsko-goranske županije.</p>

<h3>Kriteriji</h3>
<ul>
<li>Minimalni prosjek ocjena 4,7 (na ljestvici od 5)</li>
<li>Studenti moraju imati iznad 90% savladanog znanja prema ECTS sustavu</li>
<li>Bez ponavljanja akademskih godina</li>
</ul>

<h3>Iznosi stipendija</h3>
<ul>
<li>Srednjoškolci: 200 € mjesečno</li>
<li>Studenti: 300 € mjesečno</li>
<li>Razdoblje: 1. listopada 2025. - 30. lipnja 2026.</li>
</ul>

<h3>Rok prijave</h3>
<p>Rok za prijavu: 11. listopada 2025.</p>

<p>Prijave slati na adresu:<br>
Zaklada "Dr. Viktor Ružić"<br>
Strossmayerova 26<br>
51000 Rijeka</p>

<p>Email: info@zaklada-dr-viktor-ruzic.hr</p>`,
    featured: true
  },
  {
    id: 2,
    slug: "potpisani-ugovori-o-stipendiranju-7-nadarenih-ucenika-i-studenata",
    title: "Potpisani ugovori o stipendiranju 7 nadarenih učenika i studenata",
    date: "2024-11-12",
    publishedAt: "2024-11-12",
    author: "Zaklada Dr. Viktor Ružić",
    category: "Novosti",
    excerpt: "Zaklada je potpisala ugovore o stipendiranju sa sedam nadarenih učenika i studenata za akademsku godinu 2024/2025.",
    coverImage: "/images/news/stipendisti-2024.jpg",
    content: `<p>Zaklada "Dr. Viktor Ružić" potpisala je ugovore o stipendiranju sa sedam nadarenih učenika i studenata za akademsku godinu 2024/2025.</p>

<p>Stipendije su dodijeljene na temelju izvrsnih akademskih rezultata i angažmana učenika i studenata iz Primorsko-goranske županije.</p>

<p>Stipendisti će primati mjesečnu potporu tijekom akademske godine 2024/2025, koja će im pomoći u nastavku obrazovanja i postizanju njihovih akademskih ciljeva.</p>

<p>Zaklada "Dr. Viktor Ružić" nastavlja svoju misiju podrške nadarenim mladim ljudima iz regije.</p>`,
    featured: true
  },
  {
    id: 3,
    slug: "natjecaj-za-dodjelu-stipendija-24-25",
    title: "Natječaj za dodjelu stipendija 24./25.",
    date: "2024-09-25",
    publishedAt: "2024-09-25",
    author: "Zaklada Dr. Viktor Ružić",
    category: "Natječaji",
    excerpt: "Objavljen natječaj za dodjelu stipendija za akademsku godinu 2024/2025.",
    coverImage: "/images/hero/zaklada-pecat-home.jpg",
    content: `<h2>Natječaj za stipendije 2024/25 – Zaklada Dr. Viktor Ružić</h2>

<h3>Pravo na stipendiju</h3>
<p>Zaklada "Dr. Viktor Ružić" sa sjedištem u Rijeci raspisuje natječaj za dodjelu stipendija za srednjoškolce i studente.</p>

<h3>Uvjeti natječaja</h3>
<p><strong>Kvalifikacije kandidata:</strong></p>
<ul>
<li>Moraju biti redoviti učenici srednjih škola ili studenti upisani u visokoškolske ustanove na području Primorsko-goranske županije</li>
<li>Minimalni prosjek ocjena 4,7 (na ljestvici od 5) za sve završene kolegije</li>
<li>Za prvašiće srednjih škola uzimaju se u obzir ocjene iz osnovne škole (5-8 razred) i srednje škole</li>
<li>Studenti moraju održavati iznad 90% savladanog znanja prema ECTS sustavu bez ponavljanja akademskih godina</li>
<li>Za studente prve godine diplomskog studija: ocjene iz preddiplomskog studija plus trenutne ocjene</li>
</ul>

<h3>Iznosi stipendija i trajanje</h3>
<ul>
<li><strong>Srednjoškolci:</strong> 200 € mjesečno</li>
<li><strong>Studenti:</strong> 300 € mjesečno</li>
<li><strong>Razdoblje plaćanja:</strong> 1. listopada 2024. – 30. lipnja 2025.</li>
<li>Plaćanja se vrše mjesečno nakon potpisivanja ugovora</li>
</ul>

<h3>Postupak prijave</h3>
<p><strong>Potrebni dokumenti:</strong></p>
<ul>
<li>Ispunjen prijavni obrazac</li>
<li>Potvrda o upisu (škola/fakultet)</li>
<li>Akademski zapisi i ocjene</li>
<li>Motivacijsko pismo</li>
</ul>

<p><strong>Način podnošenja:</strong><br>
Poštom ili osobnom dostavom na adresu:<br>
Zaklada "Dr. Viktor Ružić"<br>
Strossmayerova 26, 51000 Rijeka</p>

<p>Ili emailom: info@zaklada-dr-viktor-ruzic.hr</p>

<p><strong>Rok:</strong> 11. listopada 2024.</p>

<p><strong>Rezultati:</strong> Prijavitelji će biti obaviješteni u roku od 10 dana od roka.</p>

<h3>Dodatne napomene</h3>
<p>Odabrani stipendisti moraju potpisati ugovor koji opisuje prava i obveze prema Zakladi.</p>`,
    featured: false
  },
  {
    id: 4,
    slug: "najboljoj-studentici-pravnog-fakulteta-urucena-nagrada-mr-sc-tomislav-sabljar",
    title: "Najboljoj studentici Pravnog fakulteta uručena nagrada \"Mr. sc. Tomislav Sabljar\"",
    date: "2023-12-22",
    publishedAt: "2023-12-22",
    author: "Zaklada Dr. Viktor Ružić",
    category: "Novosti",
    excerpt: "Viviani Andreani, najbolja studentica Pravnog fakulteta Sveučilišta u Rijeci, primila je prestižnu nagradu.",
    coverImage: "/images/news/nagrada-studentica-2023.jpg",
    content: `<h2>Dodjela nagrade najboljoj studentici Pravnog fakulteta</h2>

<p><strong>Primateljica:</strong> Viviani Andreani, najbolja studentica Pravnog fakulteta Sveučilišta u Rijeci</p>

<p><strong>Nagrada:</strong> Stipendija "Mr. sc. Tomislav Sabljar"</p>

<p><strong>Datum:</strong> 22. prosinca 2023.</p>

<h3>Detalji o nagradi</h3>
<p>Zaklada "Dr. Viktor Ružić" svečano je uručila ovo priznanje Andreani u znak priznanja za njezine "izvrsne rezultate tijekom studija u akademskoj godini 2022./2023."</p>

<p>Nagrada je u čast Tomislava Sabljara, opisanog kao "uglednog riječkog odvjetnika koji je ostavio značajan trag svojom dugogodišnjom karijerom." Zaklada je ustanovila ovu nagradu kako bi "potaknula mlade ljude na izvrsnost tijekom studija na Pravnom fakultetu, kako bi nakon diplome postali kvalitetni stručnjaci važni za svoju zajednicu."</p>

<h3>Nazočni</h3>
<p>Svečanosti uručenja nagrade prisustvovali su Nikola Mikić (direktor zaklade), zajedno s predstavnicima Rotary Cluba Rijeka: Gordan Resan (predsjednik), Nikola Karamarko, Amira Predovan i Nikola Sabljar.</p>

<h3>O Zakladi</h3>
<p>Zaklada "Dr. Viktor Ružić" redovito dodjeljuje stipendije nadarenim studentima iz više disciplina, podržavajući talentirane pojedince iz regije u prirodnim znanostima, tehničkim poljima i humanističkim znanostima.</p>`,
    featured: false
  },
  {
    id: 5,
    slug: "potpisani-ugovori-o-stipendiranju-8-nadarenih-ucenika-i-studenata-2023",
    title: "Potpisani ugovori o stipendiranju 8 nadarenih učenika i studenata",
    date: "2023-11-07",
    publishedAt: "2023-11-07",
    author: "Zaklada Dr. Viktor Ružić",
    category: "Novosti",
    excerpt: "U studenom 2023. godine Zaklada je potpisala ugovore s osmero nadarenih učenika i studenata.",
    coverImage: "/images/news/potpisivanje-2023.jpg",
    content: `<p>Zaklada "Dr. Viktor Ružić" potpisala je ugovore o stipendiranju s osmero nadarenih učenika i studenata za akademsku godinu 2023/2024.</p>

<p>Stipendije su dodijeljene na temelju izvrsnih akademskih postignuća i pokazanog angažmana učenika i studenata iz Primorsko-goranske županije.</p>

<p>Osam stipendista će primati mjesečnu potporu tijekom akademske godine 2023/2024, koja će im pomoći u postizanju njihovih obrazovnih ciljeva i daljnjem razvoju.</p>

<p>Ovo je nastavak dugogodišnje misije Zaklade "Dr. Viktor Ružić" u podupiranju mladih talenata iz regije.</p>`,
    featured: false
  },
  {
    id: 6,
    slug: "odluka-o-odabiru-stipendista-23-24",
    title: "Odluka o odabiru stipendista 23./24.",
    date: "2023-10-25",
    publishedAt: "2023-10-25",
    author: "Zaklada Dr. Viktor Ružić",
    category: "Odluke",
    excerpt: "Objavljena odluka o odabiru stipendista za akademsku godinu 2023/2024.",
    coverImage: "/images/hero/vila-ruzic-home.jpg",
    content: `<h2>Odluka o odabiru stipendista 2023/24</h2>

<p>Zaklada "Dr. Viktor Ružić" donijela je odluku o odabiru stipendista za akademsku godinu 2023/2024.</p>

<p>Nakon temeljite evaluacije svih pristiglih prijava, Zaklada je odabrala najuspješnije kandidate koji ispunjavaju sve propisane kriterije.</p>

<p>Odabrani stipendisti bit će kontaktirani u najkraćem mogućem roku radi potpisivanja ugovora o stipendiranju.</p>

<p>Zaklada zahvaljuje svim kandidatima na interesu i čestita odabranima na postignućima.</p>`,
    featured: false
  }
];

function formatDate(dateString: string) {
  const date = new Date(dateString);
  return date.toLocaleDateString('hr-HR', { year: 'numeric', month: 'long', day: 'numeric' });
}

async function getArticle(slug: string) {
  return newsArticles.find(article => article.slug === slug) || null;
}

export async function generateStaticParams() {
  return newsArticles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: NewsDetailPageProps): Promise<Metadata> {
  const article = await getArticle(params.slug);

  if (!article) {
    return {
      title: 'Novost nije pronađena',
    };
  }

  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
  const article = await getArticle(params.slug);

  if (!article) {
    notFound();
  }

  return (
    <div>
      {/* Header Image */}
      {article.coverImage && (
        <div className="relative h-96 bg-gray-900">
          <Image
            src={article.coverImage}
            alt={article.title}
            fill
            className="object-cover opacity-90"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent" />
        </div>
      )}

      {/* Article Content */}
      <article className="section-padding">
        <div className="container-custom max-w-4xl">
          {/* Back Button */}
          <Link
            href="/novosti"
            className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-8"
          >
            <ArrowLeftIcon className="h-4 w-4 mr-2" />
            Natrag na novosti
          </Link>

          {/* Category */}
          {article.category && (
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-primary-100 text-primary-600 rounded-full text-sm font-medium">
                {article.category}
              </span>
            </div>
          )}

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {article.title}
          </h1>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-8 pb-8 border-b border-gray-200">
            <div className="flex items-center space-x-2">
              <CalendarIcon className="h-5 w-5" />
              <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
            </div>
            {article.author && (
              <div className="flex items-center space-x-2">
                <UserIcon className="h-5 w-5" />
                <span>{article.author}</span>
              </div>
            )}
          </div>

          {/* Excerpt */}
          {article.excerpt && (
            <div className="text-xl text-gray-700 leading-relaxed mb-8 p-6 bg-gray-50 rounded-xl border-l-4 border-primary-600">
              {article.excerpt}
            </div>
          )}

          {/* Content */}
          <div
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* Tags - Coming soon with backend */}
        </div>
      </article>

      {/* Related News Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Povezane novosti</h2>
          {/* TODO: Implement related news */}
          <p className="text-gray-600">Trenutno nema povezanih novosti.</p>
        </div>
      </section>
    </div>
  );
}

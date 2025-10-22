import Link from 'next/link';
import Image from 'next/image';
import { NewsArticle } from '@/types';
import { formatDate, truncateText, getImageUrl } from '@/lib/utils';
import { CalendarIcon, UserIcon } from '@heroicons/react/24/outline';

interface NewsCardProps {
  article: NewsArticle;
  featured?: boolean;
}

export default function NewsCard({ article, featured = false }: NewsCardProps) {
  const cardClass = featured
    ? 'card md:flex md:flex-row md:h-80'
    : 'card h-full flex flex-col';

  return (
    <Link href={`/novosti/${article.slug}`} className={cardClass}>
      {/* Image */}
      <div className={featured ? 'md:w-1/2 relative h-64 md:h-auto' : 'relative h-56'}>
        {article.coverImage ? (
          <Image
            src={article.coverImage}
            alt={article.title}
            fill
            className="object-cover"
            sizes={featured ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 100vw, 33vw'}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
            <span className="text-white text-6xl font-bold opacity-50">
              {article.title.charAt(0)}
            </span>
          </div>
        )}
        {article.featured && (
          <div className="absolute top-4 right-4 bg-secondary-500 text-white px-3 py-1 rounded-full text-xs font-medium">
            Istaknuto
          </div>
        )}
      </div>

      {/* Content */}
      <div className={featured ? 'md:w-1/2 p-6 md:p-8 flex flex-col justify-center' : 'p-6 flex-1 flex flex-col'}>
        {/* Category & Date */}
        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
          {article.category && (
            <span className="text-primary-600 font-medium">
              {article.category}
            </span>
          )}
          <div className="flex items-center space-x-1">
            <CalendarIcon className="h-4 w-4" />
            <time dateTime={article.publishedAt}>
              {formatDate(article.publishedAt)}
            </time>
          </div>
        </div>

        {/* Title */}
        <h3 className={`font-bold text-gray-900 mb-3 ${featured ? 'text-2xl md:text-3xl' : 'text-xl'}`}>
          {article.title}
        </h3>

        {/* Excerpt */}
        <p className="text-gray-600 mb-4 flex-1">
          {truncateText(article.excerpt, featured ? 180 : 120)}
        </p>

        {/* Author & Read More */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          {article.author && (
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <UserIcon className="h-4 w-4" />
              <span>{article.author}</span>
            </div>
          )}
          <span className="text-primary-600 font-medium text-sm hover:text-primary-700 transition-colors">
            Pročitaj više →
          </span>
        </div>
      </div>
    </Link>
  );
}

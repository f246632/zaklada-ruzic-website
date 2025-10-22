import { Metadata } from 'next';
import Link from 'next/link';
import { scholarshipsApi } from '@/lib/api';
import { AcademicCapIcon, CalendarIcon, DocumentTextIcon } from '@heroicons/react/24/outline';
import { formatDate } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Stipendije',
  description: 'Informacije o dostupnim stipendijama Zaklade Dr. Viktor Ružić.',
};

async function getScholarships() {
  try {
    const response = await scholarshipsApi.getAll();
    return response.data.filter((s: any) => s.active);
  } catch (error) {
    console.error('Failed to fetch scholarships:', error);
    return [];
  }
}

export default async function ScholarshipsPage() {
  const scholarships = await getScholarships();

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 to-secondary-600 text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Stipendije</h1>
          <p className="text-xl text-primary-50 max-w-3xl mx-auto">
            Podupiremo izvrsne studente i mlade znanstvenike
          </p>
        </div>
      </section>

      {/* Scholarships List */}
      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          {scholarships.length > 0 ? (
            <div className="space-y-8">
              {scholarships.map((scholarship: any) => (
                <div key={scholarship.id} className="card p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                        <AcademicCapIcon className="h-6 w-6 text-primary-600" />
                      </div>
                      <h2 className="text-2xl font-bold text-gray-900">{scholarship.title}</h2>
                    </div>
                    {scholarship.amount && (
                      <div className="text-right">
                        <div className="text-sm text-gray-600">Iznos</div>
                        <div className="text-lg font-bold text-primary-600">{scholarship.amount}</div>
                      </div>
                    )}
                  </div>

                  <div className="prose max-w-none mb-6">
                    <p className="text-gray-700">{scholarship.description}</p>
                  </div>

                  {scholarship.eligibility && (
                    <div className="bg-gray-50 p-6 rounded-lg mb-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-3">Uvjeti prijave</h3>
                      <div className="prose max-w-none">
                        <p className="text-gray-700">{scholarship.eligibility}</p>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-6 border-t border-gray-200">
                    {scholarship.deadline && (
                      <div className="flex items-center space-x-2 text-gray-600">
                        <CalendarIcon className="h-5 w-5" />
                        <span>Rok prijave: {formatDate(scholarship.deadline)}</span>
                      </div>
                    )}
                    <div className="flex flex-col sm:flex-row gap-3">
                      {scholarship.documentUrl && (
                        <a
                          href={scholarship.documentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                        >
                          <DocumentTextIcon className="h-5 w-5 mr-2" />
                          Preuzmi dokumente
                        </a>
                      )}
                      {scholarship.applicationUrl && (
                        <a
                          href={scholarship.applicationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
                        >
                          Prijavi se
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <AcademicCapIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 text-lg">Trenutno nema aktivnih natječaja za stipendije.</p>
              <p className="text-gray-500 mt-2">Provjerite ponovno kasnije ili nas kontaktirajte za više informacija.</p>
            </div>
          )}
        </div>
      </section>

      {/* Application Process */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Proces prijave</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-bold mb-2">Provjeri uvjete</h3>
              <p className="text-gray-600">Pročitaj uvjete prijave i provjeri ispunjavaš li kriterije</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-bold mb-2">Pripremi dokumente</h3>
              <p className="text-gray-600">Prikupi sve potrebne dokumente prema uputama</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-bold mb-2">Podnesi prijavu</h3>
              <p className="text-gray-600">Ispuni obrazac i pošalji prijavu prije roka</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

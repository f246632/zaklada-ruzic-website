import { Metadata } from 'next';
import { documentsApi } from '@/lib/api';
import { DocumentTextIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline';
import { formatDate } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Akti Zaklade',
  description: 'Statut, pravilnici i ostali pravni akti Zaklade Dr. Viktor Ružić.',
};

async function getDocuments() {
  try {
    const response = await documentsApi.getAll();
    return response.data;
  } catch (error) {
    console.error('Failed to fetch documents:', error);
    return [];
  }
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

export default async function DocumentsPage() {
  const documents = await getDocuments();

  // Group documents by category
  const groupedDocs = documents.reduce((acc: any, doc: any) => {
    const category = doc.category || 'Ostalo';
    if (!acc[category]) acc[category] = [];
    acc[category].push(doc);
    return acc;
  }, {});

  const categories = Object.keys(groupedDocs).sort();

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 to-secondary-600 text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Akti Zaklade</h1>
          <p className="text-xl text-primary-50 max-w-3xl mx-auto">
            Statut, pravilnici i ostali pravni dokumenti
          </p>
        </div>
      </section>

      {/* Documents */}
      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          {categories.length > 0 ? (
            <div className="space-y-12">
              {categories.map((category) => (
                <div key={category}>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">{category}</h2>
                  <div className="space-y-4">
                    {groupedDocs[category].map((doc: any) => (
                      <div key={doc.id} className="card p-6 hover:shadow-lg transition-shadow">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start space-x-4 flex-1">
                            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                              <DocumentTextIcon className="h-6 w-6 text-primary-600" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="text-lg font-bold text-gray-900 mb-1">
                                {doc.title}
                              </h3>
                              {doc.description && (
                                <p className="text-gray-600 text-sm mb-3">
                                  {doc.description}
                                </p>
                              )}
                              <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                                <span>
                                  Tip: {doc.fileType.toUpperCase()}
                                </span>
                                <span>
                                  Veličina: {formatFileSize(doc.fileSize)}
                                </span>
                                <span>
                                  Objavljeno: {formatDate(doc.publishedAt)}
                                </span>
                              </div>
                            </div>
                          </div>
                          <a
                            href={doc.fileUrl}
                            download
                            className="inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors flex-shrink-0"
                          >
                            <ArrowDownTrayIcon className="h-5 w-5 mr-2" />
                            Preuzmi
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <DocumentTextIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 text-lg">Dokumenti nisu dostupni.</p>
            </div>
          )}
        </div>
      </section>

      {/* Info Box */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom max-w-4xl">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h3 className="text-lg font-bold text-blue-900 mb-2">Napomena</h3>
            <p className="text-blue-800">
              Za pregled PDF dokumenata potreban vam je PDF čitač. Svi dokumenti su dostupni za
              besplatno preuzimanje. Za dodatne informacije kontaktirajte{' '}
              <a href="mailto:info@zaklada-ruzic.hr" className="underline hover:text-blue-600">
                info@zaklada-ruzic.hr
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

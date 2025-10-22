'use client';

import { useEffect, useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { newsApi, scholarshipsApi, documentsApi } from '@/lib/api';
import {
  NewspaperIcon,
  AcademicCapIcon,
  DocumentTextIcon,
  EyeIcon,
} from '@heroicons/react/24/outline';

export default function DashboardPage() {
  const [stats, setStats] = useState({
    news: 0,
    scholarships: 0,
    documents: 0,
    visitors: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const [newsRes, scholarshipsRes, documentsRes] = await Promise.all([
          newsApi.getAll(),
          scholarshipsApi.getAll(),
          documentsApi.getAll(),
        ]);

        setStats({
          news: newsRes.data.length,
          scholarships: scholarshipsRes.data.length,
          documents: documentsRes.data.length,
          visitors: 1234, // TODO: Implement analytics
        });
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  if (loading) {
    return (
      <AdminLayout>
        <LoadingSpinner />
      </AdminLayout>
    );
  }

  const statCards = [
    {
      name: 'Novosti',
      value: stats.news,
      icon: NewspaperIcon,
      color: 'bg-blue-500',
      href: '/admin/novosti',
    },
    {
      name: 'Stipendije',
      value: stats.scholarships,
      icon: AcademicCapIcon,
      color: 'bg-green-500',
      href: '/admin/stipendije',
    },
    {
      name: 'Dokumenti',
      value: stats.documents,
      icon: DocumentTextIcon,
      color: 'bg-purple-500',
      href: '/admin/dokumenti',
    },
    {
      name: 'Posjetitelji',
      value: stats.visitors,
      icon: EyeIcon,
      color: 'bg-orange-500',
      href: '#',
    },
  ];

  return (
    <AdminLayout>
      <div className="p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Nadzorna ploča</h1>
          <p className="text-gray-600 mt-1">Dobrodošli u admin panel</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat) => (
            <a
              key={stat.name}
              href={stat.href}
              className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                </div>
                <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Brze akcije</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a
              href="/admin/novosti/nova"
              className="flex items-center space-x-3 p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors"
            >
              <NewspaperIcon className="h-6 w-6 text-primary-600" />
              <span className="font-medium text-gray-900">Nova novost</span>
            </a>
            <a
              href="/admin/stipendije/nova"
              className="flex items-center space-x-3 p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors"
            >
              <AcademicCapIcon className="h-6 w-6 text-primary-600" />
              <span className="font-medium text-gray-900">Nova stipendija</span>
            </a>
            <a
              href="/admin/media"
              className="flex items-center space-x-3 p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors"
            >
              <DocumentTextIcon className="h-6 w-6 text-primary-600" />
              <span className="font-medium text-gray-900">Učitaj dokument</span>
            </a>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

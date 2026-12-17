'use client';

import { useState, type ChangeEvent } from 'react';
import { useRouter } from 'next/navigation';
import type { PropertyOverview } from '@/domain/entities/Property';

interface AdminDashboardProps {
  initialData: PropertyOverview;
  initialImages: string[];
}

type AdminTab = 'general' | 'about' | 'hero' | 'gallery' | 'images';

export function AdminDashboard({ initialData, initialImages }: AdminDashboardProps) {
  const router = useRouter();
  const [data, setData] = useState<PropertyOverview>(initialData);
  const [images, setImages] = useState<string[]>(initialImages);
  const [activeTab, setActiveTab] = useState<AdminTab>('general');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'danger';
    text: string;
  } | null>(null);

  const handleSave = async () => {
    setSaving(true);
    setStatusMessage(null);
    try {
      const res = await fetch('/api/admin/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { success: boolean; message: string };
      if (!res.ok || !json.success) {
        setStatusMessage({ type: 'danger', text: json.message || 'Kaydedilemedi.' });
        return;
      }
      setStatusMessage({ type: 'success', text: json.message });
      router.refresh();
    } catch {
      setStatusMessage({ type: 'danger', text: 'Sunucu bağlantı hatası.' });
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.refresh();
  };

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setStatusMessage(null);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });

      const json = (await res.json()) as { success: boolean; url?: string; message?: string };
      if (!res.ok || !json.success || !json.url) {
        setStatusMessage({ type: 'danger', text: json.message || 'Yükleme başarısız.' });
        return;
      }

      setImages((prev) => [json.url!, ...prev]);
      setStatusMessage({
        type: 'success',
        text: `Görsel yüklendi: ${json.url}. Artık slayt veya galeri alanlarından seçebilirsiniz.`,
      });
    } catch {
      setStatusMessage({ type: 'danger', text: 'Görsel yüklenirken hata oluştu.' });
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="min-vh-100 bg-dominant pb-5">
      {/* Top Bar */}
      <header className="bg-espresso text-white py-3 sticky-top shadow-sm">
        <div className="container d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div>
            <span
              className="small text-uppercase d-block"
              style={{ letterSpacing: '0.16em', color: 'var(--accent-200)' }}
            >
              {data.brandName} Yönetim Paneli
            </span>
            <h1 className="h5 font-serif mb-0 text-white">Kolay İçerik &amp; Görsel Düzenleyici</h1>
          </div>

          <div className="d-flex flex-wrap align-items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-outline-light"
            >
              Siteyi Görüntüle
            </a>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="btn btn-sm btn-accent fw-semibold px-3"
            >
              {saving ? 'Kaydediliyor...' : 'Değişiklikleri Kaydet'}
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="btn btn-sm btn-outline-secondary text-white border-secondary"
            >
              Çıkış
            </button>
          </div>
        </div>
      </header>

      <div className="container mt-4">
        {statusMessage && (
          <div className={`alert alert-${statusMessage.type} small`} role="alert">
            {statusMessage.text}
          </div>
        )}

        {/* Navigation Tabs */}
        <ul className="nav nav-pills mb-4 gap-2 bg-surface-warm p-2 rounded border border-hairline">
          {[
            { id: 'general', label: '1. Genel & İletişim' },
            { id: 'about', label: '2. Biz Kimiz' },
            { id: 'hero', label: '3. Giriş Ekranı (Hero)' },
            { id: 'gallery', label: '4. Galeri & S.S.S.' },
            { id: 'images', label: '5. Görsel Yükle' },
          ].map((tab) => (
            <li key={tab.id} className="nav-item">
              <button
                type="button"
                onClick={() => setActiveTab(tab.id as AdminTab)}
                className={`nav-link btn-sm ${
                  activeTab === tab.id ? 'active bg-primary text-white' : 'text-dark'
                }`}
              >
                {tab.label}
              </button>
            </li>
          ))}
        </ul>

        {/* TAB 1: General & Contact */}
        {activeTab === 'general' && (
          <div className="arch-card p-4">
            <h2 className="h4 font-serif mb-4">Genel Bilgiler ve İletişim</h2>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Firma Adı</label>
                <input
                  type="text"
                  className="form-control"
                  value={data.brandName}
                  onChange={(e) => setData({ ...data, brandName: e.target.value })}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Proje Başlığı</label>
                <input
                  type="text"
                  className="form-control"
                  value={data.projectName}
                  onChange={(e) => setData({ ...data, projectName: e.target.value })}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Telefon (Görünür Metin)</label>
                <input
                  type="text"
                  className="form-control"
                  value={data.contactInfo.phoneDisplay}
                  onChange={(e) =>
                    setData({
                      ...data,
                      contactInfo: {
                        ...data.contactInfo,
                        phoneDisplay: e.target.value,
                        phoneHref: `tel:${e.target.value.replace(/\s+/g, '')}`,
                      },
                    })
                  }
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Çalışma Saatleri</label>
                <input
                  type="text"
                  className="form-control"
                  value={data.contactInfo.workingHours}
                  onChange={(e) =>
                    setData({
                      ...data,
                      contactInfo: { ...data.contactInfo, workingHours: e.target.value },
                    })
                  }
                />
              </div>
              <div className="col-12">
                <label className="form-label small fw-semibold">Açık Adres</label>
                <input
                  type="text"
                  className="form-control"
                  value={data.contactInfo.address}
                  onChange={(e) =>
                    setData({
                      ...data,
                      contactInfo: { ...data.contactInfo, address: e.target.value },
                      parcelInfo: { ...data.parcelInfo, address: e.target.value },
                    })
                  }
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Biz Kimiz */}
        {activeTab === 'about' && (
          <div className="arch-card p-4">
            <h2 className="h4 font-serif mb-4">Biz Kimiz Bölümü</h2>
            <div className="row g-3">
              <div className="col-md-4">
                <label className="form-label small fw-semibold">Üst Başlık</label>
                <input
                  type="text"
                  className="form-control"
                  value={data.about.eyebrow}
                  onChange={(e) =>
                    setData({ ...data, about: { ...data.about, eyebrow: e.target.value } })
                  }
                />
              </div>
              <div className="col-md-8">
                <label className="form-label small fw-semibold">Ana Başlık</label>
                <input
                  type="text"
                  className="form-control"
                  value={data.about.title}
                  onChange={(e) =>
                    setData({ ...data, about: { ...data.about, title: e.target.value } })
                  }
                />
              </div>
              <div className="col-12">
                <label className="form-label small fw-semibold">Vurgulu Giriş Cümlesi</label>
                <textarea
                  rows={2}
                  className="form-control"
                  value={data.about.lead}
                  onChange={(e) =>
                    setData({ ...data, about: { ...data.about, lead: e.target.value } })
                  }
                />
              </div>
              <div className="col-12">
                <label className="form-label small fw-semibold">Detaylı Açıklama</label>
                <textarea
                  rows={4}
                  className="form-control"
                  value={data.about.description}
                  onChange={(e) =>
                    setData({ ...data, about: { ...data.about, description: e.target.value } })
                  }
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Hero */}
        {activeTab === 'hero' && (
          <div className="arch-card p-4">
            <h2 className="h4 font-serif mb-4">Giriş Ekranı (Hero) ve Dönen Görseller</h2>
            <div className="row g-3 mb-4">
              <div className="col-12">
                <label className="form-label small fw-semibold">Ana Manşet</label>
                <input
                  type="text"
                  className="form-control"
                  value={data.heroHeadline}
                  onChange={(e) => setData({ ...data, heroHeadline: e.target.value })}
                />
              </div>
              <div className="col-12">
                <label className="form-label small fw-semibold">Alt Açıklama</label>
                <textarea
                  rows={2}
                  className="form-control"
                  value={data.heroSubheadline}
                  onChange={(e) => setData({ ...data, heroSubheadline: e.target.value })}
                />
              </div>
            </div>

            <h3 className="h5 font-serif mb-3">Arka Plan Slaytları</h3>
            <div className="row g-3">
              {data.heroSlides.map((slide, idx) => (
                <div key={slide.id} className="col-md-4">
                  <div className="p-3 border border-hairline rounded bg-dominant h-100">
                    <img
                      src={slide.imageSrc}
                      alt={slide.imageAlt}
                      className="w-100 rounded mb-2 object-fit-cover"
                      style={{ height: '140px' }}
                    />
                    <label className="form-label small fw-semibold">Slayt {idx + 1} Görseli</label>
                    <select
                      className="form-select form-select-sm mb-2"
                      value={slide.imageSrc}
                      onChange={(e) => {
                        const updated = [...data.heroSlides];
                        updated[idx] = { ...slide, imageSrc: e.target.value };
                        setData({ ...data, heroSlides: updated });
                      }}
                    >
                      {images.map((img) => (
                        <option key={img} value={img}>
                          {img}
                        </option>
                      ))}
                    </select>
                    <label className="form-label small fw-semibold">Alt Yazı</label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      value={slide.caption}
                      onChange={(e) => {
                        const updated = [...data.heroSlides];
                        updated[idx] = { ...slide, caption: e.target.value };
                        setData({ ...data, heroSlides: updated });
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: Gallery & FAQ */}
        {activeTab === 'gallery' && (
          <div className="d-flex flex-column gap-4">
            <div className="arch-card p-4">
              <h2 className="h4 font-serif mb-3">Galeri Öğeleri</h2>
              <div className="row g-3">
                {data.gallery.map((item, idx) => (
                  <div key={item.id} className="col-md-6">
                    <div className="p-3 border border-hairline rounded bg-dominant">
                      <div className="row g-2 align-items-center">
                        <div className="col-4">
                          <img
                            src={item.imageSrc}
                            alt={item.imageAlt}
                            className="w-100 rounded object-fit-cover"
                            style={{ height: '90px' }}
                          />
                        </div>
                        <div className="col-8">
                          <input
                            type="text"
                            className="form-control form-control-sm mb-2"
                            value={item.title}
                            onChange={(e) => {
                              const updated = [...data.gallery];
                              updated[idx] = { ...item, title: e.target.value };
                              setData({ ...data, gallery: updated });
                            }}
                          />
                          <select
                            className="form-select form-select-sm"
                            value={item.imageSrc}
                            onChange={(e) => {
                              const updated = [...data.gallery];
                              updated[idx] = { ...item, imageSrc: e.target.value };
                              setData({ ...data, gallery: updated });
                            }}
                          >
                            {images.map((img) => (
                              <option key={img} value={img}>
                                {img}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="arch-card p-4">
              <h2 className="h4 font-serif mb-3">Sıkça Sorulan Sorular</h2>
              <div className="d-flex flex-column gap-3">
                {data.faqs.map((faq, idx) => (
                  <div key={faq.id} className="p-3 border border-hairline rounded bg-dominant">
                    <input
                      type="text"
                      className="form-control form-control-sm mb-2 fw-semibold"
                      value={faq.question}
                      onChange={(e) => {
                        const updated = [...data.faqs];
                        updated[idx] = { ...faq, question: e.target.value };
                        setData({ ...data, faqs: updated });
                      }}
                    />
                    <textarea
                      rows={2}
                      className="form-control form-control-sm"
                      value={faq.answer}
                      onChange={(e) => {
                        const updated = [...data.faqs];
                        updated[idx] = { ...faq, answer: e.target.value };
                        setData({ ...data, faqs: updated });
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: Image Uploader */}
        {activeTab === 'images' && (
          <div className="arch-card p-4">
            <h2 className="h4 font-serif mb-2">Yeni Görsel Yükle</h2>
            <p className="small text-muted-stone mb-4">
              Bilgisayarınızdan JPG, PNG veya WebP formatında (en fazla 5 MB) görsel yükleyin.
              Yüklenen görselleri Slayt ve Galeri sekmelerinden hemen seçebilirsiniz.
            </p>

            <div className="mb-4">
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="form-control"
                disabled={uploading}
                onChange={handleFileUpload}
              />
            </div>

            <h3 className="h5 font-serif mb-3">Mevcut Görseller ({images.length})</h3>
            <div className="row g-3">
              {images.map((img) => (
                <div key={img} className="col-6 col-md-3">
                  <div className="border border-hairline rounded p-2 bg-dominant">
                    <img
                      src={img}
                      alt={img}
                      className="w-100 rounded mb-2 object-fit-cover"
                      style={{ height: '120px' }}
                    />
                    <div className="small text-truncate text-muted-stone">{img}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';

export function AdminLoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = (await res.json()) as { success: boolean; message?: string };
      if (!res.ok || !data.success) {
        setError(data.message || 'Giriş başarısız.');
        return;
      }

      router.refresh();
    } catch {
      setError('Bağlantı hatası oluştu.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-dominant p-4">
      <div className="arch-card p-4 p-md-5 w-100" style={{ maxWidth: '440px' }}>
        <div className="text-center mb-4">
          <span
            className="small text-uppercase text-accent fw-semibold d-block mb-1"
            style={{ letterSpacing: '0.18em' }}
          >
            Taha Proje
          </span>
          <h1 className="h2 font-serif mb-2">Yönetim Paneli Girişi</h1>
          <p className="small text-muted-stone mb-0">
            Site içeriklerini ve görselleri güvenle düzenlemek için giriş yapın.
          </p>
        </div>

        {error && (
          <div className="alert alert-danger small" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="admin-username" className="form-label small text-uppercase">
              Kullanıcı Adı
            </label>
            <input
              id="admin-username"
              type="text"
              className="form-control"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="admin-password" className="form-label small text-uppercase">
              Şifre
            </label>
            <input
              id="admin-password"
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-accent w-100 py-3 text-uppercase small fw-semibold"
            style={{ letterSpacing: '0.12em' }}
          >
            {loading ? 'Kontrol Ediliyor...' : 'Panele Giriş Yap'}
          </button>
        </form>
      </div>
    </div>
  );
}

import type { FloorPlan, PropertyOverview } from '@/domain/entities/Property';
import type { IPropertyRepository } from '@/domain/repositories/IPropertyRepository';

export const DEFAULT_PROPERTY_OVERVIEW: PropertyOverview = {
  brandName: 'TAHA PROJE',
  projectName: 'Taha Proje Residence No:26',
  tagline: 'Zamansız Taş Cephe, Sıcak İç Mekan',
  heroHeadline: 'Işığın ve Doğal Taşın Modern Mimarideki Dengesi',
  heroSubheadline:
    'Eskişehir’de modern şehir yaşamını doğal malzeme estetiği ve fonksiyonel kat planlarıyla buluşturan butik konut projesi.',
  parcelInfo: {
    ada: '',
    parsel: '',
    address: 'Yeşiltepe mah. 8892 sk. no 21 Eskişehir',
    architects: '',
  },
  contactInfo: {
    address: 'Yeşiltepe mah. 8892 sk. no 21 Eskişehir',
    phoneDisplay: '+90 537 425 08 80',
    phoneHref: 'tel:+905374250880',
    whatsappHref: 'https://wa.me/905374250880',
    workingHours: 'Pazartesi – Cumartesi: 09:00 – 19:00',
  },
  about: {
    eyebrow: 'Biz Kimiz',
    title: 'Güven, Estetik ve Mühendisliği Aynı Çatıda Buluşturuyoruz',
    lead: 'Taha Proje olarak; yalnızca binalar değil, nesiller boyu değerini koruyan, ferah ve güvenli yaşam alanları inşa ediyoruz.',
    description:
      'Her projemizde zemin etüdünden cephe tasarımına, iç mekan akustiğinden gün ışığı yönetimine kadar tüm süreçleri titizlikle planlıyoruz. Şeffaf iletişim, zamanında teslim ve yüksek malzeme standardı temel ilkelerimizdir.',
    pillars: [
      {
        title: 'Butik & Özgün Mimari',
        text: 'Standartlaşmış yapılar yerine bulunduğu sokağın dokusuna değer katan zamansız cepheler tasarlıyoruz.',
      },
      {
        title: 'Yüksek Yapı Güvenliği',
        text: 'Güncel deprem yönetmeliğine tam uyumlu taşıyıcı sistem ve sertifikalı yapı malzemeleri kullanıyoruz.',
      },
      {
        title: 'Doğrudan İletişim',
        text: 'Satış ve proje sürecinin her aşamasında aracı olmadan doğrudan ekibimizle birebir görüşebilirsiniz.',
      },
    ],
  },
  heroSlides: [
    {
      id: 'slide-facade',
      imageSrc: '/images/ev.jpeg',
      imageAlt: 'Taha Proje Residence akşam cephe görünümü',
      caption: 'Antrasit Bazalt & Doğal Taş Cephe',
    },
    {
      id: 'slide-plan-aerial',
      imageSrc: '/images/ustten-gorunus.jpeg',
      imageAlt: 'Taha Proje vaziyet ve kat planı üstten görünümü',
      caption: '210 m² Toplam Kat Alanı — Köşe Parsel Avantajı',
    },
    {
      id: 'slide-architectural',
      imageSrc: '/images/proje.png',
      imageAlt: 'Taha Proje mimari kat yerleşim projesi',
      caption: 'Fonksiyonel Mimari Kat Yerleşim Tasarımı',
    },
  ],
  metrics: [
    {
      id: 'metric-floor',
      value: '210 m²',
      label: 'Toplam Kat Alanı',
      detail: 'Her katta simetrik ve ferah iki bağımsız bölüm',
    },
    {
      id: 'metric-unit',
      value: '105 m²',
      label: 'Daire Alanı',
      detail: 'D1 ve D2 tipi 2+1 fonksiyonel yaşam planı',
    },
    {
      id: 'metric-living',
      value: '22.8 m²',
      label: 'Geniş Salon Hacmi',
      detail: 'Yerden tavana uzanan yüksek pencerelerle gün ışığı',
    },
    {
      id: 'metric-corner',
      value: '2 Cephe',
      label: 'Köşe Parsel Konumu',
      detail: 'İki sokağa birden bakan kesintisiz doğal ışık',
    },
  ],
  features: [
    {
      id: 'feat-1',
      step: '01',
      title: 'Konsept & Cephe Tasarımı',
      description:
        'Doğal taş kaplama, antrasit çerçeveler ve dikey ahşap güneş kırıcılarla kentsel dokuya zarif bir silüet kazandırır.',
    },
    {
      id: 'feat-2',
      step: '02',
      title: 'Yüksek Tavan & Gün Işığı',
      description:
        'Boydan boya cam açıklıklar sayesinde salon ve odalar günün her saatinde doğal aydınlatma ile beslenir.',
    },
    {
      id: 'feat-3',
      step: '03',
      title: 'Akustik & Termal Konfor',
      description:
        'Yüksek yalıtımlı doğrama sistemleri, kapalı garaj girişi ve asansör çekirdeği ile sessiz bir yaşam standardı sunar.',
    },
    {
      id: 'feat-4',
      step: '04',
      title: 'Esnek Çatı Dubleks Kurgusu',
      description:
        '2. kat ve çatı katı bağlantılı özel planlama ile teras keyfini iç mekan konforuyla birleştirir.',
    },
  ],
  floorPlans: [
    {
      id: 'd1',
      title: 'D1 Daire Tipi (2+1)',
      subtitle: 'Köşe Cepheli Ferah Yaşam Alanı',
      totalArea: '105.00 m²',
      layoutType: '2+1 Köşe Konum',
      imageSrc: '/images/ustten-gorunus.jpeg',
      imageAlt: 'D1 2+1 Daire Kat Planı',
      highlights: [
        'Çift balkonlu köşe cephe avantajı',
        'Ebeveyn odasında özel duş ve giyinme alanı',
        'Ayrı mutfak ve geniş kat holü erişimi',
      ],
      rooms: [
        { name: 'Salon', area: '22.16 m²' },
        { name: 'Mutfak', area: '11.20 m²' },
        { name: 'Yatak Odası 1', area: '16.78 m²' },
        { name: 'Yatak Odası 2', area: '13.17 m²' },
        { name: 'Hol & Portmanto', area: '8.17 m²' },
        { name: 'Banyo + Ebeveyn Duş + WC', area: '7.20 m²' },
        { name: 'Balkonlar (2 Adet)', area: '9.84 m²' },
      ],
    },
    {
      id: 'd2',
      title: 'D2 Daire Tipi (2+1)',
      subtitle: 'Ön & Bahçe Cepheli Simetrik Plan',
      totalArea: '105.00 m²',
      layoutType: '2+1 Simetrik Plan',
      imageSrc: '/images/proje.png',
      imageAlt: 'D2 2+1 Daire Kat Planı',
      highlights: [
        '22.86 m² genişliğinde ferah salon',
        'Ön ve arka cepheye bakan çift balkon',
        'Ebeveyn banyosu ve ayrı misafir WC',
      ],
      rooms: [
        { name: 'Salon', area: '22.86 m²' },
        { name: 'Mutfak', area: '10.58 m²' },
        { name: 'Yatak Odası 1', area: '16.63 m²' },
        { name: 'Yatak Odası 2', area: '12.58 m²' },
        { name: 'Hol & Portmanto', area: '7.64 m²' },
        { name: 'Banyo + Ebeveyn Duş + WC', area: '7.58 m²' },
        { name: 'Balkonlar (2 Adet)', area: '10.49 m²' },
      ],
    },
    {
      id: 'catikati',
      title: '2. Kat & Çatı Katı Dubleks',
      subtitle: 'Üst Kat Ayrıcalıklı Yaşam Alanı',
      totalArea: '210.00 m² Kat',
      layoutType: 'Dubleks Planlama',
      imageSrc: '/images/iki-ve-catikat.png',
      imageAlt: '2. Kat ve Çatı Katı Mimari Planı',
      highlights: [
        '2. katta açık mutfak nişli aydınlık salonlar',
        'Çatı katında geniş ebeveyn süitleri ve banyolar',
        'Asansör ve bağımsız merdiven çekirdeği',
      ],
      rooms: [
        { name: '2. Kat Salonlar', area: '17.72 m² / 18.05 m²' },
        { name: '2. Kat Mutfak Nişi', area: '4.86 m² / 4.91 m²' },
        { name: '2. Kat Odalar', area: '12.28 m² / 12.23 m²' },
        { name: 'Çatı Katı Odalar', area: '12.28 m² & 9.18 m²' },
        { name: 'Çatı Katı Banyolar', area: '5.68 m² / 5.83 m²' },
      ],
    },
  ],
  gallery: [
    {
      id: 'gal-1',
      title: 'Gece Cephesi & Giriş Lobisi',
      category: 'Dış Mimari',
      imageSrc: '/images/ev.jpeg',
      imageAlt: 'Taha Proje dış cephe akşam görünümü',
      description:
        'Sıcak iç mekan aydınlatmasının taş cephe ve dikey ahşap detaylarla buluştuğu ikonik ön görünüm.',
    },
    {
      id: 'gal-2',
      title: 'Vaziyet & Kat Yerleşimi',
      category: 'Planlama',
      imageSrc: '/images/ustten-gorunus.jpeg',
      imageAlt: 'Üstten görünüm vaziyet planı',
      description:
        'Köşe konum avantajını maksimuma çıkaran ferah ve kullanışlı yerleşim düzeni.',
    },
    {
      id: 'gal-3',
      title: '2. Kat & Çatı Katı Kurgusu',
      category: 'Dubleks Plan',
      imageSrc: '/images/iki-ve-catikat.png',
      imageAlt: '2. kat ve çatı katı teknik çizimi',
      description:
        'Alt katta sosyal yaşam, üst katta mahremiyet ve dinlenme odaklı dubleks kat çözümü.',
    },
    {
      id: 'gal-4',
      title: 'Teknik Mimari Pafta',
      category: 'Mühendislik',
      imageSrc: '/images/proje.png',
      imageAlt: 'Taha Proje teknik mimari paftası',
      description:
        'Ölçekli oda metrekareleri, asansör boşluğu ve sirkülasyon alanlarıyla onaylı mimari proje.',
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      question: 'Projede hangi daire tipleri yer almaktadır?',
      answer:
        'Projede her katta iki adet 105 m² 2+1 daire (D1 ve D2) ile üst katlarda 2. kat ve çatı katı bağlantılı özel dubleks yaşam alanları bulunmaktadır.',
    },
    {
      id: 'faq-2',
      question: 'Bina konumu ve cephe özellikleri nedir?',
      answer:
        'Projemiz Eskişehir’de yer almakta olup köşe konum avantajıyla tüm dairelere çift cepheden kesintisiz doğal ışık sunar.',
    },
    {
      id: 'faq-3',
      question: 'Otopark ve asansör imkanı bulunuyor mu?',
      answer:
        'Evet. Zemin katta otomatik garaj kapılı kapalı otopark alanı ve tüm katlara kesintisiz erişim sağlayan modern asansör çekirdeği mevcuttur.',
    },
    {
      id: 'faq-4',
      question: 'Yerinde inceleme ve randevu nasıl planlanır?',
      answer:
        '+90 537 425 08 80 numaralı telefon hattımızdan doğrudan ekibimize ulaşarak yerinde sunum randevusu alabilirsiniz.',
    },
  ],
};

export class StaticPropertyRepository implements IPropertyRepository {
  getOverview(): PropertyOverview {
    return DEFAULT_PROPERTY_OVERVIEW;
  }

  getFloorPlanById(id: FloorPlan['id']): FloorPlan | undefined {
    return DEFAULT_PROPERTY_OVERVIEW.floorPlans.find((plan) => plan.id === id);
  }
}

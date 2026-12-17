export interface HeroSlide {
  readonly id: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly caption: string;
}

export interface ArchitecturalMetric {
  readonly id: string;
  readonly value: string;
  readonly label: string;
  readonly detail: string;
}

export interface RoomDimension {
  readonly name: string;
  readonly area: string;
}

export interface FloorPlan {
  readonly id: 'd1' | 'd2' | 'catikati';
  readonly title: string;
  readonly subtitle: string;
  readonly totalArea: string;
  readonly layoutType: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly highlights: readonly string[];
  readonly rooms: readonly RoomDimension[];
}

export interface ArchitecturalFeature {
  readonly id: string;
  readonly step: string;
  readonly title: string;
  readonly description: string;
}

export interface GalleryItem {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly description: string;
}

export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export interface AboutSection {
  readonly eyebrow: string;
  readonly title: string;
  readonly lead: string;
  readonly description: string;
  readonly pillars: readonly {
    readonly title: string;
    readonly text: string;
  }[];
}

export interface ContactInfo {
  readonly address: string;
  readonly phoneDisplay: string;
  readonly phoneHref: string;
  readonly whatsappHref: string;
  readonly workingHours: string;
}

export interface PropertyOverview {
  readonly brandName: string;
  readonly projectName: string;
  readonly tagline: string;
  readonly heroHeadline: string;
  readonly heroSubheadline: string;
  readonly parcelInfo: {
    readonly ada: string;
    readonly parsel: string;
    readonly address: string;
    readonly architects: string;
  };
  readonly contactInfo: ContactInfo;
  readonly about: AboutSection;
  readonly heroSlides: readonly HeroSlide[];
  readonly metrics: readonly ArchitecturalMetric[];
  readonly features: readonly ArchitecturalFeature[];
  readonly floorPlans: readonly FloorPlan[];
  readonly gallery: readonly GalleryItem[];
  readonly faqs: readonly FaqItem[];
}

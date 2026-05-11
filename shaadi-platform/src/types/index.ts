export interface EventDetails {
  brideFirstName: string;
  brideLastName: string;
  groomFirstName: string;
  groomLastName: string;
  weddingDate: string; // ISO string
  venue: {
    name: string;
    address: string;
    city: string;
    state: string;
    phone: string;
    website: string;
    mapUrl: string;
    embedUrl: string;
  };
  accommodation?: {
    dates: string;
    discountCode: string;
  };
  coupleStory: string;
  heroImageUrl?: string;
}

export interface ScheduleEvent {
  id: string;
  time: string;
  title: string;
  description: string;
  icon: string;
  location?: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
  category: "engagement" | "pre-wedding" | "ceremony" | "reception";
}

export interface RSVPFormData {
  name: string;
  email: string;
  phone: string;
  attending: "yes" | "no" | "maybe";
  guestCount: number;
  dietaryRestrictions: string;
  message: string;
}

export interface RSVPEntry extends RSVPFormData {
  id: string;
  submittedAt: string;
}

export type RSVPStatus = "idle" | "loading" | "success" | "error";

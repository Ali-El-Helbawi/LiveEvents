export interface EventImage {
  ratio: string;
  url: string;
  width: number;
  height: number;
  fallback: boolean;
}

export interface EventVenue {
  name: string;
  type: string;
  id: string;
  test: boolean;
  url?: string;
  locale?: string;
  images?: EventImage[];
  postalCode?: string;
  timezone?: string;
  city?: {
    name: string;
  };
  state?: {
    name: string;
    stateCode: string;
  };
  country?: {
    name: string;
    countryCode: string;
  };
  address?: {
    line1: string;
    line2?: string;
  };
  location?: {
    longitude: string;
    latitude: string;
  };
  markets?: Array<{
    name: string;
  }>;
  dmas?: Array<{
    id: number;
  }>;
  boxOfficeInfo?: {
    phoneNumberDetail?: string;
    openHoursDetail?: string;
    acceptedPaymentDetail?: string;
    willCallDetail?: string;
  };
  parkingDetail?: string;
  accessibleSeatingDetail?: string;
  generalInfo?: {
    generalRule?: string;
    childRule?: string;
  };
}

export interface EventClassification {
  primary: boolean;
  segment?: {
    id: string;
    name: string;
  };
  genre?: {
    id: string;
    name: string;
  };
  subGenre?: {
    id: string;
    name: string;
  };
  type?: {
    id: string;
    name: string;
  };
  subType?: {
    id: string;
    name: string;
  };
  family?: boolean;
}

export interface EventDate {
  start: {
    localDate?: string;
    localTime?: string;
    dateTime?: string;
    dateTBD?: boolean;
    dateTBA?: boolean;
    timeTBA?: boolean;
    noSpecificTime?: boolean;
  };
  timezone?: string;
  status: {
    code: string;
  };
  spanMultipleDays?: boolean;
}

export interface Event {
  name: string;
  type: string;
  id: string;
  test: boolean;
  url: string;
  locale: string;
  images: EventImage[];
  sales: {
    public: {
      startDateTime: string;
      endDateTime: string;
      startTBD?: boolean;
      startTBA?: boolean;
      endTBA?: boolean;
    };
    presales?: Array<{
      startDateTime: string;
      endDateTime: string;
      name: string;
    }>;
  };
  dates: EventDate;
  classifications: EventClassification[];
  promoter?: {
    id: string;
    name: string;
    description?: string;
  };
  promoters?: Array<{
    id: string;
    name: string;
    description?: string;
  }>;
  pleaseNote?: string;
  priceRanges?: Array<{
    type: string;
    currency: string;
    min: number;
    max: number;
  }>;
  products?: Array<{
    name: string;
    id: string;
    url: string;
    type: string;
  }>;
  seatmap?: {
    staticUrl: string;
  };
  accessibility?: {
    ticketLimit?: number;
    info?: string;
  };
  ticketLimit?: {
    info: string;
  };
  ageRestrictions?: {
    legalAgeEnforced: boolean;
  };
  ticketing?: {
    safeTix?: {
      enabled: boolean;
    };
    allInclusivePricing?: {
      enabled: boolean;
    };
  };
  links?: {
    self: {
      href: string;
    };
    attractions?: Array<{
      href: string;
    }>;
    venues?: Array<{
      href: string;
    }>;
  };
  _embedded?: {
    venues: EventVenue[];
    attractions?: Array<{
      name: string;
      type: string;
      id: string;
      test: boolean;
      url: string;
      locale: string;
      images: EventImage[];
      classifications: EventClassification[];
    }>;
  };
  venue?: EventVenue;
  description?: string;
}

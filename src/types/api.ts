import { Event } from './event';

export interface TicketmasterApiResponse {
  _embedded?: {
    events?: Event[];
  };
  _links?: {
    self?: {
      href: string;
      templated: boolean;
    };
    next?: {
      href: string;
      templated: boolean;
    };
    prev?: {
      href: string;
      templated: boolean;
    };
    first?: {
      href: string;
      templated: boolean;
    };
    last?: {
      href: string;
      templated: boolean;
    };
  };
  page?: {
    size: number;
    totalElements: number;
    totalPages: number;
    number: number;
  };
}

export interface TicketmasterErrorResponse {
  fault: {
    faultstring: string;
    detail: {
      errorcode: string;
    };
  };
}

export interface PaginationParams {
  page?: number;
  size?: number;
}

export interface SearchEventsParams extends PaginationParams {
  city?: string;
  keyword?: string;
  apikey: string;
}

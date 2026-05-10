// ─── Shared Value Objects ─────────────────────────────────

export interface ImageObject {
  url: string;
  public_id?: string;
}

export type UserRole = 'admin' | 'student';

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

// ─── Pagination ───────────────────────────────────────────

export interface PaginationOptions {
  page: number;
  limit: number;
}

export interface FilterOptions {
  [key: string]: unknown;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
}

export interface PaginationQuery {
  page?: number;
  limit?: number;
}

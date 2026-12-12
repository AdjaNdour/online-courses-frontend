export interface ApiResponse<T> {
  success: boolean;
  data: T;
  requestId: string;
  meta?: unknown;
  message:string;
}
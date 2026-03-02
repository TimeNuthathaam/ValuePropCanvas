export interface Service {
  id: number;
  name: string;
  category: string;
  status: 'active' | 'inactive';
  target_segment_short: string;
  last_reviewed_at: string;
}

export interface ValueCanvas {
  id: number;
  service_id: number;
  customer_segment_name: string;
  customer_jobs: string;
  pains: string;
  gains: string;
  products_services: string;
  pain_relievers: string;
  gain_creators: string;
  notes_internal: string;
}

export type PageId = 'home' | 'call-center' | 'cs' | 'cara-membatalkan';

export interface SeoMeta {
  pageId: PageId;
  targetKeyword: string;
  title: string;
  metaDescription: string;
  keywords: string[];
  canonical: string;
  h1: string;
  h2Sub: string;
  badge: string;
  ratingScore: number;
  ratingCount: number;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: 'umum' | 'call-center' | 'cs' | 'pembatalan';
}

export interface CancellationFormData {
  fullName: string;
  idNumber: string;
  phone: string;
  loanId: string;
  reason: string;
  notes: string;
  bankAccount: string;
  agreementConfirmed: boolean;
}

export interface SupportTicket {
  ticketId: string;
  name: string;
  phone: string;
  subject: string;
  category: string;
  message: string;
  createdAt: string;
  status: 'Diproses' | 'Menunggu Respon' | 'Selesai';
}

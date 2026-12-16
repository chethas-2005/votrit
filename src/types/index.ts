export type EnquiryType =
  | "Franchise enquiry"
  | "Machine enquiry"
  | "General enquiry"
  | "Other";

export interface EnquiryPayload {
  name: string;
  email: string;
  phone: string;
  company?: string;
  enquiry_type: EnquiryType;
  message: string;
}

export interface MachineSpec {
  id: string;
  code: string;
  name: string;
  tagline: string;
  description: string;
  temperature: string;
  capacity: string;
  display: string;
  payments: string[];
  features: string[];
}

export interface LocationSector {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  metrics: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

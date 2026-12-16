import { z } from "zod";

export const franchiseEnquirySchema = z.object({
  enquiry_category: z.literal("franchise"),
  name: z.string().trim().min(2, "Full name must be at least 2 characters"),
  phone: z.string().trim().min(7, "Please enter a valid phone number"),
  email: z.string().trim().email("Please enter a valid email address"),
  city: z.string().trim().min(2, "Please enter your city"),
  state: z.string().trim().min(2, "Please enter your state"),
  budget: z.string().trim().optional(),
  machine_count: z.string().trim().optional(),
  message: z.string().trim().optional(),
});

export const locationEnquirySchema = z.object({
  enquiry_category: z.literal("location"),
  organisation_name: z
    .string()
    .trim()
    .min(2, "Organisation name must be at least 2 characters"),
  contact_person: z
    .string()
    .trim()
    .min(2, "Contact person name must be at least 2 characters"),
  phone: z.string().trim().min(7, "Please enter a valid phone number"),
  email: z.string().trim().email("Please enter a valid email address"),
  city: z.string().trim().min(2, "Please enter your city"),
  state: z.string().trim().min(2, "Please enter your state"),
  location_type: z
    .string()
    .trim()
    .min(2, "Please specify the location type"),
  available_space: z.string().trim().optional(),
  message: z.string().trim().optional(),
});

export const rentalEnquirySchema = z.object({
  enquiry_category: z.literal("rental"),
  name: z.string().trim().min(2, "Full name must be at least 2 characters"),
  phone: z.string().trim().min(7, "Please enter a valid phone number"),
  email: z.string().trim().email("Please enter a valid email address"),
  city: z.string().trim().min(2, "Please enter your city"),
  state: z.string().trim().min(2, "Please enter your state"),
  machine_type: z.string().trim().min(2, "Please specify the machine type"),
  location_type: z.string().trim().min(2, "Please specify the type of location"),
  rental_duration: z.string().trim().optional(),
  message: z.string().trim().optional(),
});

export const enquirySchema = z.discriminatedUnion("enquiry_category", [
  franchiseEnquirySchema,
  locationEnquirySchema,
  rentalEnquirySchema,
]);

export type EnquiryInput = z.infer<typeof enquirySchema>;

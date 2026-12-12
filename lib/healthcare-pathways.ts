/** Canonical healthcare pathway choices shared by registration and learning views. */
export const healthcarePathways = [
  { id: "certified-nursing-assistant", label: "Certified Nursing Assistant", flashcardCategory: "Certified Nursing Assistant" },
  { id: "dental-assistant", label: "Dental Assistant", flashcardCategory: "Dental Assistant" },
  { id: "diagnostic-medical-sonographer", label: "Diagnostic Medical Sonographer", flashcardCategory: "Diagnostic Medical Sonographer" },
  { id: "doctor-of-medicine", label: "Doctor of Medicine (MD)", flashcardCategory: "Doctor of Medicine" },
  { id: "doctor-of-osteopathic-medicine", label: "Doctor of Osteopathic Medicine (DO)", flashcardCategory: "Doctor of Osteopathic Medicine" },
  { id: "ekg-technician", label: "EKG Technician", flashcardCategory: "EKG Technician" },
  { id: "emergency-medical-technician", label: "Emergency Medical Technician", flashcardCategory: "Emergency Medical Technician" },
  { id: "medical-assistant", label: "Medical Assistant", flashcardCategory: "Medical Assisting" },
  { id: "medical-billing-coding", label: "Medical Billing and Coding", flashcardCategory: "Medical Billing and Coding" },
  { id: "nurse-practitioner", label: "Nurse Practitioner (NP)", flashcardCategory: "Nurse Practitioner" },
  { id: "patient-care-technician", label: "Patient Care Technician", flashcardCategory: "Patient Care Technician" },
  { id: "pharmacy-technician", label: "Pharmacy Technician", flashcardCategory: "Pharmacy Technician" },
  { id: "phlebotomy-technician", label: "Phlebotomy Technician", flashcardCategory: "Phlebotomy Technician" },
  { id: "physician-assistant", label: "Physician Assistant / Associate (PA)", flashcardCategory: "Physician Assistant" },
  { id: "radiologic-technologist", label: "Radiologic Technologist", flashcardCategory: "Radiologic Technologist" },
  { id: "registered-nurse", label: "Registered Nurse (RN)", flashcardCategory: "Registered Nursing" },
  { id: "sterile-processing", label: "Sterile Processing Technician", flashcardCategory: "Sterile Processing" },
  { id: "surgeon", label: "Surgeon (MD/DO Specialty)", flashcardCategory: "Surgery" },
  { id: "surgical-technologist", label: "Surgical Technologist", flashcardCategory: "Surgical Technology" },
  { id: "respiratory-therapist", label: "Respiratory Therapist", flashcardCategory: "Respiratory Therapist" },
  { id: "physical-therapist", label: "Physical Therapist", flashcardCategory: "Physical Therapist" },
  { id: "occupational-therapist", label: "Occupational Therapist", flashcardCategory: "Occupational Therapist" },
  { id: "paramedic", label: "Paramedic", flashcardCategory: "Paramedic" },
  { id: "medical-laboratory-technician", label: "Medical Laboratory Technician", flashcardCategory: "Medical Laboratory Technician" },
  { id: "dental-hygienist", label: "Dental Hygienist", flashcardCategory: "Dental Hygienist" },
] as const;

export type HealthcarePathwayId = (typeof healthcarePathways)[number]["id"];

export function getHealthcarePathway(value: string) {
  const normalized = value.trim().toLowerCase();
  return healthcarePathways.find(
    (path) => path.id === normalized || path.label.toLowerCase() === normalized
  );
}

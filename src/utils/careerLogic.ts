import { CAREER_GROUPS, CareerCategoryId } from '../data/careerData';

export type ApplicantType = 'Full-Time' | 'Part-Time' | 'Internship';

export interface CareerApplicationInput {
  fullName: string;
  email: string;
  phone: string;
  role: string;
  applicantType: ApplicantType;
  preferredOutlet: string;
  note: string;
}

export interface CareerApplicationErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  role?: string;
}

export interface CareerRoleMatch {
  categoryId: CareerCategoryId;
  categoryLabel: string;
  roleTitle: string;
}

export function getAllCareerRoles(): string[] {
  return CAREER_GROUPS.flatMap((group) => group.roles);
}

export function findCareerRole(roleTitle: string): CareerRoleMatch | null {
  const normalized = roleTitle.trim().toLowerCase();
  if (!normalized) return null;

  for (const group of CAREER_GROUPS) {
    const match = group.roles.find((role) => role.toLowerCase() === normalized);
    if (match) {
      return {
        categoryId: group.id,
        categoryLabel: group.label,
        roleTitle: match,
      };
    }
  }
  return null;
}

export function getDefaultApplicantType(categoryId: CareerCategoryId): ApplicantType {
  return categoryId === 'internship' ? 'Internship' : 'Full-Time';
}

export function validateCareerApplication(
  input: CareerApplicationInput
): CareerApplicationErrors {
  const errors: CareerApplicationErrors = {};
  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!input.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (input.phone.replace(/\D/g, '').length < 8) {
    errors.phone = 'Please enter a valid phone number (e.g. 010-000 0000).';
  }
  if (!input.role.trim()) {
    errors.role = 'Please select a position to apply for.';
  }
  return errors;
}

export function formatCareerReference(seed = Date.now()): string {
  const digits = String(Math.abs(Math.floor(seed)) % 9000 + 1000);
  return `NK-HR-${digits}`;
}

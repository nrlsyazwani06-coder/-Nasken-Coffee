export type CareerCategoryId = 'outlet' | 'management' | 'internship';

export interface CareerCategoryGroup {
  id: CareerCategoryId;
  number: string;
  label: string;
  roles: string[];
}

export const CAREER_GROUPS: CareerCategoryGroup[] = [
  {
    id: 'outlet',
    number: '01',
    label: 'OUTLET',
    roles: [
      'Barista',
      'Barista assistant',
      'Senior Barista',
      'Crew',
      'Trainer',
      'Leader',
      'Area Manager',
      'Chef',
      'Kitchen Helper',
    ],
  },
  {
    id: 'management',
    number: '02',
    label: 'MANAGEMENT',
    roles: [
      'Management Trainee',
      'Operation Manager',
      'Admin Logistic',
      'Human Resource',
      'Online Marketing',
      'Outlet Supervisor',
      'Accountant',
      'IT Support',
    ],
  },
  {
    id: 'internship',
    number: '03',
    label: 'INTERNSHIP',
    roles: [
      'Accounting',
      'Business',
      'Marketing',
      'System',
      'Human Resources',
    ],
  },
];

export const CAREER_HR_EMAIL = 'naskencoffee.hr@example.com';
export const CAREER_HR_PHONE_DISPLAY = '010-000 0000';
export const CAREER_HR_PHONE_TEL = '0100000000';

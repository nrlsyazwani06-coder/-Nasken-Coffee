import test from 'node:test';
import assert from 'node:assert/strict';
import {
  findCareerRole,
  formatCareerReference,
  getAllCareerRoles,
  getDefaultApplicantType,
  validateCareerApplication,
} from './careerLogic';

test('getAllCareerRoles includes outlet, management, and internship roles (22 total)', () => {
  const roles = getAllCareerRoles();
  assert.equal(roles.length, 22);
  assert.ok(roles.includes('Barista'));
  assert.ok(roles.includes('Management Trainee'));
  assert.ok(roles.includes('Human Resources'));
});

test('findCareerRole matches case-insensitively and returns category metadata', () => {
  const barista = findCareerRole('barista');
  assert.deepEqual(barista, {
    categoryId: 'outlet',
    categoryLabel: 'OUTLET',
    roleTitle: 'Barista',
  });

  const intern = findCareerRole('Marketing');
  assert.deepEqual(intern, {
    categoryId: 'internship',
    categoryLabel: 'INTERNSHIP',
    roleTitle: 'Marketing',
  });

  assert.equal(findCareerRole('Unknown Role'), null);
});

test('getDefaultApplicantType defaults internship roles to Internship and others to Full-Time', () => {
  assert.equal(getDefaultApplicantType('internship'), 'Internship');
  assert.equal(getDefaultApplicantType('outlet'), 'Full-Time');
  assert.equal(getDefaultApplicantType('management'), 'Full-Time');
});

test('validateCareerApplication validates required fields cleanly', () => {
  const invalid = validateCareerApplication({
    fullName: '',
    email: 'not-an-email',
    phone: '123',
    role: '',
    applicantType: 'Full-Time',
    preferredOutlet: '',
    note: '',
  });
  assert.ok(invalid.fullName);
  assert.ok(invalid.email);
  assert.ok(invalid.phone);
  assert.ok(invalid.role);

  const valid = validateCareerApplication({
    fullName: 'Nurul Aina',
    email: 'aina@example.com',
    phone: '010-000 0000',
    role: 'Barista',
    applicantType: 'Full-Time',
    preferredOutlet: 'Kota Bharu',
    note: '2 years cafe experience',
  });
  assert.deepEqual(valid, {});
});

test('formatCareerReference generates consistent HR reference code', () => {
  assert.match(formatCareerReference(123456), /^NK-HR-\d{4}$/);
});

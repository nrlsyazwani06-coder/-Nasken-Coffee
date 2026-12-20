import React, { useMemo, useState } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { CAREER_GROUPS, CAREER_HR_EMAIL } from '../data/careerData';
import { OUTLETS } from '../data/naskenData';
import {
  ApplicantType,
  CareerApplicationErrors,
  findCareerRole,
  formatCareerReference,
  getDefaultApplicantType,
  validateCareerApplication,
} from '../utils/careerLogic';
import { NaskenLogoMark } from './NaskenVisuals';
import { Breadcrumb } from './Breadcrumb';

interface CareerSectionProps {
  onNavigateHome: () => void;
}

function buildQrMatrix(size = 25): boolean[][] {
  const matrix: boolean[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => false)
  );

  const drawFinder = (startRow: number, startCol: number) => {
    for (let r = 0; r < 7; r += 1) {
      for (let c = 0; c < 7; c += 1) {
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        matrix[startRow + r][startCol + c] = isBorder || isCenter;
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  for (let i = 8; i < size - 8; i += 1) {
    matrix[6][i] = i % 2 === 0;
    matrix[i][6] = i % 2 === 0;
  }

  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      const inTopLeft = r < 8 && c < 8;
      const inTopRight = r < 8 && c >= size - 8;
      const inBottomLeft = r >= size - 8 && c < 8;
      const isTiming = r === 6 || c === 6;
      const inCenterLogo = r >= 9 && r <= 15 && c >= 9 && c <= 15;
      if (inTopLeft || inTopRight || inBottomLeft || isTiming || inCenterLogo) {
        continue;
      }
      const hash = (r * 31 + c * 17 + r * c * 7) % 11;
      matrix[r][c] = hash === 0 || hash === 2 || hash === 3 || hash === 6 || hash === 8;
    }
  }

  return matrix;
}

function CareerQrCodeCard({ onOpenApply }: { onOpenApply: () => void }) {
  const matrix = useMemo(() => buildQrMatrix(25), []);

  return (
    <button
      type="button"
      onClick={onOpenApply}
      aria-label="Sample career QR code (click to open application form)"
      className="group inline-flex flex-col items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163828] rounded-xl p-2 transition-transform hover:-translate-y-0.5"
    >
      <div className="relative w-36 h-36 sm:w-40 sm:h-40 bg-white p-2.5 rounded-xl border border-dashed border-[#C7BEA9] shadow-sm flex items-center justify-center">
        <svg
          viewBox="0 0 25 25"
          className="w-full h-full opacity-80"
          role="img"
          aria-label="Sample placeholder QR code for demo assignment"
        >
          {matrix.map((row, r) =>
            row.map((filled, c) =>
              filled ? (
                <circle
                  key={`${r}-${c}`}
                  cx={c + 0.5}
                  cy={r + 0.5}
                  r="0.34"
                  fill="#17231C"
                />
              ) : null
            )
          )}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none gap-1">
          <div className="w-10 h-10 rounded-full bg-white p-0.5 shadow-sm flex items-center justify-center">
            <NaskenLogoMark size={34} />
          </div>
          <span className="px-2 py-0.5 rounded bg-[#163828] text-[#F5B82E] text-[8px] font-bold uppercase tracking-wider shadow-sm">
            Sample QR
          </span>
        </div>
      </div>
      <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-[#4D5E53] group-hover:text-[#163828] transition-colors">
        <span>Demo QR · Click to apply</span>
        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
      </span>
    </button>
  );
}

export function CareerSection({ onNavigateHome }: CareerSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<string>('Barista');
  const [applicantType, setApplicantType] = useState<ApplicantType>('Full-Time');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredOutlet, setPreferredOutlet] = useState(OUTLETS[0]?.name ?? 'Nasken Coffee Kota Bharu');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<CareerApplicationErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const openApplicationForRole = (roleTitle: string) => {
    const matched = findCareerRole(roleTitle);
    if (matched) {
      setSelectedRole(matched.roleTitle);
      setApplicantType(getDefaultApplicantType(matched.categoryId));
    } else if (roleTitle) {
      setSelectedRole(roleTitle);
    }
    setErrors({});
    setSubmittedRef(null);
    setModalOpen(true);
  };

  const handleScrollTo = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validateCareerApplication({
      fullName,
      email,
      phone,
      role: selectedRole,
      applicantType,
      preferredOutlet,
      note,
    });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmittedRef(formatCareerReference());
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setErrors({});
  };

  return (
    <div>
      {/* Section 1: Hero */}
      <section className="relative bg-[#F7F5F0] overflow-hidden pt-8 pb-20 md:pt-12 md:pb-28">
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 bottom-0 flex justify-center overflow-hidden"
        >
          <span className="text-[76px] sm:text-[136px] lg:text-[210px] font-black tracking-[0.06em] leading-[0.82] text-[#163828]/[0.05] uppercase whitespace-nowrap">
            NASKEN
          </span>
        </div>

        <div className="relative max-w-[1280px] mx-auto px-5 md:px-8">
          <Breadcrumb
            currentLabel="Career"
            onNavigateHome={onNavigateHome}
            tone="light"
          />

          <p className="mt-10 md:mt-14 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#5B6B61]">
            NASKEN COFFEE / CAREER
          </p>

          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-[64px] font-extrabold tracking-tight text-[#1D2420] leading-[1.03] max-w-4xl">
            Join Our Team
            <span className="block">at NASKEN COFFEE!</span>
          </h1>

          <div className="mt-10 md:mt-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <p className="text-sm md:text-base text-[#4D5E53] leading-relaxed max-w-md">
              Ready to start an exciting journey with us? Nasken Coffee is hiring!
              We&apos;re looking for passionate individuals eager to grow and thrive in a
              dynamic work environment
            </p>

            <button
              type="button"
              onClick={() => handleScrollTo('career-positions')}
              className="self-start md:self-auto inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#E5A728] hover:bg-[#F5B82E] text-[#17231C] text-sm font-semibold transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163828]"
            >
              <span>Explore roles</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Section 2: Open Positions */}
      <section
        id="career-positions"
        className="bg-[#163828] text-white py-16 md:py-24 scroll-mt-16"
      >
        <div className="max-w-[1280px] mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#E5A728]">
                FIND YOUR PLACE
              </p>
              <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                Grow with us.
              </h2>
            </div>

            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-white/75">
              OUTLET / MANAGEMENT / INTERNSHIP
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {CAREER_GROUPS.map((group) => (
              <div key={group.id} className="border-t border-white/30 pt-5">
                <div className="flex items-baseline gap-3 mb-5">
                  <span className="text-xs font-semibold tabular-nums text-white/60">
                    {group.number}
                  </span>
                  <h3 className="text-sm font-bold tracking-[0.08em] uppercase text-white">
                    {group.label}
                  </h3>
                </div>

                <ul className="divide-y divide-white/15 border-b border-white/15">
                  {group.roles.map((role) => (
                    <li key={role}>
                      <button
                        type="button"
                        onClick={() => openApplicationForRole(role)}
                        className="w-full py-3.5 flex items-center justify-between text-left text-sm font-medium text-white/90 hover:text-[#F5B82E] transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E] rounded-sm"
                      >
                        <span>{role}</span>
                        <ArrowUpRight
                          className="w-4 h-4 text-white/65 group-hover:text-[#F5B82E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Apply Here */}
      <section
        id="career-apply"
        className="bg-[#F7F5F0] py-16 md:py-24 scroll-mt-16"
      >
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#5B6B61]">
              YOUR NEXT CHAPTER
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#1D2420]">
              Apply here
            </h2>
            <p className="mt-5 text-sm md:text-base text-[#4D5E53] leading-relaxed max-w-xl">
              Send your resume here or submit application by scanning the QR Code.
            </p>

            <a
              href={`mailto:${CAREER_HR_EMAIL}`}
              className="inline-block mt-4 text-sm font-medium text-[#1D2420] underline underline-offset-4 hover:text-[#163828] transition-colors"
            >
              {CAREER_HR_EMAIL}
            </a>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openApplicationForRole(selectedRole)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E5A728] hover:bg-[#F5B82E] text-[#17231C] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163828]"
              >
                <span>Click Here to Apply</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-xs text-[#6B766E]">
              The application form requires Google sign-in. You can also email your résumé.
            </p>
          </div>

          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <CareerQrCodeCard onOpenApply={() => openApplicationForRole(selectedRole)} />
          </div>
        </div>
      </section>

      {/* Career Application Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="career-apply-modal-title"
        >
          <div className="bg-white border border-[#DFD9CD] rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 md:p-7">
            <div className="flex items-start justify-between gap-4 border-b border-[#EFEAE0] pb-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#5B6B61]">
                  NASKEN COFFEE CAREER
                </p>
                <h3
                  id="career-apply-modal-title"
                  className="text-xl font-extrabold text-[#17231C] mt-1"
                >
                  Apply for {selectedRole}
                </h3>
              </div>
              <button
                type="button"
                onClick={handleCloseModal}
                aria-label="Close application form"
                className="p-2 rounded-lg text-[#4D5E53] hover:bg-[#F7F5F0] hover:text-[#17231C] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submittedRef ? (
              <div className="py-6 space-y-4">
                <div className="inline-flex items-center gap-2 text-[#163828] font-bold">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span>Application Submitted</span>
                </div>
                <p className="text-sm text-[#4D5E53] leading-relaxed">
                  Thank you, <span className="font-semibold text-[#17231C]">{fullName}</span>.
                  Your application for{' '}
                  <span className="font-semibold text-[#17231C]">
                    {selectedRole} ({applicantType})
                  </span>{' '}
                  at <span className="font-semibold text-[#17231C]">{preferredOutlet}</span>{' '}
                  is recorded under reference{' '}
                  <span className="font-mono font-bold text-[#163828] tabular-nums">
                    {submittedRef}
                  </span>
                  . Our HR team ({CAREER_HR_EMAIL}) will contact you via WhatsApp or email.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="px-5 py-2.5 rounded-lg bg-[#163828] hover:bg-[#1F4A35] text-white text-xs font-semibold transition-colors"
                  >
                    Done
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setFullName('');
                      setEmail('');
                      setPhone('');
                      setNote('');
                    }}
                    className="px-5 py-2.5 rounded-lg border border-[#D4CBB8] text-[#17231C] text-xs font-semibold hover:bg-[#F7F5F0] transition-colors"
                  >
                    Submit Another Role
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="career-role"
                      className="block text-xs font-semibold text-[#314137] mb-1.5"
                    >
                      Position
                    </label>
                    <select
                      id="career-role"
                      value={selectedRole}
                      onChange={(e) => {
                        const nextRole = e.target.value;
                        setSelectedRole(nextRole);
                        const match = findCareerRole(nextRole);
                        if (match) {
                          setApplicantType(getDefaultApplicantType(match.categoryId));
                        }
                      }}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#D4CBB8] rounded-lg text-[#17231C] bg-white focus:outline-none focus:border-[#163828]"
                    >
                      {CAREER_GROUPS.map((group) => (
                        <optgroup key={group.id} label={`${group.number} ${group.label}`}>
                          {group.roles.map((role) => (
                            <option key={role} value={role}>
                              {role}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                    {errors.role && (
                      <p className="text-xs text-[#A61919] mt-1">{errors.role}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="career-type"
                      className="block text-xs font-semibold text-[#314137] mb-1.5"
                    >
                      Employment Type
                    </label>
                    <select
                      id="career-type"
                      value={applicantType}
                      onChange={(e) => setApplicantType(e.target.value as ApplicantType)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#D4CBB8] rounded-lg text-[#17231C] bg-white focus:outline-none focus:border-[#163828]"
                    >
                      <option value="Full-Time">Full-Time</option>
                      <option value="Part-Time">Part-Time</option>
                      <option value="Internship">Internship</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="career-fullname"
                    className="block text-xs font-semibold text-[#314137] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="career-fullname"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Siti Nurhaliza"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#D4CBB8] rounded-lg text-[#17231C] focus:outline-none focus:border-[#163828]"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-[#A61919] mt-1">{errors.fullName}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="career-email"
                      className="block text-xs font-semibold text-[#314137] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="career-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#D4CBB8] rounded-lg text-[#17231C] focus:outline-none focus:border-[#163828]"
                    />
                    {errors.email && (
                      <p className="text-xs text-[#A61919] mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="career-phone"
                      className="block text-xs font-semibold text-[#314137] mb-1.5"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="career-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 010-000 0000"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#D4CBB8] rounded-lg text-[#17231C] focus:outline-none focus:border-[#163828]"
                    />
                    {errors.phone && (
                      <p className="text-xs text-[#A61919] mt-1">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="career-outlet"
                    className="block text-xs font-semibold text-[#314137] mb-1.5"
                  >
                    Preferred Outlet
                  </label>
                  <select
                    id="career-outlet"
                    value={preferredOutlet}
                    onChange={(e) => setPreferredOutlet(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#D4CBB8] rounded-lg text-[#17231C] bg-white focus:outline-none focus:border-[#163828]"
                  >
                    {OUTLETS.map((outlet) => (
                      <option key={outlet.id} value={outlet.name}>
                        {outlet.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="career-note"
                    className="block text-xs font-semibold text-[#314137] mb-1.5"
                  >
                    Experience / Résumé Link (Optional)
                  </label>
                  <textarea
                    id="career-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Share relevant experience, availability, or a link to your résumé..."
                    className="w-full px-3.5 py-2.5 text-sm border border-[#D4CBB8] rounded-lg text-[#17231C] focus:outline-none focus:border-[#163828]"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${CAREER_HR_EMAIL}?subject=${encodeURIComponent(`Career Application – ${selectedRole}`)}`}
                    className="text-xs font-medium text-[#4D5E53] underline underline-offset-4 hover:text-[#163828]"
                  >
                    Or email {CAREER_HR_EMAIL}
                  </a>

                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-[#E5A728] hover:bg-[#F5B82E] text-[#17231C] text-sm font-semibold transition-colors"
                  >
                    Submit Application
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

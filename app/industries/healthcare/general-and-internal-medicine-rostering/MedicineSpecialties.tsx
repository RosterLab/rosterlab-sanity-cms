import SpecialtySelector, {
  type Discipline,
} from "@/components/sections/SpecialtySelector";

export default function MedicineSpecialties({ isUS }: { isUS: boolean }) {
  const specialties: Discipline[] = [
    {
      name: isUS ? "Internal Medicine" : "General Medicine",
      image: {
        src: "/images/industries/medicine/general-medicine-v2.webp",
        controlsBackground:
          "linear-gradient(90deg, #2e80f8, #257af6 25%, #1e76f3 50%, #2278f4)",
        alt: "Doctor with a patient beside a roster showing two medical teams and their assigned clinicians",
      },
      description: isUS
        ? "Coordinate acute admissions and inpatient teams, with consistent coverage and appropriate senior supervision."
        : "Coordinate acute admissions and inpatient ward teams, with consistent cover and appropriate senior supervision.",
      details: [
        isUS ? "Inpatient team assignments" : "Ward team allocations",
        "Skill mix & supervision",
        isUS ? "Fair on-call assignments" : "Fair on-call allocation",
      ],
    },
    {
      name: "Cardiology",
      image: {
        src: "/images/industries/medicine/cardiology-roster.webp",
        controlsBackground: "#2e7cee",
        alt: "Cardiology schedule showing cath lab, clinic, echo and coronary care assignments",
      },
      description: isUS
        ? "Coordinate staffing across acute admissions, coronary care, cath lab sessions, and interventional on-call coverage."
        : "Coordinate staffing across acute admissions, coronary care, cath lab sessions and interventional on-call cover.",
      details: [
        "Subspecialty expertise",
        isUS ? "Clinical session assignments" : "Clinical session allocations",
        isUS
          ? "Interventional on-call coverage"
          : "Interventional on-call cover",
      ],
      link: {
        label: isUS ? "Book a demo" : "Explore cardiology rostering",
        href: isUS
          ? "/us/book-a-demo"
          : "/industries/healthcare/cardiology-rostering",
      },
    },
    {
      name: isUS ? "Pulmonary Medicine" : "Respiratory Medicine",
      image: {
        src: "/images/industries/medicine/respiratory-medicine.webp",
        controlsBackground: "#2a7ff5",
        alt: "Respiratory procedure staffing rules showing minimum staff and credential requirements for an EBUS list",
      },
      description: isUS
        ? "Plan pulmonary inpatient coverage, specialty clinics, and bronchoscopy sessions around physicians’ skills and availability."
        : "Plan respiratory ward cover, specialist clinics and bronchoscopy lists around doctors’ skills and availability.",
      details: [
        "Procedural competencies",
        isUS ? "Inpatient and clinic assignments" : "Ward & clinic allocations",
        isUS ? "Acute & after-hours coverage" : "Acute & after-hours cover",
      ],
    },
    {
      name: "Gastroenterology",
      image: {
        src: "/images/industries/medicine/gastroenterology-v3.webp",
        controlsBackground: "#307cf3",
        alt: "Gastroenterology schedule with endoscopy, outpatient clinic, inpatient ward and on-call assignments",
      },
      description: isUS
        ? "Schedule endoscopy sessions and outpatient clinics around inpatient rotations and specialist on-call coverage."
        : "Schedule endoscopy lists and outpatient clinics around inpatient rotations and specialist on-call cover.",
      details: [
        "Endoscopy competencies",
        "Inpatient service blocks",
        isUS ? "Specialist on-call coverage" : "Specialist on-call cover",
      ],
    },
    {
      name: isUS ? "Nephrology" : "Renal Medicine",
      image: {
        src: "/images/industries/medicine/renal-medicine.webp",
        controlsBackground: "#2c87fb",
        alt: "Renal medicine schedule showing ward, dialysis, clinic and consultation assignments",
      },
      description: isUS
        ? "Plan inpatient nephrology coverage, dialysis services, and outpatient clinics around nephrologists’ commitments across hospital sites."
        : "Plan renal ward cover, dialysis services and outpatient clinics around nephrologists’ commitments across hospital sites.",
      details: [
        isUS ? "Dialysis service coverage" : "Dialysis service cover",
        isUS ? "Multi-site assignments" : "Multi-site allocations",
        isUS ? "Inpatient nephrology rotations" : "Renal ward rotations",
      ],
    },
    {
      name: "Other medical specialties",
      image: {
        src: "/images/industries/medicine/neurology-on-call.webp",
        controlsBackground: "#397de6",
        alt: "Example open on-call shift for neurology with accept and decline options",
      },
      description: isUS
        ? "Plan inpatient consults, outpatient clinics, and specialty treatment sessions around your department’s staffing and skill requirements."
        : "Plan inpatient consultations, outpatient clinics and specialist treatment sessions around your department’s staffing and skill requirements.",
      practitioners: `${isUS ? "Hematology" : "Haematology"} · Oncology · Neurology · Endocrinology · Geriatrics · Infectious Diseases`,
      details: [],
    },
  ];

  return (
    <SpecialtySelector
      disciplines={specialties}
      heading={
        isUS
          ? "Scheduling tailored to your medical specialty"
          : "Rostering tailored to your medical specialty"
      }
      imageSizes="(min-width: 1280px) 496px, (min-width: 1024px) 410px, (min-width: 768px) 686px, (min-width: 640px) 566px, calc(100vw - 58px)"
      tabLabel="Medical specialties"
      location="Medicine Specialty Selector"
      enterpriseHref={isUS ? "/us/enterprise" : "/enterprise"}
    />
  );
}

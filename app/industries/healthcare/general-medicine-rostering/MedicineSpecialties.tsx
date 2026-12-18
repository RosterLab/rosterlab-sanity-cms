import SpecialtySelector, {
  type Discipline,
} from "@/components/sections/SpecialtySelector";

export default function MedicineSpecialties({ isUS }: { isUS: boolean }) {
  const specialties: Discipline[] = [
    {
      name: isUS ? "Internal Medicine" : "General Medicine",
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
        label: isUS
          ? "Explore cardiology scheduling"
          : "Explore cardiology rostering",
        href: "/industries/healthcare/cardiology-rostering",
      },
    },
    {
      name: isUS ? "Pulmonary Medicine" : "Respiratory Medicine",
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
      tabLabel="Medical specialties"
      location="Medicine Specialty Selector"
      enterpriseHref={isUS ? "/us/enterprise" : "/enterprise"}
    />
  );
}

"use client";

import {
  alliedHealthCopy,
  alliedHealthHref,
  alliedHealthImage,
} from "./localization";

import SpecialtySelector, {
  type Discipline,
} from "@/components/sections/SpecialtySelector";

const GLOBAL_DISCIPLINES: Discipline[] = [
  {
    name: "Medical imaging",
    description:
      "Match staff with the right skills to cover imaging equipment and service needs, while accounting for fatigue and employment requirements.",
    details: [
      "Modality & skill mix",
      "Rest & sleep rules",
      "Fair on-call allocation",
    ],
    link: {
      label: "Explore radiography rostering",
      href: "/industries/healthcare/radiography",
    },
    image: {
      src: "/images/industries/allied-health/discipline-medical-imaging-v15.webp",
      alt: "Radiographer with a patient beside a scanner, next to a RosterLab shift view splitting CT, MRI and on-call cover, with each radiographer's skills shown on their shift",
    },
  },
  {
    label: "Pathology & lab",
    name: "Pathology & laboratory services",
    description:
      "Match staff to haematology, biochemistry and transfusion benches, with independent overnight cover and time for supervised training.",
    details: [
      "Bench competencies",
      "24/7 core lab cover",
      "Supervised bench rotations",
    ],
    link: {
      label: "Explore pathology rostering",
      href: "/industries/healthcare/pathology-rostering",
    },
    image: {
      src: "/images/industries/allied-health/discipline-pathology-v12.webp",
      alt: "Laboratory scientist at a microscope, next to a RosterLab demand for haematology, biochemistry and senior cover on night shifts, with at most one trainee",
    },
  },
  {
    label: "Anaesthetic tech",
    name: "Anaesthetic technology",
    description:
      "Coordinate technician allocations around surgical lists, specialist competencies and clinical team requirements.",
    details: [
      "Theatre & list allocations",
      "Clinical team coordination",
      "Skill mix & supervision",
    ],
    image: {
      src: "/images/industries/allied-health/discipline-anaesthetic-technology-v14.webp",
      alt: "Anaesthetic technician in theatre, next to the RosterLab shift view split by cardiac theatre, paediatric theatre and on-call, with technicians allocated each day",
    },
  },
  {
    label: "Pharmacy",
    name: "Pharmacy",
    description:
      "Balance staffing across wards, dispensaries and specialist pharmacy services.",
    details: ["Service coverage", "Specialist skills", "Weekend & on-call"],
    image: {
      src: "/images/industries/allied-health/discipline-pharmacy-v12.webp",
      alt: "Pharmacist checking stock in a dispensary, next to a RosterLab open shift card for a Saturday pharmacy day shift with on-call overnight",
    },
  },
  {
    label: "Mental health",
    name: "Mental health",
    description:
      "Balance multidisciplinary teams, specialist competencies and staffing requirements across inpatient, community and crisis services.",
    details: [
      "Multidisciplinary skill mix",
      "Cross-service allocations",
      "Specialist & senior cover",
    ],
    image: {
      src: "/images/industries/allied-health/discipline-mental-health-v12.webp",
      alt: "Clinician in a one-on-one session, next to a RosterLab roster of a psychologist, occupational therapist, social worker and senior psychologist across inpatient, community and crisis services",
    },
  },
  {
    name: "Therapy & other services",
    description:
      "Plan cover for ward referrals, specialist clinics, rehabilitation sessions and community visits, allocating practitioners according to the clinical expertise each service needs.",
    practitioners:
      "Physiotherapy · Occupational therapy · Clinical physiology · Podiatry · Audiology",
    details: [],
    image: {
      src: "/images/industries/allied-health/discipline-other-services-v14.webp",
      alt: "Physiotherapist guiding a patient through a rehab exercise, next to RosterLab notifications for physiotherapy, audiology and podiatry staff",
    },
  },
];

const LOCATION = "Allied Health Discipline Selector";

export default function DisciplineSelector({
  isUS = false,
}: {
  isUS?: boolean;
}) {
  const copy = (text: string) => alliedHealthCopy(text, isUS);
  const disciplines = GLOBAL_DISCIPLINES.map((discipline) => ({
    ...discipline,
    name: copy(discipline.name),
    label: copy(discipline.label ?? discipline.name),
    description: copy(discipline.description),
    practitioners: discipline.practitioners
      ? copy(discipline.practitioners)
      : undefined,
    details: discipline.details.map(copy),
    image: discipline.image
      ? {
          ...discipline.image,
          src: alliedHealthImage(discipline.image.src, isUS),
          alt: copy(discipline.image.alt),
        }
      : undefined,
    link: discipline.link
      ? {
          label: copy(discipline.link.label),
          href: alliedHealthHref(discipline.link.href, isUS),
        }
      : undefined,
  }));
  return (
    <SpecialtySelector
      disciplines={disciplines}
      heading={copy("Allied health rostering tailored to your discipline")}
      tabLabel="Allied health disciplines"
      location={LOCATION}
      enterpriseHref={alliedHealthHref("/enterprise", isUS)}
    />
  );
}

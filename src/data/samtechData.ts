export type ServiceCategory = 'all' | 'repairs' | 'solutions';

export type ServiceOptionValue =
  | 'Phone Repair'
  | 'Laptop Repair'
  | 'Computer Repair'
  | 'Electronics Repair'
  | 'Accessories'
  | 'Tech Training'
  | 'Other Enquiry';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  scopeLabel: string;
  description: string;
  actionLabel: string;
  optionValue: ServiceOptionValue;
  featured?: boolean;
}

export interface WorkItem {
  id: string;
  title: string;
  discipline: string;
  focus: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export const WHATSAPP_NUMBER_INTL = '2349162473170';
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER_INTL}`;
export const PRIMARY_PHONE_DISPLAY = '09162473170';
export const PRIMARY_PHONE_HREF = 'tel:+2349162473170';
export const SECONDARY_PHONE_DISPLAY = '07042821998';
export const SECONDARY_PHONE_HREF = 'tel:+2347042821998';
export const BUSINESS_ADDRESS = 'Number 25 Londoner Street, Lagos, Nigeria';
export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Number+25+Londoner+Street+Lagos+Nigeria';

export const HERO_WORKSHOP_IMAGE =
  '/src/assets/images/hero_electronics_bench_1796198978290.jpg';

export const COMMITMENTS = [
  {
    index: '01',
    title: 'Quality service',
    detail: 'Tested components and careful bench verification before handover.',
  },
  {
    index: '02',
    title: 'Professional care',
    detail: 'Structured hardware diagnostics for phones, PCs, and electronics.',
  },
  {
    index: '03',
    title: 'Customer focus',
    detail: 'Clear fault reporting and direct WhatsApp updates from start to finish.',
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'phone-repairs',
    number: '01',
    title: 'Phone Repairs',
    category: 'repairs',
    categoryLabel: 'Mobile Hardware',
    scopeLabel: 'Board & Charging Diagnostics',
    description:
      'Mobile phone troubleshooting, charging faults, motherboard diagnosis, and precision repairs.',
    actionLabel: 'Request service',
    optionValue: 'Phone Repair',
    featured: true,
  },
  {
    id: 'laptop-repairs',
    number: '02',
    title: 'Laptop Repairs',
    category: 'repairs',
    categoryLabel: 'Portable Systems',
    scopeLabel: 'Power & Motherboard Care',
    description:
      'Laptop diagnosis, hardware troubleshooting, charging circuit fixes, and motherboard repairs.',
    actionLabel: 'Request service',
    optionValue: 'Laptop Repair',
    featured: true,
  },
  {
    id: 'computer-repairs',
    number: '03',
    title: 'Computer Repairs',
    category: 'repairs',
    categoryLabel: 'Desktop Workstations',
    scopeLabel: 'Hardware & OS Maintenance',
    description:
      'Desktop computer maintenance, hardware component repairs, and software troubleshooting.',
    actionLabel: 'Request service',
    optionValue: 'Computer Repair',
  },
  {
    id: 'electronics-repairs',
    number: '04',
    title: 'Electronics Repairs',
    category: 'repairs',
    categoryLabel: 'Circuit & Power',
    scopeLabel: 'Component-Level Testing',
    description:
      'Electronics fault diagnosis, power rail troubleshooting, and dependable repair services.',
    actionLabel: 'Request service',
    optionValue: 'Electronics Repair',
  },
  {
    id: 'accessories',
    number: '05',
    title: 'Accessories',
    category: 'solutions',
    categoryLabel: 'Device Essentials',
    scopeLabel: 'Phones & Computers',
    description:
      'Dependable phone and computer accessories curated for everyday technology needs.',
    actionLabel: 'Make an enquiry',
    optionValue: 'Accessories',
  },
  {
    id: 'tech-training',
    number: '06',
    title: 'Tech Training',
    category: 'solutions',
    categoryLabel: 'Practical Workshop',
    scopeLabel: 'Hands-On Mentorship',
    description:
      'Practical learning opportunities in phone, computer, and electronics diagnostics and repair.',
    actionLabel: 'Make an enquiry',
    optionValue: 'Tech Training',
  },
];

export const WORK_SHOWCASE: WorkItem[] = [
  {
    id: 'work-mobile',
    title: 'Mobile Phone Repairs',
    discipline: 'Micro-Soldering',
    focus: 'Motherboard Diagnosis',
    description:
      'Component-level logic board inspection, charging IC work, and signal fault resolution.',
    imageSrc: '/src/assets/images/work_phone_repair_1796198978685.jpg',
    imageAlt:
      'Technician performing micro-soldering diagnostics on a smartphone motherboard under a microscope',
  },
  {
    id: 'work-laptop',
    title: 'Laptop Repairs',
    discipline: 'Thermal & Power',
    focus: 'Hardware Troubleshooting',
    description:
      'Full internal inspection, cooling restoration, power rail testing, and system recovery.',
    imageSrc: '/src/assets/images/work_laptop_repair_1796198979530.jpg',
    imageAlt:
      'Technician inspecting an opened laptop motherboard and copper cooling pipes with precision tools',
  },
  {
    id: 'work-electronics',
    title: 'Electronics Solutions',
    discipline: 'Bench Testing',
    focus: 'Diagnosis & Maintenance',
    description:
      'Oscilloscope waveform verification and regulated power circuit repair for desktop and electronics gear.',
    imageSrc: '/src/assets/images/work_electronics_lab_1796198979943.jpg',
    imageAlt:
      'Desktop computer hardware and power electronics connected to an oscilloscope on a testing bench',
  },
];

export const WHY_CHOOSE_ITEMS = [
  'Professional service approach',
  'Careful device diagnosis',
  'Customer-focused communication',
  'Phone and computer expertise',
  'Convenient WhatsApp enquiries',
] as const;

export const FORM_SERVICE_OPTIONS: ServiceOptionValue[] = [
  'Phone Repair',
  'Laptop Repair',
  'Computer Repair',
  'Electronics Repair',
  'Accessories',
  'Tech Training',
  'Other Enquiry',
];

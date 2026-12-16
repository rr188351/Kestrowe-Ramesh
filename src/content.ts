import {
  BadgeCheck,
  ClipboardCheck,
  CloudLightning,
  Droplet,
  Droplets,
  FileText,
  House,
  Layers,
  ShieldCheck,
  Snowflake,
  Sun,
  type LucideIcon,
} from 'lucide-react'

/**
 * Verified business details. Leave values as null until Kestrowe confirms them;
 * the interface then shows labelled placeholders instead of invented details.
 */
export const BUSINESS = {
  phone: null as string | null,
  email: null as string | null,
  phonePlaceholder: '[Phone number]',
  emailPlaceholder: '[Email address]',
}

export type Service = { title: string; description: string; icon: LucideIcon }

export const SERVICES: Service[] = [
  {
    title: 'Asphalt shingle roof replacement',
    description: 'Replace worn or damaged shingles.',
    icon: House,
  },
  { title: 'Metal roofing', description: 'Explore metal roofing options for your home.', icon: Layers },
  {
    title: 'Roof leak repairs',
    description: 'Have an active or recurring leak assessed.',
    icon: Droplet,
  },
  {
    title: 'Storm damage repairs',
    description: 'Get roofing damage assessed after a storm.',
    icon: CloudLightning,
  },
  {
    title: 'Ice-dam damage repairs',
    description: 'Address damage and leaks related to ice buildup.',
    icon: Snowflake,
  },
  {
    title: 'Eavestroughs and gutters',
    description: 'Repair or replace roof drainage components.',
    icon: Droplets,
  },
  { title: 'Skylight installation', description: 'Plan a skylight suited to your roof.', icon: Sun },
]

export const TRUST_ITEMS = [
  {
    title: 'Licensed and insured',
    description: 'Ask for licence and insurance information before you book.',
    icon: ShieldCheck,
  },
  {
    title: 'Free roof inspections',
    description: 'Start with an assessment of your roof’s condition.',
    icon: ClipboardCheck,
  },
  {
    title: 'Written quotes',
    description: 'Review the proposed scope in writing before deciding.',
    icon: FileText,
  },
  {
    title: '10-year workmanship warranty',
    description: 'Ask about coverage and eligibility for completed work.',
    icon: BadgeCheck,
  },
]

export const PROCESS_STEPS = [
  { title: 'Tell us about the property', description: 'Share the service you need and where the property is.' },
  { title: 'Arrange an inspection', description: 'Kestrowe contacts you to arrange a free roof inspection.' },
  { title: 'Review the written quote', description: 'Read the proposed scope and ask questions before deciding.' },
  { title: 'Schedule approved work', description: 'Confirm timing and preparation details with the team.' },
  {
    title: 'Receive applicable documentation',
    description: 'Keep your completed-work and warranty information on file.',
  },
]

export const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'Not sure — I need an inspection',
  'Other roofing request',
]

export const PROPERTY_TYPES = [
  'Detached house',
  'Semi-detached house',
  'Townhouse',
  'Multi-unit residential',
  'Other residential',
  'Not sure',
]

export const ROLES = ['Homeowner', 'Property manager', 'Owner or landlord', 'Authorized representative', 'Other']

export const STOREYS = ['One', 'Two', 'Three or more', 'Not sure']

export const PROVINCES = [
  'Alberta',
  'British Columbia',
  'Manitoba',
  'New Brunswick',
  'Newfoundland and Labrador',
  'Northwest Territories',
  'Nova Scotia',
  'Nunavut',
  'Ontario',
  'Prince Edward Island',
  'Quebec',
  'Saskatchewan',
  'Yukon',
]

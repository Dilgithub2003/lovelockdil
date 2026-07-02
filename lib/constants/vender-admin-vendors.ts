import type { VenderAdminSanctuaryUser } from "@/lib/types/vender-admin-vendors";

export const VENDER_ADMIN_USER_ROLE_OPTIONS: {
  id: "general_user" | "vendor";
  label: string;
}[] = [
  { id: "general_user", label: "General User" },
  { id: "vendor", label: "Vendor" },
];

export const VENDER_ADMIN_ROLE_PRIVILEGES = {
  general_user: {
    title: "Standard Privileges",
    description:
      "General users can view shared assets and contribute to public vault entries. Role can be upgraded later by a senior admin.",
  },
  vendor: {
    title: "Vendor Privileges",
    description:
      "Vendors can manage storefront listings, process sanctuary orders, and access vendor settlement tools. Verification may be required.",
  },
} as const;

export const VENDER_ADMIN_USERS_PAGE_SIZE = 4;

export const VENDER_ADMIN_USER_ROLE_LABELS = {
  general_user: "General User",
  vendor: "Vendor",
} as const;

export const VENDER_ADMIN_DEFAULT_REGISTRATION_WINDOW = {
  start: "2023-10-12",
  end: "2023-11-12",
  label: "Oct 12, 2023 - Nov 12, 2023",
} as const;

export const VENDER_ADMIN_SANCTUARY_USERS: VenderAdminSanctuaryUser[] = [
  {
    id: "usr-001",
    name: "Evelyn Beaumont",
    email: "evelyn.b@sanctuary.io",
    initials: "EB",
    role: "general_user",
    status: "active",
    registeredAt: "2023-10-24T14:22:00Z",
  },
  {
    id: "usr-002",
    name: "Marcus Thorne",
    email: "m.thorne@vendorlock.com",
    initials: "MT",
    role: "vendor",
    status: "active",
    registeredAt: "2023-10-22T09:15:00Z",
  },
  {
    id: "usr-003",
    name: "Elena Gilbert",
    email: "elena.g@mobile.app",
    initials: "EG",
    role: "general_user",
    status: "active",
    registeredAt: "2023-11-02T18:40:00Z",
  },
  {
    id: "usr-004",
    name: "Julian Cross",
    email: "j.cross@lovelock.com",
    initials: "JC",
    role: "vendor",
    status: "active",
    registeredAt: "2023-10-18T11:05:00Z",
  },
  {
    id: "usr-005",
    name: "Sienna Vale",
    email: "sienna.v@sanctuary.io",
    initials: "SV",
    role: "general_user",
    status: "active",
    registeredAt: "2023-10-30T16:33:00Z",
  },
  {
    id: "usr-006",
    name: "Damien Holt",
    email: "damien.h@vendorlock.com",
    initials: "DH",
    role: "vendor",
    status: "active",
    registeredAt: "2023-11-08T08:50:00Z",
  },
  {
    id: "usr-007",
    name: "Aria Whitmore",
    email: "aria.w@sanctuary.io",
    initials: "AW",
    role: "general_user",
    status: "active",
    registeredAt: "2023-10-14T12:00:00Z",
  },
  {
    id: "usr-008",
    name: "Noah Prescott",
    email: "noah.p@vendorlock.com",
    initials: "NP",
    role: "vendor",
    status: "active",
    registeredAt: "2023-10-28T20:18:00Z",
  },
];

const SEED_USERS = VENDER_ADMIN_SANCTUARY_USERS;

function expandSanctuaryUsers(): VenderAdminSanctuaryUser[] {
  const users: VenderAdminSanctuaryUser[] = [];
  const windowStart = Date.parse(`${VENDER_ADMIN_DEFAULT_REGISTRATION_WINDOW.start}T00:00:00Z`);
  const windowEnd = Date.parse(`${VENDER_ADMIN_DEFAULT_REGISTRATION_WINDOW.end}T23:59:59Z`);
  const windowSpan = windowEnd - windowStart;

  for (let index = 0; index < 128; index += 1) {
    const seed = SEED_USERS[index % SEED_USERS.length];
    const suffix = index >= SEED_USERS.length ? ` ${index + 1}` : "";
    const registeredAt = new Date(
      windowStart + (windowSpan / 127) * index,
    ).toISOString();

    users.push({
      ...seed,
      id: `usr-${String(index + 1).padStart(3, "0")}`,
      name: `${seed.name}${suffix}`,
      email: seed.email.replace("@", `+${index + 1}@`),
      registeredAt,
    });
  }

  return users;
}

export const VENDER_ADMIN_SANCTUARY_USERS_ALL = expandSanctuaryUsers();

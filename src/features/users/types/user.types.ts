export const ROLES = ["DOCTOR", "SUPERADMIN"] as const;
export type Role = (typeof ROLES)[number];

export type User = {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string | null;
    role: Role;
    clinic: { id: string; name: string } | null;
    createdDate: string;
    updatedDate: string;
};

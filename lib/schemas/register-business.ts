import { z } from "zod";

export const registerBusinessSchema = z.object({
  business_name: z.string().min(1, "Business name is required"),
  cac_number: z.string().min(1, "CAC number is required"),
  cac_document: z.any().optional(),
  business_type: z.enum(
    ["sole_proprietorship", "partnership", "corporation", "llc", "ngo/other"],
    { message: "Business type is required" },
  ),
  industry: z.string().min(1, "Industry is required"),
  email: z.string().email("Invalid email address"),
  phone_number: z.string().min(1, "Phone number is required"),
  address: z.string().min(1, "Address is required"),
  address_2: z.string().optional(),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  zip_code: z.string().min(1, "Zip code is required"),
  country: z.string().min(1, "Country is required"),
  owner_name: z.string().min(1, "Owner name is required"),
  owner_nin: z.string().regex(/^\d{11}$/, "NIN must be 11 digits"),
  owner_bvn: z.string().regex(/^\d{11}$/, "BVN must be 11 digits"),
  date_of_birth: z.string().min(1, "Date of birth is required"),
});

export type RegisterBusinessFormFields = z.infer<typeof registerBusinessSchema>;

/** Fields grouped per tab — use with `form.trigger()` for step validation */
export const registerBusinessStepFields = {
  business: [
    "business_name",
    "cac_number",
    "cac_document",
    "business_type",
    "industry",
  ],
  contact: ["email", "phone_number"],
  address: ["address", "address_2", "city", "state", "zip_code", "country"],
  owner: ["owner_name", "owner_nin", "owner_bvn", "date_of_birth"],
} as const satisfies Record<
  string,
  readonly (keyof RegisterBusinessFormFields)[]
>;

export const registerBusinessTabIds = [
  "business",
  "contact",
  "address",
  "owner",
] as const;

export type RegisterBusinessTabId = (typeof registerBusinessTabIds)[number];

export const BUSINESS_TYPE_OPTIONS: {
  value: RegisterBusinessFormFields["business_type"];
  label: string;
}[] = [
  { value: "sole_proprietorship", label: "Sole proprietorship" },
  { value: "partnership", label: "Partnership" },
  { value: "corporation", label: "Corporation" },
  { value: "llc", label: "LLC" },
  { value: "ngo/other", label: "NGO / other" },
];

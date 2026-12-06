import { SHOW_PLACEHOLDERS } from "@/lib/config";
import { offerCopy as copy } from "@/lib/content/offer";

export const addOns = {
  f24: { name: copy.f24, monthlyPrice: 19.99 },
  reminders: { name: copy.reminders, monthlyPrice: 2.99 },
  accountant: { name: copy.accountant, monthlyPrice: 5.99 },
};

export const plans = [
  {
    name: copy.micro, price: 59, featured: false, audience: copy.microAudience,
    launchPrice: SHOW_PLACEHOLDERS ? 49 : null,
    monthlyMovements: 150, accounts: 3, users: 1, features: copy.commonFeatures,
    automaticAlerts: true, accountingExport: false, addOnsAvailable: false, accountantAccess: "unavailable",
    onboarding: copy.onboarding, support: null,
  },
  {
    name: copy.pmi, price: 89, featured: true, audience: copy.pmiAudience,
    launchPrice: SHOW_PLACEHOLDERS ? 69 : null,
    monthlyMovements: 500, accounts: 10, users: 3, features: copy.commonFeatures,
    automaticAlerts: null, accountingExport: true, addOnsAvailable: true, accountantAccess: "addon",
    onboarding: copy.onboarding, support: null,
  },
  {
    name: copy.pmiPlus, price: 129, featured: false, audience: copy.plusAudience,
    launchPrice: SHOW_PLACEHOLDERS ? 99 : null,
    monthlyMovements: "unlimited", accounts: "unlimited", users: "unlimited", features: copy.commonFeatures,
    automaticAlerts: null, accountingExport: true, addOnsAvailable: true, accountantAccess: "included",
    onboarding: copy.customOnboarding, support: copy.priority,
  },
] as const;

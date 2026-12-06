export const company = {
  brand: "CashKing",
  legalName: "ANYT1ME SRL",
  address: {
    street: "Via delle Industrie 25/10",
    postalCode: "30175",
    city: "Venezia",
    district: "Marghera",
    country: "IT",
  },
  vatNumber: "02763630213",
  supportEmail: "support@cashking.biz",
  privacyEmail: "privacy@cashking.biz",
  jurisdiction: "Venezia",
  phone: null,
  supportHours: null,
  responseTime: null,
  rea: null,
  shareCapital: null,
  pec: null,
  foundingYear: null,
  team: null,
};

export const registeredOffice = `${company.address.street}, ${company.address.postalCode} ${company.address.city} (${company.address.district})`;

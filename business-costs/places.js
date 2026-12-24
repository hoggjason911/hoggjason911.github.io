// Where the business is. The tax office's ranges are the same across Australia, so a place never changes a range.
// It only adds notes that fit a city or regional business, and the local government service that can help.
const PLACES = [
  { state: "Victoria", city: "Melbourne", region: "Regional Victoria", help: ["Victorian Small Business Commission", "Free first help with retail lease problems, then low-cost mediation.", "https://www.vsbc.vic.gov.au/your-rights-and-responsibilities/retail-tenants-and-landlords/"] },
  { state: "New South Wales", city: "Sydney", region: "Regional NSW", help: ["NSW Small Business Commission", "Free guidance, including on problems with a business lease.", "https://www.smallbusiness.nsw.gov.au/support-for-your-small-business"] },
  { state: "Queensland", city: "Brisbane", region: "Regional Queensland", help: ["Queensland Small Business Commissioner", "Free informal help with lease disputes. Mediation can cost a fee.", "https://qsbc.qld.gov.au/leasing-disputes/"] },
  { state: "Western Australia", city: "Perth", region: "Regional WA", help: ["Small Business Development Corporation", "Free business advice, including on leasing premises.", "https://www.smallbusiness.wa.gov.au/business-advisory-service"] },
  { state: "South Australia", city: "Adelaide", region: "Regional SA", help: ["Small Business Commission SA", "Guidance on business leases, lease bonds and lease disputes.", "https://www.sbc.sa.gov.au/commercial-lease"] },
  { state: "Tasmania", city: "Hobart", region: "Regional Tasmania", help: ["Tasmanian Business Advice Service", "Up to five hours of free advice a year, if you've had an ABN for 12 months and have no more than 19 full-time staff.", "https://www.business.tas.gov.au/how-do-i-start-a-business/help-to-start-a-business/free-personalised-support/tasmanian-business-advice-service"] },
  { state: "the ACT", city: "Canberra", region: null, help: ["Canberra Business Advice and Support Service", "Up to four hours of free advice for each business.", "https://www.act.gov.au/business/get-help-and-advice/canberra-business-advice-and-support-service-cbass"] },
  { state: "the Northern Territory", city: "Darwin", region: "Regional NT", help: ["NT Consumer Affairs, Tenancy Unit", "Guides and forms for business leases, for tenants and landlords.", "https://consumeraffairs.nt.gov.au/for-businesses/business-tenancies"] }
];
// Extra notes for a cost that's outside the range. Common sense, not tax office figures.
const PLACE_NOTES = {
  rent: { cityHigh: "Rent in a capital city can cost more, and the range covers the whole country. That may explain part of it.", regionHigh: "The range includes city businesses. If rents near you are lower than in the city, a figure this high deserves a closer look.", regionLow: "Cheaper rent outside the capital may be the whole reason." },
  vehicle: { regionHigh: "Longer drives in a regional area can explain part of it." },
  stock: { regionHigh: "Freight to a regional area can add to what you pay. Check how much of this is delivery." }
};
if (typeof module !== "undefined") module.exports = { PLACES, PLACE_NOTES };

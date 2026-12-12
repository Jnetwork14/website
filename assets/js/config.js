// JNetwork site configuration. This is the ONLY file you need to edit to wire up services.
// Everything marked TODO is a placeholder; the site works without them but the feature stays off.
window.JNETWORK_CONFIG = {
  siteName: "JNetwork",

  // Base path. Project pages on GitHub Pages live at /<repo-name>/ ; custom domains and
  // user pages live at "/". Leave "" to auto-detect (recommended).
  basePath: "",

  // Contact form backend. Create a free form at https://web3forms.com (or Formspree) and paste
  // the endpoint + access key. Until then the form shows a "not switched on yet" message. No email address is stored in this public repo.
  contact: {
    endpoint: "https://api.web3forms.com/submit", // TODO: keep for Web3Forms, change for Formspree
    accessKey: "4010654c-e8f6-4356-8bd5-bb155ac36682" // Web3Forms public form key
  },

  // Click + page analytics. GoatCounter is free, cookie-less and works on static hosting.
  // Create a site at https://www.goatcounter.com and put the code (the subdomain) here.
  analytics: {
    goatcounterCode: "" // TODO: e.g. "jnetwork" -> https://jnetwork.goatcounter.com/count
  },

  // Newsletter / follow action on the content page. Any form-POST endpoint works.
  subscribe: {
    endpoint: "",       // TODO: e.g. Buttondown, Formspree, Web3Forms
    method: "POST"
  },

  // Vendor banner at the bottom of every main page. Replace the example names with real vendors.
  // Add "url" to make a name a link. Add "logo" (a path or https URL) only with the vendor's permission.
  vendors: {
    heading: "Vendors I work with",
    note: "Example names. Replaced with real vendors before launch.",
    items: [
      { name: "Example Payments" },
      { name: "Example Hosting" },
      { name: "Example Domains" },
      { name: "Example Email" },
      { name: "Example Booking" },
      { name: "Example Analytics" },
      { name: "Example Accounting" },
      { name: "Example Delivery" }
    ]
  },

  // Audience switcher: the "not what you're looking for?" links shown on every inner page.
  audiences: [
    { id: "employer", label: "My work",            href: "employer.html" },
    { id: "business", label: "How I can help you", href: "business.html" },
    { id: "contact",  label: "Contact me",         href: "contact.html" }
  ]
};

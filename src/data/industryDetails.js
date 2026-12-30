// Industry-specific editorial content for the INDUSNEX catalogue.
// Machine links are derived from each product's `industries` array in catalog.js.

export const industryDetails = {
  pharma: {
    image: '/assets/industry-pharma.webp',
    overview:
      'Pharmaceutical production calls for controlled filling, repeatable dosing and dependable packaging processes. The INDUSNEX demonstration catalogue brings together equipment that can support liquid and powder handling, product preparation, container closing and end-of-line operations. Final machine selection should be validated against the product formulation and applicable manufacturing requirements.',
    applications: [
      'Oral liquids and syrups',
      'Powder-based products',
      'Bottles, jars and containers',
      'Tamper-evident packaging'
    ],
    processFocus: [
      'Accurate liquid and powder dosing',
      'Hygienic product-contact material selection',
      'Consistent capping and sealing',
      'Coordinated filling-to-packing workflows'
    ],
    imageAlt:
      'Pharmaceutical laboratory technician examining a sample beside production equipment',
    imageCaption: 'Pharmaceutical production and quality-focused processes'
  },
  cosmetics: {
    image: '/assets/industry-cosmetics.webp',
    overview:
      'Cosmetics and personal-care manufacturers work with products ranging from free-flowing liquids to creams, lotions and gels. Equipment selection depends on product viscosity, container style, filling accuracy and the changeovers required across product ranges. INDUSNEX connects relevant filling, mixing, capping, labelling and line-handling equipment in one catalogue.',
    applications: [
      'Creams, lotions and gels',
      'Shampoos and conditioners',
      'Skincare and personal-care liquids',
      'Bottles, tubes and jars'
    ],
    processFocus: [
      'Handling of liquid and semi-viscous products',
      'Flexible filling for different pack formats',
      'Reliable cap application and labelling',
      'Practical changeovers between product batches'
    ],
    imageAlt:
      'Cosmetic and personal-care products arranged in a modern manufacturing setting',
    imageCaption: 'Cosmetic and personal-care product manufacturing'
  },
  oil: {
    image: '/assets/industry-oil-food.webp',
    overview:
      'Edible-oil and food operations need filling and packaging equipment suited to the product, container and expected production rate. The catalogue brings together oil-filling, general liquid-filling, capping, labelling and conveyor options that can be considered as individual machines or as connected stages in a production line.',
    applications: [
      'Edible and cooking oils',
      'Sauces and food liquids',
      'PET and glass bottles',
      'Retail and bulk container formats'
    ],
    processFocus: [
      'Food-compatible product-contact materials',
      'Filling ranges matched to container sizes',
      'Secure capping and clean labelling',
      'Conveyor integration between line stages'
    ],
    imageAlt:
      'Edible oil bottles and food-processing equipment in a clean production facility',
    imageCaption: 'Edible-oil filling and food packaging workflows'
  },
  chemicals: {
    image: '/assets/industry-chemicals-home-care.webp',
    overview:
      'Chemical and home-care manufacturers may handle a broad range of liquid and powder formulations. Equipment must be selected with attention to product compatibility, container material, dosing behaviour and closure requirements. INDUSNEX presents relevant filling, mixing, capping, sealing and conveying options that can be configured around the intended process.',
    applications: [
      'Household cleaning liquids',
      'Detergents and disinfectants',
      'Industrial and specialty chemicals',
      'Liquid and powder formulations'
    ],
    processFocus: [
      'Material compatibility with each formulation',
      'Controlled liquid or powder filling',
      'Secure container closing and sealing',
      'Integrated movement between process stages'
    ],
    imageAlt:
      'Household cleaning products and chemical manufacturing equipment',
    imageCaption: 'Chemical and home-care product manufacturing'
  }
};

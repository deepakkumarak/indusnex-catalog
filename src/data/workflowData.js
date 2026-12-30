// Demonstration workflow data. Replace or extend these records for other
// production-line examples without changing the WorkflowShowcase component.
export const bottlingWorkflow = [
  {
    id: "bottle-feeding",
    number: "01",
    title: "Bottle Feeding",
    description: "Bottles are oriented and fed onto the production line.",
    image: "/assets/workflow/bottle-feeding.svg",
    imageAlt: "Bottles being guided onto a conveyor",
  },
  {
    id: "bottle-rinsing",
    number: "02",
    title: "Bottle Rinsing",
    description: "Bottles are rinsed with filtered water before filling.",
    image: "/assets/workflow/bottle-rinsing.svg",
    imageAlt: "Rinsing nozzles cleaning bottles above a conveyor",
  },
  {
    id: "filling",
    number: "03",
    title: "Filling",
    description: "Products are filled accurately to the required volume.",
    image: "/assets/workflow/filling.svg",
    imageAlt: "Filling nozzles dispensing product into bottles",
  },
  {
    id: "capping",
    number: "04",
    title: "Capping",
    description: "Caps are placed and tightened securely on each bottle.",
    image: "/assets/workflow/capping.svg",
    imageAlt: "Capping heads securing bottle caps",
  },
  {
    id: "labelling",
    number: "05",
    title: "Labelling",
    description: "Product labels are applied neatly and consistently.",
    image: "/assets/workflow/labelling.svg",
    imageAlt: "A label roll applying labels to bottles on a conveyor",
  },
  {
    id: "packing",
    number: "06",
    title: "Packing",
    description: "Finished bottles are grouped and packed for dispatch.",
    image: "/assets/workflow/packing.svg",
    imageAlt: "Finished bottles arranged in a shipping carton",
  },
];

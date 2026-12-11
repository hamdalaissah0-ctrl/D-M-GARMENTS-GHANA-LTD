export const services = [
  { name:"Uniforms & workwear", slug:"uniforms", photo:"/store/school-green.webp", alt:"D&M school uniform with green trim", copy:"School sets, hospitality uniforms and corporate clothing, cut to your team's sizes.", reference:"https://www.pinterest.com/pinkyclaua/school-in-ghana/" },
  { name:"PPE & reflective clothing", slug:"ppe", photo:"/store/ppe.webp", alt:"High-visibility work vest with reflective bands", copy:"Workwear and reflective garments for site crews. Include your site specifications when you enquire.", reference:"https://www.pinterest.com/carhartt/women-at-work-spring-2026/" },
  { name:"Embroidery", slug:"embroidery", photo:"/branding/embroidery-workshop.webp", alt:"A D&M operator guiding fabric under the needle", copy:"Names, crests and logos stitched onto shirts, caps and uniforms.", reference:"https://www.pinterest.com/cooperhewitt/duro-olowu-selects/" },
  { name:"DTF transfers", slug:"dtf", photo:"/branding/dtf-workshop.webp", alt:"D&M's operator beside a printer and a roll of printed artwork", copy:"Full-colour artwork transferred onto garments, from a small chest mark to a full back print.", reference:"https://www.pinterest.com/transferexpress/heat-presses/" },
  { name:"Fabric printing", slug:"fabric", photo:"/branding/printed-textile.webp", alt:"Textile pattern reference from the Cooper Hewitt collection", copy:"Repeat patterns and custom motifs for fabric. Send the artwork, fabric type and dimensions.", reference:"https://www.pinterest.com/spoonflower/the-riviera-collection/" },
  { name:"Promotional branding", slug:"branding", photo:"/store/caps.webp", alt:"D&M cap samples in red, orange and blue", copy:"Customised caps, printed polos and branded merchandise for campaigns and events.", reference:"https://www.pinterest.com/4imprint/branded-apparel/" },
  { name:"Exercise book printing", slug:"books", photo:"/store/books.webp", alt:"Customisable printed exercise book cover", copy:"Exercise books with your school or organisation on the cover. Specify your page count and quantity.", reference:"https://www.pinterest.com/fieldnotesbrand/field-notes-products/" },
] as const

type ServiceSlug = typeof services[number]["slug"]

const details: Record<ServiceSlug, { captions: [string, string]; brief: string; choices: string }> = {
  uniforms: {
    captions: ["V-neck scrub top with matching trousers", "Sports shirt and shorts for school PE"],
    brief: "Send a count by size and role. If you have an existing uniform, include a front and back photo so we can discuss the cut and finish.",
    choices: "School sets, clinical scrubs, hospitality aprons and team clothing.",
  },
  ppe: {
    captions: ["Reflective bands on navy workwear", "Orange high-visibility vest with silver bands"],
    brief: "Share the job role, site requirements, preferred colours and quantity. Include any required certification or specification for the team to review before quoting.",
    choices: "Compare vest styles, reflective band placement and branded workwear.",
  },
  embroidery: {
    captions: ["Raised emblem on a navy polo", "Gold monogram on a green cap"],
    brief: "Send the logo, its intended width and position, garment type and number of pieces. Identify any names that change from one garment to the next.",
    choices: "Chest crests, cap lettering, names and garment identification.",
  },
  dtf: {
    captions: ["Full-colour chest print on a white tee", "Small transfer on a dark polo"],
    brief: "Share the artwork, print dimensions, garment colour and placement. List separate quantities for front, back and sleeve prints.",
    choices: "Compare a bold front graphic with a smaller chest mark.",
  },
  fabric: {
    captions: ["Indigo and gold geometric repeat", "Green botanical repeat on a fabric roll"],
    brief: "Provide your repeat tile or motif, desired scale, fabric type, width and required length. Add a colour reference if your print needs to match an existing garment.",
    choices: "Geometric repeats, institutional motifs and coordinated fabrics.",
  },
  branding: {
    captions: ["Coordinated cap, polo and tote", "Burgundy caps with a drawstring bag"],
    brief: "List each item and quantity, event date, brand colours and artwork. Indicate where you want the mark on each piece.",
    choices: "Caps, apparel and coordinated promotional items for events and teams.",
  },
  books: {
    captions: ["Patterned exercise books with ruled pages", "Blue school covers with a lined interior"],
    brief: "Specify the finished book size, page count, ruling and quantity. Send the school name, crest and any wording for the front or back cover.",
    choices: "Compare cover artwork, ruling and school identification.",
  },
}

export function serviceSamples(slug: ServiceSlug) {
  const files = slug === "uniforms" ? ["/store/teamwear/scrubs.webp", "/store/teamwear/pe-kit.webp"] :
    [`/service-samples/${slug}-1.webp`, `/service-samples/${slug}-2.webp`]
  return details[slug].captions.map((caption, index) => ({ caption, src: files[index] }))
}

export function serviceBrief(slug: ServiceSlug) { return details[slug] }

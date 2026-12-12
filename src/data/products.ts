// === NEW SEO VERSION ABOVE ===
// ... paste the new code here ...

import woodenImg from "@/assets/cat-wooden-flooring.jpg";
import vinylImg from "@/assets/cat-vinyl-flooring.jpg";
import localvinylImg from "@/assets/local-vinyl-flooring.jpeg";
import importedvinylImg from "@/assets/imported-vinyle-flooring.jpeg";
import spcImg from "@/assets/spc-flooring.jpeg";
import panelsImg from "@/assets/optimized/cat-wall-panels.webp";
import pvcpanelImg from "@/assets/pvc-panel.jpeg";
import wpcpanelImg from "@/assets/wpc-panel.jpeg";
const wpcpanelGallery = Object.values(
  import.meta.glob("@/assets/wpc-panel/*.{jpg,jpeg,png}", { eager: true, import: "default" })
) as string[];
import wallpaperImg from "@/assets/optimized/cat-wallpapers.webp";
import koreanwallpaperImg from "@/assets/korean-wallpaper.jpeg";
import chinesewallpaperImg from "@/assets/chinese-wallpaper.jpeg";
import blindsImg from "@/assets/optimized/cat-window-blinds.webp";
import woodenblindsImg from "@/assets/wooden-blinds.jpeg";
import zebrablindsImg from "@/assets/zebra-blinds.jpeg";
import miniblindsImg from "@/assets/mini-blinds.jpeg";
import verticalblindsImg from "@/assets/vertical-blind.jpeg";
import grassImg from "@/assets/optimized/cat-artificial-grass.webp";
import grass10mmImg from "@/assets/grass-10mm.jpeg";
import grass15mmImg from "@/assets/grass-15mm.jpeg";
import grass20mmImg from "@/assets/grass-20mm.jpeg";
import grass30mmImg from "@/assets/grass-30mm.jpeg";
import grass40mmImg from "@/assets/grass-40mm.jpeg";
import grass50mmImg from "@/assets/grass-50mm.jpeg";
import sportsImg from "@/assets/cat-sports-flooring.jpg";
import mouldingImg from "@/assets/cat-wall-mouldings.jpg";
const mediawallGallery = Object.values(
  import.meta.glob("@/assets/media-wall/*.{jpg,jpeg,png}", { eager: true, import: "default" })
) as string[];
const wallmouldingGallery = Object.values(
  import.meta.glob("@/assets/wall-moulding/*.{jpg,jpeg,png}", { eager: true, import: "default" })
) as string[];
import carpetImg from "@/assets/cat-woolen-carpet.jpg";
import carpetTilesImg from "@/assets/optimized/cat-carpet-tiles.webp";
import curtainsImg from "@/assets/curtains.jpeg";
import mediaWallImg from "@/assets/media-wall.jpeg";
import germanWoodenImg from "@/assets/german-wooden-flooring.jpeg";
const wfGermanGallery = Object.values(
  import.meta.glob("@/assets/wf-german/*.{jpg,jpeg,png}", { eager: true, import: "default" })
) as string[];
import turkishWoodenImg from "@/assets/turkish-wooden-flooring.jpeg";
import chineseWoodenImg from "@/assets/chinese-wooden-flooring.jpeg";
const wfChineseGallery = Object.values(
  import.meta.glob("@/assets/wf-chinese/*.{jpg,jpeg,png}", { eager: true, import: "default" })
) as string[];
import pustonepanelsImg from "@/assets/pu-stone-panel.jpeg";
const pustoneGallery = Object.values(
  import.meta.glob("@/assets/pu-stone/*.{jpg,jpeg,png}", { eager: true, import: "default" })
) as string[];
import rollerblindsImg from "@/assets/roller-blind.jpeg";

export type Category = {
  slug: string;
  name: string;
  seoTitle?: string;
  metaDescription?: string;
  blurb: string;
  image: string;
  subcategories: { slug: string; name: string }[];
};

export type ProductFAQ = {
  question: string;
  answer: string;
};

export type Product = {
  id: string;
  name: string;
  seoTitle: string;
  metaDescription: string;
  category: string;
  subcategory?: string;
  description: string;
  localApplications: string[];
  specifications: Record<string, string>;
  image: string;
  imageAlt: string;
  images?: string[];
  pdfs?: { name: string; file: string }[];
  seriesGroup?: string;
  features: string[];
  variations: string[];
  faqs: ProductFAQ[];
  featured?: boolean;
};

export const categories: Category[] = [
  {
    slug: "wooden-flooring",
    name: "Wooden Flooring",
    seoTitle: "Wooden Flooring in Rawalpindi & Islamabad | Laminate & HDF Floors | Steiner Design Interior",
    metaDescription: "Explore Chinese, Turkish (AGT), and German wooden laminate flooring in Rawalpindi & Islamabad. Supplied & installed across DHA, Bahria Town & F-Sectors.",
    blurb: "Premium laminate and solid wood flooring with authentic grain, natural warmth, and timeless elegance.",
    image: woodenImg,
    subcategories: [
      { slug: "chinese", name: "Chinese Wooden Flooring" },
      { slug: "german", name: "German Wooden Flooring" },
      { slug: "turkish", name: "Turkish Wooden Flooring" },
    ],
  },
  {
    slug: "vinyl-flooring",
    name: "Vinyl Flooring",
    seoTitle: "Vinyl Flooring Price & Installation in Rawalpindi & Islamabad | Steiner Design Interior",
    metaDescription: "Water-resistant local and imported vinyl flooring sheets and planks in Rawalpindi & Islamabad for homes, kitchens, clinics & offices.",
    blurb: "Resilient, water-resistant vinyl in wood and stone finishes.",
    image: vinylImg,
    subcategories: [
      { slug: "local-made", name: "Local Made Vinyl Flooring" },
      { slug: "imported", name: "Imported Vinyl Flooring" },
    ],
  },
  {
    slug: "spc-flooring",
    name: "SPC Flooring",
    seoTitle: "100% Waterproof SPC Flooring in Rawalpindi & Islamabad | Steiner Design Interior",
    metaDescription: "Rigid-core waterproof SPC vinyl plank flooring in Rawalpindi & Islamabad. Termite-proof, dent-resistant & ideal for lounges, kitchens & offices.",
    blurb: "Premium waterproof SPC flooring designed for lasting durability, effortless maintenance, and stylish everyday living.",
    image: spcImg,
    subcategories: [],
  },
  {
    slug: "carpet-tiles",
    name: "Carpet Tiles",
    seoTitle: "Commercial & Office Carpet Tiles in Rawalpindi & Islamabad | Steiner Design Interior",
    metaDescription: "Modular PP and Nylon office carpet tiles (50x50cm) supplied & installed in Blue Area, I-9, Bahria Town & Rawalpindi corporate offices.",
    blurb: "Modular carpet tiles for commercial and residential spaces — easy to install, replace and maintain.",
    image: carpetTilesImg,
    subcategories: [
      { slug: "PP", name: "PP Carpet Tiles" },
      { slug: "Nylon", name: "Nylon Carpet Tiles" },
    ],
  },
  {
    slug: "wall-panels",
    name: "Wall Panels",
    seoTitle: "WPC, PVC & PU Stone Wall Panels in Rawalpindi & Islamabad | Steiner Design Interior",
    metaDescription: "Transform walls with fluted WPC louvers, waterproof PVC sheets & lightweight PU stone panels in Rawalpindi & Islamabad. Visit our Shamsabad studio.",
    blurb: "Fluted, stone-effect and louvered panels for feature walls.",
    image: panelsImg,
    subcategories: [
      { slug: "pvc", name: "PVC Panels" },
      { slug: "wpc", name: "WPC Panels" },
      { slug: "pu-stone", name: "PU Stone Panels" },
    ],
  },
  {
    slug: "wallpapers",
    name: "Wallpapers",
    seoTitle: "Korean & Chinese Wallpapers in Rawalpindi & Islamabad | Steiner Design Interior",
    metaDescription: "Shop washable Chinese and luxury Korean 3D/textured wallpapers in Rawalpindi & Islamabad with professional wall-hanging installation.",
    blurb: "Textured and printed wallcoverings from leading mills.",
    image: wallpaperImg,
    subcategories: [
      { slug: "chinese", name: "Chinese Wallpapers" },
      { slug: "korean", name: "Korean Wallpapers" },
    ],
  },
  {
    slug: "window-blinds",
    name: "Window Blinds",
    seoTitle: "Custom Window Blinds in Rawalpindi & Islamabad | Zebra, Roller & Wooden Blinds",
    metaDescription: "Made-to-measure Zebra, Roller, Wooden, Mini & Vertical blinds in Rawalpindi & Islamabad with free site measurement & fitting.",
    blurb: "Precision-measured blinds for light control and privacy.",
    image: blindsImg,
    subcategories: [
      { slug: "wooden", name: "Wooden Blinds" },
      { slug: "zebra", name: "Zebra Blinds" },
      { slug: "roller", name: "Roller Blinds" },
      { slug: "mini", name: "Mini Blinds" },
      { slug: "vertical", name: "Vertical Blinds" },
    ],
  },
  {
    slug: "artificial-grass",
    name: "Artificial Grass",
    seoTitle: "Artificial Grass Price per Sq Ft in Rawalpindi & Islamabad (10mm–50mm)",
    metaDescription: "UV-stabilized 10mm to 50mm artificial grass & astroturf in Rawalpindi & Islamabad for lawns, rooftops, balconies & wall decor.",
    blurb: "Premium artificial grass for terraces, lawns, play areas, and interiors, offering a lush and natural look.",
    image: grassImg,
    subcategories: [
      { slug: "10mm", name: "10mm" },
      { slug: "15mm", name: "15mm" },
      { slug: "20mm", name: "20mm" },
      { slug: "30mm", name: "30mm" },
      { slug: "40mm", name: "40mm" },
      { slug: "50mm", name: "50mm" },
    ],
  },
  {
    slug: "sports-flooring",
    name: "Sports Flooring",
    seoTitle: "Indoor Sports & Gym Flooring in Rawalpindi & Islamabad | Steiner Design Interior",
    metaDescription: "Shock-absorbing PVC court flooring & rubber gym tiles in Rawalpindi & Islamabad for badminton, basketball, schools & fitness clubs.",
    blurb: "Shock-absorbing surfaces for courts, gyms and activity halls.",
    image: sportsImg,
    subcategories: [],
  },
  {
    slug: "wall-mouldings",
    name: "Wall Mouldings",
    seoTitle: "PU, PS & MDF Wall Mouldings & Cornices in Rawalpindi & Islamabad",
    metaDescription: "Classic French wall panelling, cornices & skirting trims mitre-cut and installed in Rawalpindi & Islamabad by Steiner Design Interior.",
    blurb: "Elegant wall moulding solutions crafted to add depth, character, and refined architectural detail to any interior.",
    image: mouldingImg,
    subcategories: [],
  },
  {
    slug: "woolen-carpet",
    name: "Woolen Carpet",
    seoTitle: "Wall-to-Wall Woolen Carpet & Custom Rugs in Rawalpindi & Islamabad",
    metaDescription: "Luxurious pure wool wall-to-wall carpeting and custom-sized area rugs in Rawalpindi & Islamabad for bedrooms, lounges & mosques.",
    blurb: "Pure wool carpeting with a soft, luxurious texture and timeless natural elegance.",
    image: carpetImg,
    subcategories: [],
  },
  {
    slug: "curtains",
    name: "Curtains",
    seoTitle: "Custom Made-to-Measure Curtains in Rawalpindi & Islamabad | Steiner Design Interior",
    metaDescription: "Tailored sheer, blackout & motorized curtains in pinch pleat, wave fold & eyelet styles across Rawalpindi & Islamabad.",
    blurb: "Elegant curtains crafted to enhance privacy, light control, and ambience while adding a refined finishing touch.",
    image: curtainsImg,
    subcategories: [],
  },
  {
    slug: "media-walls",
    name: "Media Walls",
    seoTitle: "Custom TV Media Wall Design & Fabrication in Rawalpindi & Islamabad",
    metaDescription: "Bespoke TV media walls with fluted WPC panels, PU stone, marble sheets & concealed LED wiring in Rawalpindi & Islamabad.",
    blurb: "Custom media walls designed around your space, style, and entertainment needs.",
    image: mediaWallImg,
    subcategories: [],
  },
];

export const products: Product[] = [
  {
    id: "chinese-wooden-flooring",
    name: "Chinese Wooden Flooring",
    seoTitle: "Chinese Wooden Flooring Price in Rawalpindi & Islamabad (8mm–12mm) | Steiner Design Interior",
    metaDescription:
      "Affordable 8mm, 10mm & 12mm Chinese MDF/HDF laminate wooden flooring in Rawalpindi & Islamabad. Matte, high-gloss & herringbone planks installed in DHA, Bahria Town & F-Sectors.",
    category: "wooden-flooring",
    subcategory: "chinese",
    description:
      "This is usually the flooring we recommend when a client in Rawalpindi or Islamabad has a tight budget but still wants a real wood look. It's an MDF/HDF laminate with a realistic grain emboss on top, so from a few feet away it reads as genuine timber — it just isn't built for heavy daily traffic, which is why we mostly install it in bedrooms and lower-traffic living areas. It clicks together without glue, so fitting is quick, and Steiner Design Interior stocks it in matte and high-gloss finishes, plus herringbone and 3D parquet patterns if you want something more than a plain plank look.",
    localApplications: [
      "Master & guest bedrooms in Bahria Town Phases 1–8 and DHA Phases 1–5",
      "Budget-friendly apartment & upper-portion renovations in F-10, F-11, G-11 & Satellite Town",
      "Low-traffic study rooms, dressing rooms & boutique display areas",
      "Feature herringbone & 3D parquet bedroom floors across Rawalpindi & Islamabad",
    ],
    specifications: {
      "Core Material": "High-Density Fibreboard (MDF / HDF)",
      "Available Thicknesses": "8mm, 10mm & 12mm",
      "Surface Finishes": "Matte Embossed, High-Gloss, Herringbone & 3D Parquet",
      "Installation System": "Glue-free click-lock over PE foam underlayment",
      "Supply & Fitting": "Per sq. ft. rate with skirting & transition trims in RWP & ISB",
    },
    image: wfChineseGallery[0]!,
    imageAlt: "Chinese HDF laminate wooden flooring installed in a bedroom by Steiner Design Interior in Rawalpindi and Islamabad",
    images: wfChineseGallery,
    pdfs: [{ name: "HDF Reinforced Wood Flooring", file: "/pdf/HDFWF-8mm-chinese.pdf" }],
    features: ["MDF/HDF core", "Scratch-resistant wear layer", "Click-lock installation", "Wide shade range", "Budget friendly"],
    variations: ["8mm", "10mm", "12mm", "Matte & High-gloss finishes", "Herringbone", "3d parquet flooring"],
    faqs: [
      {
        question: "What is the price of Chinese wooden flooring per square foot in Rawalpindi and Islamabad?",
        answer:
          "Chinese laminate wooden flooring is our most economical wood-floor option. Final per sq. ft. rates depend on thickness (8mm, 10mm, or 12mm), finish (matte, high-gloss, or herringbone), and matching skirting trims. Contact our Shamsabad, Rawalpindi showroom for an exact quote with installation.",
      },
      {
        question: "Where should Chinese laminate flooring be used vs. avoided?",
        answer:
          "It performs best in dry, moderate-traffic indoor areas such as bedrooms and lounges. Because it uses an MDF/HDF core, avoid installing it in damp basements, bathrooms, or heavy commercial walkways—for wet areas, choose our waterproof SPC flooring.",
      },
      {
        question: "How long does installation take in Islamabad or Rawalpindi?",
        answer:
          "Because it uses a dry click-lock interlocking system over foam underlayment, a standard bedroom (150–250 sq. ft.) is typically completed within half a day.",
      },
    ],
  },
  {
    id: "german-wooden-flooring",
    name: "German Wooden Flooring",
    seoTitle: "German Wooden Flooring in Rawalpindi & Islamabad | Heavy-Duty HDF Laminate",
    metaDescription:
      "Buy authentic European-engineered German wooden flooring (8mm & 12mm) in Rawalpindi & Islamabad. High abrasion rating, moisture-treated HDF core & long-term warranty.",
    category: "wooden-flooring",
    subcategory: "german",
    description:
      "If a client asks us for the option that'll genuinely last the longest, this is usually what we point them to. It's European-engineered with a moisture-treated HDF core and a higher abrasion rating than most laminates on the market, which in plain terms means it resists scratching and daily wear much better over time. We stock it in oak, walnut, and ash tones, and it comes with a longer warranty than our other wooden flooring lines — worth the extra cost if you're flooring a space you don't want to redo again in five years.",
    localApplications: [
      "Luxury villas & architect-designed residences in E-7, F-6, F-7, F-8 & DHA Islamabad",
      "High-footfall drawing rooms, family lounges & dining halls",
      "Executive corporate offices, law chambers & clinics in Blue Area & Bahria Town",
      "Long-term primary residences where scratch resistance and joint stability matter",
    ],
    specifications: {
      "Origin & Engineering": "European / German Engineered Laminate",
      "Core Structure": "Moisture-treated high-density HDF core with waxed edges",
      "Available Thicknesses": "8mm & 12mm",
      "Popular Shades": "Natural Oak, Smoked Walnut & European Ash",
      "Installation & Warranty": "Precision click-lock fitting with extended manufacturer warranty",
    },
    image: wfGermanGallery[0]!,
    imageAlt: "German engineered oak wooden flooring installed in an Islamabad living room by Steiner Design Interior",
    images: wfGermanGallery,
    features: ["High-density HDF", "Moisture-treated core", "Precision click system", "Long-term warranty"],
    variations: ["8mm", "12mm", "Oak, walnut & ash tones"],
    faqs: [
      {
        question: "Why is German wooden flooring more expensive than Chinese or Turkish options?",
        answer:
          "German laminates use a denser, moisture-treated HDF core, tighter click-lock milling that prevents plank gapping during seasonal humidity shifts in Islamabad, and a superior top wear layer that resists scratches from furniture and daily foot traffic.",
      },
      {
        question: "Can German wooden flooring be installed over existing marble or porcelain tiles?",
        answer:
          "Yes. As long as your existing marble or tile floor in Rawalpindi or Islamabad is level and dry, our team installs German wooden flooring directly over a moisture-barrier foam underlayment without breaking the existing floor.",
      },
    ],
  },
  {
    id: "turkish-wooden-flooring",
    name: "Turkish Wooden Flooring",
    seoTitle: "Turkish Wooden Flooring (AGT Effect Series) in Rawalpindi & Islamabad",
    metaDescription:
      "Genuine Turkish AGT Effect Series wooden flooring (8mm & 12mm, AC3/AC4) in Rawalpindi & Islamabad. Warm natural low-gloss grain for family homes & offices.",
    category: "wooden-flooring",
    subcategory: "turkish",
    description:
      "This one sits right in the middle for us — better wear resistance than our budget laminate, without stepping all the way up to German pricing. It has a warm, natural grain finish with a low-gloss surface, so it doesn't have that overly shiny laminate look some cheaper floors do. We install this a lot in family homes across Rawalpindi and Islamabad specifically, since it holds up well to daily use without asking clients to pay a premium for it.",
    localApplications: [
      "Family lounges, corridors & bedrooms in Bahria Town, Gulberg Greens & F-10/F-11",
      "Modern apartments & builder floors looking for authentic matte timber aesthetics",
      "Boutique studios, salons & medium-traffic corporate offices in RWP & ISB",
    ],
    specifications: {
      "Brand / Series": "Turkish AGT Effect Series (8mm & 12mm)",
      "Abrasion Rating": "AC3 / AC4 Commercial & Heavy Residential Class",
      "Surface Texture": "Low-gloss, synchronized natural wood grain",
      "Core": "Stable E1-grade HDF core",
      "Catalogues": "8mm & 12mm Effect Series PDF shade cards available",
    },
    image: turkishWoodenImg,
    imageAlt: "Turkish AGT Effect Series wooden flooring sample supplied by Steiner Design Interior Rawalpindi",
    pdfs: [
      { name: "Effect Series AGT Flooring 8mm", file: "/pdf/EFFECT SERIES 8MM.pdf" },
      { name: "Effect Series AGT Flooring 12mm", file: "/pdf/EFFECT SERIES 12MM.pdf" },
    ],
    features: ["Natural grain finishes", "AC3 / AC4 abrasion class", "Low-gloss surface", "Stable HDF core"],
    variations: ["8mm", "12mm"],
    featured: true,
    faqs: [
      {
        question: "What does AC3 / AC4 rating mean on Turkish AGT wooden flooring?",
        answer:
          "AC3 is rated for heavy residential use (living rooms, hallways, bedrooms), while AC4 (typically in the 12mm Effect Series) handles commercial foot traffic such as offices and boutiques without wearing through the wood-grain layer.",
      },
      {
        question: "Do you carry the full Turkish AGT shade catalog in Rawalpindi?",
        answer:
          "Yes, you can download our 8mm and 12mm Effect Series PDFs directly on this page or visit our Shamsabad, Rawalpindi showroom to inspect physical plank samples in person.",
      },
    ],
  },
  {
    id: "vinyl-flooring",
    name: "Vinyl Flooring",
    seoTitle: "Vinyl Flooring Sheet & Plank Price in Rawalpindi & Islamabad | Steiner Design Interior",
    metaDescription:
      "Water-resistant local (1.3mm) and imported (1.3mm–5mm) vinyl flooring rolls & planks in Rawalpindi & Islamabad. Fast, budget-friendly installation for homes & offices.",
    category: "vinyl-flooring",
    description:
      "Steiner Design Interior supplies and installs two grades of vinyl flooring, serving clients across Rawalpindi and Islamabad as well as other cities in Pakistan. Our locally manufactured range is the budget-conscious choice — water-resistant sheet or plank vinyl at 1.3mm, quick to install, and typically in stock for fast turnaround, which is what most homeowners doing a straightforward room refresh choose. Our imported range runs 1.3mm to 5mm with a thicker wear layer and sharper wood or stone texture printing, which is what we recommend to architects specifying for client projects or businesses fitting out offices, since it holds up to commercial foot traffic without reading as 'obviously vinyl' to visitors.",
    localApplications: [
      "Quick rental house & apartment floor makeovers across Rawalpindi & Islamabad",
      "Kitchens, pantries & utility areas needing water-resistant surfaces",
      "Clinics, dental practices, pharmacies & commercial offices (Imported 5mm grade)",
      "Retail shops & educational institutes needing fast overnight installation",
    ],
    specifications: {
      "Local Grade": "1.3mm thickness — Sheet roll & individual plank formats",
      "Imported Grade": "1.3mm & 5mm thickness — Heavy commercial wear layer",
      "Water Resistance": "100% water-resistant surface (easy wet mopping)",
      "Finishes": "Matte & semi-gloss realistic wood and stone textures",
      "Installation Method": "Full-spread adhesive bonding on smooth screed or tile",
    },
    image: localvinylImg,
    imageAlt: "Water-resistant wood-look vinyl flooring installed in Rawalpindi and Islamabad by Steiner Design Interior",
    images: [localvinylImg, importedvinylImg],
    features: ["Water resistant", "Fast installation", "Local and imported grades", "Wood & stone textures"],
    variations: ["Local Made — Sheet roll & plank, 1.3mm", "Imported — 1.3mm & 5mm, thicker wear layer"],
    faqs: [
      {
        question: "What is the difference between Local Made and Imported vinyl flooring?",
        answer:
          "Local Made vinyl (1.3mm) is economical, readily stocked, and ideal for residential rooms or rental upgrades. Imported vinyl (available up to 5mm) has a much thicker protective wear layer and sharper wood/stone embossing, making it suitable for offices, clinics, and commercial spaces.",
      },
      {
        question: "Can vinyl flooring be laid over rough concrete floors?",
        answer:
          "Because vinyl is flexible, the subfloor needs to be smooth and even—such as existing marble, tile, or level cement screed—so floor imperfections don't telegraph through the surface.",
      },
    ],
  },
  {
    id: "spc-flooring",
    name: "SPC Flooring",
    seoTitle: "100% Waterproof SPC Flooring Price in Rawalpindi & Islamabad | Steiner Design Interior",
    metaDescription:
      "Buy 5mm rigid-core 100% waterproof SPC flooring in Rawalpindi & Islamabad. Termite-proof, scratch-resistant wood & stone planks installed across DHA, Bahria Town & F-Sectors.",
    category: "spc-flooring",
    description:
      "At Steiner Design Interior, SPC is usually what we recommend when a client tells us they're tired of replacing flooring every few years. We supply and install SPC flooring to clients in Rawalpindi, Islamabad, and other cities across Pakistan. It's built with a rigid stone-polymer core, which basically means it won't dent, swell, or warp even if water sits on it — so it works well in kitchens, offices, or anywhere that gets a lot of daily traffic. If you like the look of wood or marble but don't want the upkeep that comes with it, this is usually the middle ground we point clients toward.",
    localApplications: [
      "Ground-floor lounges, basements & kitchens prone to moisture or frequent mopping",
      "Modern homes in DHA, Bahria Town, Gulberg Greens & Islamabad F/E Sectors",
      "High-traffic offices, cafes, clinics & retail showrooms in RWP & ISB",
      "Termite-prone areas where traditional wood or MDF baseboards suffer damage",
    ],
    specifications: {
      "Core Composition": "Rigid Stone-Polymer Composite (Limestone + PVC)",
      "Thickness": "5mm (with integrated acoustic IXPE/EVA underlay options)",
      "Water & Termite Proof": "100% waterproof & completely termite-proof",
      "Designs": "Natural wood plank & luxury stone/marble décors",
      "Installation": "Click-lock floating system (no glue required)",
    },
    image: spcImg,
    imageAlt: "100% waterproof 5mm SPC rigid core flooring planks in Rawalpindi and Islamabad",
    features: ["100% waterproof", "Rigid dent-resistant core", "Integrated underlay options", "Underfloor heating compatible"],
    variations: ["5mm", "Stone & wood décors"],
    faqs: [
      {
        question: "Is SPC flooring better than wooden laminate flooring for homes in Islamabad and Rawalpindi?",
        answer:
          "If your floor is on the ground level, near a kitchen/terrace, or mopped daily with water, SPC is superior because its stone-polymer core will never swell or attract termites. Traditional HDF wooden laminate feels slightly warmer underfoot and is great for dry upstairs bedrooms.",
      },
      {
        question: "How much does 5mm SPC flooring cost per sq. ft. in Rawalpindi and Islamabad?",
        answer:
          "SPC flooring sits slightly above standard laminate in upfront cost but eliminates future water-damage replacement. Reach out on WhatsApp with your room dimensions for an accurate supply + installation quote.",
      },
    ],
  },
  {
    id: "carpet-tiles",
    name: "Carpet Tiles",
    seoTitle: "Office Carpet Tiles Price in Rawalpindi & Islamabad (PP & Nylon) | Steiner Design Interior",
    metaDescription:
      "Modular 50x50cm & 10x39cm PP and Nylon commercial carpet tiles in Rawalpindi & Islamabad. Anti-static, acoustic & individually replaceable for offices, call centers & banks.",
    category: "carpet-tiles",
    description:
      "We supply and install PP and Nylon carpet tiles in 50cm x 50cm and 10cm x 39cm formats, serving offices and commercial clients in Rawalpindi, Islamabad, and other locations across Pakistan. The core advantage for a business owner or office manager: if one tile stains or wears out, we lift and replace that single tile instead of shutting down a section of the office to redo the whole floor. PP tiles are the standard choice for regular office use; Nylon is what we'd recommend to a business with heavier daily foot traffic, like retail or hospitality, since the pile is denser and the backing more reinforced. Browse the series below to see the specific patterns and colours we currently carry.",
    localApplications: [
      "Corporate offices, software houses & coworking spaces in Blue Area, I-9, I-10 & Bahria Civic Center",
      "Call centers & server rooms requiring anti-static and acoustic sound dampening",
      "Banks, conference rooms, hotels & commercial corridors across RWP & ISB",
      "Home offices & basement media rooms seeking modular, easy-to-clean carpeting",
    ],
    specifications: {
      "Fibre Grades": "Polypropylene (PP) for standard offices; Nylon for heavy commercial traffic",
      "Tile Sizes": "50cm x 50cm square & 10cm x 39cm plank formats",
      "Backing": "Heavy-duty anti-static bitumen / PVC modular backing",
      "Acoustic Benefit": "Reduces footstep echo and open-office ambient noise",
      "Maintenance": "Lift-and-replace individual damaged or stained tiles",
    },
    image: carpetTilesImg,
    imageAlt: "Modular commercial PP and Nylon carpet tiles installed in an Islamabad office by Steiner Design Interior",
    seriesGroup: "carpet-tiles",
    features: ["Anti-static backing", "Individually replaceable tiles", "PP and Nylon options", "Commercial-grade durability"],
    variations: ["50cm x 50cm", "10cm x 39cm"],
    featured: true,
    faqs: [
      {
        question: "Should I choose PP or Nylon carpet tiles for my office in Islamabad?",
        answer:
          "Choose PP (Polypropylene) carpet tiles for standard corporate offices, workstations, and meeting rooms on a practical budget. Choose Nylon carpet tiles for high-traffic lobbies, corridors, retail floors, or rolling-chair zones where maximum pile resilience is needed.",
      },
      {
        question: "How are modular carpet tiles installed?",
        answer:
          "They are installed using tackifier adhesive so tiles stay firmly locked in place during vacuuming and chair movement, while still allowing a single tile to be lifted and swapped in minutes if coffee or ink spills.",
      },
    ],
  },
  {
    id: "pvc-panel",
    name: "PVC Panels",
    seoTitle: "PVC Wall & Ceiling Panels Price in Rawalpindi & Islamabad | Steiner Design Interior",
    metaDescription:
      "Waterproof, termite-proof PVC wall and ceiling panels in marble, wood & matte finishes in Rawalpindi & Islamabad. Fast solution for damp walls & quick room makeovers.",
    category: "wall-panels",
    subcategory: "pvc",
    description:
      "These are the fastest way we know to transform a wall without a long installation process. They're lightweight PVC sheets printed with a marble or wood-texture finish, they install dry (no waiting on adhesive to cure), and they wipe clean easily — genuinely practical for kitchens, bathrooms, or any wall that gets touched or splashed often. Steiner Design Interior keeps these in marble effect, wood texture, and plain matte finishes.",
    localApplications: [
      "Covering damp, peeling, or seepage-affected walls in Rawalpindi & Islamabad homes",
      "Kitchens, washrooms, stairwells & basement passages needing washable surfaces",
      "Fast, dust-free commercial shop, clinic & office wall renovations",
      "False ceiling cladding in wood-grain or clean matte finishes",
    ],
    specifications: {
      "Material": "Hollow-core / solid-face waterproof Polyvinyl Chloride (PVC)",
      "Finishes": "Book-matched marble effect, natural wood texture & plain matte",
      "Moisture & Pest Rating": "100% waterproof, damp-resistant & termite-proof",
      "Installation": "Dry tongue-and-groove interlocking with concealed clips/screws",
      "Maintenance": "Wipe clean with a damp cloth; zero repainting required",
    },
    image: pvcpanelImg,
    imageAlt: "Waterproof marble and wood texture PVC wall panels in Rawalpindi and Islamabad",
    features: ["Moisture proof", "Easy to clean", "Quick dry installation", "Large format sheets"],
    variations: ["Marble effect", "Wood texture", "Plain matte"],
    faqs: [
      {
        question: "Do PVC wall panels work on walls with dampness or paint peeling (seepage)?",
        answer:
          "Yes, PVC panels are one of the best solutions for damp walls in Rawalpindi and Islamabad because PVC does not absorb moisture or rot. For severe seepage, we mount panels on a light furring frame so airflow stays behind the sheet.",
      },
      {
        question: "How fast can a room be paneled with PVC sheets?",
        answer:
          "A standard feature wall or full room can usually be installed within a few hours with zero paint fumes, plaster dust, or drying time.",
      },
    ],
  },
  {
    id: "wpc-panels",
    name: "WPC Panels",
    seoTitle: "WPC Fluted Wall Panels & Louvers in Rawalpindi & Islamabad | Steiner Design Interior",
    metaDescription:
      "Premium fluted WPC wall panels & louvers in Oak, Walnut & Charcoal in Rawalpindi & Islamabad. Termite-proof, acoustic feature walls for TV lounges, bedrooms & offices.",
    category: "wall-panels",
    subcategory: "wpc",
    description:
      "If a client wants a feature wall that also helps with room acoustics, this is what we usually suggest. They're a wood-plastic composite with a fluted, grooved surface — the grooves aren't just decorative, they actually help soften sound in the room, which makes a real difference in lounges or media rooms. They're also termite-proof, unlike solid timber slats, and we install them with concealed fixings so you don't see a single screw on the finished wall.",
    localApplications: [
      "TV media walls & drawing room feature walls in DHA, Bahria Town & F-Sectors",
      "Master bedroom bed-back accent walls with warm LED strip integration",
      "Reception backdrops, boardrooms & executive offices in Blue Area & Gulberg Greens",
      "Acoustic echo reduction in double-height lounges and home cinemas",
    ],
    specifications: {
      "Composition": "Wood-Plastic Composite (Timber fibre + high-grade polymer)",
      "Profiles": "High-groove architectural louvers & standard fluted slats",
      "Popular Shades": "Natural Oak, Smoked Walnut, Teak & Matte Charcoal",
      "Durability": "Termite-proof, moisture-resistant & warp-free",
      "Fixing System": "Concealed clip & adhesive installation (zero visible screws)",
    },
    image: wpcpanelImg,
    imageAlt: "Fluted WPC wood-plastic composite wall panels installed in Rawalpindi and Islamabad",
    images: wpcpanelGallery,
    features: ["Acoustic softening", "Warm wood finishes", "Termite proof", "Concealed fixing"],
    variations: ["high grooves", "fluted", "Oak, walnut, charcoal"],
    faqs: [
      {
        question: "Why choose WPC fluted panels over real wooden slats in Rawalpindi and Islamabad?",
        answer:
          "Real wood slats require polishing, can warp with seasonal humidity, and are vulnerable to termites (deemak). WPC panels deliver the same warm architectural wood look while remaining 100% termite-proof, pre-finished, and ready to install in a single day.",
      },
      {
        question: "Can WPC panels be combined with UV marble sheets or mirrors for a media wall?",
        answer:
          "Yes—combining fluted WPC louvers on the sides with a UV marble sheet or PU stone center panel is our most requested media wall layout across Rawalpindi and Islamabad.",
      },
    ],
  },
  {
    id: "pu-stone-panel",
    name: "PU Stone Panels",
    seoTitle: "PU Stone Wall Panels Price in Rawalpindi & Islamabad | Lightweight Faux Stone",
    metaDescription:
      "Feather-light 3D PU stone wall panels (Ledge Stone, Brick & Travertine) in Rawalpindi & Islamabad. Fast installation for media walls, facades, cafes & lounges.",
    category: "wall-panels",
    subcategory: "pu-stone",
    description:
      "A lot of clients come to us wanting a stone feature wall, but real stone is heavy and expensive to install properly. That's exactly why Steiner Design Interior stocks PU stone panels — they give you the same textured, natural stone look, but they're made from lightweight polyurethane, so they go up faster and don't need extra wall reinforcement. We install these often in lounges, media walls, and showroom entrances where clients want a strong first impression without the cost of real stone.",
    localApplications: [
      "Modern TV media walls & fireplace surrounds in Bahria Town, DHA & Islamabad",
      "Double-height entrance foyers, stairwells & exterior boundary/porch accents",
      "Restaurants, cafes, salons & retail showrooms in F-7, F-10, Centaurus & Giga Mall vicinities",
      "Renovations on partition walls that cannot bear the weight of natural rock",
    ],
    specifications: {
      "Material": "High-density architectural Polyurethane (PU)",
      "Textures": "3D Ledge Stone, Exposed Brick & Travertine Stone",
      "Weight": "Feather-light (~3–4 kg per panel; up to 90% lighter than real stone)",
      "Application": "Interior feature walls & covered exterior facades",
      "Properties": "Thermal/acoustic insulating, moisture-resistant & fire-retardant grade",
    },
    image: pustonepanelsImg,
    imageAlt: "Lightweight 3D PU stone wall panels installed by Steiner Design Interior in Rawalpindi and Islamabad",
    images: pustoneGallery,
    features: ["Feather-light", "Realistic stone texture", "Interior & exterior grades", "Insulating"],
    variations: ["Ledge stone", "Brick", "Travertine"],
    featured: true,
    faqs: [
      {
        question: "How are PU stone panels installed compared to real stone cladding?",
        answer:
          "Unlike heavy natural stone that requires cement mortar, wire mesh, and days of masonry work, PU stone panels are cut with a standard saw and bonded cleanly using construction adhesive—completing a feature wall in just a few hours.",
      },
      {
        question: "Can PU stone panels be used outdoors in Islamabad and Rawalpindi?",
        answer:
          "Yes, our exterior-grade PU stone panels resist rain, humidity, and temperature swings, making them ideal for porch pillars, terrace walls, and commercial storefronts.",
      },
    ],
  },
  {
    id: "chinese-wallpapers",
    name: "Chinese Wallpapers",
    seoTitle: "Chinese 3D & Vinyl Wallpapers in Rawalpindi & Islamabad | Steiner Design Interior",
    metaDescription:
      "Browse 1000+ washable Chinese non-woven, vinyl-coated & 3D embossed wallpapers in Rawalpindi & Islamabad. View Rainbow, Myth & Tobbler PDF catalogs.",
    category: "wallpapers",
    subcategory: "chinese",
    description:
      "This is our widest wallpaper range by far, covering everything from classic florals to more contemporary prints, so it's usually where we start when a client isn't sure yet what direction they want. It's a washable surface, which matters more than people expect — hallways and dining rooms get marked up over time, and being able to wipe it down keeps it looking new for longer. Available as non-woven, vinyl-coated, or 3D embossed depending on the texture you're after.",
    localApplications: [
      "Bedroom feature walls, kids' rooms & dining rooms across Rawalpindi & Islamabad",
      "Classic damask, floral & geometric accent walls in residential homes",
      "Budget-friendly office, salon & boutique wall refreshes",
    ],
    specifications: {
      "Substrates": "Non-woven, Vinyl-coated & 3D Deep Embossed",
      "Cleanability": "Washable / sponge-clean surface",
      "Pricing Unit": "Sold per roll with professional wallpapering service",
      "Available Catalogs": "Rainbow 8, Rainbow 10, Myth & Tobbler PDF books",
    },
    image: chinesewallpaperImg,
    imageAlt: "Washable Chinese 3D and vinyl wallpaper catalogs at Steiner Design Interior Rawalpindi",
    pdfs: [
      { name: "RAINBOW 8", file: "/pdf/RAINBOW 8 FINAL PDF.pdf" },
      { name: "RAINBOW 10", file: "/pdf/RAINBOW 10 FINAL PDF.pdf" },
      { name: "MYTH", file: "/pdf/Myth PDF.pdf" },
      { name: "TOBBLER", file: "/pdf/TOBBLER.pdf" },
    ],
    features: ["Extensive design library", "Soft surface", "Roll-based pricing", "Fast availability"],
    variations: ["Non-woven", "Vinyl coated", "3D embossed"],
    faqs: [
      {
        question: "How many rolls of Chinese wallpaper do I need for one wall in Islamabad or Rawalpindi?",
        answer:
          "A standard wallpaper roll typically covers roughly 50–55 sq. ft. (accounting for pattern matching). Send us your wall width and height on WhatsApp and we'll calculate the exact roll count and installation cost.",
      },
      {
        question: "Can wallpaper be applied over distemper or rough plaster?",
        answer:
          "For seamless adhesion without peeling, walls should have a smooth plastic emulsion paint finish or skim-coated putty base. Our installers inspect your wall surface before hanging.",
      },
    ],
  },
  {
    id: "korean-wallpapers",
    name: "Korean Wallpapers",
    seoTitle: "Luxury Korean Wallpapers in Rawalpindi & Islamabad (NEOM Collection)",
    metaDescription:
      "Wide-width luxury Korean wallpapers in Rawalpindi & Islamabad. Low-sheen fabric textures, colour-fast pigments & fewer wall seams. Explore the NEOM catalog.",
    category: "wallpapers",
    subcategory: "korean",
    description:
      "Where our Chinese range is about variety, this range is about finish quality — Korean wallpaper mills are known for tighter print consistency and colours that don't fade or shift as fast under sunlight. It has a lower sheen than most wallpaper, which gives rooms a more refined, less printed look. Steiner Design Interior usually recommends this range specifically when a client cares more about how the wallpaper ages over the next few years than the upfront cost.",
    localApplications: [
      "Formal drawing rooms, master suites & luxury lounges in F-6, F-7, E-7, DHA & Bahria Town",
      "Sun-lit rooms needing UV colour-fastness without fading",
      "Minimalist linen, silk-effect & plaster-texture walls with minimal visible joints",
    ],
    specifications: {
      "Origin": "Authentic South Korean Wallpaper Mills (NEOM Series)",
      "Roll Format": "Wide-width jumbo rolls (fewer vertical seams on the wall)",
      "Finish": "Low-sheen matte fabric, silk & micro-textured weaves",
      "Durability": "High UV colour-fastness & tear-resistant heavy backing",
    },
    image: koreanwallpaperImg,
    imageAlt: "Luxury Korean textured wallpaper from the NEOM collection in Rawalpindi and Islamabad",
    pdfs: [{ name: "NEOM", file: "/pdf/NEOM FINAL PDF.pdf" }],
    features: ["Premium texture", "Colour-fast pigments", "Low sheen finishes", "Durable surface"],
    variations: ["Plain textures", "Micro patterns", "Silk effect"],
    faqs: [
      {
        question: "What makes Korean wallpaper better than standard wallpaper?",
        answer:
          "Korean wallpapers come in wider rolls (reducing vertical joint lines), feature heavier embossed linen/silk textures with an upscale matte finish, and use colour-fast pigments that resist fading in bright Pakistani sunlight.",
      },
    ],
  },
  {
    id: "wooden-blinds",
    name: "Wooden Blinds",
    seoTitle: "Wooden & Faux-Wood Venetian Blinds in Rawalpindi & Islamabad",
    metaDescription:
      "Custom-made natural basswood & moisture-resistant faux-wood venetian blinds in Rawalpindi & Islamabad. Precision tilt light control for homes & offices.",
    category: "window-blinds",
    subcategory: "wooden",
    description:
      "These give you the warmth of real wood slats with the same tilt control you'd get from any venetian blind — open and close the angle to control how much light gets in without fully raising them. We offer both natural wood and a faux-wood option, which looks nearly identical but handles humidity better, so we'd usually recommend faux wood for kitchens or bathrooms and real wood everywhere else. Custom widths are made to order, and you can choose cord or wand operation depending on what's more convenient for the space.",
    localApplications: [
      "Study rooms, home libraries & executive offices in Islamabad & Rawalpindi",
      "Drawing rooms & lounges seeking warm timber accents on windows",
      "Kitchens & humid spaces (using moisture-resistant faux-wood slats)",
    ],
    specifications: {
      "Slat Materials": "Kiln-dried Natural Wood & Moisture-Resistant Faux Wood",
      "Control Mechanism": "Precision tilt wand + lift cord operation",
      "Sizing": "Custom-fabricated to exact window recess or frame dimensions",
      "Finishes": "Oak, Walnut, Mahogany, White & Charcoal wood grains",
    },
    image: woodenblindsImg,
    imageAlt: "Custom natural and faux-wood venetian window blinds in Rawalpindi and Islamabad",
    features: ["Tilt light control", "Natural & faux wood", "Custom widths", "Cord or wand operation"],
    variations: ["venetian", "faux wood"],
    faqs: [
      {
        question: "Should I pick real wood or faux-wood blinds for my home in Rawalpindi or Islamabad?",
        answer:
          "Real wood blinds are lighter and ideal for wide living room or study windows. Faux-wood blinds resist warping from steam and humidity, making them the smarter choice for kitchens, washrooms, and laundry windows.",
      },
    ],
  },
  {
    id: "zebra-blinds",
    name: "Zebra Blinds",
    seoTitle: "Zebra Blinds (Day & Night Blinds) Price in Rawalpindi & Islamabad",
    metaDescription:
      "Modern dual-layer Zebra blinds in Rawalpindi & Islamabad with sheer, blackout & motorized options. Free window measurement & fitting across RWP & ISB.",
    category: "window-blinds",
    subcategory: "zebra",
    description:
      "These are the ones we recommend when a client wants more control than a plain roller blind gives them. The fabric has alternating sheer and solid stripes, so sliding it up or down lets you shift between soft, filtered light and full privacy without ever fully opening or closing the blind. Steiner Design Interior fits these a lot in living rooms and home offices, where people tend to adjust the light throughout the day rather than leave it one way.",
    localApplications: [
      "Modern lounges, bedrooms & dining rooms in DHA, Bahria Town & F/G Sectors",
      "Home offices & corporate cabins needing glare-free daylight filtering",
      "Double-height windows & smart homes (with motorized remote operation)",
    ],
    specifications: {
      "Fabric Design": "Dual-layer alternating sheer mesh & solid privacy bands",
      "Opacity Options": "Daylight-filtering sheer & room-darkening blackout backing",
      "Operation": "Heavy-duty beaded chain or remote-controlled motorized tube",
      "Headrail": "Sleek colour-matched aluminum cassette valance",
    },
    image: zebrablindsImg,
    imageAlt: "Dual-layer day and night zebra window blinds installed in Rawalpindi and Islamabad",
    features: ["Day / night banding", "Modern minimal look", "Chain or motorised", "Wide fabric range"],
    variations: ["Sheer", "Blackout backing", "Motorised"],
    faqs: [
      {
        question: "Do Zebra blinds provide complete privacy at night?",
        answer:
          "Yes. When you align the solid fabric stripes across the sheer gaps, Zebra blinds block outside visibility at night—and our blackout-backed Zebra fabrics also block harsh morning sunlight.",
      },
    ],
  },
  {
    id: "roller-blind",
    name: "Roller Blinds",
    seoTitle: "Blackout & Sunscreen Roller Blinds in Rawalpindi & Islamabad",
    metaDescription:
      "Custom sunscreen, dim-out & 100% blackout roller blinds in Rawalpindi & Islamabad for bedrooms, offices & commercial glass facades. Free site measurement.",
    category: "window-blinds",
    subcategory: "roller",
    description:
      "If a client just wants something clean and low-fuss, this is usually where we start. It's a single flat fabric that rolls up out of the way completely, so there's no bulk or stacking at the top of the window like you get with some other blind types. We offer it in sunscreen, dim-out, and full blackout fabrics, so the same simple style works whether it's going in an office, a living room, or a bedroom.",
    localApplications: [
      "Bedrooms & media rooms needing 100% blackout heat and light blocking",
      "Corporate offices & glass storefronts in Blue Area, I-9 & Bahria Town (Sunscreen mesh)",
      "Minimalist modern homes wanting clean, clutter-free window treatments",
    ],
    specifications: {
      "Fabric Grades": "UV Sunscreen (3%–5% openness), Dim-Out & 100% Blackout",
      "Thermal Benefit": "Reflects summer solar heat to keep rooms cooler in RWP & ISB",
      "Hardware": "Heavy-duty aluminum roller tube with optional slim cassette",
      "Sizing": "Custom-cut to exact window width and drop",
    },
    image: rollerblindsImg,
    imageAlt: "Custom blackout and sunscreen roller blinds installed in Rawalpindi and Islamabad",
    features: ["Sunscreen & blackout fabrics", "Slim cassette option", "Easy operation", "Custom sizing"],
    variations: ["Sunscreen", "Dim-out", "Blackout"],
    featured: true,
    faqs: [
      {
        question: "What is the difference between Sunscreen and Blackout roller blinds?",
        answer:
          "Sunscreen roller blinds block harsh UV rays and heat while letting you see outside during the day—ideal for offices and lounges. Blackout roller blinds block 100% of light and provide complete privacy day and night for bedrooms.",
      },
    ],
  },
  {
    id: "mini-blinds",
    name: "Mini Blinds",
    seoTitle: "Aluminum Mini Venetian Blinds in Rawalpindi & Islamabad | Kitchen & Bath Blinds",
    metaDescription:
      "Slim, moisture-resistant 25mm aluminum mini blinds in Rawalpindi & Islamabad for kitchen windows, washrooms, stairwells & compact office partitions.",
    category: "window-blinds",
    subcategory: "mini",
    description:
      "These are built for smaller or awkward windows where a full-size blind doesn't really make sense — kitchens, bathrooms, and utility spaces mostly. The aluminium slats are slim, so they don't eat up much depth on the window frame, and they're moisture resistant, which matters in spaces like these more than people expect. Steiner Design Interior usually recommends these specifically when a client's tried a regular blind in a small window before and found it too bulky.",
    localApplications: [
      "Kitchen windows above sinks & stoves (rust-proof and easy to wipe clean)",
      "Bathroom & powder-room ventilators and frosted windows",
      "Office glass partitions & narrow stairwell windows in RWP & ISB",
    ],
    specifications: {
      "Material": "Rust-resistant baked-enamel slim aluminum slats",
      "Finishes": "Matte solid colours & printed wood-grain textures",
      "Depth Requirement": "Ultra-slim headrail fits shallow window recesses",
      "Control": "Wand tilt + cord lock",
    },
    image: miniblindsImg,
    imageAlt: "Slim moisture-resistant aluminum mini blinds for kitchens and bathrooms in Rawalpindi and Islamabad",
    features: ["Slim profile", "Moisture resistant", "Precise tilt", "Economical"],
    variations: ["Matt", "wood texture"],
    faqs: [
      {
        question: "Are aluminum mini blinds safe for damp bathrooms and kitchens?",
        answer:
          "Yes. Unlike fabric blinds that can absorb cooking grease or bathroom humidity, aluminum mini blinds are completely moisture-resistant and wipe clean in seconds.",
      },
    ],
  },
  {
    id: "vertical-blinds",
    name: "Vertical Blinds",
    seoTitle: "Vertical Window Blinds for Offices & Sliding Doors in Rawalpindi & Islamabad",
    metaDescription:
      "Custom vertical blinds in hard fabric & wood-texture louvres in Rawalpindi & Islamabad. Best for wide windows, sliding patio doors & corporate offices.",
    category: "window-blinds",
    subcategory: "vertical",
    description:
      "For wide windows or sliding doors, horizontal blinds usually don't work well — that's where vertical blinds come in. The louvres run top to bottom and rotate to control light, and because they stack neatly to one side, they don't interfere with the door opening and closing. We install these often in offices and homes with large glazed walls, where the sheer width of the window rules out most other blind options.",
    localApplications: [
      "Corporate offices, banks, hospitals & schools across Rawalpindi & Islamabad",
      "Wide sliding glass terrace/patio doors in residential lounges",
      "Large floor-to-ceiling commercial glass walls",
    ],
    specifications: {
      "Louvre Materials": "Stiffened dust-resistant fabric & rigid wood-texture PVC slats",
      "Rotation & Stack": "180-degree light control tilt; left, right, or split-draw stack",
      "Maintenance": "Individual slats can be unclipped and replaced if damaged",
      "Track": "Smooth heavy-duty anodized aluminum carrier track",
    },
    image: verticalblindsImg,
    imageAlt: "Vertical window blinds for wide office windows and sliding doors in Rawalpindi and Islamabad",
    features: ["Best for wide spans", "Rotating louvres", "Replaceable slats", "Office friendly"],
    variations: ["Wood texture", "Hard Fabric"],
    faqs: [
      {
        question: "Why are vertical blinds recommended for sliding doors?",
        answer:
          "Vertical blinds draw sideways just like your sliding door, so you don't have to pull up a heavy blind every time you walk out onto your terrace or balcony.",
      },
    ],
  },
  {
    id: "artificial-grass-10mm",
    name: "Artificial Grass 10mm",
    seoTitle: "10mm Artificial Grass Price in Rawalpindi & Islamabad | Wall Decor & Balcony Turf",
    metaDescription:
      "Buy 10mm artificial grass carpet in Rawalpindi & Islamabad for green feature walls, vertical gardens, event backdrops & indoor balconies. Available in 12ft rolls & custom cuts.",
    category: "artificial-grass",
    subcategory: "10mm",
    description:
      "This is our thinnest pile, and we mainly recommend it for wall decor and feature walls, not the ground — it gives a clean, green textured surface indoors without any of the upkeep real plants need. It can be used on flooring too, for balconies or small indoor corners, but wall decor is genuinely where most clients end up using this size.",
    localApplications: [
      "Indoor & outdoor green feature walls, café backdrops & signage walls in RWP & ISB",
      "Small apartment balconies, covered sit-outs & indoor play corners",
      "Event exhibitions, wedding stages & retail display flooring",
    ],
    specifications: {
      "Pile Height": "10mm (Compact Decorative Density)",
      "Roll Width": "12ft (3.66m) standard roll — Custom cut per sq. ft. available",
      "Backing": "Permeable drainage latex backing",
      "UV & Safety": "UV-stabilized, lead-free & non-toxic fibres",
    },
    image: grass10mmImg,
    imageAlt: "10mm artificial grass carpet for wall decor and balconies in Rawalpindi and Islamabad",
    features: ["UV stabilised fibres", "Permeable drainage backing", "Non-toxic & pet friendly", "Low maintenance"],
    variations: ["Lush Green", "Natural Touch", "12ft roll width", "Custom cut"],
    faqs: [
      {
        question: "Is 10mm artificial grass good for outdoor garden lawns?",
        answer:
          "10mm is too thin for a lush garden lawn—we recommend it specifically for wall cladding, neon-sign backdrops, balconies, and event setups. For lawns and terraces, step up to our 30mm, 40mm, or 50mm grass.",
      },
    ],
  },
  {
    id: "artificial-grass-15mm",
    name: "Artificial Grass 15mm",
    seoTitle: "15mm Artificial Grass in Rawalpindi & Islamabad | Wall Cladding & Terrace Carpeting",
    metaDescription:
      "15mm UV-stabilized artificial grass in Rawalpindi & Islamabad. Denser pile for feature walls, balconies & light indoor/outdoor flooring. Custom cut sizes available.",
    category: "artificial-grass",
    subcategory: "15mm",
    description:
      "Like our 10mm, this is mainly used for wall decor and feature walls rather than as ground cover — slightly denser, so it has a bit more texture and depth up close. It can still be used on the ground for balconies or small indoor spaces if that's what a client wants, but most of our installs at this size are decorative, not functional flooring.",
    localApplications: [
      "Textured green feature walls & commercial office/cafe branding walls",
      "Covered balconies, narrow side passages & indoor sunrooms in RWP & ISB",
      "Exhibition booths & temporary outdoor event flooring",
    ],
    specifications: {
      "Pile Height": "15mm (Enhanced Decorative Density)",
      "Roll Width": "12ft (3.66m) roll — Custom cut to exact dimensions",
      "Backing": "Water-permeable drainage backing",
      "UV Rating": "UV-stabilized for Pakistani sun exposure",
    },
    image: grass15mmImg,
    imageAlt: "15mm artificial grass mat for wall decor and balconies in Rawalpindi and Islamabad",
    features: ["UV stabilised fibres", "Permeable drainage backing", "Non-toxic & pet friendly", "Low maintenance"],
    variations: ["Lush Green", "Natural Touch", "12ft roll width", "Custom cut"],
    faqs: [
      {
        question: "What is the difference between 10mm and 15mm artificial grass?",
        answer:
          "15mm offers noticeably fuller blade coverage so the black backing stays completely hidden even on vertical walls or curved surfaces, while remaining lightweight enough for easy wall mounting.",
      },
    ],
  },
  {
    id: "artificial-grass-20mm",
    name: "Artificial Grass 20mm",
    seoTitle: "20mm Artificial Grass Price in Rawalpindi & Islamabad | Rooftop & Terrace Turf",
    metaDescription:
      "Buy 20mm artificial turf in Rawalpindi & Islamabad for rooftops, terraces, play areas & patios. Easy to sweep, UV-stabilized & monsoon-drainage ready.",
    category: "artificial-grass",
    subcategory: "20mm",
    description:
      "This is where we start recommending grass for actual outdoor use — terraces, play areas, and lighter garden spaces. It's got enough pile height to feel comfortable underfoot, but it's not so dense that it's a hassle to maintain. A common middle-ground pick when a client wants real outdoor grass without going for the heaviest option we carry.",
    localApplications: [
      "Open house rooftops & first-floor terraces in Rawalpindi & Islamabad",
      "Kids' play areas, school courtyards & daycare activity zones",
      "Cafes, rooftop restaurants & patio seating areas",
    ],
    specifications: {
      "Pile Height": "20mm (All-Round Outdoor Utility Pile)",
      "Roll Width": "12ft (3.66m) roll — Custom cut available",
      "Drainage": "Perforated backing for rapid monsoon rainwater runoff",
      "Safety": "Non-toxic, lead-free & pet-friendly",
    },
    image: grass20mmImg,
    imageAlt: "20mm artificial grass installed on an outdoor terrace in Rawalpindi and Islamabad",
    features: ["UV stabilised fibres", "Permeable drainage backing", "Non-toxic & pet friendly", "Low maintenance"],
    variations: ["Lush Green", "Natural Touch", "12ft roll width", "Custom cut"],
    faqs: [
      {
        question: "Is 20mm artificial grass easy to sweep and clean on an open terrace?",
        answer:
          "Yes. Because the 20mm blades are firm and medium-short, fallen leaves and dust in Rawalpindi and Islamabad sweep off easily with a stiff broom or leaf blower.",
      },
    ],
  },
  {
    id: "artificial-grass-30mm",
    name: "Artificial Grass 30mm",
    seoTitle: "30mm Artificial Grass Price per Sq Ft in Rawalpindi & Islamabad | Steiner Design Interior",
    metaDescription:
      "Best-selling 30mm natural-touch artificial grass in Rawalpindi & Islamabad for terraces, lawns & play areas. Available in 6ft & 12ft rolls with installation.",
    category: "artificial-grass",
    subcategory: "30mm",
    description:
      "Same use case as our 20mm — terraces and play areas — but noticeably fuller and lusher underfoot. If a client's comparing the two in person, this is usually the one that visually reads as nicer grass, though it costs a bit more and holds slightly more heat in direct sun.",
    localApplications: [
      "Residential terraces, verandahs & courtyard gardens in DHA, Bahria Town & F-Sectors",
      "Family lawns & kids' outdoor play spaces needing soft cushioning",
      "Commercial outdoor lounges & boutique hotel terraces in RWP & ISB",
    ],
    specifications: {
      "Pile Height": "30mm (Cushioned Medium-Lush Pile)",
      "Roll Widths": "12ft & 6ft roll widths — Custom cut available",
      "Colour Tones": "Lush Green & multi-tone Natural Touch",
      "Drainage & UV": "UV-stabilized fibres with permeable latex drainage backing",
    },
    image: grass30mmImg,
    imageAlt: "30mm lush artificial grass turf for terraces and lawns in Rawalpindi and Islamabad",
    features: ["UV stabilised fibres", "Permeable drainage backing", "Non-toxic & pet friendly", "Low maintenance"],
    variations: ["Lush Green", "Natural Touch", "12ft roll width", "6ft roll width", "Custom cut"],
    faqs: [
      {
        question: "Why is 30mm artificial grass the most popular choice for terraces?",
        answer:
          "30mm hits the sweet spot between soft, cushioned comfort underfoot and easy maintenance—making it our best-selling pile height for residential terraces and medium lawns across Rawalpindi and Islamabad.",
      },
    ],
  },
  {
    id: "artificial-grass-40mm",
    name: "Artificial Grass 40mm",
    seoTitle: "40mm Landscape Artificial Grass in Rawalpindi & Islamabad | Garden Lawn Turf",
    metaDescription:
      "Thick 40mm landscape artificial grass in Rawalpindi & Islamabad for front lawns, villas & full garden makeovers. Realistic multi-tone blades & free site measurement.",
    category: "artificial-grass",
    subcategory: "40mm",
    description:
      "This is where we move into proper garden and landscaping territory. The pile is dense enough to hold its shape over a large lawn area and genuinely looks like grass from normal viewing distance, not just up close. Steiner Design Interior usually installs this for clients doing a full garden makeover rather than a small patch.",
    localApplications: [
      "Full front & back house lawns in Bahria Town, DHA, E-7, F-6, F-7 & Gulberg Greens",
      "Landscape architecture projects & poolside garden surrounds",
      "Replacing water-hungry natural lawns with year-round green turf",
    ],
    specifications: {
      "Pile Height": "40mm (Dense Landscape Garden Grade)",
      "Roll Widths": "12ft & 6ft rolls — Custom cut & seamless joining",
      "Appearance": "Multi-tone Natural Touch & Lush Green realistic thatch",
      "Weather Resistance": "High-UV stabilized for 45°C+ summers & monsoon drainage",
    },
    image: grass40mmImg,
    imageAlt: "40mm dense landscape artificial grass lawn installed in Rawalpindi and Islamabad",
    features: ["UV stabilised fibres", "Permeable drainage backing", "Non-toxic & pet friendly", "Low maintenance"],
    variations: ["Lush Green", "Natural Touch", "12ft roll width", "6ft roll width", "Custom cut"],
    faqs: [
      {
        question: "Can 40mm artificial grass be installed directly over soil/mud in a garden?",
        answer:
          "Yes. For soil lawns in Islamabad and Rawalpindi, our team levels the ground, compacts a crushed-stone/sand base with a weed-barrier membrane, and secures the turf so rainwater drains cleanly without mud puddles.",
      },
    ],
  },
  {
    id: "artificial-grass-50mm",
    name: "Artificial Grass 50mm",
    seoTitle: "50mm Luxury Artificial Grass Price & Installation in Rawalpindi & Islamabad",
    metaDescription:
      "Our thickest 50mm luxury artificial grass in Rawalpindi & Islamabad for feature lawns, villas & rooftop gardens in DHA, Bahria Town & F-Sectors. Get per sq. ft. rates.",
    category: "artificial-grass",
    subcategory: "50mm",
    description:
      "Our thickest, most premium pile — for clients in Rawalpindi and Islamabad who want their lawn to look genuinely lush and full, not just presentable. It's the most realistic-looking option we carry from a distance, though because of the tall 50mm blade height, occasional brushing keeps the fibres standing upright over time. We'd recommend it for feature lawns, rooftop gardens, and premium landscape work specifically, not heavy-traffic sports areas.",
    localApplications: [
      "Luxury front lawns & feature gardens in DHA Phases 1–5, Bahria Town & Islamabad F/E Sectors",
      "High-end rooftop gardens, penthouses & villa courtyards",
      "Architectural landscaping & boutique commercial entrances in Gulberg Greens",
    ],
    specifications: {
      "Pile Height": "50mm (Maximum Luxury Density)",
      "Roll Widths": "12ft (3.66m) & 6ft (1.83m) — Custom cut available",
      "Backing": "Reinforced permeable drainage backing for monsoon rain",
      "Maintenance": "Zero watering or mowing; occasional stiff-bristle brushing",
    },
    image: grass50mmImg,
    imageAlt: "50mm thick luxury artificial grass turf supplied and installed in Rawalpindi and Islamabad",
    features: ["UV stabilised fibres", "Permeable drainage backing", "Non-toxic & pet friendly", "Zero watering or mowing"],
    variations: ["Lush Green", "Natural Touch", "12ft roll width", "6ft roll width", "Custom cut"],
    faqs: [
      {
        question: "What is the price of 50mm artificial grass per square foot in Rawalpindi and Islamabad?",
        answer:
          "50mm is our flagship luxury turf. Per sq. ft. pricing depends on total square footage, roll width (6ft or 12ft) to minimize wastage, and whether you need sub-base preparation. Message us on WhatsApp or visit our Shamsabad studio for an exact quote.",
      },
      {
        question: "Does 50mm artificial turf handle heavy monsoon rain and summer heat in Islamabad?",
        answer:
          "Yes. Our 50mm turf uses UV-stabilized polyethylene yarns built for intense Pakistani summers and a perforated drainage backing that lets monsoon rainwater drain straight through.",
      },
    ],
  },
  {
    id: "sports-flooring",
    name: "Sports Flooring",
    seoTitle: "Indoor Sports Court & Gym Flooring in Rawalpindi & Islamabad | Steiner Design Interior",
    metaDescription:
      "Shock-absorbing 4.5mm & 5mm PVC sports court flooring and rubber gym tiles in Rawalpindi & Islamabad with court line-marking for badminton, basketball & gyms.",
    category: "sports-flooring",
    description:
      "We install this for indoor courts, gyms, and multi-purpose activity halls specifically — badminton and basketball courts, school gymnasiums, martial arts and fitness studios, and community sports halls are the most common projects we do with this. It has built-in shock absorption, so it reduces joint strain during high-impact activity, and a slip-resistant surface that still performs safely even when the floor gets sweaty or damp. We also do the court line-marking as part of the install, so you're not left sourcing that separately — available in 4.5mm and 5mm thicknesses, or as gym rubber tiles if it's a weights area rather than a court.",
    localApplications: [
      "Indoor badminton, basketball, volleyball & futsal courts in Rawalpindi & Islamabad",
      "Commercial gyms, CrossFit boxes & weight-lifting zones (Heavy-duty rubber tiles)",
      "School, college & university multi-purpose sports halls and auditoriums",
      "Martial arts, aerobics & indoor fitness studios in Bahria Town, DHA & Islamabad sectors",
    ],
    specifications: {
      "Court Flooring Thickness": "4.5mm & 5mm multi-layer shock-absorbing PVC sports vinyl",
      "Gym Area Option": "High-density impact-absorbing rubber gym tiles",
      "Safety Features": "Anti-slip embossed surface & high vertical shock absorption",
      "Turnkey Service": "Seamless heat-welded joints + official court line-marking included",
    },
    image: sportsImg,
    imageAlt: "Shock-absorbing indoor sports court and gym flooring installed in Rawalpindi and Islamabad",
    features: ["Shock absorption", "Slip-resistant surface", "Line marking service", "Indoor court grades"],
    variations: ["4.5mm", "5mm", "Gym rubber tiles"],
    faqs: [
      {
        question: "Do you handle badminton or basketball court line-marking as part of the installation?",
        answer:
          "Yes. Steiner Design Interior provides complete turnkey installation across Rawalpindi, Islamabad, and nationwide—including subfloor prep, seamless joint welding, and regulation court line-marking.",
      },
      {
        question: "Should I use PVC sports flooring or rubber tiles for a commercial gym?",
        answer:
          "Use 4.5mm or 5mm PVC sports flooring for court sports, cardio, and group fitness studios. For free-weight and dumbbell drop zones, choose our heavy-duty gym rubber tiles to protect the concrete slab from heavy impacts.",
      },
    ],
  },
  {
    id: "wall-mouldings",
    name: "Wall Mouldings",
    seoTitle: "PU, PS & MDF Wall Mouldings & Cornices in Rawalpindi & Islamabad | Steiner Design Interior",
    metaDescription:
      "Custom French wall panelling, cornices & skirting trims in PU, PVC & MDF mitre-cut on site in Rawalpindi & Islamabad for classic and neo-classical interiors.",
    category: "wall-mouldings",
    description:
      "We fit cornices, skirting boards, and panel trims using PS, PU, or MDF profiles, with installation available across Rawalpindi, Islamabad, and other locations in Pakistan. Every profile is mitre-cut on site, so internal and external corners line up cleanly rather than showing visible seams — a detail that matters most to architects and designers specifying finish-level work, and to homeowners who've noticed a room look 'unfinished' without it. This is commonly the final step after we've installed flooring or wall panels for a client, though it works equally well as a standalone upgrade to a room that's otherwise complete.",
    localApplications: [
      "Neo-classical & French-style drawing room wall box frames in DHA, Bahria Town & F-Sectors",
      "Ceiling cornices, chair rails & matching floor skirting boards",
      "Staircase wall panelling & hallway architectural trims in RWP & ISB villas",
      "Framing wallpaper or textured paint insets for a luxury custom look",
    ],
    specifications: {
      "Available Materials": "High-density Polyurethane (PU), Polystyrene (PS/PVC) & MDF",
      "Joinery Precision": "Precision mitre-cut on site for seamless 45° corners",
      "Finish": "Ready-to-paint primed white or pre-finished profiles",
      "Moisture Resistance": "PU & PVC profiles are 100% termite-proof and moisture-resistant",
    },
    image: mouldingImg,
    imageAlt: "Architectural PU and MDF wall mouldings and panelling installed in Rawalpindi and Islamabad",
    images: wallmouldingGallery,
    features: ["Moisture resistant options", "Mitre-cut on site", "Custom layouts"],
    variations: ["PVC profiles", "PU profiles", "MDF profiles"],
    faqs: [
      {
        question: "Which wall moulding material is best: PU, PVC/PS, or MDF?",
        answer:
          "PU (Polyurethane) and PS/PVC profiles are lightweight, crisp in detail, and 100% termite- and moisture-proof—ideal for Rawalpindi and Islamabad homes. MDF is great for heavy-duty floor skirting boards in dry rooms.",
      },
      {
        question: "Can wall mouldings be painted the same colour as my wall?",
        answer:
          "Yes. Painting wall mouldings in the same matte or eggshell shade as the wall creates a timeless, high-end architectural look.",
      },
    ],
  },
  {
    id: "woolen-carpet",
    name: "Woolen Carpet",
    seoTitle: "Wall-to-Wall Woolen Carpet & Custom Rugs in Rawalpindi & Islamabad",
    metaDescription:
      "Pure wool wall-to-wall carpeting & custom-sized rugs in Rawalpindi & Islamabad. Warm thermal & acoustic insulation for bedrooms, lounges & executive offices.",
    category: "woolen-carpet",
    description:
      "Steiner Design Interior supplies pure wool wall-to-wall carpeting to homes and businesses in Rawalpindi, Islamabad, and other cities across Pakistan. Unlike vinyl or SPC flooring, this is a genuinely soft, insulating floor — it measurably dampens sound transfer compared to hard flooring, which matters most to homeowners carpeting a bedroom or living space above another floor. Available in plain or patterned weaves, and we can size it as a custom rug rather than full wall-to-wall coverage if a client wants a defined area instead of complete room coverage.",
    localApplications: [
      "Master bedrooms & upstairs family lounges in Islamabad & Rawalpindi (warmth in winter)",
      "Acoustic sound insulation for upper-floor rooms, home theaters & executive offices",
      "Custom-bound area rugs tailored to exact sofa or bed dimensions",
      "VIP lounges, guest houses & prayer halls across RWP & ISB",
    ],
    specifications: {
      "Material": "Pure wool & wool-rich luxury woven blends",
      "Installation Formats": "Full wall-to-wall stretched installation or custom-edged rugs",
      "Insulation": "High thermal warmth & impact sound absorption",
      "Styles": "Solid plain loops/cuts & classic patterned weaves",
    },
    image: carpetImg,
    imageAlt: "Wall-to-wall woolen carpet and custom rugs in Rawalpindi and Islamabad by Steiner Design Interior",
    features: ["Natural wool blend", "Acoustic insulation", "Stain-treated options", "Wall-to-wall installation"],
    variations: ["Plain", "Patterned", "Custom rug sizes"],
    faqs: [
      {
        question: "Can you make a custom-sized rug out of your woolen carpet rolls?",
        answer:
          "Yes. If you don't want full wall-to-wall carpeting, we can cut any design to your exact room dimensions and finish the borders cleanly as a custom area rug.",
      },
    ],
  },
  {
    id: "curtains",
    name: "Curtains",
    seoTitle: "Custom Made-to-Measure Curtains in Rawalpindi & Islamabad | Steiner Design Interior",
    metaDescription:
      "Tailored sheer, blackout & motorized curtains in pinch pleat, wave fold, eyelet & Roman styles in Rawalpindi & Islamabad. Free on-site window measurement.",
    category: "curtains",
    description:
      "Every set we make is measured for the specific window, not sold off a rack, so the fit is always right — we offer sheer, blackout, and layered combinations depending on how much light control a client actually wants. Pleat style makes a real visual difference too — pinch pleat and eyelet give a more structured, formal look, while wave fold sits looser and more relaxed. For bedrooms or media rooms specifically, we can also add a motorised track, so you're not manually pulling heavy blackout curtains every night.",
    localApplications: [
      "Double-height drawing room windows & formal lounges in DHA, Bahria Town & F-Sectors",
      "Bedrooms & home theaters needing thermal blackout curtains to block summer heat",
      "Smart homes & high windows using remote-controlled motorized curtain tracks",
      "Layered sheer + drape setups for apartments & modern villas in RWP & ISB",
    ],
    specifications: {
      "Stitching Styles": "Pinch Pleat, Wave / Ripple Fold, Eyelet & Roman Blinds",
      "Fabric Layers": "Daytime sheer voiles, dim-out drapes & 100% thermal blackout linings",
      "Track Systems": "Heavy-duty manual aluminum tracks, decorative rods & motorized tracks",
      "Service": "Free on-site measurement, fabric sampling & professional installation in RWP & ISB",
    },
    image: curtainsImg,
    imageAlt: "Custom made-to-measure pinch pleat and wave fold curtains in Rawalpindi and Islamabad",
    features: ["Made to measure", "Sheer & blackout layers", "Motorised track option", "On-site measurement"],
    variations: ["Pinch pleat", "Wave / ripple fold", "Eyelet", "Roman"],
    faqs: [
      {
        question: "Do you bring curtain fabric samples to our home in Islamabad or Rawalpindi?",
        answer:
          "Yes. Our team visits your site across Rawalpindi and Islamabad with fabric swatch books so you can check colours against your wall paint and lighting while we take exact window measurements.",
      },
      {
        question: "Can motorized curtain tracks be installed in existing homes without rewiring?",
        answer:
          "Yes, we offer both hardwired motorized tracks and rechargeable battery-operated remote tracks that install cleanly without breaking walls.",
      },
    ],
  },
  {
    id: "media-walls",
    name: "Media Walls",
    seoTitle: "Custom TV Media Wall Design & Build in Rawalpindi & Islamabad | Steiner Design Interior",
    metaDescription:
      "Bespoke TV media walls in Rawalpindi & Islamabad with 3D preview, fluted WPC panels, PU stone, UV marble sheets, concealed wiring & LED lighting.",
    category: "media-walls",
    description:
      "Steiner Design Interior designs and builds custom media walls for homeowners and businesses in Rawalpindi, Islamabad, and other cities across Pakistan. We start with your actual TV size, seating distance, and room proportions, then build with fluted wood, stone, or marble inserts so the finished wall has real physical depth rather than a flat panel with a TV bolted on. Cable management is routed inside the structure from the start, and we can integrate LED lighting into the design where that's the desired effect. For architects or interior designers working on a client's behalf, we provide a 3D preview before fabrication begins, so specifications can be confirmed before any material is cut.",
    localApplications: [
      "TV lounges & family living rooms in DHA, Bahria Town, Gulberg Greens & Islamabad F/E Sectors",
      "Master bedroom feature TV units with floating consoles & warm cove LEDs",
      "Corporate boardrooms & presentation walls with concealed HDMI/power routing",
    ],
    specifications: {
      "Materials": "Fluted WPC louvers, PU Stone panels, UV Marble sheets & MDF cabinetry",
      "Design Process": "On-site measurement + 3D visual preview before fabrication",
      "Electrical & Wiring": "100% concealed TV/HDMI cable conduits & warm profile LED lighting",
      "Turnkey Execution": "Complete fabrication & clean on-site installation in RWP & ISB",
    },
    image: mediawallGallery[3]!,
    imageAlt: "Custom fluted WPC and marble TV media wall built in Rawalpindi and Islamabad by Steiner Design Interior",
    images: mediawallGallery,
    features: ["Custom design & 3D preview", "Concealed cable routing", "Integrated LED lighting", "Complete installation"],
    variations: ["Wood & marble", "Fluted panel", "Full-wall unit", "custom designs"],
    faqs: [
      {
        question: "How long does it take to build and install a custom TV media wall in Rawalpindi or Islamabad?",
        answer:
          "Once the 3D design and materials (WPC louvers, UV marble, PU stone, or cabinetry) are approved, off-site fabrication takes 4–7 working days and on-site installation is typically completed within 1–2 days.",
      },
      {
        question: "Will all TV, stormfiber/router, and soundbar wires be hidden?",
        answer:
          "Yes. We build internal PVC conduits inside the framing so all power, HDMI, and internet cables stay completely concealed behind the wall.",
      },
    ],
  },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}

export function categoryName(slug: string) {
  return getCategory(slug)?.name ?? slug;
}

export function subcategoryName(categorySlug: string, subSlug?: string) {
  if (!subSlug) return undefined;
  return getCategory(categorySlug)?.subcategories.find((s) => s.slug === subSlug)?.name;
}

export function getFeaturedProducts() {
  return products.filter((p) => p.featured);
}






















/*
import woodenImg from "@/assets/cat-wooden-flooring.jpg";
import vinylImg from "@/assets/cat-vinyl-flooring.jpg";
import localvinylImg from "@/assets/local-vinyl-flooring.jpeg";
import importedvinylImg from "@/assets/imported-vinyle-flooring.jpeg";
import spcImg from "@/assets/spc-flooring.jpeg";
import panelsImg from "@/assets/optimized/cat-wall-panels.webp";
import pvcpanelImg from "@/assets/pvc-panel.jpeg";
import wpcpanelImg from "@/assets/wpc-panel.jpeg";
const wpcpanelGallery = Object.values(
  import.meta.glob("@/assets/wpc-panel/*.{jpg,jpeg,png}", { eager: true, import: "default" })
) as string[];
import wallpaperImg from "@/assets/optimized/cat-wallpapers.webp";
import koreanwallpaperImg from "@/assets/korean-wallpaper.jpeg";
import chinesewallpaperImg from "@/assets/chinese-wallpaper.jpeg";
import blindsImg from "@/assets/optimized/cat-window-blinds.webp";
import woodenblindsImg from "@/assets/wooden-blinds.jpeg";
import zebrablindsImg from "@/assets/zebra-blinds.jpeg";
import miniblindsImg from "@/assets/mini-blinds.jpeg";
import verticalblindsImg from "@/assets/vertical-blind.jpeg";
import grassImg from "@/assets/optimized/cat-artificial-grass.webp";
import grass10mmImg from "@/assets/grass-10mm.jpeg";
import grass15mmImg from "@/assets/grass-15mm.jpeg";
import grass20mmImg from "@/assets/grass-20mm.jpeg";
import grass30mmImg from "@/assets/grass-30mm.jpeg";
import grass40mmImg from "@/assets/grass-40mm.jpeg";
import grass50mmImg from "@/assets/grass-50mm.jpeg";
import sportsImg from "@/assets/cat-sports-flooring.jpg";
import mouldingImg from "@/assets/cat-wall-mouldings.jpg";
const mediawallGallery = Object.values(
  import.meta.glob("@/assets/media-wall/*.{jpg,jpeg,png}", { eager: true, import: "default" })
) as string[];
const wallmouldingGallery = Object.values(
  import.meta.glob("@/assets/wall-moulding/*.{jpg,jpeg,png}", { eager: true, import: "default" })
) as string[];
import carpetImg from "@/assets/cat-woolen-carpet.jpg";
import carpetTilesImg from "@/assets/optimized/cat-carpet-tiles.webp";
import curtainsImg from "@/assets/curtains.jpeg";
import mediaWallImg from "@/assets/media-wall.jpeg";
import germanWoodenImg from "@/assets/german-wooden-flooring.jpeg";
const wfGermanGallery = Object.values(
  import.meta.glob("@/assets/wf-german/*.{jpg,jpeg,png}", { eager: true, import: "default" })
) as string[];
import turkishWoodenImg from "@/assets/turkish-wooden-flooring.jpeg";
import chineseWoodenImg from "@/assets/chinese-wooden-flooring.jpeg";
const wfChineseGallery = Object.values(
  import.meta.glob("@/assets/wf-chinese/*.{jpg,jpeg,png}", { eager: true, import: "default" })
) as string[];
import pustonepanelsImg from "@/assets/pu-stone-panel.jpeg";
const pustoneGallery = Object.values(
  import.meta.glob("@/assets/pu-stone/*.{jpg,jpeg,png}", { eager: true, import: "default" })
) as string[];
import rollerblindsImg from "@/assets/roller-blind.jpeg";
export type Category = {
  slug: string;
  name: string;
  blurb: string;
  image: string;
  subcategories: { slug: string; name: string }[];
};

export type Product = {
  id: string;
  name: string;
  category: string;
  subcategory?: string;
  description: string;
  image: string;
   images?: string[];
  pdfs?: { name: string; file: string }[];
  seriesGroup?: string;
  features: string[];
  variations: string[];
  featured?: boolean;
};

export const categories: Category[] = [
  {
    slug: "wooden-flooring",
    name: "Wooden Flooring",
    blurb: "Premium laminate and solid wood flooring with authentic grain, natural warmth, and timeless elegance.",
    image: woodenImg,
    subcategories: [
      { slug: "chinese", name: "Chinese Wooden Flooring" },
      { slug: "german", name: "German Wooden Flooring" },
      { slug: "turkish", name: "Turkish Wooden Flooring" },
    ],
  },
  {
    slug: "vinyl-flooring",
    name: "Vinyl Flooring",
    blurb: "Resilient, water-resistant vinyl in wood and stone finishes.",
    image: vinylImg,
    subcategories: [
      { slug: "local-made", name: "Local Made Vinyl Flooring" },
      { slug: "imported", name: "Imported Vinyl Flooring" },
    ],
  },
  {
    slug: "spc-flooring",
    name: "SPC Flooring",
    blurb: "Premium waterproof SPC flooring designed for lasting durability, effortless maintenance, and stylish everyday living.",
    image: spcImg,
    subcategories: [],
  },
  {
    slug: "carpet-tiles",
    name: "Carpet Tiles",
    blurb: "Modular carpet tiles for commercial and residential spaces — easy to install, replace and maintain.",
    image: carpetTilesImg,
    subcategories: [
      { slug: "PP", name: "PP Carpet Tiles" },
      { slug: "Nylon", name: "Nylon Carpet Tiles" },
    ],
  },
  {
    slug: "wall-panels",
    name: "Wall Panels",
    blurb: "Fluted, stone-effect and louvered panels for feature walls.",
    image: panelsImg,
    subcategories: [
      { slug: "pvc", name: "PVC Panels" },
      { slug: "wpc", name: "WPC Panels" },
      { slug: "pu-stone", name: "PU Stone Panels" },
    ],
  },
  {
    slug: "wallpapers",
    name: "Wallpapers",
    blurb: "Textured and printed wallcoverings from leading mills.",
    image: wallpaperImg,
    subcategories: [
      { slug: "chinese", name: "Chinese Wallpapers" },
      { slug: "korean", name: "Korean Wallpapers" },
    ],
  },
  {
    slug: "window-blinds",
    name: "Window Blinds",
    blurb: "Precision-measured blinds for light control and privacy.",
    image: blindsImg,
    subcategories: [
      { slug: "wooden", name: "Wooden Blinds" },
      { slug: "zebra", name: "Zebra Blinds" },
      { slug: "roller", name: "Roller Blinds" },
      { slug: "mini", name: "Mini Blinds" },
      { slug: "vertical", name: "Vertical Blinds" },
    ],
  },
  {
    slug: "artificial-grass",
    name: "Artificial Grass",
    blurb: "Premium artificial grass for terraces, lawns, play areas, and interiors, offering a lush and natural look.",
    image: grassImg,
    subcategories: [
      { slug: "10mm", name: "10mm" },
      { slug: "15mm", name: "15mm" },
      { slug: "20mm", name: "20mm" },
      { slug: "30mm", name: "30mm" },
      { slug: "40mm", name: "40mm" },
      { slug: "50mm", name: "50mm" },
    ],
  },
  {
    slug: "sports-flooring",
    name: "Sports Flooring",
    blurb: "Shock-absorbing surfaces for courts, gyms and activity halls.",
    image: sportsImg,
    subcategories: [],
  },
  {
    slug: "wall-mouldings",
    name: "Wall Mouldings",
    blurb: "Elegant wall moulding solutions crafted to add depth, character, and refined architectural detail to any interior.",
    image: mouldingImg,
    subcategories: [],
  },
  {
    slug: "woolen-carpet",
    name: "Woolen Carpet",
    blurb: "Pure wool carpeting with a soft, luxurious texture and timeless natural elegance.",
    image: carpetImg,
    subcategories: [],
  },
  
  {
    slug: "curtains",
    name: "Curtains",
    blurb: "Elegant curtains crafted to enhance privacy, light control, and ambience while adding a refined finishing touch.",
    image: curtainsImg,
    subcategories: [],
  },
  {
    slug: "media-walls",
    name: "Media Walls",
    blurb: "Custom media walls designed around your space, style, and entertainment needs.",
    image: mediaWallImg,
    subcategories: [],
  },
];

export const products: Product[] = [
  {
    id: "chinese-wooden-flooring",
    name: "Chinese Wooden Flooring",
    category: "wooden-flooring",
    subcategory: "chinese",
    description:
      "This is usually the flooring we recommend when a client has a tight budget but still wants a real wood look. It's an MDF/HDF laminate with a realistic grain emboss on top, so from a few feet away it reads as genuine timber — it just isn't built for heavy daily traffic, which is why we mostly install it in bedrooms and lower-traffic living areas. It clicks together without glue, so fitting is quick, and Steiner Design Interior stocks it in matte and high-gloss finishes, plus herringbone and 3D parquet patterns if you want something more than a plain plank look.",
   image: wfChineseGallery[0]!,
     images: wfChineseGallery,  // add this line for a gallery
  pdfs: [{ name: "HDF Reinforced Wood Flooring", file: "/pdf/HDFWF-8mm-chinese.pdf" }],  // add this for PDFs
    features: [ "MDF/HDF" , "Scratch-resistant wear layer", "Click-lock installation", "Wide shade range", "Budget friendly"],
    variations: ["8mm","10mm", "12mm", "Matte & High-gloss finishes" , "Herringbone", "3d parquet flooring"],
  },
  {
    id: "german-wooden-flooring",
    name: "German Wooden Flooring",
    category: "wooden-flooring",
    subcategory: "german",
    description:
      "If a client asks us for the option that'll genuinely last the longest, this is usually what we point them to. It's European-engineered with a moisture-treated HDF core and a higher abrasion rating than most laminates on the market, which in plain terms means it resists scratching and daily wear much better over time. We stock it in oak, walnut, and ash tones, and it comes with a longer warranty than our other wooden flooring lines — worth the extra cost if you're flooring a space you don't want to redo again in five years.",
    image: wfGermanGallery[0]!,
     images: wfGermanGallery,  // ← its own real photo
    features: ["HDF", "Moisture-treated core", "Precision click system", "Long-term warranty"],
    variations: ["8mm","12mm", "Oak, walnut & ash tones"],
  },
  {
    id: "turkish-wooden-flooring",
    name: "Turkish Wooden Flooring",
    category: "wooden-flooring",
    subcategory: "turkish",
    description:
      "This one sits right in the middle for us — better wear resistance than our budget laminate, without stepping all the way up to German pricing. It has a warm, natural grain finish with a low-gloss surface, so it doesn't have that overly shiny laminate look some cheaper floors do. We install this a lot in family homes specifically, since it holds up well to daily use without asking clients to pay a premium for it.",
    image: turkishWoodenImg,
     pdfs: [{ name: "Effect Series AGT Flooring 8mm", file: "/pdf/EFFECT SERIES 8MM.pdf" },
     { name: "Effect Series AGT Flooring 12mm", file: "/pdf/EFFECT SERIES 12MM.pdf" }],
    features: ["Natural grain finishes", "AC3 / AC4 abrasion class", "Low-gloss surface", "Stable HDF core"],
    variations: ["8mm", "12mm",],
      featured: true,
  },

  {
  id: "vinyl-flooring",
  name: "Vinyl Flooring",
  category: "vinyl-flooring",
  description:
    "Steiner Design Interior supplies and installs two grades of vinyl flooring, serving clients across Rawalpindi and Islamabad as well as other cities in Pakistan. Our locally manufactured range is the budget-conscious choice — water-resistant sheet or plank vinyl at 1.3mm, quick to install, and typically in stock for fast turnaround, which is what most homeowners doing a straightforward room refresh choose. Our imported range runs 1.3mm to 5mm with a thicker wear layer and sharper wood or stone texture printing, which is what we recommend to architects specifying for client projects or businesses fitting out offices, since it holds up to commercial foot traffic without reading as 'obviously vinyl' to visitors",
  image: localvinylImg,
  images: [localvinylImg, importedvinylImg],
  features: ["Water resistant", "Fast installation", "Local and imported grades", "Wood & stone textures"],
  variations: ["Local Made — Sheet roll & plank, 1.3mm", "Imported — 1.3mm & 5mm, thicker wear layer"],
},
  {
    id: "spc-flooring",
    name: "SPC Flooring",
    category: "spc-flooring",
    description:
      "At Steiner Design Interior, SPC is usually what we recommend when a client tells us they're tired of replacing flooring every few years. We supply and installs SPC flooring to clients in Rawalpindi, Islamabad, and other cities across Pakistan.It's built with a rigid stone-polymer core, which basically means it won't dent, swell, or warp even if water sits on it — so it works well in kitchens, offices, or anywhere that gets a lot of daily traffic. If you like the look of wood or marble but don't want the upkeep that comes with it, this is usually the middle ground we point clients toward.",
    image: spcImg,
    features: ["100% waterproof", "Rigid dent-resistant core", "Integrated underlay options", "Underfloor heating compatible"],
    variations: [ "5mm", "Stone & wood décors"],
  },
  
  {
  id: "carpet-tiles",
  name: "Carpet Tiles",
  category: "carpet-tiles",
  description:
    "We supply and install PP and Nylon carpet tiles in 50cm x 50cm and 10cm x 39cm formats, serving offices and commercial clients in Rawalpindi, Islamabad, and other locations across Pakistan. The core advantage for a business owner or office manager: if one tile stains or wears out, we lift and replace that single tile instead of shutting down a section of the office to redo the whole floor. PP tiles are the standard choice for regular office use; Nylon is what we'd recommend to a business with heavier daily foot traffic, like retail or hospitality, since the pile is denser and the backing more reinforced. Browse the series below to see the specific patterns and colours we currently carry.",
  image: carpetTilesImg,
  seriesGroup: "carpet-tiles",
  features: ["Anti-static backing", "Individually replaceable tiles", "PP and Nylon options", "Commercial-grade durability"],
  variations: ["50cm x 50cm", "10cm x 39cm"],
  featured : true,
},
  {
    id: "pvc-panel",
    name: "PVC Panels",
    category: "wall-panels",
    subcategory: "pvc",
    description:
      "These are the fastest way we know to transform a wall without a long installation process. They're lightweight PVC sheets printed with a marble or wood-texture finish, they install dry (no waiting on adhesive to cure), and they wipe clean easily — genuinely practical for kitchens, bathrooms, or any wall that gets touched or splashed often. Steiner Design Interior keeps these in marble effect, wood texture, and plain matte finishes.",
    image: pvcpanelImg,
    features: ["Moisture proof", "Easy to clean", "Quick dry installation", "Large format sheets"],
    variations: ["Marble effect", "Wood texture", "Plain matte"],
  },
  {
    id: "wpc-panels",
    name: "WPC Panels",
    category: "wall-panels",
    subcategory: "wpc",
    description:
      "If a client wants a feature wall that also helps with room acoustics, this is what we usually suggest. They're a wood-plastic composite with a fluted, grooved surface — the grooves aren't just decorative, they actually help soften sound in the room, which makes a real difference in lounges or media rooms. They're also termite-proof, unlike solid timber slats, and we install them with concealed fixings so you don't see a single screw on the finished wall.",
    image: wpcpanelImg,
    images: wpcpanelGallery,
    features: ["Acoustic softening", "Warm wood finishes", "Termite proof", "Concealed fixing"],
    variations: ["high grooves", "fluted", "Oak, walnut, charcoal"],
  },
  {
    id: "pu-stone-panel",
    name: "PU Stone Panels",
    category: "wall-panels",
    subcategory: "pu-stone",
    description:
      "A lot of clients come to us wanting a stone feature wall, but real stone is heavy and expensive to install properly. That's exactly why Steiner Design Interior stocks PU stone panels — they give you the same textured, natural stone look, but they're made from lightweight polyurethane, so they go up faster and don't need extra wall reinforcement. We install these often in lounges, media walls, and showroom entrances where clients want a strong first impression without the cost of real stone.",
    image: pustonepanelsImg,
    images: pustoneGallery,  
    features: ["Feather-light", "Realistic stone texture", "Interior & exterior grades", "Insulating"],
    variations: ["Ledge stone", "Brick", "Travertine"],
      featured: true,
  },
  {
    id: "chinese-wallpapers",
    name: "Chinese Wallpapers",
    category: "wallpapers",
    subcategory: "chinese",
    description:
      "This is our widest wallpaper range by far, covering everything from classic florals to more contemporary prints, so it's usually where we start when a client isn't sure yet what direction they want. It's a washable surface, which matters more than people expect — hallways and dining rooms get marked up over time, and being able to wipe it down keeps it looking new for longer. Available as non-woven, vinyl-coated, or 3D embossed depending on the texture you're after..",
    image: chinesewallpaperImg,
    pdfs: [{ name: "RAINBOW 8", file: "/pdf/RAINBOW 8 FINAL PDF.pdf" }, { name: "RAINBOW 10", file: "/pdf/RAINBOW 10 FINAL PDF.pdf" },   { name: "MYTH", file: "/pdf/Myth PDF.pdf" } ,   { name: "TOBBLER", file: "/pdf/TOBBLER.pdf" }                   ], 

    features: ["Extensive design library", "Soft surface", "Roll-based pricing", "Fast availability"],
    variations: ["Non-woven", "Vinyl coated", "3D embossed"],
  },
  {
    id: "korean-wallpapers",
    name: "Korean Wallpapers",
    category: "wallpapers",
    subcategory: "korean",
    description:
      "Where our Chinese range is about variety, this range is about finish quality — Korean wallpaper mills are known for tighter print consistency and colours that don't fade or shift as fast under sunlight. It has a lower sheen than most wallpaper, which gives rooms a more refined, less printed look. Steiner Design Interior usually recommends this range specifically when a client cares more about how the wallpaper ages over the next few years than the upfront cost.",
    image: koreanwallpaperImg,
    pdfs: [{ name: "NEOM", file: "/pdf/NEOM FINAL PDF.pdf" }],
    features: ["Premium texture", "Colour-fast pigments", "Low sheen finishes", "Durable surface"],
    variations: ["Plain textures", "Micro patterns", "Silk effect"],
  },
  {
    id: "wooden-blinds",
    name: "Wooden Blinds",
    category: "window-blinds",
    subcategory: "wooden",
    description: "These give you the warmth of real wood slats with the same tilt control you'd get from any venetian blind — open and close the angle to control how much light gets in without fully raising them. We offer both natural wood and a faux-wood option, which looks nearly identical but handles humidity better, so we'd usually recommend faux wood for kitchens or bathrooms and real wood everywhere else. Custom widths are made to order, and you can choose cord or wand operation depending on what's more convenient for the space.",
    image: woodenblindsImg,
    features: ["Tilt light control", "Natural & faux wood", "Custom widths", "Cord or wand operation"],
    variations: ["venetian", "faux wood"],
  },
  {
    id: "zebra-blinds",
    name: "Zebra Blinds",
    category: "window-blinds",
    subcategory: "zebra",
    description: "These are the ones we recommend when a client wants more control than a plain roller blind gives them. The fabric has alternating sheer and solid stripes, so sliding it up or down lets you shift between soft, filtered light and full privacy without ever fully opening or closing the blind. Steiner Design Interior fits these a lot in living rooms and home offices, where people tend to adjust the light throughout the day rather than leave it one way.",
    image: zebrablindsImg,
    features: ["Day / night banding", "Modern minimal look", "Chain or motorised", "Wide fabric range"],
    variations: ["Sheer", "Blackout backing", "Motorised"],
  },
  {
    id: "roller-blind",
    name: "Roller Blinds",
    category: "window-blinds",
    subcategory: "roller",
    description: "If a client just wants something clean and low-fuss, this is usually where we start. It's a single flat fabric that rolls up out of the way completely, so there's no bulk or stacking at the top of the window like you get with some other blind types. We offer it in sunscreen, dim-out, and full blackout fabrics, so the same simple style works whether it's going in an office, a living room, or a bedroom.",
    image: rollerblindsImg,
    features: ["Sunscreen & blackout fabrics", "Slim cassette option", "Easy operation", "Custom sizing"],
    variations: ["Sunscreen", "Dim-out", "Blackout"],
      featured: true,
  },
  {
    id: "mini-blinds",
    name: "Mini Blinds",
    category: "window-blinds",
    subcategory: "mini",
    description: "These are built for smaller or awkward windows where a full-size blind doesn't really make sense — kitchens, bathrooms, and utility spaces mostly. The aluminium slats are slim, so they don't eat up much depth on the window frame, and they're moisture resistant, which matters in spaces like these more than people expect. Steiner Design Interior usually recommends these specifically when a client's tried a regular blind in a small window before and found it too bulky.",
    image: miniblindsImg,
    features: ["Slim profile", "Moisture resistant", "Precise tilt", "Economical"],
    variations: ["Matt", "wood texture"],
  },
  {
    id: "vertical-blinds",
    name: "Vertical Blinds",
    category: "window-blinds",
    subcategory: "vertical",
    description: "For wide windows or sliding doors, horizontal blinds usually don't work well — that's where vertical blinds come in. The louvres run top to bottom and rotate to control light, and because they stack neatly to one side, they don't interfere with the door opening and closing. We install these often in offices and homes with large glazed walls, where the sheer width of the window rules out most other blind options.",
    image: verticalblindsImg,
    features: ["Best for wide spans", "Rotating louvres", "Replaceable slats", "Office friendly"],
    variations: ["Wood texture", "Hard Fabric"],
  },
  
  {
  id: "artificial-grass-10mm",
  name: "Artificial Grass 10mm",
  category: "artificial-grass",
  subcategory: "10mm",
  description:
    "This is our thinnest pile, and we mainly recommend it for wall decor and feature walls, not the ground — it gives a clean, green textured surface indoors without any of the upkeep real plants need. It can be used on flooring too, for balconies or small indoor corners, but wall decor is genuinely where most clients end up using this size.",
  image: grass10mmImg,
  features: ["UV stabilised fibres", "Permeable drainage backing", "Non-toxic & pet friendly", "Low maintenance"],
  variations: ["Lush Green","Natural Touch","12ft roll width", "Custom cut"],
},
{
  id: "artificial-grass-15mm",
  name: "Artificial Grass 15mm",
  category: "artificial-grass",
  subcategory: "15mm",
  description:
    "Like our 10mm, this is mainly used for wall decor and feature walls rather than as ground cover — slightly denser, so it has a bit more texture and depth up close. It can still be used on the ground for balconies or small indoor spaces if that's what a client wants, but most of our installs at this size are decorative, not functional flooring.",
  image: grass15mmImg,
  features: ["UV stabilised fibres", "Permeable drainage backing", "Non-toxic & pet friendly", "Low maintenance"],
  variations: ["Lush Green","Natural Touch","12ft roll width", "Custom cut"],
},
{
  id: "artificial-grass-20mm",
  name: "Artificial Grass 20mm",
  category: "artificial-grass",
  subcategory: "20mm",
  description:
    "This is where we start recommending grass for actual outdoor use — terraces, play areas, and lighter garden spaces. It's got enough pile height to feel comfortable underfoot, but it's not so dense that it's a hassle to maintain. A common middle-ground pick when a client wants real outdoor grass without going for the heaviest option we carry.",
  image: grass20mmImg,
  features: ["UV stabilised fibres", "Permeable drainage backing", "Non-toxic & pet friendly", "Low maintenance"],
  variations: ["Lush Green","Natural Touch","12ft roll width", "Custom cut"],
},
{
  id: "artificial-grass-30mm",
  name: "Artificial Grass 30mm",
  category: "artificial-grass",
  subcategory: "30mm",
  description:
    "Same use case as our 20mm — terraces and play areas — but noticeably fuller and lusher underfoot. If a client's comparing the two in person, this is usually the one that visually reads as nicer grass, though it costs a bit more and holds slightly more heat in direct sun.",
  image: grass30mmImg,
  features: ["UV stabilised fibres", "Permeable drainage backing", "Non-toxic & pet friendly", "Low maintenance"],
  variations: ["Lush Green","Natural Touch","12ft roll width","6ft roll width" , "Custom cut"],
},
{
  id: "artificial-grass-40mm",
  name: "Artificial Grass 40mm",
  category: "artificial-grass",
  subcategory: "40mm",
  description:
    "This is where we move into proper garden and landscaping territory. The pile is dense enough to hold its shape over a large lawn area and genuinely looks like grass from normal viewing distance, not just up close. Steiner Design Interior usually installs this for clients doing a full garden makeover rather than a small patch.",
  image: grass40mmImg,
  features: ["UV stabilised fibres", "Permeable drainage backing", "Non-toxic & pet friendly", "Low maintenance"],
  variations: ["Lush Green","Natural Touch","12ft roll width","6ft roll width" , "Custom cut"],
},
{
  id: "artificial-grass-50mm",
  name: "Artificial Grass 50mm ",
  category: "artificial-grass",
  subcategory: "50mm Thickness",
  description:
    "Our thickest, most premium pile — for clients who want their lawn to look genuinely lush and full, not just presentable. It's the most realistic-looking option we carry from a distance, though it's also the highest maintenance in terms of keeping the fibres standing upright over time. We'd recommend it for feature lawns and premium landscape work specifically, not high-traffic play areas.",
  image: grass50mmImg,
  features: ["UV stabilised fibres", "Permeable drainage backing", "Non-toxic & pet friendly", "Low maintenance"],
  variations: ["Lush Green","Natural Touch","12ft roll width", "6ft roll width" ,"Custom cut"],
},
  {
    id: "sports-flooring",
    name: "Sports Flooring",
    category: "sports-flooring",
    description:
      "We install this for indoor courts, gyms, and multi-purpose activity halls specifically — badminton and basketball courts, school gymnasiums, martial arts and fitness studios, and community sports halls are the most common projects we do with this. It has built-in shock absorption, so it reduces joint strain during high-impact activity, and a slip-resistant surface that still performs safely even when the floor gets sweaty or damp. We also do the court line-marking as part of the install, so you're not left sourcing that separately — available in 4.5mm and 5mm thicknesses, or as gym rubber tiles if it's a weights area rather than a court.",
    image: sportsImg,
    features: ["Shock absorption", "Slip-resistant surface", "Line marking service", "Indoor court grades"],
    variations: ["4.5mm", "5mm", "Gym rubber tiles"],
  },
  {
    id: "wall-mouldings",
    name: "Wall Mouldings",
    category: "wall-mouldings",
    description:
      "We fit cornices, skirting boards, and panel trims using PS, PU, or MDF profiles, with installation available across Rawalpindi, Islamabad, and other locations in Pakistan. Every profile is mitre-cut on site, so internal and external corners line up cleanly rather than showing visible seams — a detail that matters most to architects and designers specifying finish-level work, and to homeowners who've noticed a room look 'unfinished' without it. This is commonly the final step after we've installed flooring or wall panels for a client, though it works equally well as a standalone upgrade to a room that's otherwise complete.",
    image: mouldingImg,
    images: wallmouldingGallery,
    features: [ "Moisture resistant options", "Mitre-cut on site", "Custom layouts"],
    variations: ["PVC profiles", "PU profiles", "MDF profiles"],
  },
  {
    id: "woolen-carpet",
    name: "Woolen Carpet",
    category: "woolen-carpet",
    description:
      "Steiner Design Interior supplies pure wool wall-to-wall carpeting to homes and businesses in Rawalpindi, Islamabad, and other cities across Pakistan. Unlike vinyl or SPC flooring, this is a genuinely soft, insulating floor — it measurably dampens sound transfer compared to hard flooring, which matters most to homeowners carpeting a bedroom or living space above another floor. Available in plain or patterned weaves, and we can size it as a custom rug rather than full wall-to-wall coverage if a client wants a defined area instead of complete room coverage.",
    image: carpetImg,
    features: ["Natural wool blend", "Acoustic insulation", "Stain-treated options", "Wall-to-wall installation"],
    variations: ["Plain", "Patterned", "Custom rug sizes"],
  },

  {
    id: "curtains",
    name: "Curtains",
    category: "curtains",
    description:
      "Every set we make is measured for the specific window, not sold off a rack, so the fit is always right — we offer sheer, blackout, and layered combinations depending on how much light control a client actually wants. Pleat style makes a real visual difference too — pinch pleat and eyelet give a more structured, formal look, while wave fold sits looser and more relaxed. For bedrooms or media rooms specifically, we can also add a motorised track, so you're not manually pulling heavy blackout curtains every night.",
    image: curtainsImg,
    features: ["Made to measure", "Sheer & blackout layers", "Motorised track option", "On-site measurement"],
    variations: ["Pinch pleat", "Wave / ripple fold", "Eyelet", "Roman"],
  },
  {
    id: "media-walls",
    name: "Media Walls",
    category: "media-walls",
    description:
      "Steiner Design Interior designs and builds custom media walls for homeowners and businesses in Rawalpindi, Islamabad, and other cities across Pakistan. We start with your actual TV size, seating distance, and room proportions, then build with fluted wood, stone, or marble inserts so the finished wall has real physical depth rather than a flat panel with a TV bolted on. Cable management is routed inside the structure from the start, and we can integrate LED lighting into the design where that's the desired effect. For architects or interior designers working on a client's behalf, we provide a 3D preview before fabrication begins, so specifications can be confirmed before any material is cut.",
    image: mediawallGallery[3]!,
     images: mediawallGallery,  
    features: ["Custom design & 3D preview", "Concealed cable routing", "Integrated LED lighting", "Complete installation"],
    variations: ["Wood & marble", "Fluted panel", "Full-wall unit","custom designs"],
  },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}

export function categoryName(slug: string) {
  return getCategory(slug)?.name ?? slug;
}

export function subcategoryName(categorySlug: string, subSlug?: string) {
  if (!subSlug) return undefined;
  return getCategory(categorySlug)?.subcategories.find((s) => s.slug === subSlug)?.name;
}
export function getFeaturedProducts() {
  return products.filter((p) => p.featured);
}
  */








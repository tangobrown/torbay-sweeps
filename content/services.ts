import type { StaticImageData } from "next/image";

import { serviceSlugs } from "./service-slugs";

import bird from "@/assets/images/bird-nest-chimney-pot.jpg";
import birdFireplace from "@/assets/images/bird-nest-fireplace.jpg";
import biomassChips from "@/assets/images/biomass-wood-chips.jpg";
import biomassPellets from "@/assets/images/biomass-wood-pellets.jpg";
import cctvCamera from "@/assets/images/cctv-camera-stove.jpg";
import cctvMonitor from "@/assets/images/cctv-inspection-monitor.jpg";
import chimneyCowl from "@/assets/images/chimney-cowl.jpg";
import cowls from "@/assets/images/cowls-bird-guards.jpg";
import cowlsCloseup from "@/assets/images/cowls-guards-closeup.jpg";
import inspection from "@/assets/images/inspection-clipboard.jpg";
import installAfter from "@/assets/images/install-after.jpg";
import installBefore from "@/assets/images/install-before.jpg";
import installOak from "@/assets/images/install-oak-beam.jpg";
import installTiled from "@/assets/images/install-tiled-fireplace.jpg";
import installWide from "@/assets/images/install-wide.jpg";
import pete from "@/assets/images/pete-the-sweep.jpg";
import rooftops from "@/assets/images/rooftops-chimneys.jpg";
import servicingBrick from "@/assets/images/servicing-brick-fireplace.jpg";
import servicingHearth from "@/assets/images/servicing-stove-hearth.jpg";
import servicingLit from "@/assets/images/servicing-stove-lit.jpg";
import stoveBrick from "@/assets/images/stove-brick-fireplace.jpg";
import stoveCastIron from "@/assets/images/stove-cast-iron.jpg";
import stoveHearth from "@/assets/images/stove-installed-hearth.jpg";
import stoveLogStore from "@/assets/images/stove-log-store.jpg";
import van from "@/assets/images/torbay-sweeps-van.jpg";

export type Photo = { src: StaticImageData; alt: string };
export type TableRow = { k: string; v: string };
export type Check = { b: string; t?: string };

export type BandColumn = {
  heading?: string;
  sub?: string;
  lead?: string;
  paras?: string[];
  rows?: TableRow[];
  checks?: Check[];
  cta?: boolean;
};

export type AccordionItem = { q: string; paras: string[]; bullets?: string[]; outro?: string[] };

export type ServiceIcon =
  | "sweep"
  | "flame"
  | "cctv"
  | "cowl"
  | "wrench"
  | "bird"
  | "factory"
  | "clipboard";

export type Service = {
  slug: string;
  /** Page H1 and breadcrumb */
  title: string;
  /** Header dropdown and footer label */
  navTitle: string;
  /** Option label in the quote form select */
  formLabel: string;
  meta: { title: string; description: string };
  card: { title: string; body: string; icon: ServiceIcon };
  intro: string;
  introStrong?: string;
  hero: Photo;
  feature?: { heading: string; paras: string[]; image: Photo };
  band?: {
    tone: "cream" | "white";
    title?: string;
    statement?: string;
    cols: BandColumn[];
  };
  accordion?: { heading: string; intro?: string; items: AccordionItem[]; image: Photo };
  photos: Photo[];
};

export const fuelFrequency: TableRow[] = [
  { k: "Smokeless fuel", v: "At least once a year" },
  { k: "Wood", v: "Quarterly when in use" },
  { k: "Bituminous coal", v: "Twice a year when in use" },
  { k: "Oil", v: "Once a year" },
  { k: "Gas", v: "Once a year" },
];

const checks = (items: string[]): Check[] => items.map((b) => ({ b }));

export const services: Service[] = [
  {
    slug: "chimney-sweeping",
    title: "Chimney sweeping",
    navTitle: "Chimney sweeping",
    formLabel: "Chimney sweep",
    meta: {
      title: "Chimney Sweeps in Torbay and surrounding areas - Get a free quote",
      description:
        "Torbay Chimney Sweeping service. Getting your chimney swept with us will achieve what we stand for: Ensure you, your family and your home is safe.",
    },
    card: {
      title: "Chimney sweeping",
      body: "A modern, clean process using specialist equipment, testing and a thorough sweep — with a certificate every visit.",
      icon: "sweep",
    },
    intro:
      "Chimney sweeping is now a modern and clean process which involves using specialist equipment, testing and of course the all-important cleaning process.",
    hero: { src: rooftops, alt: "Stone chimney stacks on terraced rooftops in Torbay" },
    band: {
      tone: "cream",
      cols: [
        {
          heading:
            "Getting your chimney swept with us will achieve what we stand for: ensuring you, your family and your home are safe.",
        },
        {
          paras: [
            "If you have an open fire, wood burning or multi-fuel stove, Aga/Rayburn or inglenook fire, they all need regular sweeping. The frequency of sweeping depends on the fuel used:",
          ],
          rows: fuelFrequency,
        },
      ],
    },
    accordion: {
      heading: "What to expect",
      intro:
        "The whole process takes approximately an hour to complete thoroughly and will involve the following steps:",
      image: { src: stoveHearth, alt: "Wood burning stove on a slate hearth after a sweep" },
      items: [
        {
          q: "1. Inspection",
          paras: [
            "With every sweep your flue/chimney and your stove will first be inspected to make an initial assessment of the state of the fire and flue/chimney and to determine the equipment needed to sweep the chimney thoroughly and safely.",
          ],
        },
        {
          q: "2. Preparation & sweep",
          paras: [
            "The area will be covered with soot cloths and taped up, to help contain the soot as it falls from the chimney. We pride ourselves on our cleanliness and strive to ensure that all the soot and debris stays behind the cloths, from where it can then be vacuumed and removed.",
          ],
        },
        {
          q: "3. Post-sweep checks",
          paras: [
            "Following the sweep, your flue and stove will once again be checked to make sure there are no defects which could affect your safety or the effectiveness of your fire.",
            "Finally, we carry out a smoke test and ventilation check to ensure there is a good draw up the flue.",
          ],
        },
        {
          q: "4. Certification",
          paras: [
            "As a government approved contractor and fully insured business, a certificate is issued to every customer after every sweep.",
          ],
        },
      ],
    },
    photos: [
      { src: stoveCastIron, alt: "Cast iron multi-fuel stove in a fireplace" },
      { src: stoveLogStore, alt: "Wood burner with log baskets on a curved slate hearth" },
      { src: stoveBrick, alt: "Black stove set into an exposed brick fireplace" },
    ],
  },
  {
    slug: "stove-installation",
    title: "Stove installation",
    navTitle: "Stove installation",
    formLabel: "Stove installation",
    meta: {
      title: "Stove Installation service | Torbay Sweeps | Devon & Surrounds",
      description:
        "Stove Installation service in Torbay and surrounds. We pride ourselves on using only the best products and materials to give you your dream stove.",
    },
    card: {
      title: "Stove installations",
      body: "As HETAS approved installers we use only the best products and materials to give you your dream stove.",
      icon: "flame",
    },
    intro:
      "Here at Torbay Sweeps we pride ourselves on using only the best products and materials to give you your dream stove.",
    hero: { src: installWide, alt: "Newly installed wood burner with log baskets" },
    feature: {
      heading: "Why Torbay Sweeps?",
      paras: [
        "We want you to have the reassurance that we are not only providing you with the best quality, but also that you are safe in the knowledge you will have an appliance that will last and keep your home safe and warm.",
        "We will work closely with either yourself, your architect or builder to create the look you are after and give you all the options available to create this — all of which can be discussed during a free home visit.",
      ],
      image: { src: installOak, alt: "Finished stove installation beneath an oak beam with log stores" },
    },
    band: {
      tone: "cream",
      cols: [
        {
          heading: "What aftercare do we offer?",
          paras: [
            "Once we have installed your stove and before we leave, we will ensure you are confident on how to use the stove and guide you on what the best fuels are to use. We won’t just leave you to work it all out for yourself, plus we have some great local suppliers for fuels we can put you in touch with.",
            "Here at Torbay Sweeps we believe aftercare is just as important as the first phone conversation we have with you. However small or large your problem is, we are just a phone call away. Once your stove is installed and up and running, we can sweep, service and maintain your stove for many years after.",
          ],
          cta: true,
        },
        {
          heading: "What installation services do we offer?",
          paras: [
            "We offer a number of packages to suit you. Torbay Sweeps provides the following installation services:",
          ],
          checks: checks([
            "Wood & multi-fuel stoves",
            "Twin wall installation",
            "Flexi flue re-lining",
            "Hearth installation",
            "Camber installation and reconstruction",
            "Fireplace reconstruction",
            "Fireplace lintel installation",
          ]),
        },
      ],
    },
    photos: [
      { src: installBefore, alt: "Fireplace opening before a stove installation" },
      { src: installAfter, alt: "Rebuilt brick fireplace ready for a new stove" },
      { src: installTiled, alt: "Lit stove in a newly tiled fireplace" },
    ],
  },
  {
    slug: "cctv-inspections",
    title: "CCTV inspections",
    navTitle: "CCTV inspections",
    formLabel: "CCTV inspection",
    meta: {
      title: "CCTV Inspections | Torbay Sweeps | Servicing Torbay & Surrounds",
      description:
        "CCTV Inspections by Torbay Sweeps. Our CCTV chimney inspection equipment allows us to scan the chimney walls to look in depth at all faults and defects.",
    },
    card: {
      title: "CCTV inspections",
      body: "We use the Advance chimney camera inspection system for a detailed analysis of the flue and chimney system.",
      icon: "cctv",
    },
    intro:
      "Our CCTV chimney inspection equipment allows us to scan the chimney walls to look in depth at all faults and defects.",
    hero: { src: cctvMonitor, alt: "Chimney inspection camera monitor showing the inside of a flue" },
    band: {
      tone: "cream",
      cols: [
        {
          heading: "Why get a CCTV chimney inspection?",
          lead: "It can be extremely difficult to diagnose a chimney problem. In the past, you would have had to knock a hole into the chimney, work with a very messy, limited point of access and no guarantee of finding the cause.",
          paras: [
            "With Torbay Sweeps CCTV chimney surveys we use the latest technology so you can be assured of a clean and effective way of identifying the problems. The Advance chimney camera is able to record high quality footage of your chimney and identify any problems or issues, along with the appropriate solutions.",
          ],
        },
        {
          heading: "The different types of inspection",
          paras: ["At Torbay Sweeps we offer two different CCTV inspection services:"],
          checks: checks(["Root finding survey", "Full chimney survey"]),
        },
      ],
    },
    accordion: {
      heading: "Common questions",
      image: { src: cctvCamera, alt: "CCTV chimney camera unit set up beside a stove" },
      items: [
        {
          q: "What are the benefits of a CCTV chimney survey?",
          paras: ["There are a number of reasons why you should consider a CCTV chimney survey:"],
          bullets: [
            "Our cameras have 360° rotational views, giving a clearer view of your flue/chimney.",
            "Our cameras are small and compact, so no damage will be caused to your chimney.",
            "It’s easier and quicker to identify the problems with your chimney.",
            "We will leave you video footage with a detailed report of any issues.",
          ],
        },
        {
          q: "Do you need a CCTV root finding survey?",
          paras: [
            "There are a number of reasons and circumstances why a CCTV root finding survey is a good choice to make. You may want to consider a root finding survey if:",
          ],
          bullets: [
            "Your chimney/flue has a blockage that sweeping cannot remove.",
            "You have suffered a chimney fire — we can tell you whether your chimney is safe to use.",
            "You are thinking about buying a property or have recently bought one. Find out if your new chimney/flue is safe to use.",
            "You want to identify whether you should have your chimney lined.",
            "Your flue fails an integrity test.",
            "You may decide to reinstate an old flue.",
            "You need to check before and after building works have been carried out on a party wall.",
          ],
          outro: [
            "There are a number of other reasons why you may want to get a root finding survey. If you have any questions, please feel free to give us a call.",
            "On completion, we will show you the footage and images of any problems, discussing the best solutions for your circumstances.",
          ],
        },
        {
          q: "Do you need a CCTV full chimney survey?",
          paras: [
            "We also offer a full chimney CCTV survey, which is a more in-depth camera inspection of your whole chimney. The CCTV full survey report can be utilised by surveyors, estate agents or insurance companies.",
            "With this survey we will take videos and images of your chimney, write a full survey report and send it to you. Please get in touch for further details.",
          ],
        },
      ],
    },
    photos: [
      { src: pete, alt: "Pete carrying out a chimney inspection with specialist equipment" },
      { src: van, alt: "The Torbay Sweeps van" },
    ],
  },
  {
    slug: "chimney-pots-cowls-bird-guards",
    title: "Chimney pots, cowls & bird guards",
    navTitle: "Pots, cowls & bird guards",
    formLabel: "Pots, cowls & bird guards",
    meta: {
      title: "Chimney Pots, Cowls & Bird Guards | Torbay Sweeps in Devon",
      description:
        "Installation and Replacement of Chimney Pots, Cowls & Bird Guards. Get in touch with Torbay Sweeps now to get a free quote online.",
    },
    card: {
      title: "Pots, cowls & bird guards",
      body: "Using our experience we can tell you whether or not your terminal is correct and safe, and what to replace it with.",
      icon: "cowl",
    },
    intro: "Installation and replacement.",
    hero: { src: cowls, alt: "Chimney pots fitted with new cowls and bird guards overlooking Torbay" },
    band: {
      tone: "white",
      statement:
        "If you have an incorrect terminal, it is likely your appliance will malfunction and cause excessive build-up of materials, soot and carbon monoxide — potentially putting your home at risk unnecessarily. Using our experience we can tell you whether or not your terminal is correct and safe, and what to replace it with.",
      cols: [
        {
          sub: "Chimney pots",
          paras: [
            "You may find your chimney pot is cracked, worn or incorrectly fitted/sized — if so, it will need to be changed. Another common area which may need attention is the cement bedding, which may be cracked and create a leakage point for water.",
          ],
        },
        {
          sub: "Capping",
          paras: [
            "If your chimney is unused or not in operation, we would recommend installing a cap to prevent rain and bird entry. Installing a cap would also prevent your much-loved heat escaping your room.",
          ],
        },
        {
          sub: "Cowls & bird guards",
          paras: [
            "For a working chimney, if you have excessive rain ingress or a recurring problem with nesting birds, we can install bird guards or cowls to protect your chimney from unwanted water and/or living species entering your home.",
          ],
        },
      ],
    },
    photos: [
      { src: chimneyCowl, alt: "Terracotta chimney cowl fitted to a pot" },
      { src: cowls, alt: "Row of chimney pots with new cowls and bird guards" },
      { src: cowlsCloseup, alt: "Close-up of capped chimney pots" },
    ],
  },
  {
    slug: "stove-servicing",
    title: "Stove servicing",
    navTitle: "Stove servicing",
    formLabel: "Stove servicing",
    meta: {
      title: "Stove Servicing | Torbay Sweeps | Your Local Experts",
      description:
        "Expert stove servicing in Torbay, Devon, provided by seasoned chimney sweeps. Ensure your stove operates safely & efficiently with our thorough services.",
    },
    card: {
      title: "Stove servicing",
      body: "Annual servicing keeps your solid fuel appliance in tip top condition — working correctly and safely.",
      icon: "wrench",
    },
    intro:
      "The annual servicing of your solid fuel appliance is essential to help keep it in tip top condition. Although there are things you can do day-to-day, we recommend you get it inspected annually to ensure it is working correctly and kept in a good, safe condition.",
    hero: { src: servicingHearth, alt: "Serviced wood burner on a curved slate hearth" },
    band: {
      tone: "white",
      title: "Full professional stove servicing includes:",
      cols: [
        {
          checks: checks([
            "Replacement door rope seals",
            "Replacement glass seal (if required)",
            "Intense glass clean",
            "Quotation for ordering and fitting of any replacement parts that are required",
          ]),
        },
        {
          checks: checks([
            "Full interior and exterior clean down of appliance",
            "Back-to-black conditioning of stove exterior (if your stove is not black, please let us know when booking)",
            "Lubricating moving parts as required",
            "Replacement fire cement of connecting flue joints",
          ]),
        },
      ],
    },
    photos: [
      { src: servicingBrick, alt: "Stove in a brick fireplace after servicing" },
      { src: servicingLit, alt: "Lit stove in a white fireplace surround" },
      { src: stoveLogStore, alt: "Wood burner with log baskets on a slate hearth" },
    ],
  },
  {
    slug: "bird-nest-removal",
    title: "Bird nest removal",
    navTitle: "Bird nest removal",
    formLabel: "Bird nest removal",
    meta: {
      title: "Bird Nest Removal | Torbay & Surrounding Areas | Torbay Sweeps",
      description:
        "Professional bird nest removal services in Torbay, Devon, UK, offered by trusted chimney sweeps. Safely eliminate unwanted bird nests from your chimney.",
    },
    card: {
      title: "Bird nest removal",
      body: "In spring, birds look for somewhere warm and dry to nest — often the inside of a chimney. We remove nests safely.",
      icon: "bird",
    },
    intro:
      "During the spring, birds look for somewhere warm and dry to nest. Unfortunately that warm, dry spot can often be the inside of our chimneys.",
    hero: { src: bird, alt: "Large bird nest built on top of a chimney stack" },
    band: {
      tone: "white",
      cols: [
        {
          heading: "Birds nesting can lead to a number of issues, including:",
          checks: [
            { b: "Blockages", t: " — a potential fire and carbon monoxide risk" },
            { b: "Damp", t: " — nests hold moisture and prevent the flue from ‘breathing’" },
            { b: "Stench", t: " — nests are in essence ‘live’, and so can smell really foul" },
            {
              b: "Infestation",
              t: " — if fledglings die, the flue, nest and room below can become infested with maggots and bluebottles",
            },
            { b: "Disease", t: " — bird faeces carry nasty diseases such as histoplasmosis" },
          ],
        },
        {
          heading: "When can we remove the nest?",
          paras: [
            "We are conscientious people at Torbay Sweeps and we will not remove nests while birds are still nesting in them.",
            "Please feel free to contact us to see when the best time is to remove a nest from your chimney/flue.",
          ],
          cta: true,
        },
      ],
    },
    photos: [
      { src: birdFireplace, alt: "Nesting material removed from inside a fireplace" },
      { src: cowlsCloseup, alt: "Bird guards fitted to chimney pots to stop birds nesting" },
    ],
  },
  {
    slug: "biomass-commercial-sweeping",
    title: "Biomass & commercial sweeping",
    navTitle: "Biomass & commercial sweeping",
    formLabel: "Biomass & commercial sweeping",
    meta: {
      title: "Biomass & Commercial Sweeping | Torbay Sweeps | Based in Torbay",
      description:
        "Biomass & Commercial Sweeping by Torbay Sweeps. Getting your Bio-mass swept with us will ensure you, your customers, your employees and your business are safe.",
    },
    card: {
      title: "Biomass & commercial",
      body: "Sweeping for biomass boilers, hotels, pubs, restaurants and schools — keeping customers and staff safe.",
      icon: "factory",
    },
    intro: "Getting your biomass swept with us will achieve what we stand for:",
    introStrong: "Ensuring you, your customers, your employees and your business are safe.",
    hero: { src: biomassPellets, alt: "Wood pellets used as biomass boiler fuel" },
    band: {
      tone: "white",
      title: "What to expect",
      cols: [
        {
          sub: "Biomass sweeping",
          paras: [
            "Biomass systems burn wood pellets, chips or logs to provide warmth in a single room or to power central heating and hot water boilers.",
            "At Torbay Sweeps, we use the latest sweeping technology to achieve successful biomass sweeps at either commercial or domestic properties. We provide a clean and efficient service which is essential to maintain the safe and efficient working of a boiler.",
            "Whilst functioning, the combustion process causes particles (soot) to leave the combustion chamber and travel up the flue. These particles cool and stick to the internal walls of the flue system; over time a residue builds up, restricting the diameter of the flue, and loose particles fall, potentially causing blockages on a bend or in the boiler itself.",
            "Large soot deposits can damage your boiler or cause it to operate inefficiently — guidelines recommend sweeping your boiler at least once per year, or in some cases more frequently.",
          ],
        },
        {
          sub: "Commercial sweeping",
          paras: ["Working in many hotels, pubs, restaurants and schools, our services include sweeping:"],
          checks: checks(["Biomass boilers", "Stoves", "Inglenooks", "Oil boilers", "Open boilers"]),
        },
      ],
    },
    photos: [
      { src: biomassChips, alt: "A handful of wood chips used as biomass fuel" },
      { src: van, alt: "The Torbay Sweeps van, ready for commercial work" },
    ],
  },
  {
    slug: "landlord-safety-inspections-certificates",
    title: "Landlord safety inspections & certificates",
    navTitle: "Landlord safety inspections",
    formLabel: "Landlord safety inspection",
    meta: {
      title: "Landlord Safety Inspections & Certificates | Torbay Sweeps",
      description:
        "Landlords who rent out their properties need to have their appliance certificated every year to protect their property and also their tenant.",
    },
    card: {
      title: "Landlord inspections",
      body: "Annual appliance inspections and certificates for landlords, with a copy for you and your tenant.",
      icon: "clipboard",
    },
    intro: "Getting your chimney swept with us will achieve what we stand for:",
    introStrong: "Ensuring you’re protected, your tenants are safe and your business is secure.",
    hero: { src: installOak, alt: "Stove in a rental property ready for its annual safety inspection" },
    band: {
      tone: "white",
      title: "What to expect",
      cols: [
        {
          lead: "Landlords who rent out their properties need to have their appliance certificated every year to protect their property and also their tenant.",
          paras: [
            "At Torbay Sweeps we will complete a full and detailed inspection of the safety of the appliance and complete certificates, giving a copy to both the tenant and landlord.",
            "With every sweep, your flue/chimney and your stove will first be inspected to make an initial assessment of the current state and to determine the equipment needed to sweep the chimney thoroughly and safely. The area will then be covered with soot cloths and taped up, to help contain the soot as it falls from the chimney.",
          ],
        },
        {
          paras: [
            "At Torbay Sweeps we pride ourselves on our cleanliness and strive to ensure that all the soot and debris stays behind the cloths, from where it can then be vacuumed and removed.",
            "Following the sweep, your flue and stove will once again be checked to make sure there are no defects which could affect your safety or the effectiveness of your fire.",
            "Finally, we carry out a smoke test and ventilation check to ensure there is a good draw up the flue. Included in our price, we will also check your fire alarms and carbon monoxide alarm(s) are in good working order.",
          ],
        },
      ],
    },
    photos: [
      { src: inspection, alt: "Safety inspection checklist on a clipboard" },
      { src: stoveBrick, alt: "Stove in a brick fireplace after an inspection" },
    ],
  },
];

if (services.map((s) => s.slug).join() !== serviceSlugs.join()) {
  throw new Error("content/service-slugs.ts is out of sync with content/services.ts");
}

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const serviceHref = (slug: string) => `/${slug}/`;

export const formServiceOptions = [...services.map((s) => s.formLabel), "Something else"];

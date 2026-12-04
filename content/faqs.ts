import { fuelFrequency, type TableRow } from "./services";

export type Faq = { q: string; paras: string[]; rows?: TableRow[] };

export const faqs: Faq[] = [
  {
    q: "How often does my chimney need to be swept?",
    paras: [
      "If you have an open fire, wood burning or multi-fuel stove, Aga/Rayburn or an inglenook fire, they all need regular sweeping. The frequency of sweeping depends on the fuel used:",
    ],
    rows: fuelFrequency,
  },
  {
    q: "How do I minimise the risk of damage from chimney fires?",
    paras: [
      "The latest statistics show that there are over 5,000 chimney fires a year in England, but most of these are preventable.",
      "To keep you and your home safe from fire you should make sure you have your chimney swept regularly. A working fire alarm should be the last line of defence — a regular visit by a chimney sweep should be your first.",
    ],
  },
  {
    q: "What should I do about blocked flues?",
    paras: [
      "There are many things that can block a chimney, such as birds’ nests, bees’ nests, plants, a blocked cowl or even a large amount of soot. When they get blocked, the chances are that fumes will come back into your home and potentially poison you with carbon monoxide. Don’t leave it to chance — get your chimney swept and smoke tested to make sure it is all clear.",
    ],
  },
  {
    q: "What causes soot falls? How do I prevent them?",
    paras: [
      "Over time, the by-products of burning wood and coal (soot/smoke) go up the chimney and cling to the inside of it. If left unswept, the soot will continue to gather within the chimney until it falls, usually due to a draught coming down the chimney. The results can be devastating, sometimes requiring complete redecoration of the room the appliance is in.",
    ],
  },
  {
    q: "What precautions should I take when using appliances?",
    paras: [
      "Just remember when using your appliance you are effectively trying to control a fire inside your house — that’s why it is vitally important that you maintain your appliance properly.",
      "There are things you can do to make sure you are safe, such as using your appliance as per the manufacturer’s instructions, burning the right fuels at the right temperatures and having a functioning carbon monoxide alarm.",
      "Beyond this we offer appliance servicing, where we can replace cracked glass, re-rope stove doors and seal any perished fire cement.",
    ],
  },
  {
    q: "Do you provide certificates?",
    paras: [
      "As part of our service we provide a certificate on completion of sweeping from The National Association of Chimney Sweeps, to show that sweeping has been conducted in line with the APICS code of practice and according to the training that has been provided to us.",
      "An increasing number of insurance companies are requesting that chimney sweeping is conducted by a member of one of the associations.",
    ],
  },
];

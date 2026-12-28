export interface RecordStatItem {
    id: string;
    value: string;
    caption: string;
  }
  
  export const recordHeader = {
    eyebrow: "THE RECORD",
    titleLine1: "Shipping to",
    titleLine2: "production since",
    titleLine3: "2019.",
    summary:
      "Payments, regulated healthcare, retail at scale, agentic delivery. Every system on the Work page was built, run or measured by us. Client names are withheld until the call; the numbers are not.",
    ctaLabel: "SEE THE RECORD",
    ctaHref: "#work",
  };
  
  export const recordStats: RecordStatItem[] = [
    {
      id: "payments",
      value: "150+",
      caption:
        "merchants and 100K+ transactions, four months after an embedded payments platform launched",
    },
    {
      id: "loyalty",
      value: "5×",
      caption:
        "repeat transactions from a loyalty engine built for enterprise retail",
    },
    {
      id: "vision",
      value: "98%",
      caption:
        "detection accuracy from a computer-vision product working on field photographs",
    },
    {
      id: "healthcare",
      value: "60%",
      caption:
        "less analysis time on preclinical data harmonised across global labs",
    },
  ];
  
  export const recordFooterMeta: string[] = [
    "PELBRIX TECHNOLOGIES LLC · WYOMING, USA",
    "DELIVERY CENTRE: LAHORE, PAKISTAN",
    "IN PRODUCTION SINCE 2019",
    "BUILT FOR TEAMS IN THE UK, US AND EU",
  ];
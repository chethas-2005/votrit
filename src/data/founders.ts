export interface FounderProfile {
  id: string;
  name: string;
  designation: string;
  bio: string;
  linkedin?: string;
}

export const FOUNDERS: FounderProfile[] = [
  {
    id: "chethas-rajil",
    name: "Chethas Rajil",
    designation: "Co-Founder",
    bio: "Focused on building VOTRIT's smart retail franchise model and expanding automated vending infrastructure across India.",
  },
  {
    id: "devank-s-vinod",
    name: "Devang S Vinod",
    designation: "Co-Founder",
    bio: "Driving operations, machine procurement coordination, and scalable deployment frameworks for VOTRIT franchise owners.",
  },
  {
    id: "sharon-ck",
    name: "Sharon CK",
    designation: "Co-Founder",
    bio: "Leading technology strategy, digital retail experiences, and brand growth across the VOTRIT network.",
  },
];

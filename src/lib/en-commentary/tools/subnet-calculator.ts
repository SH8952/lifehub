import type { Commentary } from "@/lib/ko-commentary/types";

const c: Commentary = {
  sections: [
    {
      kind: "concept",
      title: "CIDR notation and how a subnet is calculated",
      forceTitle: true,
      paras: [
        "In 192.168.1.0/24, the number after the slash says how many of the 32 bits in an IPv4 address identify the network. With /24, the first 24 bits are the network part and the remaining 8 bits are for hosts, which gives the subnet mask 255.255.255.0. The calculator applies a bitwise AND of the address and the mask to find the network address, then sets every host bit to 1 to find the broadcast address.",
        "The total number of addresses is 2 raised to the power of (32 minus the prefix length). The first address is the network address and the last is the broadcast address, so the usable host count is normally two fewer. The IP you enter does not have to be the network address itself. Any address inside the range produces the same result.",
      ],
    },
    {
      kind: "example",
      title: "Worked examples",
      forceTitle: true,
      rows: [
        ["192.168.1.0/24", "Mask 255.255.255.0 · hosts .1 to .254 · broadcast .255 · 254 usable"],
        ["10.0.0.0/22", "Mask 255.255.252.0 · broadcast 10.0.3.255 · 1,024 total · 1,022 usable"],
        ["172.16.5.130/26", "Mask 255.255.255.192 · network 172.16.5.128 · broadcast 172.16.5.191 · 62 usable"],
        ["192.168.0.0/16", "Mask 255.255.0.0 · broadcast 192.168.255.255 · 65,536 total"],
        ["/32", "One address in total, shown as one usable host"],
      ],
      note: "With /26 each block holds 64 addresses, so 172.16.5.130 falls into the 128 to 191 block, and that block becomes the network.",
    },
    {
      kind: "caution",
      title: "Special cases and limits",
      forceTitle: true,
      items: [
        {
          t: "/31 and /32 follow different rules.",
          d: "Under RFC 3021, a /31 is meant for point-to-point links and both addresses can be used as hosts, so the tool reports 2 usable hosts. A /32 identifies a single host and is reported as 1. The usual rule of subtracting two for the network and broadcast addresses applies to /30 and larger blocks.",
        },
        {
          t: "IPv4 only.",
          d: "The tool accepts four dot-separated numbers from 0 to 255. IPv6 addresses are not supported.",
        },
        {
          t: "Cloud networks may reserve more addresses.",
          d: "Some cloud platforms hold back a few addresses in every subnet for their own use, so the number you can actually assign may be lower than the figure shown. Check your provider's documentation.",
        },
      ],
    },
    {
      kind: "usecase",
      title: "Where it comes in handy",
      forceTitle: true,
      items: [
        { d: "Planning an office, home-lab or virtual network and checking how many devices fit in one block before you commit to a prefix length." },
        { d: "Studying for networking exams and verifying the masks and ranges you worked out by hand." },
        { d: "Finding the first and last addresses of a CIDR range for firewall rules, routing tables or access lists." },
      ],
    },
  ],
  sources: [
    {
      label: "RFC 4632 — Classless Inter-domain Routing (CIDR)",
      url: "https://www.rfc-editor.org/rfc/rfc4632",
      note: "The standard that describes CIDR address assignment and aggregation",
    },
    {
      label: "RFC 3021 — Using 31-Bit Prefixes on IPv4 Point-to-Point Links",
      url: "https://www.rfc-editor.org/rfc/rfc3021",
      note: "The standard that allows /31 prefixes on point-to-point links",
    },
  ],
};

export default c;

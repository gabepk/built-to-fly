export type FlightType = "Flight" | "Glide";

export type GbifFilter = {
  taxonKey?: number;
  /** Used for groups GBIF's backbone does not index by key. */
  q?: string;
};

export type FlyingGroup = {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  category: "Insects" | "Birds" | "Mammals" | "Reptiles" | "Amphibians" | "Fish" | "Cephalopods" | "Arachnids";
  flightType: FlightType;
  status: "Living" | "Extinct";
  description: string;
  origin: string;
  propulsion: string;
  wings: string;
  wingAnatomyNotes: string;
  taxonomy: string;
  examples: string[];
  gbif: GbifFilter;
  color: string;
  softColor: string;
  icon: "bug" | "butterfly" | "bird" | "bat" | "squirrel" | "fish" | "frog" | "lizard" | "squid" | "spider" | "pterosaur";
};

export const FLYING_GROUPS: FlyingGroup[] = [
  {
    id: "aves",
    name: "Birds",
    shortName: "Birds",
    tagline: "Feathers, in every shape the sky allows.",
    category: "Birds",
    flightType: "Flight",
    status: "Living",
    description:
      "Birds are the most diverse living flyers. Their forelimbs are wings covered in asymmetric flight feathers, moved by powerful breast muscles. From hummingbirds hovering in place to condors riding thermals, birds have turned one basic structure into dozens of flight styles.",
    origin:
      "Birds are living dinosaurs. Feathers evolved before flight; the asymmetric flight feather and a folded, half-moon wrist are the key innovations of the avian wing.",
    propulsion:
      "Powered flapping, with gliding and soaring used by many species. Hummingbirds hover with a figure-of-eight stroke, while swifts and seabirds glide on long, narrow wings.",
    wings:
      "Feathered forelimbs with asymmetric flight feathers anchored to the hand and arm. Wing shape tracks habitat and lifestyle: short and rounded in forests, long and slender over the open sea.",
    wingAnatomyNotes: "Asymmetric flight feathers, folded wrist, powerful breast muscles",
    taxonomy: "Chordata › Aves",
    examples: ["Common kingfisher", "Eurasian blackbird", "Common buzzard", "Barn swallow"],
    gbif: { taxonKey: 212 },
    color: "#0284c7",
    softColor: "#e0f2fe",
    icon: "bird",
  },
  {
    id: "lepidoptera",
    name: "Butterflies & moths",
    shortName: "Butterflies",
    tagline: "Wings built from a million tiny scales.",
    category: "Insects",
    flightType: "Flight",
    status: "Living",
    description:
      "Butterflies and moths fly on wings covered in tiny overlapping scales. The scales give them colour, insulation and aerodynamic texture; large-winged species can also glide, and some migrate thousands of kilometres.",
    origin:
      "Scale-covered wings evolved within the Lepidoptera. Butterflies are a day-flying branch that arose from within the moths.",
    propulsion:
      "Powered flapping, often with a clap-and-fling motion. Large species glide between beats, using their broad wings like an insect condor.",
    wings:
      "Two pairs of membranous wings densely covered in scales. The forewings and hindwings move together, driven by muscles in the thorax.",
    wingAnatomyNotes: "Overlapping scales, forewing and hindwing coupling, coiled proboscis",
    taxonomy: "Arthropoda › Insecta › Lepidoptera",
    examples: ["Peacock butterfly", "Silver-washed fritillary", "Hummingbird hawkmoth", "Common blue"],
    gbif: { taxonKey: 797 },
    color: "#7c3aed",
    softColor: "#ede9fe",
    icon: "butterfly",
  },
  {
    id: "coleoptera",
    name: "Beetles",
    shortName: "Beetles",
    tagline: "Armoured forewings, hidden flight wings.",
    category: "Insects",
    flightType: "Flight",
    status: "Living",
    description:
      "Beetles are the most species-rich animal group on Earth, and most of them fly. Their front wings have hardened into protective cases called elytra, which lift out of the way to reveal the membranous flight wings beneath.",
    origin:
      "Hardened forewings were a key innovation of the Coleoptera, protecting the body and helping beetles exploit new habitats from the Permian onwards.",
    propulsion:
      "Powered flapping of the hindwings, with the elytra held open as stabilisers. Some heavy-bodied beetles need a running start.",
    wings:
      "Hard elytra cover folded, membranous hindwings. The hindwings snap open for flight and fold away with a complex spring mechanism.",
    wingAnatomyNotes: "Protective elytra, folded hindwings, folding hinge and veins",
    taxonomy: "Arthropoda › Insecta › Coleoptera",
    examples: ["Seven-spot ladybird", "Stag beetle", "May bug", "Violet ground beetle"],
    gbif: { taxonKey: 1470 },
    color: "#b45309",
    softColor: "#fef3c7",
    icon: "bug",
  },
  {
    id: "diptera",
    name: "True flies",
    shortName: "Flies",
    tagline: "One pair of wings, two gyroscopes.",
    category: "Insects",
    flightType: "Flight",
    status: "Living",
    description:
      "Flies fly on a single pair of wings. The hindwings have shrunk into club-like halteres, gyroscopic organs that sense rotation and give flies their uncanny agility. Mosquitoes, hoverflies and houseflies all share this trick.",
    origin:
      "The haltere is a modified hindwing. The Diptera diversified alongside flowering plants and now includes some of the most manoeuvrable insects alive.",
    propulsion:
      "Powered flapping of the forewings. The halteres vibrate in antiphase and feed back on body rotation, enabling fast turns and hovering.",
    wings:
      "One pair of membranous forewings; the hindwings are reduced to small, knobbed halteres.",
    wingAnatomyNotes: "Membranous forewing, haltere, indirect flight muscles",
    taxonomy: "Arthropoda › Insecta › Diptera",
    examples: ["Hoverfly", "House fly", "Mosquito", "Crane fly"],
    gbif: { taxonKey: 811 },
    color: "#0f766e",
    softColor: "#ccfbf1",
    icon: "bug",
  },
  {
    id: "araneae",
    name: "Ballooning spiders",
    shortName: "Spiders",
    tagline: "No wings, just silk and static.",
    category: "Arachnids",
    flightType: "Glide",
    status: "Living",
    description:
      "Most spiders are tied to the ground, but many small species can take to the air. They release gossamer threads that catch rising air — and the Earth's electric field — carrying them kilometres from home. It is less flight than a controlled drift, and one of the oldest aerial dispersal strategies on land.",
    origin:
      "Ballooning is a dispersal behaviour rather than a wing-driven innovation. It appears across several spider families, including sheet-weavers and crab spiders.",
    propulsion:
      "Ballooning, also called kiting: silk threads are spun into the breeze and electrostatic forces help lift the spider clear of the ground. Direction is mostly at the mercy of the wind.",
    wings:
      "No wings at all. The silk itself is the airfoil and drag line — a bundle of threads that increases surface area and catches the wind.",
    wingAnatomyNotes: "Gossamer silk threads, spinnerets, electrostatic charge",
    taxonomy: "Arthropoda › Arachnida › Araneae",
    examples: ["Linyphiidae sheet-weavers", "Crab spiders", "Garden orb-weavers"],
    gbif: { taxonKey: 1496 },
    color: "#047857",
    softColor: "#d1fae5",
    icon: "spider",
  },
  {
    id: "odonata",
    name: "Dragonflies & damselflies",
    shortName: "Dragonflies",
    tagline: "Four wings, each flying its own way.",
    category: "Insects",
    flightType: "Flight",
    status: "Living",
    description:
      "Dragonflies and damselflies are among the oldest flying insects, and among the most accomplished. Their four wings beat independently, letting them hover, reverse and intercept prey in mid-air with extraordinary precision.",
    origin:
      "Insects were the first animals to fly, around 330 million years ago. Odonata belong to the Palaeoptera, an ancient lineage that cannot fold its wings flat over the body.",
    propulsion:
      "Direct, powered flapping. Each of the four wings has its own muscles, allowing independent control of stroke amplitude and angle.",
    wings:
      "Two pairs of long, veined membranous wings held outstretched at rest. The wings cannot fold back over the body.",
    wingAnatomyNotes: "Independent wing muscles, dense venation, non-folding wings",
    taxonomy: "Arthropoda › Insecta › Odonata",
    examples: ["Emperor dragonfly", "Blue damselfly", "Four-spotted chaser", "Banded demoiselle"],
    gbif: { taxonKey: 789 },
    color: "#0e7490",
    softColor: "#cffafe",
    icon: "bug",
  },
  {
    id: "chiroptera",
    name: "Bats",
    shortName: "Bats",
    tagline: "The only mammals that truly fly.",
    category: "Mammals",
    flightType: "Flight",
    status: "Living",
    description:
      "Bats are the only mammals capable of true flight. Their wings are hands: four elongated fingers support a membrane that stretches to the body and legs, while the thumb stays free as a climbing hook.",
    origin:
      "Bats appear abruptly in the fossil record, already flighted, around 50 million years ago. Flight and echolocation probably evolved together in the ancestor of living bats.",
    propulsion:
      "Powered flapping. The membrane is muscular and the fingers can bend, giving bats exceptional manoeuvrability — better than most birds in tight spaces.",
    wings:
      "A hand-wing: elongated fingers joined by a membrane, with a propatagium at the shoulder and a tail membrane supported by a calcar bone.",
    wingAnatomyNotes: "Elongated fingers, muscular membrane, calcar, free thumb",
    taxonomy: "Chordata › Mammalia › Chiroptera",
    examples: ["Common pipistrelle", "Brown long-eared bat", "Daubenton's bat", "Greater horseshoe bat"],
    gbif: { taxonKey: 734 },
    color: "#4f46e5",
    softColor: "#e0e7ff",
    icon: "bat",
  },
  {
    id: "pterosauria",
    name: "Pterosaurs",
    shortName: "Pterosaurs",
    tagline: "A wing hung on one enormous finger.",
    category: "Reptiles",
    flightType: "Flight",
    status: "Extinct",
    description:
      "Pterosaurs were the first vertebrates to fly, taking to the air more than 220 million years ago. Their wing was a leathery membrane stretched along an enormously elongated fourth finger — a design unlike anything alive today.",
    origin:
      "Pterosaurs were archosaurs close to the dinosaur line, possibly descending from small, tree-living lagerpetid relatives. They were already fully flighted in the oldest fossils.",
    propulsion:
      "Powered flapping. Large azhdarchids may have combined flapping with soaring and stork-like ground foraging.",
    wings:
      "A membrane stretched from the fourth finger to the body, stiffened by actinofibrils, with a pteroid bone supporting the forward propatagium.",
    wingAnatomyNotes: "Elongated fourth finger, actinofibrils, pteroid bone, propatagium",
    taxonomy: "Chordata › Reptilia › Pterosauria",
    examples: ["Eudimorphodon", "Pterodactylus", "Quetzalcoatlus"],
    gbif: { q: "Pterosauria" },
    color: "#c2410c",
    softColor: "#ffedd5",
    icon: "pterosaur",
  },
  {
    id: "exocoetidae",
    name: "Flying fish",
    shortName: "Flying fish",
    tagline: "Fins that become wings above the waves.",
    category: "Fish",
    flightType: "Glide",
    status: "Living",
    description:
      "Flying fish escape predators by launching from the surface and gliding on wing-like pectoral fins. Some species can stay airborne for hundreds of metres, and a few use the lower tail lobe to taxi back into the air for a second glide.",
    origin:
      "An escape strategy that evolved in the open ocean. Enlarged pectoral fins became airfoils, while the tail still supplies thrust at the water's surface.",
    propulsion:
      "A powerful tail-driven leap from the water, followed by passive gliding. The tail may dip back in to boost another glide.",
    wings:
      "Enlarged pectoral fins form the main wings. In some species enlarged pelvic fins form a smaller rear wing pair.",
    wingAnatomyNotes: "Enlarged pectoral fins, pelvic fins, asymmetric tail lobe",
    taxonomy: "Chordata › Actinopterygii › Beloniformes › Exocoetidae",
    examples: ["Exocoetus", "Cypselurus", "Cheilopogon"],
    gbif: { taxonKey: 2968 },
    color: "#0369a1",
    softColor: "#e0f2fe",
    icon: "fish",
  },
  {
    id: "pteromyini",
    name: "Flying squirrels",
    shortName: "Flying squirrels",
    tagline: "A parachute from wrist to ankle.",
    category: "Mammals",
    flightType: "Glide",
    status: "Living",
    description:
      "True flying squirrels do not fly — they glide. A furry membrane from wrist to ankle opens into a parachute, and a small wrist bone helps hold its leading edge taut. Some species can cover more than 100 metres between trees.",
    origin:
      "One of four independent origins of hand-to-foot gliding membranes among mammals, all in tree-dwelling lineages.",
    propulsion:
      "Leaping and gliding. The tail acts as a rudder and brake, and the membrane can be adjusted in flight.",
    wings:
      "A patagium stretched between the forelimbs and hindlimbs, supported at the wrist by a styliform bone.",
    wingAnatomyNotes: "Patagium, styliform wrist bone, rudder tail",
    taxonomy: "Chordata › Mammalia › Rodentia › Sciuridae › Pteromyini",
    examples: ["Siberian flying squirrel", "Southern flying squirrel", "Japanese giant flying squirrel"],
    gbif: { q: "Pteromyini" },
    color: "#115e59",
    softColor: "#ccfbf1",
    icon: "squirrel",
  },
  {
    id: "petaurus",
    name: "Sugar gliders",
    shortName: "Sugar gliders",
    tagline: "A marsupial answer to the same problem.",
    category: "Mammals",
    flightType: "Glide",
    status: "Living",
    description:
      "Sugar gliders are small marsupials from Australia and New Guinea. They glide between trees on a membrane that runs from the fifth finger to the hind foot, using their tail as a rudder and their large eyes to judge the next landing.",
    origin:
      "A separate marsupial origin of the same hand-to-foot gliding solution, shared with other petaurids.",
    propulsion: "Jumping and unpowered gliding from tree to tree.",
    wings: "A patagium from the forelimbs to the hindlimbs, with the tail steering.",
    wingAnatomyNotes: "Patagium, fifth-finger attachment, rudder tail",
    taxonomy: "Chordata › Mammalia › Diprotodontia › Petauridae › Petaurus",
    examples: ["Sugar glider", "Squirrel glider", "Mahogany glider"],
    gbif: { taxonKey: 8302764 },
    color: "#0f766e",
    softColor: "#ccfbf1",
    icon: "squirrel",
  },
  {
    id: "draco",
    name: "Gliding lizards",
    shortName: "Draco lizards",
    tagline: "Wings made from elongated ribs.",
    category: "Reptiles",
    flightType: "Glide",
    status: "Living",
    description:
      "Draco lizards live in Southeast Asian forests and glide on wings built from their own ribs. Long, elongated ribs fan out a skin membrane on each side of the body, turning a fall into a controlled glide of up to 60 metres.",
    origin:
      "Rib-supported gliding evolved in tree-dwelling agamid lizards — a living example of a body plan also seen in Triassic fossils.",
    propulsion:
      "Jumping from a trunk, followed by unpowered gliding with steering via the tail and membrane.",
    wings:
      "Patagial membranes stretched over elongated dorsal ribs. The wings fold away when the lizard is climbing.",
    wingAnatomyNotes: "Elongated dorsal ribs, patagial membrane, steering tail",
    taxonomy: "Chordata › Reptilia › Squamata › Agamidae › Draco",
    examples: ["Draco volans", "Draco sumatranus", "Draco blanfordii"],
    gbif: { taxonKey: 2466605 },
    color: "#15803d",
    softColor: "#dcfce7",
    icon: "lizard",
  },
  {
    id: "agalychnis",
    name: "Gliding tree frog",
    shortName: "Gliding frog",
    tagline: "A parachute made of hands and feet.",
    category: "Amphibians",
    flightType: "Glide",
    status: "Living",
    description:
      "Agalychnis spurrelli — the gliding leaf frog — lives in the rainforest canopy of Central and South America. When it leaps, its huge webbed hands and feet spread like parachutes, slowing the fall and letting it steer between trees.",
    origin:
      "An arboreal amphibian adaptation: large toe discs for climbing and extensive webbing for controlled descent.",
    propulsion: "Jumping from the canopy, then gliding and parachuting without powered flapping.",
    wings:
      "Webbed hands and feet with adhesive toe discs act as parachutes and steering surfaces.",
    wingAnatomyNotes: "Webbed hands and feet, adhesive toe discs",
    taxonomy: "Chordata › Amphibia › Anura › Phyllomedusidae",
    examples: ["Agalychnis spurrelli"],
    gbif: { taxonKey: 2428192 },
    color: "#15803d",
    softColor: "#dcfce7",
    icon: "frog",
  },
  {
    id: "ephemeroptera",
    name: "Mayflies",
    shortName: "Mayflies",
    tagline: "An adult life measured in hours.",
    category: "Insects",
    flightType: "Flight",
    status: "Living",
    description:
      "Mayflies spend most of their lives as aquatic nymphs, then emerge for a brief winged adulthood measured in hours or days. Their delicate wings are held upright at rest and cannot fold back over the body.",
    origin:
      "An ancient Palaeoptera lineage, sister to the dragonflies. Winged mayflies appear in the fossil record by the Carboniferous.",
    propulsion:
      "Powered flapping, often in a slow, buoyant flight. Some species swarm in huge columns above rivers at dusk.",
    wings:
      "Two large, triangular, membranous forewings held vertically; hindwings are reduced or absent.",
    wingAnatomyNotes: "Vertical membranous forewings, reduced hindwings, non-folding",
    taxonomy: "Arthropoda › Insecta › Ephemeroptera",
    examples: ["Common mayfly", "Blue-winged olive", "Green drake"],
    gbif: { taxonKey: 1225 },
    color: "#2563eb",
    softColor: "#dbeafe",
    icon: "bug",
  },
  {
    id: "blattodea",
    name: "Cockroaches & termites",
    shortName: "Cockroaches",
    tagline: "Leathery covers for hidden wings.",
    category: "Insects",
    flightType: "Flight",
    status: "Living",
    description:
      "Cockroaches and termites share a leathery first pair of wings called tegmina. In cockroaches these protect the delicate flight wings beneath; in most termites, only the reproductive castes ever grow wings.",
    origin:
      "An ancient winged lineage. Termites evolved from wood-eating cockroach ancestors and later lost wings in their worker castes.",
    propulsion:
      "Powered flapping. Many cockroaches are fast, clumsy fliers that use their wings mainly for short escapes.",
    wings:
      "Leathery tegmina cover the membranous hindwings, which fold fan-like beneath them.",
    wingAnatomyNotes: "Leathery tegmina, fan-folded hindwings",
    taxonomy: "Arthropoda › Insecta › Blattodea",
    examples: ["German cockroach", "Common wood cockroach", "Drywood termite"],
    gbif: { taxonKey: 800 },
    color: "#92400e",
    softColor: "#fef3c7",
    icon: "bug",
  },
  {
    id: "strepsiptera",
    name: "Twisted-wing parasites",
    shortName: "Twisted-wing parasites",
    tagline: "Halteres, but the other way around.",
    category: "Insects",
    flightType: "Flight",
    status: "Living",
    description:
      "Twisted-wing parasites are tiny, bizarre insects that parasitise other insects. Only adult males fly; their hindwings do the work while the forewings are reduced to twisted, club-like halteres — the mirror image of flies.",
    origin:
      "An independent evolution of halteres, using the forewings rather than the hindwings as gyroscopic organs.",
    propulsion:
      "Powered flapping of the hindwings. Short, wandering flights in search of mates.",
    wings:
      "Membranous hindwings; the forewings are reduced to twisted halteres.",
    wingAnatomyNotes: "Hindwing flight pair, twisted forewing halteres",
    taxonomy: "Arthropoda › Insecta › Strepsiptera",
    examples: ["Stylops", "Elenchus", "Mengenilla"],
    gbif: { taxonKey: 1227 },
    color: "#e11d48",
    softColor: "#ffe4e6",
    icon: "bug",
  },
  {
    id: "ommastrephidae",
    name: "Flying squid",
    shortName: "Flying squid",
    tagline: "Jet propulsion, then wings of fin and arm.",
    category: "Cephalopods",
    flightType: "Glide",
    status: "Living",
    description:
      "A few oceanic squid can leave the water entirely. They shoot themselves into the air with jet propulsion, spread their fins and arms like wings, and glide for tens of metres — one of the only invertebrates besides insects that may truly fly.",
    origin:
      "An escape behaviour in the open ocean. No fossil record preserves the transition.",
    propulsion:
      "Jet propulsion from the siphon at take-off, followed by gliding. The fins and arms provide lift.",
    wings:
      "Lateral fins form the main gliding surfaces; the spread arms add lift and stability.",
    wingAnatomyNotes: "Lateral fins, spread arms, siphon jet",
    taxonomy: "Mollusca › Cephalopoda › Oegopsida › Ommastrephidae",
    examples: ["Ommastrephes bartramii", "Todarodes pacificus"],
    gbif: { taxonKey: 6820 },
    color: "#6366f1",
    softColor: "#e0e7ff",
    icon: "squid",
  },
  {
    id: "archaeopteryx",
    name: "Archaeopteryx",
    shortName: "Archaeopteryx",
    tagline: "The oldest known bird, still partly a dinosaur.",
    category: "Birds",
    flightType: "Flight",
    status: "Extinct",
    description:
      "Archaeopteryx is the oldest known flying bird, from the Late Jurassic of Germany about 150 million years ago. It had feathered wings, a long bony tail and claws on its hands — a creature perched between dinosaurs and modern birds.",
    origin:
      "A maniraptoran theropod dinosaur. Its mix of bird and dinosaur features helped establish the link between the two.",
    propulsion:
      "Probably weak, flapping flight. Its shoulder anatomy limited the stroke, and it may have glided between trees.",
    wings:
      "Feathered forelimbs with asymmetric flight feathers, plus a long feathered tail.",
    wingAnatomyNotes: "Asymmetric flight feathers, clawed hands, long bony tail",
    taxonomy: "Chordata › Reptilia › Archaeopteryx",
    examples: ["Archaeopteryx lithographica"],
    gbif: { q: "Archaeopteryx" },
    color: "#9a3412",
    softColor: "#ffedd5",
    icon: "bird",
  },
];

export const groupById = (id: string) => FLYING_GROUPS.find((group) => group.id === id);

export const filterForGroup = (group: FlyingGroup) => ({
  country: "",
  ...(group.gbif.taxonKey ? { taxonKey: group.gbif.taxonKey } : {}),
  ...(group.gbif.q ? { q: group.gbif.q } : {}),
});

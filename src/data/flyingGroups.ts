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
  icon: "bug" | "butterfly" | "bird" | "bat" | "squirrel" | "fish" | "frog" | "lizard" | "squid" | "spider" | "pterosaur" | "bee" | "dragonfly";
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
      "Birds are vertebrate animals constituting the class Aves, characterised by feathers, toothless beaked jaws, the laying of hard-shelled eggs, a high metabolic rate, a four-chambered heart, and a strong yet lightweight skeleton.",
    origin:
      "Birds are the only still existing members of Dinosauria, and are a type of paravian theropodf. Their Feathers evolved before flight, probably for camouflage and displaying purposes.",
    propulsion:
      "Powered flapping, with gliding and soaring used by many species.",
    wings:
      "Feathered forelimbs with asymmetric feathers anchored to the hand and arm. The wing shape tracks habitat and lifestyle: short and rounded in forests, long and slender over the open sea.",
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
    name: "Butterflies & Moths",
    shortName: "Butterflies",
    tagline: "Wings built from a million tiny scales.",
    category: "Insects",
    flightType: "Flight",
    status: "Living",
    description:
      "Lepidoptera order of winged insects which include butterflies and moths. have several distinctive features, especially colored scales that cover their bodies, large triangular wings, and a proboscis for drinking nectar.  Mating and egg-laying are normally near or on host plants for the larvae. Butterflies and moths undergo complete metamorphosis. The larva is called a caterpillar",
    origin:
      "Lepidopterans first appeared in the fossil record at the Triassic-Jurassic boundary. They have coevolved with flowering plants since the angiosperm boom in the Cretaceous.",
    propulsion:
      "Powered flapping, often with a clap-and-fling motion.",
    wings:
      "Two pairs of membranous wings densely covered in scales. The forewings and hindwings move together, driven by muscles in the thorax. The scales give them colour, insulation and aerodynamic texture. Large-winged species can also glide, and some migrate thousands of kilometres.",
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
      "Beetles are insects that form the order Coleoptera. Their front pair of wings are hardened into wing-cases, elytra, distinguishing them from most other insects. They are found in almost every habitat except the sea and the polar regions, they interact with their ecosystems in several ways: beetles often feed on plants and fungi, break down animal and plant debris, and eat other invertebrates. Some species are serious agricultural pests",
    origin:
      "Hardened forewings were a key innovation of the Coleoptera, protecting the hindwing and the body, helping beetles exploit new habitats",
    propulsion:
      "Powered flapping of the hindwings, with the elytra held open as stabilisers",
    wings:
      "A hard forewing, called elytra, is a cover for the membranous hindwing. The hindwings snap open for flight and fold with a complex spring mechanism.",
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
      "Flies are the insets that form the order Diptera, named for the single pair of wings. Diptera is one of the major insect orders and of considerable ecological and human importance. Flies are major pollinators, second only to bees and their Hymenopteran relatives",
    origin:
      "The haltere is a modified hindwing. The Diptera diversified alongside flowering plants and now includes some of the most manoeuvrable insects alive.",
    propulsion:
      "Powered flapping of the forewings. The halteres vibrate in antiphase and feedback on body rotation, enabling fast turns and balance.",
    wings:
      "One pair of membranous forewings. The hindwings have evolved into halteres, organs that sense rotation, giving flies precise control of their flight",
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
      "Spiders (order Araneae) are air-breathing arthropods that have eight limbs. Many  species can take to the air and steer the direction of their arrival. Unlike insects, spiders do not have antennae. In all except the most primitive group, the Mesothelae, spiders have the most centralized nervous systems of all arthropods.",
    origin:
      "Ballooning is a dispersal behaviour, carrying them kilometres from home, when the environment is lacking food or safety. Ballooning first appeared in the Cretaceous era",
    propulsion:
      "Silk threads are spun into the air and electrostatic forces help lift the spider clear of the ground. Some species can steer their direction, but most stay at the mercy of the wind.",
    wings:
      "No wings",
    wingAnatomyNotes: "Gossamer silk threads, spinnerets, electrostatic charge",
    taxonomy: "Arthropoda › Arachnida › Araneae",
    examples: ["Linyphiidae sheet-weavers", "Crab spiders", "Garden orb-weavers"],
    gbif: { taxonKey: 1496 },
    color: "#047857",
    softColor: "#d1fae5",
    icon: "spider",
  },
  {
    id: "Palaeoptera",
    name: "Dragonflies & Mayflies",
    shortName: "Dragonflies",
    tagline: "Four wings, each flying its own way.",
    category: "Insects",
    flightType: "Flight",
    status: "Living",
    description:
      "The name Palaeoptera ((palaiós 'old') + pterón 'wing')) has been traditionally applied to those ancestral groups of winged insects (most of them extinct) that lack the ability to fold the wings. Folding was a later innovation that protected the wings and allowed specialisation. Current living palaeopteran lineages are Ephemeroptera (mayflies) and Odonata (dragonflies and damselflies).",
    origin:
      "Palaeoptera are generally considered as the most primitive of the winged insects",
    propulsion:
      "Direct, powered flapping. Each of the four wings has its own muscles, allowing independent control of stroke amplitude and angle.",
    wings:
      "Two pairs of long, veined membranous wings held outstretched at rest. The wings cannot fold back over the body.",
    wingAnatomyNotes: "Independent wing muscles, dense venation, non-folding wings",
    taxonomy: "Arthropoda › Insecta › Palaeoptera",
    examples: ["Emperor dragonfly", "Blue damselfly", "Four-spotted chaser", "Banded demoiselle"],
    gbif: { taxonKey: 789 },
    color: "#b45309",
    softColor: "#fef3c7",
    icon: "dragonfly",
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
      "Bats are the only mammals capable of true flight. Bats consume insect pests, reducing the need for pesticides and other insect management measures. Due to their physiology, bats are one type of animal that acts as a natural reservoir of many pathogens, such as rabies, and since they are highly mobile, social, and long-lived, they can readily spread disease among themselves ad other.",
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
      "Pterosaurs were the first vertebrates to fly, more than 220 million years ago. They Pterosaurs began small and lightweighted but later got bigger, possibly because small niches were taken over by birds. They went extinct at the end of the Cretaceous. Most fossils were located in Brazil and Asia.",
    origin:
      "Pterosaurs were close to the dinosaur line, possibly descending from lagerpetid, a small, tree-living, jumping dinosaurs. They were already fully flighted in the oldest fossils, but the intermediate species probably only glided.",
    propulsion:
      "Powered flapping.",
    wings:
      "A skin membrane stretched between the body and the fourth finger - which became as thick as the arm bones.",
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
      "The Exocoetidae are a family nown colloquially as flying fish due to their ability to launch themselves to the air and glide. Some species can stay airborne for hundreds of metres, and a few use the lower tail lobe to taxi back into the air for a second glide.",
    origin:
      "This gliding mechanism has evolved probably to escape from underwater predators. Pectoral fins became airfoils, while the tail still supplies thrust at the water's surface.",
    propulsion:
      "A powerful leap from the water, followed by passive gliding. He does not count it as flight because the tail touches the water and there's no self propulsion",
    wings:
      "Enlarged pectoral fins form the main wings. In some species, enlarged pelvic fins form a smaller rear pair of wings.",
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
      "The Pteromyini, known as flying squirrels, are a tribe of 50 species of squirrels in the family Sciuridae. Despite their name, they are not in fact capable of full flight in the same way as birds or bats, but they are able to glide from one tree to another. Some species can cover more than 100 metres between trees.",
    origin:
      "This is one out of others independent origins of hand-to-foot gliding membranes among mammals, all in tree-dwelling lineages.",
    propulsion:
      "Jumping and gliding from tree to tree.",
    wings:
      "A furred skin membrane (patagium) stretched between the forelimbs and hindlimbs, supported at the wrist by a styliform bone.",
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
    name: "Possum gliders",
    shortName: "Possum gliders",
    tagline: "A marsupial answer to the same problem.",
    category: "Mammals",
    flightType: "Glide",
    status: "Living",
    description:
      "The genus Petaurus contains flying phalangers or wrist-winged gliders, a group of small arboreal marsupials possums native to Australia, New Guinea, and surrounding islands. All are omnivores and they are typically nocturnal and small ",
    origin:
      "This is one out of others independent origins of hand-to-foot gliding membranes among mammals, all in tree-dwelling lineages.",
    propulsion: "Jumping and gliding from tree to tree.",
    wings: "A furred skin membrane (patagium) stretched between the forelimbs and hindlimbs, supported at the wrist by a styliform bone.",
    wingAnatomyNotes: "Patagium, fifth-finger attachment, rudder tail",
    taxonomy: "Chordata › Mammalia › Diprotodontia › Petauridae › Petaurus",
    examples: ["Sugar glider", "Squirrel glider", "Mahogany glider"],
    gbif: { taxonKey: 8302764 },
    color: "#115e59",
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
      "Draco is a genus of the Agamid family lizards that are also known as flying lizards, flying dragons or gliding lizards. Draco lizards glide on wings built from their own ribs, turning a fall into a controlled glide of up to 60 metres. They are arboreal insectivores.",
    origin:
      "Rib-supported gliding evolved in tree-dwelling agamid lizards — a living example of a body also seen in Triassic fossils.",
    propulsion:
      "Jumping and gliding from tree to tree.",
    wings:
      "Side wings from elongated dorsal ribs with membrane in between the bones. The wings fold when the lizard is climbing.",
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
      "Agalychnis is a genus of tree frogs native to North/Central/South American forests. When it leaps, its huge webbed hands and feet spread like parachutes, slowing the fall and letting it steer between trees. During breeding periods, they gather around ponds to deposit their eggs. While they primarily remain in the trees, they occasionally descend for reproductive purposes",
    origin:
      "An arboreal amphibian adaptation: large toe discs for climbing and extensive webbing for controlled descent.",
    propulsion: "Jumping and gliding",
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
    id: "hymenoptera",
    name: "Bees & Wasps",
    shortName: "Bees & Wasps",
    tagline: "Two pairs of wings hooked into one.",
    category: "Insects",
    flightType: "Flight",
    status: "Living",
    description:
      "Hymenoptera is one of the largest insect orders, including bees, wasps, sawflies, and ants. Most flying species have two pairs of membranous wings, while many ants are wingless except for reproductive castes. Bees and their relatives are among the most important pollinators on Earth.",
    origin:
      "Hymenoptera appeared in the Triassic, with early forms resembling sawflies. The group diversified alongside flowering plants, and eusociality evolved independently in several lineages.",
    propulsion:
      "Powered flapping flight. The forewings and hindwings are coupled by tiny hooks (hamuli), so the two pairs beat as a single aerodynamic surface.",
    wings:
      "Two pairs of membranous wings, the forewings larger than the hindwings. A row of hamuli on the hindwing hooks into the forewing during flight.",
    wingAnatomyNotes: "Hamuli wing coupling, membranous wings, narrow wing base",
    taxonomy: "Arthropoda › Insecta › Hymenoptera",
    examples: ["Western honey bee", "Buff-tailed bumblebee", "Common wasp", "Turnip sawfly"],
    gbif: { taxonKey: 1457 },
    color: "#b45309",
    softColor: "#fef3c7",
    icon: "bee",
  },
  {
    id: "hemiptera",
    name: "True Bugs & Hoppers",
    shortName: "Bugs",
    tagline: "A straw for a mouth, wings folded flat.",
    category: "Insects",
    flightType: "Flight",
    status: "Living",
    description:
      "Hemiptera are the true bugs, cicadas, aphids, planthoppers, and shield bugs. They are defined by piercing-sucking mouthparts shaped into a rostrum, used to feed on plant sap or other animals. Many species have wings and can fly, though some, like many aphids, are wingless for part of their life cycle.",
    origin:
      "Hemiptera appeared in the Permian and diversified with the rise of seed plants. Their specialised mouthparts opened up plant-feeding niches that shaped both bugs and their hosts.",
    propulsion:
      "Powered flapping of the hindwings. In many true bugs the forewings act partly as covers, while in cicadas and hoppers both pairs are membranous and beat together.",
    wings:
      "Two pairs of wings. In true bugs (Heteroptera) the forewings are hemelytra: hardened at the base and membranous at the tip, folded flat over the back. Cicadas and hoppers often hold membranous wings roof-like over the body.",
    wingAnatomyNotes: "Hemelytra or membranous wings, rostrum, flat or roof-like fold",
    taxonomy: "Arthropoda › Insecta › Hemiptera",
    examples: ["Green shield bug", "Cicada", "Rose aphid", "Common froghopper"],
    gbif: { taxonKey: 809 },
    color: "#b45309",
    softColor: "#fef3c7",
    icon: "bug",
  },
  {
    id: "Ommastrephidae",
    name: "Flying squid",
    shortName: "Flying squid",
    tagline: "Jet propulsion, then wings of fin and arm.",
    category: "Cephalopods",
    flightType: "Glide",
    status: "Living",
    description:
      "Ommastrephidae is a family of squids. Two subfamilies, Ommastrephinae and Todarodinae, contain squids that developed the ability to fly. They shoot themselves into the air with jet propulsion, spread their fins and arms like wings, and glide for tens of metres — one of the only invertebrates besides insects that can truly fly.",
    origin:
      "An escape behaviour in the open ocean. No fossil record preserves the transition.",
    propulsion:
      "Jet propulsion from the siphon at take-off, followed by gliding. The fins and arms provide lift. They meet all three criteria (lift, direction, active thrust), making them a possible second invertebrate flier",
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

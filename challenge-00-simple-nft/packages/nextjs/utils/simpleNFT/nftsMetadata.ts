const nftsMetadata = [
  {
    description: "Medieval knight with a sword, by Peter Elson",
    external_url: "https://cdn.midjourney.com/b1ae40e0-c64c-42ec-8274-203997d70362/0_2.png", // <-- this can link to a page for the specific file too
    image: "https://cdn.midjourney.com/b1ae40e0-c64c-42ec-8274-203997d70362/0_2.png",
    name: "Knight",
    attributes: [
      {
        trait_type: "Role",
        value: "Knight",
      },
      {
        trait_type: "Weapon",
        value: "Sword",
      },
      {
        trait_type: "Artist",
        value: "Peter Elson",
      },
      {
        trait_type: "Model",
        value: "Midjourney",
      },
    ],
  },
  {
    description: "Medieval archer with a bow, by Peter Elson",
    external_url: "https://cdn.midjourney.com/3fbda00e-7561-4081-9fa3-f1a50246b242/0_2.png",
    image: "https://cdn.midjourney.com/3fbda00e-7561-4081-9fa3-f1a50246b242/0_2.png",
    name: "Archer",
    attributes: [
      {
        trait_type: "Role",
        value: "Archer",
      },
      {
        trait_type: "Weapon",
        value: "Bow",
      },
      {
        trait_type: "Artist",
        value: "Peter Elson",
      },
      {
        trait_type: "Model",
        value: "Midjourney",
      },
    ],
  },
  {
    description: "Medieval pikeman holding a halberd, by Peter Elson",
    external_url: "https://cdn.midjourney.com/d7400754-d898-4623-aab9-099d5dcea206/0_2.png",
    image: "https://cdn.midjourney.com/d7400754-d898-4623-aab9-099d5dcea206/0_2.png",
    name: "Pikeman",
    attributes: [
      {
        trait_type: "Role",
        value: "Pikeman",
      },
      {
        trait_type: "Weapon",
        value: "Halberd",
      },
      {
        trait_type: "Artist",
        value: "Peter Elson",
      },
      {
        trait_type: "Model",
        value: "Midjourney",
      },
    ],
  },
  {
    description: "Medieval priest, by Peter Elson",
    external_url: "https://cdn.midjourney.com/1651f155-9492-41d8-84a2-339ecd896aca/0_1.png",
    image: "https://cdn.midjourney.com/1651f155-9492-41d8-84a2-339ecd896aca/0_1.png",
    name: "Priest",
    attributes: [
      {
        trait_type: "Role",
        value: "Priest",
      },
      {
        trait_type: "Weapon",
        value: "Staff",
      },
      {
        trait_type: "Artist",
        value: "Peter Elson",
      },
      {
        trait_type: "Model",
        value: "Midjourney",
      },
    ],
  },
];

export type NFTMetaData = (typeof nftsMetadata)[number];

export default nftsMetadata;

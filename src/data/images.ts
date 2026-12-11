// Central image registry.
// In WordPress conversion these map to media library attachment URLs
// fetched from the REST API. Every usage is independently replaceable.

const px = (id: number, w = 1200, h = 800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;

export const IMG = {
  // Master composition: creative studio / gift production
  masterWorkshop: px(27893029, 1600, 1067),
  masterMugs: px(3493047, 1400, 933),
  masterWrapping: px(7309213, 1400, 933),
  masterGift: px(7764498, 1400, 933),
  masterPrint: px(27893026, 1400, 933),

  // Category-specific (independently replaceable placeholders)
  mug: px(3493047),
  mugDad: px(7005032),
  mugCat: px(7764498),
  tshirt: px(8217533),
  tshirtWoman: px(9558766),
  hoodie: px(8217415),
  hoodieMan: px(8217312),
  frame: px(139764),
  frameShop: px(7790207),
  pixel: px(7026427),
  magnet: px(15569096),
  keychain: px(36765639),
  laser: px(7254428),
  cap: px(12284599),
  puzzle: px(9227507),
  collage: px(3024995),

  // Occasions
  nowruz: px(7157553),
  yalda: px(5755488),
  jashnTaklif: px(31958032),
  school: px(31568207),
  otherOccasion: px(190932),

  // Lifestyle / editorial
  giftWrapping: px(27176163),
  giftBoxes: px(7764039),
  giftsRustic: px(6332412),
  paintingMug: px(2310883),
  coupleGift: px(5469189),
  printsTable: px(36765639),
  workshopCraft: px(3966272),
  screenPrint: px(27893067),
  graduates: px(30562665),
  nowruzFlowers: px(7158164),
};

export type ImageKey = keyof typeof IMG;

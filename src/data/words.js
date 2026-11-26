export const WORDS = [
  "table", "chair", "clock", "brush", "spoon",
  "plate", "knife", "glass", "shirt", "shoes",
  "socks", "belts", "scarf", "glove", "boots",
  "sunny", "rainy", "windy", "storm", "frost",
  "berry", "peach", "melon", "plums", "olive",
  "horse", "sheep", "camel", "panda", "tiger"
];

export function getRandomWord() {
  const randomIndex = Math.floor(Math.random() * WORDS.length);
  return WORDS[randomIndex];
}




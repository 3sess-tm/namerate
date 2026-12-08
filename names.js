/* ============================================================
   NAMENSLISTE – hier Namen hinzufügen, ändern oder löschen.
   Jeder Name steht in Anführungszeichen, getrennt durch Kommas.
   Doppelte Einträge werden automatisch entfernt.
   ============================================================ */
const NAMES = [
  "Emma", "Noah", "Mia", "Leon", "Hannah", "Paul", "Sophia", "Finn",
  "Lina", "Elias", "Clara", "Jonas", "Ida", "Anton", "Luisa", "Felix",
  "Marie", "Theo", "Greta", "Ben", "Lotta", "Emil", "Nora", "Matteo",
  "Frieda", "Henri", "Johanna", "Moritz", "Mathilda", "Oskar",
  // Mädchen
  "Charlotte", "Emilia", "Amelie", "Lea", "Leonie", "Lena", "Anna", "Laura", "Julia", "Sarah",
  "Lisa", "Katharina", "Sophie", "Emily", "Mila", "Ella", "Pia", "Zoe", "Lilly", "Finja",
  "Maja", "Merle", "Jana", "Nele", "Emma-Sophie", "Paula", "Marlene", "Helena", "Elisa", "Elena",
  "Smilla", "Rosa", "Josephine", "Philippa", "Valentina", "Alina", "Carlotta", "Franziska", "Magdalena", "Theresa",
  "Antonia", "Cäcilia", "Viktoria", "Isabell", "Mara", "Ronja", "Svenja", "Tilda", "Wilma", "Yara",
  "Aurelia", "Berta", "Cosima", "Dora", "Edda", "Flora", "Gerda", "Hedwig", "Ines", "Jette",
  "Klara", "Liv", "Malia", "Nina", "Olivia", "Pauline", "Romy", "Selma", "Tessa", "Ulla",
  "Vera", "Wanda", "Zita", "Amalia", "Bianca", "Celine", "Diana", "Eva", "Fiona", "Hanna",
  // Jungs
  "Luca", "Maximilian", "Alexander", "Jakob", "Lukas", "Tim", "Niklas", "David", "Samuel", "Julian",
  "Jonathan", "Leo", "Louis", "Jan", "Simon", "Tom", "Max", "Linus", "Nico", "Philipp",
  "Fabian", "Johannes", "Sebastian", "Lennard", "Carl", "Konstantin", "Valentin", "Ole", "Mats", "Levi",
  "Liam", "Milan", "Mika", "Gustav", "Friedrich", "Heinrich", "Karl", "Ludwig", "Wilhelm", "August",
  "Bruno", "Casimir", "Dominik", "Eduard", "Florian", "Georg", "Hugo", "Ilja", "Jannis", "Kilian",
  "Lasse", "Marlon", "Nils", "Otto", "Pepe", "Quirin", "Raphael", "Silas", "Tobias", "Uwe",
  "Vincent", "Walter", "Xaver", "Yannick", "Zacharias", "Adrian", "Benedikt", "Cornelius", "Damian", "Emanuel",
  "Fritz", "Gabriel", "Hannes", "Ivo", "Joshua", "Kai", "Lorenz", "Mattis", "Noel", "Orlando",
  // Unisex
  "Charlie", "Eike", "Robin", "Sascha", "Alex", "Sam", "Luca-Marie", "Nova", "Juli", "Noa",
  "Rowan", "Sasha", "Jona", "Lou", "Toni", "Ari", "Elia", "Kim", "Mari", "Ravi"
];
const SHUFFLE = true; // false = Reihenfolge wie oben
const SMART = true;   // true = passende Namen zuerst (aus den Daten aller Nutzer)

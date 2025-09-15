export function toCamelCase(input: string): string {
  return input
    .replace(/[^a-zA-Z0-9\s]/g, " ") // Replace non-alphanumeric characters (except spaces) with spaces
    .split(/\s+/) // Split the string by whitespace
    .map((word, index) => {
      // If it's the first word, make it lowercase, otherwise, capitalize the first letter
      return index === 0
        ? word.toLowerCase()
        : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(""); // Join all words to form the camelCase string
}

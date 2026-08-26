export function linesToArray(value: string) {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

export function arrayToLines(value: string[]) {
  return value.join("\n");
}

export function newId() {
  return crypto.randomUUID();
}

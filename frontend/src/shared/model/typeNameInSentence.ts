/** The name of a type inside a sentence, such as "permit" in "New permit". Leaves "NDA" and "iPad" as they are. */
export function typeNameInSentence(name: string) {
  return name.replace(/\S+/g, (word) =>
    /^\p{Lu}[^\p{Lu}]+$/u.test(word) ? word.toLowerCase() : word,
  )
}

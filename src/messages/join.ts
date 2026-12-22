/** A tree of messages: strings and lists under nested keys, as next-intl reads them. */
export type MessageTree = { [key: string]: unknown };

/** True for a nested group of keys (not a string or a list). */
const isTree = (value: unknown): value is MessageTree => typeof value === "object" && value !== null && !Array.isArray(value);

/**
 * Joins one language's message files into the one tree next-intl reads. Files may share a group
 * (every specialty file sits under `specialtyPages`), but a key set by two files throws, naming
 * both, so one file never silently overwrites another.
 */
export function joinMessages(files: Record<string, MessageTree>): MessageTree {
  const joined: MessageTree = {};
  // Which file set each key, by its dotted path, for the error message.
  const setBy = new Map<string, string>();

  const merge = (into: MessageTree, from: MessageTree, file: string, at: string) => {
    for (const [key, value] of Object.entries(from)) {
      const path = at ? `${at}.${key}` : key;
      const existing = into[key];
      if (existing === undefined) {
        setBy.set(path, file);
        into[key] = isTree(value) ? merge({}, value, file, path) : value;
      } else if (isTree(existing) && isTree(value)) {
        merge(existing, value, file, path);
      } else {
        throw new Error(`The message key "${path}" is in both ${setBy.get(path)} and ${file}.`);
      }
    }
    return into;
  };

  for (const [file, tree] of Object.entries(files)) merge(joined, tree, file, "");
  return joined;
}

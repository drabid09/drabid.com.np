/**
 * Turns a line of copy from src/data/site.ts into HTML.
 * Wrap a phrase as {blue|like this} (or red, green, yellow) to set it in that colour: use it for the few words a
 * reader should catch at a glance. Everything else is escaped, so plain text stays plain text.
 */
const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function rich(text: string): string {
  return esc(text).replace(/\{(blue|red|green|yellow)\|([^}]+)\}/g, '<span class="k" data-hue="$1">$2</span>');
}

/** The same line with the colour marks taken out, for descriptions, labels and search data. */
export function plain(text: string): string {
  return text.replace(/\{(?:blue|red|green|yellow)\|([^}]+)\}/g, '$1');
}

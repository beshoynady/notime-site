/**
 * Loads the pictures `el` shows, lazy ones too, and resolves once they are ready (or have failed).
 * One in a part that isn't laid out (a phone hides some) would never load, so it is left out.
 */
export function loadPictures(el: HTMLElement): Promise<unknown> {
  const shown = Array.from(el.querySelectorAll("img")).filter((img) => img.checkVisibility());
  return Promise.all(
    shown.map((img) => {
      img.loading = "eager";
      return img.decode().catch(() => {});
    }),
  );
}

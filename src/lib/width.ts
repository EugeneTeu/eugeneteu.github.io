// Writing pages use a narrow reading column; header and footer follow it.
export const READING_WIDTH = "max-w-[50rem]";

export function shellWidth(pathname: string) {
  return pathname.startsWith("/writings") ? READING_WIDTH : "max-w-screen-xl";
}

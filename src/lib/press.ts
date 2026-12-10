// Basın kayıtları "Kaynak: Başlık" biçiminde tutulur.
export function outlet(title: string) {
  const i = title.indexOf(":");
  return i > 0 && i < 40 ? { source: title.slice(0, i).trim(), headline: title.slice(i + 1).trim() } : { source: "", headline: title };
}

export const PRESS_GROUPS = ["Ulusal basın", "Resmî kurum yayınları", "Yerel basın"] as const;
export type PressGroup = (typeof PRESS_GROUPS)[number];

const NATIONAL = /^(anadolu ajansı|habertürk|hürriyet|milliyet|sabah|trt)/i;
const OFFICIAL = /^(meb|t\.?c\.?|tübitak|.*bilsem|.*valiliği|.*kaymakamlığı|.*konferans kitabı)/i;

export function pressGroup(source: string): PressGroup {
  if (OFFICIAL.test(source)) return "Resmî kurum yayınları";
  if (NATIONAL.test(source)) return "Ulusal basın";
  return "Yerel basın";
}

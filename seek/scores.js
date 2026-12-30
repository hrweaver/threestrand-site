/* The booth's scores, for /seek and /seek/post. The booth game sends them (typing-keyboard, docs/BOOTH-BUILD.md). */
const local = ["localhost", "127.0.0.1"].includes(location.hostname) && new URLSearchParams(location.search).get("from");
const FROM = local || "https://us-central1-typebox-site.cloudfunctions.net/boothscores";
export async function scores() {
  const r = await fetch(FROM);
  if (!r.ok) throw new Error(r.status);
  return r.json();
}
export const short = s => s.replace(/^The /, "").replace("University of ", "U of ").replace(/ University\b/, " U");
export const when = ms => {
  const d = new Date(ms), z = { timeZone: "America/Chicago" };
  const day = d.toLocaleDateString("en-US", { ...z, weekday: "long", month: "long", day: "numeric" });
  return { day, time: d.toLocaleTimeString("en-US", { ...z, hour: "numeric", minute: "2-digit" }).toLowerCase().replace("\u202f", " ") };
};
export const isToday = ms => new Date(ms).toLocaleDateString("en-CA", { timeZone: "America/Chicago" }) === new Date().toLocaleDateString("en-CA", { timeZone: "America/Chicago" });

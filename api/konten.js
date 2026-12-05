// Vercel serverless function: GET /api/konten
// Mengambil SEMUA isi konten/*.json versi terbaru langsung dari GitHub (realtime setelah Save di Pages CMS).
// Browser pengunjung cukup bicara ke website ini sendiri, jadi tidak terpengaruh blokir/batas GitHub.
const REPO = "gracelatriana/portfolio.gracela";
const FILES = ["teks", "keahlian", "proyek", "pengalaman", "sertifikat", "keahlian-profesional", "tampilan", "cv"];

async function latestSha() {
  // Cara 1: protokol git (tidak kena batas API GitHub)
  try {
    const r = await fetch(`https://github.com/${REPO}.git/info/refs?service=git-upload-pack`, { headers: { "User-Agent": "git/2.0" } });
    const m = (await r.text()).match(/([0-9a-f]{40}) refs\/heads\/main/);
    if (m) return m[1];
  } catch (e) {}
  // Cara 2: API GitHub (opsional pakai GITHUB_TOKEN di Vercel)
  const h = { Accept: "application/vnd.github.sha", "User-Agent": "portfolio" };
  if (process.env.GITHUB_TOKEN) h.Authorization = "Bearer " + process.env.GITHUB_TOKEN;
  const r = await fetch(`https://api.github.com/repos/${REPO}/commits/main`, { headers: h });
  const sha = (await r.text()).trim();
  if (!r.ok || !/^[0-9a-f]{40}$/.test(sha)) throw new Error("GitHub " + r.status);
  return sha;
}

module.exports = async (req, res) => {
  try {
    const sha = await latestSha();
    const base = `https://raw.githubusercontent.com/${REPO}/${sha}/`;
    const data = {};
    await Promise.all(FILES.map(async f => {
      const r = await fetch(base + "konten/" + f + ".json");
      if (!r.ok) throw new Error(f + ".json " + r.status);
      data[f] = await r.json();
    }));
    res.setHeader("Cache-Control", "public, max-age=0, s-maxage=2");
    res.status(200).json({ sha, base, data });
  } catch (e) {
    res.setHeader("Cache-Control", "no-store");
    res.status(502).json({ error: String(e.message || e) });
  }
};

// Vercel serverless function: GET /api/sha
// Mengembalikan kode commit terbaru di branch main, supaya website bisa mengambil
// isi konten paling baru langsung dari GitHub (realtime setelah Save di Pages CMS).
// Opsional: isi Environment Variable GITHUB_TOKEN di Vercel supaya batas cek GitHub jadi 5000/jam.
module.exports = async (req, res) => {
  const headers = { Accept: "application/vnd.github.sha", "User-Agent": "portfolio-sha" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = "Bearer " + process.env.GITHUB_TOKEN;
  try {
    const r = await fetch("https://api.github.com/repos/gracelatriana/portfolio.gracela/commits/main", { headers });
    const sha = (await r.text()).trim();
    if (!r.ok || !/^[0-9a-f]{40}$/.test(sha)) throw new Error("GitHub " + r.status);
    // Disimpan di cache Vercel 3 detik: semua pengunjung berbagi satu hasil cek
    res.setHeader("Cache-Control", "public, max-age=0, s-maxage=3, stale-while-revalidate=30");
    res.status(200).json({ sha });
  } catch (e) {
    res.setHeader("Cache-Control", "no-store");
    res.status(502).json({ error: String(e.message || e) });
  }
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, message: "Método no permitido" });
  }
  const gasUrl = process.env.GAS_EXEC_URL;
  if (!gasUrl) {
    return res
      .status(500)
      .json({ ok: false, message: "Falta GAS_EXEC_URL en Vercel" });
  }
  try {
    const response = await fetch(gasUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body:
        typeof req.body === "string"
          ? req.body
          : JSON.stringify(req.body || {}),
      redirect: "follow",
    });
    const text = await response.text();
    res
      .status(200)
      .setHeader("Content-Type", "application/json; charset=utf-8");
    return res.send(text);
  } catch (err) {
    return res
      .status(502)
      .json({
        ok: false,
        message: err.message || "Error al contactar Apps Script",
      });
  }
}

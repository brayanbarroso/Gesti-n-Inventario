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
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      return res.status(502).json({
        ok: false,
        message:
          "Apps Script devolvió una respuesta no JSON. Verifica GAS_EXEC_URL y que el despliegue esté publicado para cualquier usuario.",
      });
    }
    return res.status(response.ok ? 200 : 502).json(data);
  } catch (err) {
    return res
      .status(502)
      .json({
        ok: false,
        message: err.message || "Error al contactar Apps Script",
      });
  }
}

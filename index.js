import fetch from "node-fetch";
import express from "express";

const app = express();
const PORT = process.env.PORT || 10000;

app.get("/cookies", async (req, res) => {
  try {
    const response = await fetch("https://gpsproperty.cl/Propiedades/Todos_los_tipos/Venta_y_Arriendo/Todas_las_comunas", {
      headers: {
        "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Safari/537.36",
        "Accept-Language": "es-CL,es;q=0.9,en;q=0.8",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
        "Referer": "https://gpsproperty.cl/",
        "Connection": "keep-alive"
      }
    });

    const cookies = response.headers.get("set-cookie");
    if (!cookies) throw new Error("No cookies found in response");

    res.json({ cookie: cookies });
  } catch (error) {
    console.error("Error fetching cookies:", error.message);
    res.status(500).json({ error: "Failed to get cookies" });
  }
});

app.listen(PORT, () => {
  console.log(`Cookie service running on port ${PORT}`);
});

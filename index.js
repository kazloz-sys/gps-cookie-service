import express from "express";
import axios from "axios";

const app = express();
const PORT = process.env.PORT || 10000;

app.get("/cookies", async (req, res) => {
  try {
    const response = await axios.get(
      "https://gpsproperty.cl/Propiedades/Todos_los_tipos/Venta_y_Arriendo/Todas_las_comunas",
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Safari/537.36",
          Accept:
            "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
          "Accept-Language": "es-CL,es;q=0.9,en;q=0.8",
          Referer: "https://gpsproperty.cl/",
          Connection: "keep-alive",
        },
        maxRedirects: 0,
        validateStatus: (status) => status < 400 || status === 302, // acepta redirección
      }
    );

    const cookies = response.headers["set-cookie"];
    if (!cookies) {
      throw new Error("No se recibieron cookies desde el sitio.");
    }

    res.json({ cookie: cookies.join("; ") });
  } catch (error) {
    console.error("Error obteniendo cookies:", error.message);
    res.status(500).json({ error: "Failed to get cookies" });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Cookie service corriendo en puerto ${PORT}`);
});

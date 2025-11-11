# GPS Cookie Service

Este microservicio obtiene las cookies necesarias desde `gpsproperty.cl` utilizando Puppeteer.
Puedes desplegarlo fácilmente en **Render**, **Vercel** o **Railway**.

## 🚀 Despliegue rápido en Render

1. Crea una cuenta gratuita en [Render.com](https://render.com).
2. Crea un nuevo servicio web y selecciona tu repositorio de GitHub (o sube los archivos manualmente).
3. Configura los siguientes parámetros:
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. Espera que Render construya e inicie el servicio.
5. Una vez desplegado, Render te entregará una URL similar a:
   ```
   https://gps-cookie-service.onrender.com/cookies
   ```

6. Usa esa URL en tu flujo de **n8n** dentro de un nodo **HTTP Request**:
   ```
   {{$node["Get Cookie Service"].json["cookie"]}}
   ```

---

### 🧩 Endpoint disponible

- **GET** `/cookies`  
  Devuelve un JSON con la cookie completa, por ejemplo:

  ```json
  {
    "cookie": "ASP.NET_SessionId=abc123; _ga=GA1.2.4567.8910; ..."
  }
  ```

---

### 🧠 Notas
- Puppeteer se ejecuta en modo `--no-sandbox` para compatibilidad con entornos cloud.
- El tiempo de carga máximo está limitado a 60 segundos (`timeout: 60000`).
- Puedes modificar la URL dentro del código si el sitio cambia.


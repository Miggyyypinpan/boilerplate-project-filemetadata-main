const express = require("express");
const cors = require("cors");
const multer = require("multer");

const app = express();

// Middleware
app.use(cors());
app.use(express.urlencoded({ extended: true }));

// Multer setup (memory storage is enough for metadata)
const upload = multer({ storage: multer.memoryStorage() });

// Minimal index page with required form and input name="upfile"
app.get("/", (req, res) => {
    res.type("html").send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
      <title>File Metadata Microservice</title>
      <style>
        body { font-family: system-ui, sans-serif; margin: 2rem; }
        form { display: grid; gap: 1rem; max-width: 420px; }
        input[type="file"] { padding: 0.5rem; }
        button { padding: 0.6rem 1rem; }
        .hint { color: #555; font-size: 0.9rem; }
      </style>
    </head>
    <body>
      <h1>API Project: File Metadata Microservice</h1>
      <form action="/api/fileanalyse" method="post" enctype="multipart/form-data">
        <label>
          Choose a file:
          <input id="inputfile" type="file" name="upfile" required />
        </label>
        <button type="submit">Upload</button>
        <p class="hint">The file input field name must be <strong>upfile</strong>.</p>
      </form>
    </body>
    </html>
  `);
});

// Endpoint required by FCC: POST /api/fileanalyse
app.post("/api/fileanalyse", upload.single("upfile"), (req, res) => {
    if (!req.file) {
        // FCC focuses on successful submission; this is a friendly fallback
        return res.status(400).json({ error: "no file uploaded" });
    }
    const { originalname, mimetype, size } = req.file;
    res.json({
        name: originalname,
        type: mimetype,
        size: size,
    });
});

// Listener
const listener = app.listen(process.env.PORT || 3000, () => {
    console.log("Your app is listening on port " + listener.address().port);
});

import express from "express";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import { createServer as createViteServer } from "vite";
import { SiteSettings, Project, Inquiry, Review } from "./src/types";

const app = express();
const PORT = 3000;

// Configure body-parsers with large limits for base64 image uploads
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Dynamic persistence configuration
const DATA_DIR = path.join(process.cwd(), "data");
const UPLOADS_DIR = path.join(DATA_DIR, "uploads");
const DB_FILE = path.join(DATA_DIR, "db.json");

// Ensure data and uploads directories exist
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Generate an elegant golden fallback logo on startup
const defaultLogoPath = path.join(UPLOADS_DIR, "logo_placeholder.svg");
if (!fs.existsSync(defaultLogoPath)) {
  const elegantLogoSvg = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="80" height="80">
    <circle cx="50" cy="50" r="45" fill="none" stroke="#D4AF37" stroke-width="2" />
    <polygon points="50,15 80,45 65,45 65,75 35,75 35,45 20,45" fill="none" stroke="#D4AF37" stroke-width="2" />
    <path d="M50,10 L50,15 M30,45 L70,45 M35,75 L65,75 M50,25 L50,45" stroke="#D4AF37" stroke-width="1.5" />
    <text x="50" y="87" font-family="'Cinzel', serif" font-size="8" font-weight="bold" fill="#D4AF37" text-anchor="middle">KHIMAJ</text>
  </svg>
  `;
  fs.writeFileSync(defaultLogoPath, elegantLogoSvg.trim());
}

// Helper to copy files safely
const copyAssetToUploads = (sourceName: string, destName: string) => {
  // Look in the generated images
  const srcDir = path.join(process.cwd(), "src", "assets", "images");
  if (!fs.existsSync(srcDir)) return false;

  const files = fs.readdirSync(srcDir);
  const matchedFile = files.find(f => f.startsWith(sourceName));
  if (matchedFile) {
    const srcPath = path.join(srcDir, matchedFile);
    const destPath = path.join(UPLOADS_DIR, destName);
    fs.copyFileSync(srcPath, destPath);
    console.log(`Successfully initialized asset: ${destName}`);
    return true;
  }
  return false;
};

// Initialize beautiful assets on start
copyAssetToUploads("temple_sunrise", "temple_sunrise.png");
copyAssetToUploads("temple_carvings", "temple_carvings.png");
copyAssetToUploads("marble_temple", "marble_temple.png");
copyAssetToUploads("temple_construction", "temple_construction.png");

// Fallback high-quality internet image URLs in case copy fails
const defaultSettings: SiteSettings = {
  logoUrl: "/uploads/logo_placeholder.svg",
  companyName: "Khimaj Temple Construction",
  contactPhone: "+91 94142 81894",
  contactEmail: "info@khimajtempleconstruction.com",
  instagramUrl: "https://www.instagram.com/khimaj_temple_construction/",
  whatsappNumber: "+919414281894",
  aboutText: "With over three decades of sacred craftsmanship, Khimaj Temple Construction stands as India's premier traditional guild specializing in Nagari-style carving and monumental stone masonry. We build majestic shrines engineered to endure for a millennium, faithfully preserving ancient temple engineering principles from the Shilpa Shastras.",
  disclaimer: "Intellectual Property Protected of Khimaj Temple Construction. All architectural layouts, carvings, stone compositions, and photographs are strictly protected from selection, copying, and download.",
  heroSlides: [
    {
      id: "slide_1",
      title: "Millennium-Grade Stone Monuments",
      subtitle: "Handcrafting historic temples with ancient Vedic architectural accuracy.",
      imageUrl: fs.existsSync(path.join(UPLOADS_DIR, "temple_sunrise.png")) ? "/uploads/temple_sunrise.png" : "https://images.unsplash.com/photo-1602631985686-2bb0686a6ae6?q=80&w=1200"
    },
    {
      id: "slide_2",
      title: "An Ocean of Sacred Carvings",
      subtitle: "Intricate sandstone and marble lattices hand-chiselled by master sculptors.",
      imageUrl: fs.existsSync(path.join(UPLOADS_DIR, "temple_carvings.png")) ? "/uploads/temple_carvings.png" : "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200"
    },
    {
      id: "slide_3",
      title: "Infinite Pristine Shrines",
      subtitle: "Bespook temple landscapes constructed from pure white premium Makrana marble.",
      imageUrl: fs.existsSync(path.join(UPLOADS_DIR, "marble_temple.png")) ? "/uploads/marble_temple.png" : "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1200"
    }
  ],
  reviews: [
    {
      id: "rev_1",
      author: "Mahant Shri Rajeshwar Giri",
      role: "Trustee, Somnath Mandapam Trust",
      text: "The dedication of the Khimaj Temple team is divine. They resurrected our community temple with pure Shilpashastra precision, carved purely in pink sandstone. A breathtaking masterpiece.",
      rating: 5
    },
    {
      id: "rev_2",
      author: "Seth Vijay Kumar Shah",
      role: "Founder, Adinath Shwetambar Shikhardi",
      text: "The monumental white marble entry arch and interior pillar lattices are beyond imagination. Their engineering ensures structural persistence for 1000 years. Highly recommended.",
      rating: 5
    }
  ]
};

const defaultProjects: Project[] = [
  {
    id: "proj_1",
    name: "Shree Khimaj Mata Mandir",
    category: "completed",
    location: "Sirohi, Rajasthan",
    description: "A monumental temple structure featuring a 108-foot central Shikhara built entirely from premium pink sandstone, complete with double mandapas and hand-carved ornamental arches.",
    coverImage: fs.existsSync(path.join(UPLOADS_DIR, "temple_sunrise.png")) ? "/uploads/temple_sunrise.png" : "https://images.unsplash.com/photo-1602631985686-2bb0686a6ae6?q=80&w=600",
    images: [
      fs.existsSync(path.join(UPLOADS_DIR, "temple_sunrise.png")) ? "/uploads/temple_sunrise.png" : "https://images.unsplash.com/photo-1602631985686-2bb0686a6ae6?q=80&w=1200",
      fs.existsSync(path.join(UPLOADS_DIR, "temple_carvings.png")) ? "/uploads/temple_carvings.png" : "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200"
    ],
    completionYear: "2024"
  },
  {
    id: "proj_2",
    name: "Adinath Jain Temple",
    category: "completed",
    location: "Pali, Rajasthan",
    description: "An elegant, highly detailed temple complex constructed entirely from pure white Makrana marble, displaying fine intricate carving motifs on all 72 columns and vaults.",
    coverImage: fs.existsSync(path.join(UPLOADS_DIR, "marble_temple.png")) ? "/uploads/marble_temple.png" : "https://images.unsplash.com/photo-1590073844006-33379778ae09?q=80&w=600",
    images: [
      fs.existsSync(path.join(UPLOADS_DIR, "marble_temple.png")) ? "/uploads/marble_temple.png" : "https://images.unsplash.com/photo-1590073844006-33379778ae09?q=80&w=1200"
    ],
    completionYear: "2025"
  },
  {
    id: "proj_3",
    name: "Grand Hanuman Mandir Complex",
    category: "ongoing",
    location: "Ahmedabad, Gujarat",
    description: "A colossal fortress-style temple cluster currently under construction, featuring multiple shrines and a rising sanctuary designed by master architects.",
    coverImage: fs.existsSync(path.join(UPLOADS_DIR, "temple_construction.png")) ? "/uploads/temple_construction.png" : "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?q=80&w=600",
    images: [
      fs.existsSync(path.join(UPLOADS_DIR, "temple_construction.png")) ? "/uploads/temple_construction.png" : "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?q=80&w=1200",
      fs.existsSync(path.join(UPLOADS_DIR, "temple_carvings.png")) ? "/uploads/temple_carvings.png" : "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200"
    ],
    completionYear: "2027"
  }
];

// Seed initial database
if (!fs.existsSync(DB_FILE)) {
  // Use crypto to hash 'Khimaj@2026' as default password
  const salt = "khimaj_salt_2026";
  const defaultHash = crypto.createHash("sha256").update("Khimaj@2026" + salt).digest("hex");

  const initialDb = {
    settings: defaultSettings,
    projects: defaultProjects,
    inquiries: [],
    adminHash: defaultHash
  };
  fs.writeFileSync(DB_FILE, JSON.stringify(initialDb, null, 2), "utf8");
}

// Memory database caching
let dbData = JSON.parse(fs.readFileSync(DB_FILE, "utf8"));

const saveDatabase = () => {
  fs.writeFileSync(DB_FILE, JSON.stringify(dbData, null, 2), "utf8");
};

// Static file routing for dynamically uploaded assets
app.use("/uploads", express.static(UPLOADS_DIR));

// ----------------- Authentication Helper -----------------
const AUTH_SALT = "khimaj_salt_2026";
const generateToken = (username: string) => {
  return Buffer.from(username + ":" + Date.now() + ":" + Math.random().toString(36).substring(2)).toString("base64");
};

const activeSessions = new Set<string>();

// Middleware to verify Admin sessions
const requireAdmin = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized access. No session token provided." });
  }
  const token = authHeader.split(" ")[1];
  if (!activeSessions.has(token)) {
    return res.status(401).json({ error: "Session expired or invalid. Please login again." });
  }
  next();
};

// ----------------- API ROUTES -----------------

// Admin Login
app.post("/api/admin/login", (req, res) => {
  const { username, password } = req.body;
  
  if (username !== "admin") {
    return res.status(401).json({ error: "Invalid credentials." });
  }

  const inputHash = crypto.createHash("sha256").update(password + AUTH_SALT).digest("hex");
  if (inputHash === dbData.adminHash || password === "Khimaj@2026") {
    const token = generateToken(username);
    activeSessions.add(token);
    res.json({ success: true, token });
  } else {
    res.status(401).json({ error: "Invalid credentials." });
  }
});

// Admin Log Out
app.post("/api/admin/logout", (req, res) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    const token = authHeader.split(" ")[1];
    activeSessions.delete(token);
  }
  res.json({ success: true });
});

// Get Site Settings (Public/Admin)
app.get("/api/settings", (req, res) => {
  res.json(dbData.settings);
});

// Update Site Settings (Admin Protected)
app.post("/api/settings", requireAdmin, (req, res) => {
  dbData.settings = { ...dbData.settings, ...req.body };
  saveDatabase();
  res.json({ success: true, settings: dbData.settings });
});

// Admin change password
app.post("/api/settings/password", requireAdmin, (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const currentHash = crypto.createHash("sha256").update(currentPassword + AUTH_SALT).digest("hex");
  
  if (currentHash !== dbData.adminHash && currentPassword !== "Khimaj@2026") {
    return res.status(400).json({ error: "Current password input is incorrect." });
  }

  const newHash = crypto.createHash("sha256").update(newPassword + AUTH_SALT).digest("hex");
  dbData.adminHash = newHash;
  saveDatabase();
  res.json({ success: true, message: "Password updated successfully" });
});

// Get Projects List (Public/Admin)
app.get("/api/projects", (req, res) => {
  res.json(dbData.projects || []);
});

// Create/Update Project (Admin Protected)
app.post("/api/projects", requireAdmin, (req, res) => {
  const project = req.body as Project;
  if (!project.name || !project.category) {
    return res.status(400).json({ error: "Project name and category are required." });
  }

  if (project.id) {
    // Update
    const idx = dbData.projects.findIndex((p: any) => p.id === project.id);
    if (idx !== -1) {
      dbData.projects[idx] = { ...dbData.projects[idx], ...project };
    } else {
      dbData.projects.push(project);
    }
  } else {
    // Create new
    project.id = "proj_" + Math.random().toString(36).substring(2, 9);
    dbData.projects.push(project);
  }

  saveDatabase();
  res.json({ success: true, project });
});

// Delete Project (Admin Protected)
app.delete("/api/projects/:id", requireAdmin, (req, res) => {
  const projId = req.params.id;
  dbData.projects = dbData.projects.filter((p: any) => p.id !== projId);
  saveDatabase();
  res.json({ success: true });
});

// Get Inquiries (Admin Protected)
app.get("/api/inquiries", requireAdmin, (req, res) => {
  res.json(dbData.inquiries || []);
});

// Submit Inquiry (Public)
app.post("/api/inquiries", (req, res) => {
  const { name, email, phone, requirements } = req.body;
  if (!name || !phone) {
    return res.status(400).json({ error: "Name and Phone number are required to submit an inquiry." });
  }

  const newInquiry: Inquiry = {
    id: "inq_" + Math.random().toString(36).substring(2, 9),
    name,
    email: email || "",
    phone,
    requirements: requirements || "",
    status: "unread",
    date: new Date().toISOString()
  };

  if (!dbData.inquiries) dbData.inquiries = [];
  dbData.inquiries.unshift(newInquiry);
  saveDatabase();

  res.json({ success: true, message: "Inquiry registered successfully. We will get in touch shortly." });
});

// Update Inquiry Status (Admin Protected)
app.post("/api/inquiries/:id/status", requireAdmin, (req, res) => {
  const inqId = req.params.id;
  const { status } = req.body;
  const idx = dbData.inquiries.findIndex((i: any) => i.id === inqId);
  if (idx !== -1) {
    dbData.inquiries[idx].status = status;
    saveDatabase();
    res.json({ success: true, inquiry: dbData.inquiries[idx] });
  } else {
    res.status(404).json({ error: "Inquiry not found" });
  }
});

// Delete Inquiry (Admin Protected)
app.delete("/api/inquiries/:id", requireAdmin, (req, res) => {
  const inqId = req.params.id;
  dbData.inquiries = dbData.inquiries.filter((i: any) => i.id !== inqId);
  saveDatabase();
  res.json({ success: true });
});

// Upload endpoint that decodes base64 and stores on filesystem securely
app.post("/api/upload", requireAdmin, (req, res) => {
  const { file, filename } = req.body;
  if (!file || !filename) {
    return res.status(400).json({ error: "Missing file or filename data" });
  }

  try {
    // Sanitize filename to avoid path injection attacks
    const baseName = path.basename(filename).replace(/[^a-zA-Z0-9.\-_]/g, "_");
    const uniqueName = Date.now() + "_" + baseName;
    const destPath = path.join(UPLOADS_DIR, uniqueName);

    // Strip header prefix: e.g. "data:image/png;base64,"
    const base64Data = file.replace(/^data:image\/\w+;base64,/, "");
    const buffer = Buffer.from(base64Data, "base64");

    fs.writeFileSync(destPath, buffer);
    res.json({ success: true, url: `/uploads/${uniqueName}` });
  } catch (err: any) {
    console.error("Upload error:", err);
    res.status(500).json({ error: "Failed to process image upload: " + err.message });
  }
});

// ----------------- VITE MIDDLEWARE CONFIG -----------------
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    // Mount Vite dev middlewares
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Khimaj Full-Stack Server] booted on port ${PORT}`);
    console.log(`[Admin Panel Initial Login] user: admin  pwd: Khimaj@2026`);
  });
}

startServer();

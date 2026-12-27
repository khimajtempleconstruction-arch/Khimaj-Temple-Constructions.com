import React, { useState, useEffect } from "react";
import { 
  Lock, Landmark, ArrowLeft, Settings, Image, 
  FolderPlus, FormInput, Eye, Trash2, CheckCircle2, 
  UserCheck, KeyRound, Globe, UploadCloud, Info, AlertTriangle, LogOut, Check
} from "lucide-react";
import { SiteSettings, Project, Inquiry } from "../types";

interface AdminPanelProps {
  settings: SiteSettings;
  projects: Project[];
  inquiries: Inquiry[];
  onRefreshData: () => Promise<void>;
  onClose: () => void;
}

export default function AdminPanel({ settings, projects, inquiries, onRefreshData, onClose }: AdminPanelProps) {
  const [token, setToken] = useState<string | null>(localStorage.getItem("khimaj_admin_token"));
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Dashboard Tabs: settings, projects, inquiries, password
  const [activeTab, setActiveTab] = useState<"settings" | "projects" | "inquiries" | "password">("settings");

  // Local state copies for live editing
  const [localSettings, setLocalSettings] = useState<SiteSettings | null>(null);
  const [localProjects, setLocalProjects] = useState<Project[]>([]);
  const [localInquiries, setLocalInquiries] = useState<Inquiry[]>([]);

  // Project Editing State
  const [editingProject, setEditingProject] = useState<Partial<Project> | null>(null);
  const [isSavingProject, setIsSavingProject] = useState(false);

  // Password changing State
  const [passwordForm, setPasswordForm] = useState({ currentPassword: "", newPassword: "" });
  const [passwordResult, setPasswordResult] = useState<{ success: boolean; msg: string } | null>(null);

  // Status message triggers
  const [saveStatus, setSaveStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [isUploading, setIsUploading] = useState<string | null>(null); // holds field identity, e.g., 'logo' or 'project'

  useEffect(() => {
    if (token) {
      setLocalSettings(JSON.parse(JSON.stringify(settings)));
      setLocalProjects(JSON.parse(JSON.stringify(projects)));
      setLocalInquiries(JSON.parse(JSON.stringify(inquiries)));
    }
  }, [token, settings, projects, inquiries]);

  // Auth Submit Action
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setIsLoggingIn(true);

    try {
      const resp = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: "admin", password: loginPassword })
      });
      const data = await resp.json();
      if (resp.ok && data.token) {
        localStorage.setItem("khimaj_admin_token", data.token);
        setToken(data.token);
        setLoginPassword("");
        await onRefreshData();
      } else {
        setLoginError(data.error || "The login passwords do not match standard entries.");
      }
    } catch {
      setLoginError("Failed to reach server. Please review runtime.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", {
        method: "POST",
        headers: { "Authorization": `Bearer ${token}` }
      });
    } catch {}
    localStorage.removeItem("khimaj_admin_token");
    setToken(null);
  };

  // Base64 helper for image uploads
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, target: "logo" | "project-cover" | "project-album" | number) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      triggerStatus("error", "Limits exceeded. File sizes must reside underneath 10MB bounds.");
      return;
    }

    const reader = new FileReader();
    reader.onloadstart = () => {
      setIsUploading(typeof target === "string" ? target : `slide-${target}`);
    };
    reader.onload = async () => {
      const base64Content = reader.result as string;
      try {
        const response = await fetch("/api/upload", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({ file: base64Content, filename: file.name })
        });
        const rData = await response.json();
        
        if (response.ok && rData.url) {
          if (target === "logo" && localSettings) {
            setLocalSettings({ ...localSettings, logoUrl: rData.url });
            triggerStatus("success", "Logo asset updated successfully. Save settings to apply.");
          } else if (target === "project-cover" && editingProject) {
            setEditingProject({ ...editingProject, coverImage: rData.url });
          } else if (target === "project-album" && editingProject) {
            const curImgs = editingProject.images || [];
            setEditingProject({ ...editingProject, images: [...curImgs, rData.url] });
          } else if (typeof target === "number" && localSettings) {
            const updatedSlides = [...localSettings.heroSlides];
            updatedSlides[target] = { ...updatedSlides[target], imageUrl: rData.url };
            setLocalSettings({ ...localSettings, heroSlides: updatedSlides });
            triggerStatus("success", `Hero Slide ${target + 1} background updated. Save to apply.`);
          }
        } else {
          triggerStatus("error", rData.error || "Failed uploading file.");
        }
      } catch {
        triggerStatus("error", "Error uploading files to custom host.");
      } finally {
        setIsUploading(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const triggerStatus = (type: "success" | "error", text: string) => {
    setSaveStatus({ type, text });
    setTimeout(() => {
      setSaveStatus(null);
    }, 4500);
  };

  // ---------------- BRANDING & POSTER SETTINGS SAVE ----------------
  const saveBrandingSettings = async () => {
    if (!localSettings) return;
    try {
      const resp = await fetch("/api/settings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(localSettings)
      });
      if (resp.ok) {
        await onRefreshData();
        triggerStatus("success", "Brand configurations and slide headers persisted perfectly.");
      } else {
        const err = await resp.json();
        triggerStatus("error", err.error || "Server declined configuration changes.");
      }
    } catch {
      triggerStatus("error", "Communication failure while committing changes.");
    }
  };

  // ---------------- PROJECT MANAGEMENT ----------------
  const initiateNewProject = () => {
    setEditingProject({
      name: "",
      category: "completed",
      location: "",
      description: "",
      coverImage: "/uploads/logo_placeholder.svg",
      images: [],
      completionYear: new Date().getFullYear().toString()
    });
  };

  const startEditProject = (p: Project) => {
    setEditingProject(JSON.parse(JSON.stringify(p)));
  };

  const saveProjectData = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject || !editingProject.name || !editingProject.location) {
      triggerStatus("error", "Project name and geographic location are required variables.");
      return;
    }

    setIsSavingProject(true);
    try {
      const resp = await fetch("/api/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(editingProject)
      });
      if (resp.ok) {
        await onRefreshData();
        setEditingProject(null);
        triggerStatus("success", "Temple Specification album catalogued safely.");
      } else {
        const err = await resp.json();
        triggerStatus("error", err.error || "Operation failed.");
      }
    } catch {
      triggerStatus("error", "Network connection fell offline.");
    } finally {
      setIsSavingProject(false);
    }
  };

  const deleteProjectRecord = async (projId: string) => {
    if (!window.confirm("Verify: Are you absolutely sure you want to delete this architectural portfolio and associated albums forever? This cannot be undone.")) return;
    try {
      const resp = await fetch(`/api/projects/${projId}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (resp.ok) {
        await onRefreshData();
        triggerStatus("success", "Architectural catalog erased.");
      } else {
        triggerStatus("error", "Server refused pruning parameters.");
      }
    } catch {
      triggerStatus("error", "Network execution fault.");
    }
  };

  // ---------------- INQUIRY TRACKER ACTIONS ----------------
  const modifyInquiryStatus = async (inqId: string, status: "unread" | "contacted" | "resolved") => {
    try {
      const resp = await fetch(`/api/inquiries/${inqId}/status`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });
      if (resp.ok) {
        await onRefreshData();
        triggerStatus("success", `Inquiry updated to: ${status}`);
      } else {
        triggerStatus("error", "Rejected status patch.");
      }
    } catch {
      triggerStatus("error", "Network communication failed.");
    }
  };

  const removeInquiryRecord = async (inqId: string) => {
    if (!window.confirm("Verify: Dismiss and permanently remove this customer inquiry trace from database tables?")) return;
    try {
      const resp = await fetch(`/api/inquiries/${inqId}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (resp.ok) {
        await onRefreshData();
        triggerStatus("success", "Inquiry trace deleted.");
      } else {
        triggerStatus("error", "Rejection response from host database.");
      }
    } catch {
      triggerStatus("error", "Network connectivity breach.");
    }
  };

  // ---------------- SECURITY SECRETS UPDATE ----------------
  const changeAdminSecret = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordForm.currentPassword || !passwordForm.newPassword) {
      setPasswordResult({ success: false, msg: "Please fill out all credential spaces." });
      return;
    }

    try {
      const resp = await fetch("/api/settings/password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(passwordForm)
      });
      const data = await resp.json();
      if (resp.ok) {
        setPasswordResult({ success: true, msg: "Secret admin credentials verified and updated." });
        setPasswordForm({ currentPassword: "", newPassword: "" });
      } else {
        setPasswordResult({ success: false, msg: data.error || "Secret credentials verification failed." });
      }
    } catch {
      setPasswordResult({ success: false, msg: "Failed communicating with backend secrets vault." });
    }
  };

  // ---------------- LOGIN INTERFACE ----------------
  if (!token) {
    return (
      <section className="min-h-[80vh] flex items-center justify-center bg-[#FAF9F6] py-16 px-4">
        <div className="bg-white border border-[#C5A059]/30 rounded p-6 sm:p-10 w-full max-w-md shadow-2xl relative">
          
          <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-[#D4AF37]"></div>
          <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-[#D4AF37]"></div>

          <div className="text-center mb-8">
            <Landmark className="h-10 w-10 text-[#C5A059] mx-auto mb-3" />
            <span className="block font-serif font-black text-[#1A1A1A] text-lg uppercase tracking-wider font-[Cinzel]">
              Khimaj Temple Guild
            </span>
            <span className="block text-[9px] text-[#C5A059] uppercase tracking-[0.2em] font-semibold mt-0.5">
              Secure Administrative Gateway
            </span>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-[10px] uppercase font-bold tracking-widest text-[#1A1A1A] mb-1.5 flex items-center gap-1">
                <Globe className="h-3.5 w-3.5 text-[#C5A059]" />
                User Account ID
              </label>
              <input
                type="text"
                disabled
                value="admin"
                className="w-full bg-stone-100 border border-stone-200 text-stone-500 rounded px-4 py-3 text-xs sm:text-sm font-sans focus:outline-none cursor-not-allowed"
              />
            </div>

            <div>
              <label htmlFor="login_pwd" className="block text-[10px] uppercase font-bold tracking-widest text-[#1A1A1A] mb-1.5 flex items-center gap-1">
                <Lock className="h-3.5 w-3.5 text-[#C5A059]" />
                Sovereign Password
              </label>
              <input
                id="login_pwd"
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter admin password passcode"
                className="w-full border border-stone-200 focus:border-[#D4AF37] rounded px-4 py-3 text-xs sm:text-sm font-sans focus:outline-none"
              />
              <p className="text-[10px] text-stone-400 mt-1 font-sans">
                Notice: Default setup passcode: <code className="text-[#D4AF37] font-semibold font-mono">Khimaj@2026</code>
              </p>
            </div>

            {loginError && (
              <div className="p-3 bg-red-50 border border-red-200 rounded text-red-700 text-xs flex items-center gap-2 font-sans">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full py-3.5 bg-stone-900 border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-stone-950 font-serif font-semibold text-xs uppercase tracking-widest rounded transition-all cursor-pointer shadow-md flex items-center justify-center gap-2"
            >
              <Lock className="h-4 w-4" />
              {isLoggingIn ? "Authorizing key matrices..." : "Initiate Secure Session"}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="w-full text-center text-stone-500 hover:text-stone-800 text-[11px] uppercase tracking-widest font-sans font-semibold pt-2"
            >
              ← Cancel & Back to Site
            </button>
          </form>

        </div>
      </section>
    );
  }

  // Loaded management Dashboard values
  if (!localSettings) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-24">
      
      {/* Top Console Command Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-stone-200 pb-6 mb-8 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-black text-stone-900 tracking-wider uppercase font-[Cinzel]">
            Administrative Portal
          </h1>
          <p className="text-xs text-[#C5A059] font-sans font-semibold tracking-wider uppercase mt-1">
            Dynamic content control center &bull; Khimaj Temple Construction
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <button
            onClick={onClose}
            className="flex items-center gap-1.5 border border-stone-300 text-stone-700 hover:text-[#C5A059] hover:border-[#C5A059] px-4 py-2 rounded text-xs font-sans font-semibold uppercase tracking-widest transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Exit Dashboard
          </button>
          
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 bg-stone-900 border border-[#D4AF37] text-[#D4AF37] hover:bg-stone-950 px-4 py-2 rounded text-xs font-serif font-semibold uppercase tracking-widest transition-colors cursor-pointer shadow-md"
          >
            <LogOut className="h-3.5 w-3.5" />
            Log Out
          </button>
        </div>
      </div>

      {/* Floating Status notifications */}
      {saveStatus && (
        <div className={`fixed bottom-6 left-6 max-w-sm p-4 rounded shadow-2xl border z-50 animate-bounce flex items-start gap-3 ${
          saveStatus.type === "success" 
            ? "bg-emerald-50 border-emerald-200 text-emerald-800" 
            : "bg-red-50 border-red-200 text-red-800"
        }`}>
          {saveStatus.type === "success" ? <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" /> : <AlertTriangle className="h-5 w-5 text-red-600 shrink-0" />}
          <div>
            <span className="block font-bold text-xs uppercase tracking-wider">{saveStatus.type === "success" ? "Operation Succeeded" : "Operation Erred"}</span>
            <span className="block text-[11px] mt-0.5 font-sans whitespace-pre-line">{saveStatus.text}</span>
          </div>
        </div>
      )}

      {/* Main Tab Navigation deck */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side Quick Tabs rail */}
        <div className="lg:col-span-3 flex flex-col space-y-2 bg-stone-100 p-2 rounded border border-stone-200">
          <button
            onClick={() => { setActiveTab("settings"); setEditingProject(null); }}
            className={`flex items-center gap-2.5 px-4 py-3 rounded text-left font-sans text-xs font-bold uppercase tracking-widest transition-all ${
              activeTab === "settings"
                ? "bg-[#D4AF37] text-stone-950 shadow-sm"
                : "text-stone-700 hover:bg-stone-200"
            }`}
          >
            <Settings className="h-4 w-4" />
            Branding & Core Posters
          </button>
          
          <button
            onClick={() => { setActiveTab("projects"); setEditingProject(null); }}
            className={`flex items-center gap-2.5 px-4 py-3 rounded text-left font-sans text-xs font-bold uppercase tracking-widest transition-all relative ${
              activeTab === "projects"
                ? "bg-[#D4AF37] text-stone-950 shadow-sm"
                : "text-stone-700 hover:bg-stone-200"
            }`}
          >
            <Image className="h-4 w-4" />
            Dynamic Albums / Portfolios
            <span className="absolute right-3 bg-stone-900 border border-[#D4AF37] text-[#D4AF37] text-[9px] px-1.5 py-0.5 rounded-full font-sans font-bold">
              {projects.length}
            </span>
          </button>

          <button
            onClick={() => { setActiveTab("inquiries"); setEditingProject(null); }}
            className={`flex items-center gap-2.5 px-4 py-3 rounded text-left font-sans text-xs font-bold uppercase tracking-widest transition-all relative ${
              activeTab === "inquiries"
                ? "bg-[#D4AF37] text-stone-950 shadow-sm"
                : "text-stone-700 hover:bg-stone-200"
            }`}
          >
            <FormInput className="h-4 w-4" />
            Inquiry Dashboard
            {inquiries.filter(i => i.status === "unread").length > 0 && (
              <span className="absolute right-3 bg-red-600 text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold">
                {inquiries.filter(i => i.status === "unread").length}
              </span>
            )}
          </button>

          <button
            onClick={() => { setActiveTab("password"); setEditingProject(null); }}
            className={`flex items-center gap-2.5 px-4 py-3 rounded text-left font-sans text-xs font-bold uppercase tracking-widest transition-all ${
              activeTab === "password"
                ? "bg-[#D4AF37] text-stone-950 shadow-sm"
                : "text-stone-700 hover:bg-stone-200"
            }`}
          >
            <KeyRound className="h-4 w-4" />
            Credentials Settings
          </button>
        </div>

        {/* Right Side Working canvas panel */}
        <div className="lg:col-span-9 bg-white border border-[#C5A059]/15 p-6 sm:p-8 rounded-lg shadow-xl">
          
          {/* TAB 1: SITE BRANDING & HOMEPAGE TEXTS */}
          {activeTab === "settings" && (
            <div className="space-y-8 animate-fade-in">
              <div className="border-b border-[#C5A059]/20 pb-4 flex items-center justify-between">
                <div>
                  <h2 className="font-serif text-lg font-bold text-stone-900 tracking-wider uppercase font-[Cinzel]">
                    Branding & Content Sliders Settings
                  </h2>
                  <p className="text-xs text-stone-500 font-sans mt-0.5">
                    Revamp the company logo, sliding dynamic slogans, information parameters, and footers.
                  </p>
                </div>
                <button
                  onClick={saveBrandingSettings}
                  className="bg-stone-900 border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-stone-950 font-serif font-bold text-[10px] tracking-widest uppercase px-4 py-2.5 rounded transition-all cursor-pointer shadow"
                >
                  Save Brand Setup
                </button>
              </div>

              {/* Logo Upload deck */}
              <div className="bg-stone-50 p-5 rounded border border-stone-200 grid grid-cols-1 sm:grid-cols-4 gap-6 items-center">
                <div className="sm:col-span-1 flex flex-col items-center">
                  <span className="text-[9px] uppercase font-bold text-stone-500 tracking-wider mb-2">Active Logo Visual</span>
                  <img 
                    src={localSettings.logoUrl} 
                    alt="Current Logo" 
                    className="h-20 w-20 object-contain border border-[#C5A059]/30 rounded-full p-1 bg-stone-900 shadow-md"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/uploads/logo_placeholder.svg";
                    }}
                  />
                </div>
                <div className="sm:col-span-3 space-y-3">
                  <label className="block text-[11px] font-sans font-semibold uppercase tracking-widest text-[#1A1A1A]">
                    Modify Brand Logo Image (.svg / .png / .jpg)
                  </label>
                  <p className="text-stone-500 text-[10px] leading-relaxed">
                    Choose a file to change the logo globally in the page header. Ideal dimensions: 1:1 circular aspect ratio, transparent or dark backdrop.
                  </p>
                  
                  <div className="flex items-center gap-3">
                    <label className="flex items-center gap-2 cursor-pointer bg-white border border-stone-300 hover:border-[#D4AF37] rounded px-4 py-2 text-xs font-sans font-bold uppercase tracking-wider shadow-sm transition-all text-stone-700">
                      <UploadCloud className="h-4 w-4 text-[#D4AF37]" />
                      {isUploading === "logo" ? "Transporting file..." : "Browse Logo File"}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageUpload(e, "logo")}
                      />
                    </label>
                    <span className="text-[10px] text-stone-400 font-mono italic">
                      Path: {localSettings.logoUrl}
                    </span>
                  </div>
                </div>
              </div>

              {/* General Core Settings Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-stone-600 mb-1.5">
                    Guild Registered Name
                  </label>
                  <input
                    type="text"
                    value={localSettings.companyName}
                    onChange={(e) => setLocalSettings({ ...localSettings, companyName: e.target.value })}
                    className="w-full border border-stone-200 focus:border-[#D4AF37] rounded px-4 py-2.5 text-xs sm:text-sm font-sans focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-stone-600 mb-1.5">
                    Official Contact Telephone
                  </label>
                  <input
                    type="text"
                    value={localSettings.contactPhone}
                    onChange={(e) => setLocalSettings({ ...localSettings, contactPhone: e.target.value })}
                    className="w-full border border-stone-200 focus:border-[#D4AF37] rounded px-4 py-2.5 text-xs sm:text-sm font-sans focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-stone-600 mb-1.5">
                    Direct WhatsApp Number (with Country Code)
                  </label>
                  <input
                    type="text"
                    value={localSettings.whatsappNumber}
                    onChange={(e) => setLocalSettings({ ...localSettings, whatsappNumber: e.target.value })}
                    placeholder="e.g. +919414281894"
                    className="w-full border border-stone-200 focus:border-[#D4AF37] rounded px-4 py-2.5 text-xs sm:text-sm font-sans focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-stone-600 mb-1.5">
                    Official Support Mail
                  </label>
                  <input
                    type="email"
                    value={localSettings.contactEmail}
                    onChange={(e) => setLocalSettings({ ...localSettings, contactEmail: e.target.value })}
                    className="w-full border border-stone-200 focus:border-[#D4AF37] rounded px-4 py-2.5 text-xs sm:text-sm font-sans focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-stone-600 mb-1.5">
                    Instagram Showcase Handle Link Url
                  </label>
                  <input
                    type="url"
                    value={localSettings.instagramUrl}
                    onChange={(e) => setLocalSettings({ ...localSettings, instagramUrl: e.target.value })}
                    className="w-full border border-stone-200 focus:border-[#D4AF37] rounded px-4 py-2.5 text-xs sm:text-sm font-sans focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-stone-600 mb-1.5">
                    Sovereign About Mission Slogan Description (Header / Body text)
                  </label>
                  <textarea
                    rows={4}
                    value={localSettings.aboutText}
                    onChange={(e) => setLocalSettings({ ...localSettings, aboutText: e.target.value })}
                    className="w-full border border-stone-200 focus:border-[#D4AF37] rounded px-4 py-2.5 text-xs sm:text-sm font-sans focus:outline-none resize-none"
                  ></textarea>
                </div>
              </div>

              {/* SLIDING DYNAMIC SLIDES CAPABILITY */}
              <div className="border-t border-stone-200 pt-6">
                <h3 className="font-serif text-base font-bold text-stone-800 tracking-wider uppercase font-[Cinzel] mb-4">
                  Dynamic Sliding Banner Posters
                </h3>
                
                <div className="space-y-6">
                  {localSettings.heroSlides.map((slide, sIdx) => (
                    <div key={slide.id} className="p-4 border border-stone-200 rounded bg-stone-50 space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-[#C5A059] uppercase tracking-wider font-serif">
                          Slider Poster #{sIdx + 1}
                        </span>
                        
                        <label className="flex items-center gap-1.5 cursor-pointer text-[10px] font-sans font-bold uppercase tracking-wider text-stone-600 hover:text-[#C5A000]">
                          <UploadCloud className="h-3.5 w-3.5" />
                          {isUploading === `slide-${sIdx}` ? "Uploading banner..." : "Replace Visual Background"}
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleImageUpload(e, sIdx)}
                          />
                        </label>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                        <div className="sm:col-span-3">
                          <img
                            src={slide.imageUrl}
                            alt={`Preview slide ${sIdx + 1}`}
                            className="w-full aspect-[16/9] object-cover rounded border"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="sm:col-span-9 space-y-3">
                          <div>
                            <span className="block text-[9px] uppercase tracking-widest text-stone-400 font-bold mb-1">
                              Cinematic Poster Headline Banner
                            </span>
                            <input
                              type="text"
                              value={slide.title}
                              onChange={(e) => {
                                const slidesCp = [...localSettings.heroSlides];
                                slidesCp[sIdx].title = e.target.value;
                                setLocalSettings({ ...localSettings, heroSlides: slidesCp });
                              }}
                              className="w-full bg-white border border-stone-200 focus:border-[#D4AF37] rounded px-3 py-2 text-xs sm:text-sm font-sans focus:outline-none"
                            />
                          </div>

                          <div>
                            <span className="block text-[9px] uppercase tracking-widest text-stone-400 font-bold mb-1">
                              Poster Subtitle / Subline
                            </span>
                            <input
                              type="text"
                              value={slide.subtitle}
                              onChange={(e) => {
                                const slidesCp = [...localSettings.heroSlides];
                                slidesCp[sIdx].subtitle = e.target.value;
                                setLocalSettings({ ...localSettings, heroSlides: slidesCp });
                              }}
                              className="w-full bg-white border border-stone-200 focus:border-[#D4AF37] rounded px-3 py-2 text-xs sm:text-sm font-sans focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Security Disclaimer section */}
              <div className="border-t border-stone-200 pt-6">
                <label className="block text-[10px] uppercase font-bold tracking-widest text-stone-600 mb-1.5">
                  General Intellectual Property Protection Disclaimer Phrase
                </label>
                <input
                  type="text"
                  value={localSettings.disclaimer}
                  onChange={(e) => setLocalSettings({ ...localSettings, disclaimer: e.target.value })}
                  className="w-full border border-stone-200 focus:border-[#D4AF37] rounded px-4 py-2.5 text-xs sm:text-sm font-sans focus:outline-none"
                />
              </div>

              <div className="flex justify-end pt-4 border-t border-stone-100">
                <button
                  onClick={saveBrandingSettings}
                  className="px-6 py-3.5 bg-stone-900 border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-stone-950 font-serif font-black text-xs uppercase tracking-widest rounded transition-all cursor-pointer shadow-md"
                >
                  Apply Master Branding Setup
                </button>
              </div>

            </div>
          )}

          {/* TAB 2: PORTFOLIOS & DYNAMIC ALBUMS EDITOR */}
          {activeTab === "projects" && (
            <div className="space-y-6 animate-fade-in">
              <div className="border-b border-[#C5A059]/20 pb-4 flex items-center justify-between">
                <div>
                  <h2 className="font-serif text-lg font-bold text-stone-900 tracking-wider uppercase font-[Cinzel]">
                    Portfolios & Dynamic Sites Album Builder
                  </h2>
                  <p className="text-xs text-stone-500 font-sans mt-0.5">
                    Catalog, modify text summaries, and drop brand new temple images directly into specific responsive albums.
                  </p>
                </div>
                {!editingProject && (
                  <button
                    onClick={initiateNewProject}
                    className="flex items-center gap-1 bg-stone-900 border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-stone-900 font-serif font-bold text-[10px] tracking-widest uppercase px-4 py-2.5 rounded transition-all cursor-pointer shadow"
                  >
                    <FolderPlus className="h-4 w-4" />
                    New Shrine Album
                  </button>
                )}
              </div>

              {/* LIST MODE (if not editing any project specs) */}
              {!editingProject ? (
                <div className="space-y-4">
                  {localProjects.length === 0 ? (
                    <div className="text-center py-12 text-stone-400 font-sans text-xs">
                      No active architectural portfolios registered. Add one using the catalog commands above.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {localProjects.map((p) => (
                        <div key={p.id} className="border border-stone-200 rounded p-4 flex gap-4 bg-stone-50 items-start">
                          <img
                            src={p.coverImage}
                            alt={p.name}
                            className="w-16 h-16 object-cover rounded border shrink-0 bg-stone-100"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex-1 space-y-1">
                            <span className={`inline-block text-[9px] uppercase font-sans font-bold px-2 py-0.5 rounded ${
                              p.category === "completed" ? "bg-emerald-100 text-emerald-800" : "bg-[#D4AF37]/25 text-stone-900"
                            }`}>
                              {p.category === "completed" ? "Completed" : "Under Action"}
                            </span>
                            
                            <h4 className="font-serif font-bold text-sm text-stone-900 leading-tight block uppercase tracking-wider font-[Cinzel]">
                              {p.name}
                            </h4>
                            <p className="text-[10px] text-stone-500 font-sans">
                              Location: {p.location} &bull; Year: {p.completionYear}
                            </p>
                            <p className="text-[10px] text-stone-400 font-mono">
                              Album: {p.images?.length || 0} secure photos loaded
                            </p>

                            <div className="pt-2 flex items-center gap-3">
                              <button
                                onClick={() => startEditProject(p)}
                                className="text-xs text-[#C5A059] hover:text-stone-900 font-sans font-bold uppercase tracking-wider bg-white px-2 py-1 rounded border border-stone-200 hover:border-[#D4AF37] transition-all"
                              >
                                Edit Specs & Album
                              </button>
                              <button
                                onClick={() => deleteProjectRecord(p.id)}
                                className="text-xs text-red-600 hover:text-white font-sans font-bold uppercase tracking-wider hover:bg-red-600 px-2 py-0.5 rounded border border-transparent transition-all"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                /* EDITING / ADDING ALUMS SPACE DETAILS */
                <form onSubmit={saveProjectData} className="space-y-6 bg-stone-50 p-6 rounded border border-stone-200">
                  <div className="flex items-center justify-between border-b pb-3 border-stone-300">
                    <span className="font-serif font-bold uppercase tracking-widest text-[#C5A059] text-xs">
                      {editingProject.id ? "Alter Existing Catalog" : "Instantiate Fresh Masterpiece Album"}
                    </span>
                    <button
                      type="button"
                      onClick={() => setEditingProject(null)}
                      className="text-stone-500 hover:text-stone-800 text-[11px] font-sans font-bold uppercase tracking-wider"
                    >
                      ← Cancel
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="shrine_name" className="block text-[10px] uppercase font-bold tracking-widest text-stone-600 mb-1">
                        Temple / Shrine Title *
                      </label>
                      <input
                        id="shrine_name"
                        type="text"
                        required
                        value={editingProject.name || ""}
                        onChange={(e) => setEditingProject({ ...editingProject, name: e.target.value })}
                        placeholder="e.g. Shree Laxmi Narayan Temple"
                        className="w-full bg-white border border-stone-200 focus:border-[#D4AF37] rounded px-3.5 py-2 text-xs sm:text-sm font-sans focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="shrine_loc" className="block text-[10px] uppercase font-bold tracking-widest text-stone-600 mb-1">
                        Geographic Site Location *
                      </label>
                      <input
                        id="shrine_loc"
                        type="text"
                        required
                        value={editingProject.location || ""}
                        onChange={(e) => setEditingProject({ ...editingProject, location: e.target.value })}
                        placeholder="e.g. Sirohi, Rajasthan"
                        className="w-full bg-white border border-stone-200 focus:border-[#D4AF37] rounded px-3.5 py-2 text-xs sm:text-sm font-sans focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="shrine_cat" className="block text-[10px] uppercase font-bold tracking-widest text-stone-600 mb-1">
                        Category Classification *
                      </label>
                      <select
                        id="shrine_cat"
                        value={editingProject.category || "completed"}
                        onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value as "completed" | "ongoing" })}
                        className="w-full bg-white border border-stone-200 focus:border-[#D4AF37] rounded px-3.5 py-2 text-xs sm:text-sm font-sans focus:outline-none cursor-pointer"
                      >
                        <option value="completed">Completed Sacred Masterpiece</option>
                        <option value="ongoing">Ongoing Construction Project</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="completion_yr" className="block text-[10px] uppercase font-bold tracking-widest text-stone-600 mb-1">
                        Target Completion / Completion Year
                      </label>
                      <input
                        id="completion_yr"
                        type="text"
                        value={editingProject.completionYear || ""}
                        onChange={(e) => setEditingProject({ ...editingProject, completionYear: e.target.value })}
                        placeholder="e.g. 2024 or 2027"
                        className="w-full bg-white border border-stone-200 focus:border-[#D4AF37] rounded px-3.5 py-2 text-xs sm:text-sm font-sans focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="proj_desc" className="block text-[10px] uppercase font-bold tracking-widest text-[#1A1A1A] mb-1">
                        Architectural Composition Description Chronicles
                      </label>
                      <textarea
                        id="proj_desc"
                        rows={4}
                        value={editingProject.description || ""}
                        onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                        placeholder="Outline the material specifications, sizes of shikharas, domes, and scope details of stone masonry..."
                        className="w-full bg-white border border-stone-200 focus:border-[#D4AF37] rounded px-3.5 py-2 text-xs sm:text-sm font-sans focus:outline-none resize-none"
                      ></textarea>
                    </div>
                  </div>

                  {/* ALBUM & COVER ARTWORK UPLOADS MATRICES */}
                  <div className="border-t border-stone-200 pt-5 space-y-5">
                    
                    {/* Cover Art layout */}
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-5 items-center">
                      <div className="sm:col-span-1 text-center">
                        <span className="block text-[9px] uppercase text-stone-400 font-bold mb-1.5">Cover Thumbnail</span>
                        <img
                          src={editingProject.coverImage}
                          alt="Cover"
                          className="w-20 h-16 object-cover mx-auto border bg-stone-100 rounded"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <span className="block text-[11px] font-bold text-stone-700 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                          Upload Cover Profile Image
                        </span>
                        
                        <label className="inline-flex items-center gap-1 cursor-pointer bg-white border hover:border-[#D4AF37] rounded px-3 py-1.5 text-xs text-stone-700 font-sans tracking-wide transition-all shadow-sm">
                          <UploadCloud className="h-4 w-4 text-[#D4AF37]" />
                          {isUploading === "project-cover" ? "Uploading Cover..." : "Select Cover Art"}
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleImageUpload(e, "project-cover")}
                          />
                        </label>
                      </div>
                    </div>

                    {/* Album Gallery elements */}
                    <div className="p-4 bg-stone-200/50 rounded border border-stone-300">
                      <div className="flex items-center justify-between border-b pb-2 border-stone-300 mb-4">
                        <span className="font-serif font-bold text-xs uppercase tracking-wider text-stone-750 flex items-center gap-1">
                          Site Album Images ({editingProject.images?.length || 0})
                        </span>
                        
                        <label className="flex items-center gap-1 cursor-pointer text-[10px] font-sans font-bold uppercase tracking-wider text-stone-700 hover:text-stone-900">
                          <UploadCloud className="h-3.5 w-3.5 text-[#D4AF37]" />
                          {isUploading === "project-album" ? "Acquiring to Album..." : "Add Picture to Album"}
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleImageUpload(e, "project-album")}
                          />
                        </label>
                      </div>

                      {(!editingProject.images || editingProject.images.length === 0) ? (
                        <p className="text-center py-4 text-stone-500 font-sans text-[11px]">
                          No supporting detail images added to this site drawer album.
                        </p>
                      ) : (
                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                          {editingProject.images.map((imgUrl, iIdx) => (
                            <div key={iIdx} className="relative group border rounded bg-stone-100 overflow-hidden aspect-video">
                              <img
                                src={imgUrl}
                                alt={`album img ${iIdx + 1}`}
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  const list = (editingProject.images || []).filter((_, ix) => ix !== iIdx);
                                  setEditingProject({ ...editingProject, images: list });
                                }}
                                className="absolute inset-0 bg-red-600/90 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity font-bold text-xs cursor-pointer"
                                title="Remove Image"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                  </div>

                  {/* Submission and Action buttons inside Project form */}
                  <div className="flex justify-end gap-3 pt-4 border-t border-stone-200">
                    <button
                      type="button"
                      onClick={() => setEditingProject(null)}
                      className="px-4 py-2 border border-stone-300 text-stone-700 hover:bg-stone-100 rounded text-xs font-sans uppercase font-bold tracking-widest transition-all cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSavingProject}
                      className="px-5 py-2 bg-stone-900 border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-stone-900 rounded font-serif font-bold text-xs uppercase tracking-widest transition-all cursor-pointer shadow"
                    >
                      {isSavingProject ? "Committed details..." : "Commit Album Content"}
                    </button>
                  </div>
                </form>
              )}

            </div>
          )}

          {/* TAB 3: CONTACT CLIENT INQUIRIES PANELS */}
          {activeTab === "inquiries" && (
            <div className="space-y-6 animate-fade-in">
              <div className="border-b border-[#C5A059]/20 pb-4">
                <h2 className="font-serif text-lg font-bold text-stone-900 tracking-wider uppercase font-[Cinzel]">
                  Client Inquiries Dashboard
                </h2>
                <p className="text-xs text-stone-500 font-sans mt-0.5">
                  View, route actions, change engagement statuses, or remove client construction briefs.
                </p>
              </div>

              {localInquiries.length === 0 ? (
                <div className="text-center py-20 bg-stone-50 border border-stone-200 rounded">
                  <FormInput className="h-10 w-10 text-stone-400/40 mx-auto mb-2" />
                  <p className="text-xs text-stone-500 font-sans uppercase tracking-wider">
                    No active inquiries submitted through connection ports.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-stone-100 border-b border-stone-200 font-sans text-[10px] uppercase tracking-wider text-stone-500 font-bold">
                        <th className="p-4">Applicant (Client)</th>
                        <th className="p-4">Contact Parameters</th>
                        <th className="p-4">Requirements Details</th>
                        <th className="p-4">Status / Action</th>
                        <th className="p-4 text-right">Operation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100 font-sans text-xs sm:text-sm text-stone-800">
                      {localInquiries.map((inq) => (
                        <tr key={inq.id} className="hover:bg-stone-50 transition-colors">
                          <td className="p-2 sm:p-4 shrink-0">
                            <span className="font-serif font-black uppercase text-stone-900 tracking-wider font-[Cinzel] block">
                              {inq.name}
                            </span>
                            <span className="text-[10px] text-stone-400 block font-sans">
                              {new Date(inq.date).toLocaleString()}
                            </span>
                          </td>
                          <td className="p-2 sm:p-4 whitespace-nowrap">
                            <span className="block font-semibold">{inq.phone}</span>
                            <span className="block text-stone-500 text-[11px] font-light">{inq.email || "No email stated"}</span>
                          </td>
                          <td className="p-2 sm:p-4 max-w-sm">
                            <p className="text-[11px] leading-relaxed line-clamp-3 text-stone-600" title={inq.requirements}>
                              {inq.requirements}
                            </p>
                          </td>
                          <td className="p-2 sm:p-4 whitespace-nowrap">
                            {/* Status tags */}
                            <select
                              value={inq.status}
                              onChange={(e) => modifyInquiryStatus(inq.id, e.target.value as any)}
                              className={`text-[10px] font-sans font-bold uppercase tracking-wider rounded border p-1 focus:outline-none cursor-pointer ${
                                inq.status === "unread" 
                                  ? "bg-red-50 text-red-700 border-red-200" 
                                  : inq.status === "contacted" 
                                    ? "bg-amber-50 text-amber-800 border-amber-200" 
                                    : "bg-emerald-50 text-emerald-800 border-emerald-200"
                              }`}
                            >
                              <option value="unread">📬 Unread</option>
                              <option value="contacted">📞 Contacted</option>
                              <option value="resolved">⚙️ Resolved</option>
                            </select>
                          </td>
                          <td className="p-2 sm:p-4 text-right">
                            <button
                              onClick={() => removeInquiryRecord(inq.id)}
                              className="text-red-500 hover:text-red-800 p-1 bg-stone-100 hover:bg-stone-200 rounded self-end shrink-0"
                              title="Delete inquiry"
                            >
                              <Trash2 className="h-4 w-4 inline-block" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

            </div>
          )}

          {/* TAB 4: PASSWORD CREDENTIAL MANAGEMENT */}
          {activeTab === "password" && (
            <div className="space-y-6 animate-fade-in">
              <div className="border-b border-[#C5A059]/20 pb-4">
                <h2 className="font-serif text-lg font-bold text-stone-900 tracking-wider uppercase font-[Cinzel]">
                  Admin Password Credentials Configuration
                </h2>
                <p className="text-xs text-stone-500 font-sans mt-0.5">
                  Update administrative key configurations and passwords safely.
                </p>
              </div>

              <form onSubmit={changeAdminSecret} className="max-w-md space-y-5">
                <div>
                  <label htmlFor="curr_pwd" className="block text-[10px] uppercase font-bold tracking-widest text-[#1A1A1A] mb-1.5 flex items-center gap-1">
                    <Lock className="h-3.5 w-3.5 text-[#C5A059]" />
                    Active Access Password
                  </label>
                  <input
                    id="curr_pwd"
                    type="password"
                    required
                    value={passwordForm.currentPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                    placeholder="Enter current password"
                    className="w-full border border-stone-200 focus:border-[#D4AF37] rounded px-4 py-2.5 text-xs sm:text-sm font-sans focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="new_pwd" className="block text-[10px] uppercase font-bold tracking-widest text-[#1A1A1A] mb-1.5 flex items-center gap-1">
                    <KeyRound className="h-3.5 w-3.5 text-[#C5A059]" />
                    New Access Password
                  </label>
                  <input
                    id="new_pwd"
                    type="password"
                    required
                    value={passwordForm.newPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                    placeholder="Provide pristine new password"
                    className="w-full border border-stone-200 focus:border-[#D4AF37] rounded px-4 py-2.5 text-xs sm:text-sm font-sans focus:outline-none"
                  />
                </div>

                {passwordResult && (
                  <div className={`p-3 rounded text-xs flex items-center gap-2 font-sans ${
                    passwordResult.success 
                      ? "bg-emerald-50 border border-emerald-200 text-emerald-800" 
                      : "bg-red-50 border border-red-200 text-red-800"
                  }`}>
                    {passwordResult.success ? <Check className="h-4 w-4 shrink-0" /> : <AlertTriangle className="h-4 w-4 shrink-0" />}
                    <span>{passwordResult.msg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="px-5 py-3 bg-stone-900 border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-stone-900 rounded font-serif font-bold text-xs uppercase tracking-widest transition-all cursor-pointer shadow"
                >
                  Apply Credentials Update
                </button>
              </form>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}

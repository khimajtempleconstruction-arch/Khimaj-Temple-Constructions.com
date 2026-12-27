import React, { useEffect, useState } from "react";

interface SecurityWrapperProps {
  children: React.ReactNode;
}

export default function SecurityWrapper({ children }: SecurityWrapperProps) {
  const [warningMessage, setWarningMessage] = useState<string | null>(null);

  useEffect(() => {
    // 1. Disable Right Click across entire site
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      showWarning("Architectural blueprints & asset photography are copyright protected.");
    };

    // 2. Disable Key Combinations (S, C, U, F12)
    const handleKeyDown = (e: KeyboardEvent) => {
      // F12
      if (e.key === "F12" || e.keyCode === 123) {
        e.preventDefault();
        showWarning("Developer inspection is disabled for design security.");
        return;
      }

      // Ctrl+S / Cmd+S
      if ((e.ctrlKey || e.metaKey) && (e.key === "s" || e.key === "S" || e.keyCode === 83)) {
        e.preventDefault();
        showWarning("Saving web templates is restricted.");
        return;
      }

      // Ctrl+C / Cmd+C
      if ((e.ctrlKey || e.metaKey) && (e.key === "c" || e.key === "C" || e.keyCode === 67)) {
        e.preventDefault();
        showWarning("Text copying is disabled to protect proprietary specifications.");
        return;
      }

      // Ctrl+U / Cmd+U (View Source)
      if ((e.ctrlKey || e.metaKey) && (e.key === "u" || e.key === "U" || e.keyCode === 85)) {
        e.preventDefault();
        showWarning("Source inspect queries are restricted.");
        return;
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const showWarning = (msg: string) => {
    setWarningMessage(msg);
    setTimeout(() => {
      setWarningMessage(null);
    }, 4000);
  };

  return (
    <div className="no-select">
      {children}

      {/* Floating security notice */}
      {warningMessage && (
        <div id="security-toast" className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-stone-900 border border-[#D4AF37] px-6 py-3 rounded-md shadow-2xl z-9999 text-center animate-bounce">
          <p className="font-serif font-medium text-[#D4AF37] text-xs uppercase tracking-widest flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#D4AF37] animate-ping"></span>
            🛡️ Content Protection Triggered
          </p>
          <p className="text-stone-300 text-[11px] mt-1 font-sans">
            {warningMessage}
          </p>
        </div>
      )}
    </div>
  );
}

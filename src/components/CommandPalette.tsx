"use client";

import { useEffect, useState, useCallback } from "react";
import { Command } from "cmdk";
import { profile } from "@/content/profile";
import { useTheme } from "@/hooks/useTheme";
import { useToast } from "./Toast";

interface CommandPaletteProps {
  onOpenBuildLog: () => void;
  onOpenEasterEgg: () => void;
}

export default function CommandPalette({
  onOpenBuildLog,
  onOpenEasterEgg,
}: CommandPaletteProps) {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { toast } = useToast();

  // ⌘K / Ctrl+K listener
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  const scrollTo = useCallback((id: string) => {
    setOpen(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }, []);

  const copyEmail = useCallback(() => {
    navigator.clipboard.writeText(profile.links.email).then(() => {
      toast("Email copied to clipboard");
    });
    setOpen(false);
  }, [toast]);

  const handleToggleTheme = useCallback(() => {
    toggleTheme();
    setOpen(false);
  }, [toggleTheme]);

  const handleBuildLog = useCallback(() => {
    setOpen(false);
    setTimeout(onOpenBuildLog, 100);
  }, [onOpenBuildLog]);

  const handleEasterEgg = useCallback(() => {
    setOpen(false);
    setTimeout(onOpenEasterEgg, 100);
  }, [onOpenEasterEgg]);

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Command menu"
    >
      <Command.Input placeholder="Jump to, toggle theme, copy email…" />
      <Command.List>
        <Command.Empty>No results found.</Command.Empty>

        <Command.Group heading="Navigate">
          {profile.sections.map((section) => (
            <Command.Item
              key={section.id}
              onSelect={() => scrollTo(section.id)}
              value={`go to ${section.label}`}
            >
              <span className="text-xs" aria-hidden="true">→</span>
              <span>{section.label}</span>
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Separator />

        <Command.Group heading="Actions">
          <Command.Item onSelect={handleToggleTheme} value="toggle theme">
            <span className="text-xs" aria-hidden="true">
              {theme === "paper" ? "☽" : "☼"}
            </span>
            <span>
              Switch to {theme === "paper" ? "Night Gallery" : "Paper"}
            </span>
          </Command.Item>
          <Command.Item onSelect={copyEmail} value="copy email">
            <span className="text-xs" aria-hidden="true">✉</span>
            <span>Copy email</span>
          </Command.Item>
          <Command.Item onSelect={handleBuildLog} value="build log">
            <span className="text-xs" aria-hidden="true">◎</span>
            <span>Open Build Log</span>
          </Command.Item>
          <Command.Item onSelect={handleEasterEgg} value="secret easter egg">
            <span className="text-xs" aria-hidden="true">✦</span>
            <span>Secret</span>
          </Command.Item>
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}

"use client";

import { useState, useEffect, useCallback } from "react";
import { Menu, X, Moon, Sun, Bell, Search } from "lucide-react";
import { SidebarRail } from "./SidebarRail";
import { Sidebar } from "./Sidebar";

interface AppShellProps {
    children: React.ReactNode;
}

const SIDEBAR_STORAGE_KEY = "sidebar-collapsed";

export function AppShell({ children }: AppShellProps) {
    const [isCollapsed, setIsCollapsed] = useState(true);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [isDark, setIsDark] = useState(false);
    const [mounted, setMounted] = useState(false);

    // Load state from localStorage on mount
    useEffect(() => {
        setMounted(true);
        const savedState = localStorage.getItem(SIDEBAR_STORAGE_KEY);
        if (savedState !== null) {
            setIsCollapsed(savedState === "true");
        }

        // Check for dark mode preference
        const darkMode =
            localStorage.getItem("theme") === "dark" ||
            (!localStorage.getItem("theme") &&
                window.matchMedia("(prefers-color-scheme: dark)").matches);
        setIsDark(darkMode);
        if (darkMode) {
            document.documentElement.classList.add("dark");
        }
    }, []);

    // Save collapsed state to localStorage
    const toggleCollapsed = useCallback(() => {
        setIsCollapsed((prev) => {
            const newState = !prev;
            localStorage.setItem(SIDEBAR_STORAGE_KEY, String(newState));
            return newState;
        });
    }, []);

    // Toggle dark mode
    const toggleDarkMode = useCallback(() => {
        setIsDark((prev) => {
            const newState = !prev;
            localStorage.setItem("theme", newState ? "dark" : "light");
            if (newState) {
                document.documentElement.classList.add("dark");
            } else {
                document.documentElement.classList.remove("dark");
            }
            return newState;
        });
    }, []);

    // Handle mobile menu toggle
    const toggleMobile = useCallback(() => {
        setIsMobileOpen((prev) => !prev);
    }, []);

    // Close mobile menu on escape key
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setIsMobileOpen(false);
            }
        };
        document.addEventListener("keydown", handleEscape);
        return () => document.removeEventListener("keydown", handleEscape);
    }, []);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isMobileOpen]);

    if (!mounted) {
        return (
            <div className="flex h-screen bg-slate-50 dark:bg-slate-950">
                <div className="w-16 bg-slate-900" />
                <div className="flex-1" />
            </div>
        );
    }

    return (
        <div className="flex h-screen bg-slate-50 dark:bg-slate-950">
            {/* Desktop Sidebar - Either Rail OR Expanded Panel, not both */}
            <aside
                className={`hidden transition-all duration-300 ease-in-out lg:block ${isCollapsed ? "w-16" : "w-[280px]"
                    }`}
            >
                {isCollapsed ? (
                    <SidebarRail onToggle={toggleCollapsed} />
                ) : (
                    <Sidebar onToggle={toggleCollapsed} />
                )}
            </aside>

            {/* Mobile Overlay */}
            <div
                className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity lg:hidden ${isMobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
                    }`}
                onClick={() => setIsMobileOpen(false)}
                aria-hidden="true"
            />

            {/* Mobile Sidebar Drawer */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 w-[280px] transform transition-transform duration-300 ease-in-out lg:hidden ${isMobileOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <Sidebar onToggle={() => setIsMobileOpen(false)} />
            </aside>

            {/* Main Content Area */}
            <div className="flex flex-1 flex-col overflow-hidden">
                {/* Header */}
                <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 dark:border-slate-700 dark:bg-slate-900 lg:px-6">
                    {/* Left: Mobile Menu Button */}
                    <div className="flex items-center gap-4">
                        <button
                            onClick={toggleMobile}
                            className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 lg:hidden"
                            aria-label={isMobileOpen ? "Close menu" : "Open menu"}
                        >
                            {isMobileOpen ? (
                                <X className="h-5 w-5" />
                            ) : (
                                <Menu className="h-5 w-5" />
                            )}
                        </button>

                        {/* Search */}
                        <div className="hidden items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 dark:bg-slate-800 sm:flex">
                            <Search className="h-4 w-4 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="w-48 bg-transparent text-sm text-slate-600 placeholder-slate-400 outline-none dark:text-slate-200 dark:placeholder-slate-500 lg:w-64"
                            />
                            <kbd className="hidden rounded bg-slate-200 px-1.5 py-0.5 text-xs text-slate-500 dark:bg-slate-700 dark:text-slate-400 md:inline">
                                ⌘K
                            </kbd>
                        </div>
                    </div>

                    {/* Right: Actions */}
                    <div className="flex items-center gap-2">
                        {/* Theme Toggle */}
                        <button
                            onClick={toggleDarkMode}
                            className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                        >
                            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                        </button>

                        {/* Notifications */}
                        <button
                            className="relative rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                            aria-label="Notifications"
                        >
                            <Bell className="h-5 w-5" />
                            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
                        </button>

                        {/* User Avatar (Mobile) */}
                        <button
                            className="h-8 w-8 overflow-hidden rounded-full bg-gradient-to-br from-orange-400 to-orange-600 lg:hidden"
                            aria-label="User menu"
                        >
                            <div className="flex h-full w-full items-center justify-center text-sm font-medium text-white">
                                PK
                            </div>
                        </button>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto p-4 lg:p-6">{children}</main>
            </div>
        </div>
    );
}

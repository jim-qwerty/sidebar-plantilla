"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plus, HelpCircle } from "lucide-react";
import { mainNavItems, railDots, colorMap, userProfile } from "./nav";

interface SidebarRailProps {
    onToggle: () => void;
}

export function SidebarRail({ onToggle }: SidebarRailProps) {
    const pathname = usePathname();

    const isActive = (href: string) => {
        if (href === "/dashboard") return pathname === href;
        return pathname.startsWith(href);
    };

    return (
        <div className="flex h-full w-16 flex-col items-center border-r border-slate-200 bg-slate-900 py-4 dark:border-slate-700 dark:bg-slate-950">
            {/* Logo */}
            <button
                onClick={onToggle}
                className="mb-6 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-white transition-colors hover:bg-blue-700"
                aria-label="Toggle sidebar"
            >
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="h-5 w-5"
                >
                    <path d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            </button>

            {/* Main Navigation Icons */}
            <nav className="flex flex-1 flex-col items-center gap-1">
                {mainNavItems.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.href);

                    return (
                        <div key={item.href} className="group relative">
                            <Link
                                href={item.href}
                                className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors ${active
                                        ? "bg-blue-600 text-white"
                                        : "text-slate-400 hover:bg-slate-800 hover:text-white"
                                    }`}
                                aria-label={item.label}
                            >
                                <Icon className="h-5 w-5" />
                                {item.badge && (
                                    <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-medium text-white">
                                        {item.badge.length > 1 ? "•" : item.badge}
                                    </span>
                                )}
                            </Link>

                            {/* Tooltip */}
                            <div className="pointer-events-none absolute left-full top-1/2 z-50 ml-2 -translate-y-1/2 whitespace-nowrap rounded-md bg-slate-800 px-2 py-1 text-sm text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 dark:bg-slate-700">
                                {item.label}
                                <div className="absolute -left-1 top-1/2 -translate-y-1/2 border-4 border-transparent border-r-slate-800 dark:border-r-slate-700" />
                            </div>
                        </div>
                    );
                })}

                {/* Separator */}
                <div className="my-2 h-px w-8 bg-slate-700" />

                {/* Colored Dots */}
                {railDots.map((dot, index) => (
                    <div key={index} className="group relative">
                        <Link
                            href={dot.href}
                            className="flex h-8 w-8 items-center justify-center"
                            aria-label={`Project ${dot.color}`}
                        >
                            <span
                                className={`h-2.5 w-2.5 rounded-full ${colorMap[dot.color]} transition-transform hover:scale-125`}
                            />
                        </Link>
                        <div className="pointer-events-none absolute left-full top-1/2 z-50 ml-2 -translate-y-1/2 whitespace-nowrap rounded-md bg-slate-800 px-2 py-1 text-sm text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 dark:bg-slate-700">
                            Project
                        </div>
                    </div>
                ))}

                {/* Add Button */}
                <div className="group relative">
                    <button
                        className="mt-1 flex h-8 w-8 items-center justify-center text-slate-400 transition-colors hover:text-white"
                        aria-label="Add project"
                    >
                        <Plus className="h-4 w-4" />
                    </button>
                    <div className="pointer-events-none absolute left-full top-1/2 z-50 ml-2 -translate-y-1/2 whitespace-nowrap rounded-md bg-slate-800 px-2 py-1 text-sm text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 dark:bg-slate-700">
                        Add project
                    </div>
                </div>
            </nav>

            {/* Bottom Section */}
            <div className="flex flex-col items-center gap-2">
                {/* Help */}
                <div className="group relative">
                    <button
                        className="flex h-10 w-10 items-center justify-center text-slate-400 transition-colors hover:text-white"
                        aria-label="Help"
                    >
                        <HelpCircle className="h-5 w-5" />
                    </button>
                    <div className="pointer-events-none absolute left-full top-1/2 z-50 ml-2 -translate-y-1/2 whitespace-nowrap rounded-md bg-slate-800 px-2 py-1 text-sm text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 dark:bg-slate-700">
                        Help
                    </div>
                </div>

                {/* Avatar */}
                <div className="group relative">
                    <button
                        className="flex h-10 w-10 items-center justify-center"
                        aria-label="User profile"
                    >
                        <div className="h-8 w-8 overflow-hidden rounded-full bg-gradient-to-br from-orange-400 to-orange-600 ring-2 ring-slate-700">
                            <div className="flex h-full w-full items-center justify-center text-sm font-medium text-white">
                                {userProfile.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                            </div>
                        </div>
                    </button>
                    <div className="pointer-events-none absolute left-full top-1/2 z-50 ml-2 -translate-y-1/2 whitespace-nowrap rounded-md bg-slate-800 px-2 py-1 text-sm text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 dark:bg-slate-700">
                        {userProfile.name}
                    </div>
                </div>
            </div>
        </div>
    );
}

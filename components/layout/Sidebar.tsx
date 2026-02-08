"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    ChevronDown,
    ChevronUp,
    HelpCircle,
    Plus,
    ChevronRight,
    Copy,
    PanelLeftClose,
} from "lucide-react";
import {
    mainNavItems,
    projectItems,
    colorMap,
    userProfile,
    NavItem,
} from "./nav";

interface SidebarProps {
    onToggle: () => void;
}

export function Sidebar({ onToggle }: SidebarProps) {
    const pathname = usePathname();
    const [expandedItems, setExpandedItems] = useState<string[]>(["Settings"]);

    const isActive = (href: string) => {
        return pathname === href || pathname.startsWith(href + "/");
    };

    const isExactActive = (href: string) => {
        return pathname === href;
    };

    const toggleExpand = (label: string) => {
        setExpandedItems((prev) =>
            prev.includes(label)
                ? prev.filter((item) => item !== label)
                : [...prev, label]
        );
    };

    const renderNavItem = (item: NavItem, isChild = false) => {
        const Icon = item.icon;
        const hasChildren = item.children && item.children.length > 0;
        const isExpanded = expandedItems.includes(item.label);
        const active = isChild ? isExactActive(item.href) : isActive(item.href);

        return (
            <div key={item.label}>
                {hasChildren ? (
                    <button
                        onClick={() => toggleExpand(item.label)}
                        className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${active
                                ? "bg-blue-600/10 text-blue-500"
                                : "text-slate-300 hover:bg-slate-800 hover:text-white"
                            }`}
                        aria-expanded={isExpanded}
                    >
                        <Icon className="h-5 w-5 shrink-0" />
                        <span className="flex-1 text-left">{item.label}</span>
                        {isExpanded ? (
                            <ChevronUp className="h-4 w-4 text-slate-500" />
                        ) : (
                            <ChevronDown className="h-4 w-4 text-slate-500" />
                        )}
                    </button>
                ) : (
                    <Link
                        href={item.href}
                        className={`group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${active
                                ? "bg-blue-600 text-white"
                                : "text-slate-300 hover:bg-slate-800 hover:text-white"
                            }`}
                    >
                        {active && (
                            <span className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-blue-400" />
                        )}
                        <Icon className="h-5 w-5 shrink-0" />
                        <span className="flex-1">{item.label}</span>
                        {item.badge && (
                            <span
                                className={`rounded-full px-2 py-0.5 text-xs font-medium ${item.badgeVariant === "primary"
                                        ? "bg-blue-500/20 text-blue-400"
                                        : "bg-slate-700 text-slate-300"
                                    }`}
                            >
                                {item.badge}
                            </span>
                        )}
                    </Link>
                )}

                {/* Children */}
                {hasChildren && (
                    <div
                        className={`overflow-hidden transition-all duration-200 ${isExpanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                            }`}
                    >
                        <div className="ml-8 mt-1 space-y-1 border-l border-slate-700 pl-3">
                            {item.children?.map((child) => {
                                const childActive = isExactActive(child.href);
                                return (
                                    <Link
                                        key={child.href}
                                        href={child.href}
                                        className={`relative flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${childActive
                                                ? "bg-blue-600/10 font-medium text-blue-400"
                                                : "text-slate-400 hover:bg-slate-800 hover:text-white"
                                            }`}
                                    >
                                        {childActive && (
                                            <span className="absolute -left-3 top-1/2 h-6 w-0.5 -translate-y-1/2 bg-blue-500" />
                                        )}
                                        <span className="flex-1">{child.label}</span>
                                        {child.badge && (
                                            <span className="rounded-full bg-slate-700 px-2 py-0.5 text-xs font-medium text-slate-300">
                                                {child.badge}
                                            </span>
                                        )}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="flex h-full w-full flex-col bg-slate-900">
            {/* Header */}
            <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-4">
                <button
                    onClick={onToggle}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white transition-colors hover:bg-blue-700"
                    aria-label="Collapse sidebar"
                >
                    <ChevronRight className="h-4 w-4" />
                </button>
                <span className="text-lg font-semibold text-white">tabler</span>
                <button
                    className="ml-auto rounded-md p-1.5 text-slate-500 transition-colors hover:bg-slate-800 hover:text-slate-300"
                    aria-label="Collapse panel"
                >
                    <Copy className="h-4 w-4" />
                </button>
            </div>

            {/* Main Navigation */}
            <nav className="flex-1 overflow-y-auto px-3 py-4 scrollbar-thin">
                <div className="space-y-1">
                    {mainNavItems.map((item) => renderNavItem(item))}
                </div>

                {/* Projects Section */}
                <div className="mt-6">
                    <h3 className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Projects
                    </h3>
                    <div className="space-y-1">
                        {projectItems.map((project) => (
                            <Link
                                key={project.label}
                                href={project.href}
                                className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
                            >
                                {project.isAction ? (
                                    <Plus className="h-4 w-4 text-slate-500" />
                                ) : (
                                    <span
                                        className={`h-2.5 w-2.5 rounded-full ${colorMap[project.color]}`}
                                    />
                                )}
                                <span>{project.label}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </nav>

            {/* Bottom Section */}
            <div className="border-t border-slate-800 p-3">
                {/* Help */}
                <Link
                    href="/help"
                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
                >
                    <HelpCircle className="h-5 w-5" />
                    <span>Help & getting started</span>
                </Link>

                {/* User Profile */}
                <div className="mt-2 flex items-center gap-3 rounded-lg bg-slate-800/50 px-3 py-3">
                    <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-orange-400 to-orange-600">
                        <div className="flex h-full w-full items-center justify-center text-sm font-medium text-white">
                            {userProfile.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                        </div>
                    </div>
                    <div className="flex-1 overflow-hidden">
                        <p className="truncate text-sm font-medium text-white">
                            {userProfile.name}
                        </p>
                        <p className="truncate text-xs text-slate-400">{userProfile.role}</p>
                    </div>
                    <button
                        className="rounded-md p-1 text-slate-500 transition-colors hover:bg-slate-700 hover:text-slate-300"
                        aria-label="User menu"
                    >
                        <ChevronDown className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}

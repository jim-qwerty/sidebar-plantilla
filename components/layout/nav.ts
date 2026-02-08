import {
    Home,
    Users,
    FolderOpen,
    Calendar,
    FileText,
    BarChart3,
    Settings,
    User,
    UserCircle,
    Shield,
    Puzzle,
    CreditCard,
    HelpCircle,
    Plus,
    LucideIcon,
} from "lucide-react";

export interface NavItem {
    label: string;
    href: string;
    icon: LucideIcon;
    badge?: string;
    badgeVariant?: "default" | "primary";
    children?: Omit<NavItem, "icon" | "children">[];
}

export interface ProjectItem {
    label: string;
    href: string;
    color: "blue" | "green" | "cyan" | "red" | "yellow" | "purple";
    isAction?: boolean;
}

export interface RailDot {
    color: "blue" | "green" | "cyan" | "red" | "yellow";
    href: string;
}

export const mainNavItems: NavItem[] = [
    {
        label: "Dashboard",
        href: "/dashboard",
        icon: Home,
    },
    {
        label: "Team",
        href: "/team",
        icon: Users,
    },
    {
        label: "Projects",
        href: "/projects",
        icon: FolderOpen,
    },
    {
        label: "Calendar",
        href: "/calendar",
        icon: Calendar,
    },
    {
        label: "Documents",
        href: "/documents",
        icon: FileText,
        children: [
            { label: "All Documents", href: "/documents" },
            { label: "Shared", href: "/documents/shared" },
            { label: "Drafts", href: "/documents/drafts" },
        ],
    },
    {
        label: "Reports",
        href: "/reports",
        icon: BarChart3,
        badge: "12",
        badgeVariant: "primary",
    },
    {
        label: "Settings",
        href: "/settings",
        icon: Settings,
        children: [
            { label: "My details", href: "/settings/details" },
            { label: "My profile", href: "/settings/profile", badge: "2" },
            { label: "Security", href: "/settings/security" },
            { label: "Integrations", href: "/settings/integrations" },
            { label: "Billing", href: "/settings/billing", badge: "1" },
        ],
    },
];

export const projectItems: ProjectItem[] = [
    { label: "Personal", href: "/projects/personal", color: "blue" },
    { label: "Business", href: "/projects/business", color: "green" },
    { label: "Travel", href: "/projects/travel", color: "cyan" },
    { label: "Calendar", href: "/projects/new", color: "blue", isAction: true },
];

export const railDots: RailDot[] = [
    { color: "red", href: "/projects/urgent" },
    { color: "blue", href: "/projects/personal" },
    { color: "green", href: "/projects/business" },
    { color: "blue", href: "/projects/travel" },
];

export const userProfile = {
    name: "Pawel Kuna",
    role: "UI Designer",
    avatar: "/avatar.jpg",
};

export const colorMap = {
    blue: "bg-blue-500",
    green: "bg-green-500",
    cyan: "bg-cyan-500",
    red: "bg-red-500",
    yellow: "bg-yellow-500",
    purple: "bg-purple-500",
} as const;

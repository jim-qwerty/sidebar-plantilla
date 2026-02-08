export default function DashboardPage() {
    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Dashboard
                </h1>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Welcome back! Here&apos;s an overview of your workspace.
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                    { label: "Total Revenue", value: "$45,231.89", change: "+20.1%" },
                    { label: "Subscriptions", value: "+2350", change: "+180.1%" },
                    { label: "Sales", value: "+12,234", change: "+19%" },
                    { label: "Active Now", value: "+573", change: "+201" },
                ].map((stat) => (
                    <div
                        key={stat.label}
                        className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900"
                    >
                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                            {stat.label}
                        </p>
                        <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
                            {stat.value}
                        </p>
                        <p className="mt-1 text-sm text-green-600 dark:text-green-400">
                            {stat.change} from last month
                        </p>
                    </div>
                ))}
            </div>

            {/* Content Placeholder */}
            <div className="grid gap-4 lg:grid-cols-7">
                <div className="col-span-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                        Overview
                    </h2>
                    <div className="mt-4 flex h-[350px] items-center justify-center rounded-lg border-2 border-dashed border-slate-200 dark:border-slate-700">
                        <p className="text-slate-400 dark:text-slate-500">
                            Chart placeholder
                        </p>
                    </div>
                </div>
                <div className="col-span-3 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                        Recent Activity
                    </h2>
                    <div className="mt-4 space-y-4">
                        {[
                            { name: "Olivia Martin", action: "Subscribed", time: "2m ago" },
                            { name: "Jackson Lee", action: "Made a purchase", time: "5m ago" },
                            { name: "Isabella Nguyen", action: "Signed up", time: "10m ago" },
                            { name: "William Kim", action: "Updated profile", time: "15m ago" },
                        ].map((activity) => (
                            <div
                                key={activity.name}
                                className="flex items-center gap-4 rounded-lg p-2 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800"
                            >
                                <div className="h-10 w-10 shrink-0 rounded-full bg-gradient-to-br from-blue-400 to-blue-600" />
                                <div className="flex-1 overflow-hidden">
                                    <p className="truncate font-medium text-slate-900 dark:text-white">
                                        {activity.name}
                                    </p>
                                    <p className="truncate text-sm text-slate-500 dark:text-slate-400">
                                        {activity.action}
                                    </p>
                                </div>
                                <span className="text-xs text-slate-400 dark:text-slate-500">
                                    {activity.time}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

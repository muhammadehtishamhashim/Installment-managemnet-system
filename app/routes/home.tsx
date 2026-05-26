import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { 
  Smartphone, 
  TrendingUp, 
  AlertCircle, 
  ShieldAlert, 
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  Users
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import type { Route } from "./+types/home";
import { useTheme } from "~/components/layout/ThemeProvider";
import { getDashboardStats, getActivity } from "~/lib/db.server";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Dashboard | InstaManage" },
    { name: "description", content: "Executive Dashboard for Installment Management System" },
  ];
}

export async function loader() {
  const stats = getDashboardStats();
  const recentActivity = getActivity();
  return { stats, recentActivity };
}

const revenueData = [
  { name: 'Jan', expected: 4000, received: 3800 },
  { name: 'Feb', expected: 4200, received: 4000 },
  { name: 'Mar', expected: 5000, received: 4200 },
  { name: 'Apr', expected: 4800, received: 4600 },
  { name: 'May', expected: 5500, received: 5000 },
  { name: 'Jun', expected: 6000, received: 5800 },
];

const alerts = [
  { id: 1, message: "5 customers missed payments yesterday", severity: "high" },
  { id: 2, message: "3 devices pending IMEI verification", severity: "medium" },
  { id: 3, message: "Monthly revenue target at 85%", severity: "low" },
];

export default function Home({ loaderData }: Route.ComponentProps) {
  const { theme } = useTheme();
  const { stats, recentActivity } = loaderData;
  
  const chartAxisColor = theme === 'dark' ? '#94a3b8' : '#64748b';
  const chartGridColor = theme === 'dark' ? '#334155' : '#e2e8f0';
  const chartTooltipBg = theme === 'dark' ? '#0f172a' : '#ffffff';
  const chartTooltipBorder = theme === 'dark' ? '#1e293b' : '#e2e8f0';
  const chartTooltipText = theme === 'dark' ? '#f1f5f9' : '#0f172a';
  const chartCursorFill = theme === 'dark' ? '#1e293b' : '#f1f5f9';

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Executive Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back, Rizwan. Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20 px-3 py-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
            System Online
          </Badge>
          <div className="text-sm text-muted-foreground bg-card border border-border px-3 py-1 rounded-full">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
          </div>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-card border-border backdrop-blur-sm hover:border-border/80 transition-colors shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Active Plans</CardTitle>
            <div className="h-8 w-8 rounded-full bg-blue-500/10 flex items-center justify-center">
              <Smartphone className="h-4 w-4 text-blue-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{stats.activePlansCount}</div>
            <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1 flex items-center">
              <ArrowUpRight className="h-3 w-3 mr-1" />
              +12% from last month
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-card border-border backdrop-blur-sm hover:border-border/80 transition-colors shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Overdue Amount</CardTitle>
            <div className="h-8 w-8 rounded-full bg-destructive/10 flex items-center justify-center">
              <AlertCircle className="h-4 w-4 text-destructive" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">Rs. {(stats.overdueAmount / 1000).toFixed(0)}k</div>
            <p className="text-xs text-destructive mt-1 flex items-center">
              <ArrowUpRight className="h-3 w-3 mr-1" />
              +5% from last week
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border backdrop-blur-sm hover:border-border/80 transition-colors shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Collections Today</CardTitle>
            <div className="h-8 w-8 rounded-full bg-emerald-500/10 flex items-center justify-center">
              <DollarSign className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">Rs. 125k</div>
            <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1 flex items-center">
              <ArrowUpRight className="h-3 w-3 mr-1" />
              85% of daily target
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border backdrop-blur-sm hover:border-border/80 transition-colors shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Blocked Devices</CardTitle>
            <div className="h-8 w-8 rounded-full bg-amber-500/10 flex items-center justify-center">
              <ShieldAlert className="h-4 w-4 text-amber-600 dark:text-amber-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{stats.blockedDevicesCount}</div>
            <p className="text-xs text-muted-foreground mt-1 flex items-center">
              <ArrowDownRight className="h-3 w-3 mr-1" />
              -2 since yesterday
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Revenue Chart */}
        <Card className="col-span-4 bg-card border-border shadow-sm">
          <CardHeader>
            <CardTitle className="text-card-foreground">Revenue Overview</CardTitle>
            <CardDescription className="text-muted-foreground">Expected vs Received payments over the last 6 months.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={chartGridColor} vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    stroke={chartAxisColor} 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis 
                    stroke={chartAxisColor} 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                    tickFormatter={(value) => `Rs.${value}`}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: chartTooltipBg, borderColor: chartTooltipBorder, color: chartTooltipText }}
                    itemStyle={{ color: chartTooltipText }}
                    cursor={{fill: chartCursorFill}}
                  />
                  <Bar dataKey="expected" name="Expected" fill="#3b82f6" radius={[4, 4, 0, 0]} maxBarSize={40} />
                  <Bar dataKey="received" name="Received" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Right Column: Alerts & Activity */}
        <div className="col-span-3 space-y-4">
          {/* Actionable Alerts Widget */}
          <Card className="bg-card border-border shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-card-foreground text-lg flex items-center">
                <AlertCircle className="w-5 h-5 mr-2 text-destructive" />
                Action Required
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {alerts.map((alert) => (
                  <div key={alert.id} className="flex items-start space-x-3 p-3 rounded-lg bg-muted/50 border border-border">
                    {alert.severity === 'high' && <div className="w-2 h-2 mt-2 rounded-full bg-destructive shrink-0" />}
                    {alert.severity === 'medium' && <div className="w-2 h-2 mt-2 rounded-full bg-amber-500 shrink-0" />}
                    {alert.severity === 'low' && <div className="w-2 h-2 mt-2 rounded-full bg-blue-500 shrink-0" />}
                    <div className="flex-1 text-sm text-foreground">
                      {alert.message}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity Feed */}
          <Card className="bg-card border-border flex-1 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-card-foreground text-lg">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity: any) => (
                  <div key={activity.id} className="flex items-start gap-4">
                    <div className="mt-0.5">
                      {activity.type === 'success' && <div className="w-2 h-2 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20" />}
                      {activity.type === 'info' && <div className="w-2 h-2 rounded-full bg-blue-500 ring-4 ring-blue-500/20" />}
                      {activity.type === 'danger' && <div className="w-2 h-2 rounded-full bg-destructive ring-4 ring-destructive/20" />}
                      {activity.type === 'warning' && <div className="w-2 h-2 rounded-full bg-amber-500 ring-4 ring-amber-500/20" />}
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium leading-none text-foreground">
                        {activity.action}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {activity.details}
                      </p>
                    </div>
                    <div className="text-xs text-muted-foreground whitespace-nowrap">
                      {activity.time}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

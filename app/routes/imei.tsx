import type { Route } from "./+types/imei";
import { getImeis, blockImei, addImei, getImeiStats } from "~/lib/db.server";
import { Form, useSubmit, useNavigation, useSearchParams } from "react-router";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "~/components/ui/card";
import { Input } from "~/components/ui/input";
import { Button } from "~/components/ui/button";
import { Badge } from "~/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "~/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog";
import { Label } from "~/components/ui/label";
import { 
  Search, 
  Lock, 
  AlertTriangle, 
  ShieldAlert,
  Smartphone,
  Filter
} from "lucide-react";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "IMEI Tracking | InstaManage" },
  ];
}

export async function loader({ request }: Route.LoaderArgs) {
  const url = new URL(request.url);
  const search = url.searchParams.get("q") || undefined;
  const statusFilter = url.searchParams.get("status") || undefined;
  
  const imeiRecords = getImeis(search, statusFilter);
  const stats = getImeiStats();
  
  return { imeiRecords, stats, search, statusFilter };
}

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const intent = formData.get("intent") as string;
  
  if (intent === "block_imei") {
    const id = formData.get("id") as string;
    blockImei(id);
  } else if (intent === "add_device") {
    const imei = formData.get("imei") as string;
    const model = formData.get("model") as string;
    const customer = formData.get("customer") as string;
    addImei(imei, model, customer);
  }
  return null;
}

export default function IMEITracking({ loaderData }: Route.ComponentProps) {
  const { imeiRecords, stats, search, statusFilter } = loaderData;
  const submit = useSubmit();
  const navigation = useNavigation();
  const [searchParams] = useSearchParams();
  const [isAddOpen, setIsAddOpen] = useState(false);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    submit(formData, { method: "get" });
  };

  const setStatusFilter = (status: string | null) => {
    const params = new URLSearchParams(searchParams);
    if (status) {
      params.set("status", status);
    } else {
      params.delete("status");
    }
    submit(params, { method: "get" });
  };

  const handleAddSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.append("intent", "add_device");
    submit(formData, { method: "post" });
    setIsAddOpen(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center">
            <Smartphone className="w-8 h-8 mr-3 text-emerald-500" />
            IMEI Tracking & Control
          </h1>
          <p className="text-muted-foreground mt-1">Manage device states, track lifecycle, and enforce blocking.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive">
            <ShieldAlert className="w-4 h-4 mr-2" />
            Bulk Block
          </Button>
          
          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger className="bg-emerald-600 hover:bg-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-10 px-4 py-2">
              Add New Device
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] bg-card border-border text-foreground">
              <DialogHeader>
                <DialogTitle>Add New Device Record</DialogTitle>
                <DialogDescription className="text-muted-foreground">
                  Register a new IMEI into the system. It will be marked as Active by default.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddSubmit} className="space-y-4 pt-4">
                <div className="grid w-full items-center gap-1.5">
                  <Label htmlFor="imei">IMEI Number (15 digits)</Label>
                  <Input 
                    id="imei" 
                    name="imei" 
                    placeholder="e.g. 352345678901234" 
                    required 
                    minLength={15} 
                    maxLength={15}
                    className="bg-background border-border"
                  />
                </div>
                <div className="grid w-full items-center gap-1.5">
                  <Label htmlFor="model">Device Model</Label>
                  <Input 
                    id="model" 
                    name="model" 
                    placeholder="e.g. iPhone 13 Pro" 
                    required
                    className="bg-background border-border" 
                  />
                </div>
                <div className="grid w-full items-center gap-1.5">
                  <Label htmlFor="customer">Customer Name</Label>
                  <Input 
                    id="customer" 
                    name="customer" 
                    placeholder="e.g. Ali Khan" 
                    required
                    className="bg-background border-border" 
                  />
                </div>
                <DialogFooter className="mt-4">
                  <Button type="button" variant="outline" onClick={() => setIsAddOpen(false)} className="border-border">
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-emerald-600 hover:bg-emerald-500 text-white">
                    Save Record
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        <Card className="col-span-4 md:col-span-1 bg-card border-border h-fit">
          <CardHeader>
            <CardTitle className="text-card-foreground">IMEI Lookup</CardTitle>
            <CardDescription className="text-muted-foreground">Scan or enter 15-digit IMEI</CardDescription>
          </CardHeader>
          <CardContent>
            <Form onSubmit={handleSearch} className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input 
                  name="q"
                  defaultValue={search || ""}
                  placeholder="35..." 
                  className="pl-9 bg-background border-border text-foreground focus-visible:ring-emerald-500"
                />
              </div>
              <Button type="submit" className="w-full bg-secondary hover:bg-secondary/80 text-secondary-foreground border border-border">
                Verify Status / Search
              </Button>
            </Form>
            
            <div className="mt-8 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-medium text-muted-foreground">Quick Filters</h4>
                {statusFilter && (
                   <Button variant="link" size="sm" onClick={() => setStatusFilter(null)} className="h-auto p-0 text-xs text-muted-foreground hover:text-foreground">
                     Clear
                   </Button>
                )}
              </div>
              <div className="space-y-2">
                <Button 
                  variant="ghost" 
                  onClick={() => setStatusFilter("Active")}
                  className={`w-full justify-start text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10 px-3 ${statusFilter === 'Active' ? 'bg-emerald-500/10 ring-1 ring-emerald-500/50' : ''}`}
                >
                  <div className="w-2 h-2 rounded-full bg-emerald-500 mr-2" />
                  Active Devices ({stats.active})
                </Button>
                <Button 
                  variant="ghost" 
                  onClick={() => setStatusFilter("Warning")}
                  className={`w-full justify-start text-amber-600 dark:text-amber-400 hover:bg-amber-500/10 px-3 ${statusFilter === 'Warning' ? 'bg-amber-500/10 ring-1 ring-amber-500/50' : ''}`}
                >
                  <div className="w-2 h-2 rounded-full bg-amber-500 mr-2" />
                  Warnings ({stats.warnings})
                </Button>
                <Button 
                  variant="ghost" 
                  onClick={() => setStatusFilter("Blocked")}
                  className={`w-full justify-start text-destructive hover:bg-destructive/10 px-3 ${statusFilter === 'Blocked' ? 'bg-destructive/20 ring-1 ring-destructive/50' : 'bg-destructive/5'}`}
                >
                  <div className="w-2 h-2 rounded-full bg-destructive mr-2" />
                  Blocked Devices ({stats.blocked})
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-4 md:col-span-3 bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-card-foreground">Device Registry</CardTitle>
              <CardDescription className="text-muted-foreground">Comprehensive list of all tracked IMEIs.</CardDescription>
            </div>
            <Form onSubmit={handleSearch} className="flex items-center gap-2">
              <div className="relative w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input 
                  name="q"
                  defaultValue={search || ""}
                  placeholder="Search customer or model..." 
                  className="pl-8 bg-background border-border text-foreground h-9 text-sm focus-visible:ring-emerald-500"
                />
              </div>
              <Button type="submit" variant="outline" size="icon" className="border-border bg-background text-muted-foreground h-9 w-9">
                <Filter className="h-4 w-4" />
              </Button>
            </Form>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border border-border overflow-hidden">
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="text-muted-foreground font-semibold">IMEI</TableHead>
                    <TableHead className="text-muted-foreground font-semibold">Model</TableHead>
                    <TableHead className="text-muted-foreground font-semibold">Customer</TableHead>
                    <TableHead className="text-muted-foreground font-semibold">Status</TableHead>
                    <TableHead className="text-muted-foreground font-semibold">Last Ping</TableHead>
                    <TableHead className="text-muted-foreground font-semibold text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {imeiRecords.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                        No devices found matching your criteria.
                      </TableCell>
                    </TableRow>
                  )}
                  {imeiRecords.map((record: any) => (
                    <TableRow key={record.id} className="border-border hover:bg-muted/50 transition-colors">
                      <TableCell className="font-mono text-foreground">{record.imei}</TableCell>
                      <TableCell className="text-foreground font-medium">{record.model}</TableCell>
                      <TableCell className="text-muted-foreground">{record.customer}</TableCell>
                      <TableCell>
                        {record.status === 'Active' && (
                          <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20">Active</Badge>
                        )}
                        {record.status === 'Warning' && (
                          <Badge variant="outline" className="bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20">Warning</Badge>
                        )}
                        {record.status === 'Blocked' && (
                          <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20 flex w-fit items-center">
                            <Lock className="w-3 h-3 mr-1" /> Blocked
                          </Badge>
                        )}
                        {record.status === 'Pending Block' && (
                          <Badge variant="outline" className="bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20 flex w-fit items-center animate-pulse">
                            <AlertTriangle className="w-3 h-3 mr-1" /> Pending
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">{record.lastPing}</TableCell>
                      <TableCell className="text-right">
                        {record.status !== "Blocked" ? (
                           <Button 
                             variant="outline" 
                             size="sm" 
                             className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground ml-2"
                             onClick={() => {
                               const formData = new FormData();
                               formData.append("intent", "block_imei");
                               formData.append("id", record.id);
                               submit(formData, { method: "post" });
                             }}
                             disabled={navigation.state !== 'idle'}
                           >
                             Block IMEI
                           </Button>
                        ) : (
                          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground hover:bg-accent">
                            View Details
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

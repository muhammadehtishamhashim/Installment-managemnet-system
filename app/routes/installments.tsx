import type { Route } from "./+types/installments";
import { getInstallments, recordPayment, addInstallmentPlan } from "~/lib/db.server";
import { Form, useSubmit, useNavigation, useSearchParams } from "react-router";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { Badge } from "~/components/ui/badge";
import { Input } from "~/components/ui/input";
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
  FileText,
  CheckCircle2,
  XCircle,
  Clock,
  MoreHorizontal,
  Search
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Installments | InstaManage" },
  ];
}

export async function loader({ request }: Route.LoaderArgs) {
  const url = new URL(request.url);
  const search = url.searchParams.get("q") || undefined;
  
  const installmentsData = getInstallments(search);
  return { installmentsData, search };
}

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const intent = formData.get("intent") as string;
  
  if (intent === "record_payment") {
    const id = formData.get("id") as string;
    const amount = parseInt(formData.get("amount") as string, 10);
    if (id && amount) {
      recordPayment(id, amount);
    }
  } else if (intent === "add_plan") {
    const customer = formData.get("customer") as string;
    const phone = formData.get("phone") as string;
    const device = formData.get("device") as string;
    const totalAmount = parseInt(formData.get("totalAmount") as string, 10);
    const downPayment = parseInt(formData.get("downPayment") as string, 10) || 0;
    const nextDueDate = formData.get("nextDueDate") as string;
    
    addInstallmentPlan(customer, phone, device, totalAmount, downPayment, nextDueDate);
  }
  return null;
}

export default function Installments({ loaderData }: Route.ComponentProps) {
  const { installmentsData, search } = loaderData;
  const submit = useSubmit();
  const navigation = useNavigation();
  
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [paymentPlanId, setPaymentPlanId] = useState<string | null>(null);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    submit(formData, { method: "get" });
  };

  const handleAddSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.append("intent", "add_plan");
    submit(formData, { method: "post" });
    setIsAddOpen(false);
  };

  const handlePaymentSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.append("intent", "record_payment");
    if (paymentPlanId) {
      formData.append("id", paymentPlanId);
    }
    submit(formData, { method: "post" });
    setPaymentPlanId(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center">
            <FileText className="w-8 h-8 mr-3 text-blue-500" />
            Installment Plans
          </h1>
          <p className="text-muted-foreground mt-1">Manage active plans, record payments, and track overdue accounts.</p>
        </div>
        <div className="flex items-center gap-3">
          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger className="bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-10 px-4 py-2">
              Create New Plan
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] bg-card border-border text-foreground">
              <DialogHeader>
                <DialogTitle>Create Installment Plan</DialogTitle>
                <DialogDescription className="text-muted-foreground">
                  Set up a new device installment plan for a customer.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddSubmit} className="space-y-4 pt-2">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="customer">Customer Name</Label>
                    <Input id="customer" name="customer" placeholder="Ali Khan" required className="bg-background border-border" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" name="phone" placeholder="0300-1234567" required className="bg-background border-border" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="device">Device / Product</Label>
                  <Input id="device" name="device" placeholder="Samsung S24 Ultra" required className="bg-background border-border" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="totalAmount">Total Amount (Rs.)</Label>
                    <Input id="totalAmount" name="totalAmount" type="number" min="0" placeholder="200000" required className="bg-background border-border" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="downPayment">Down Payment (Rs.)</Label>
                    <Input id="downPayment" name="downPayment" type="number" min="0" defaultValue="0" className="bg-background border-border" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nextDueDate">Next Due Date</Label>
                  <Input id="nextDueDate" name="nextDueDate" type="date" required className="bg-background border-border" />
                </div>
                <DialogFooter className="mt-4">
                  <Button type="button" variant="outline" onClick={() => setIsAddOpen(false)} className="border-border">
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white">
                    Create Plan
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Card className="bg-card border-border">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-card-foreground">Active Installments Overview</CardTitle>
            <CardDescription className="text-muted-foreground">A detailed view of all customer installment plans.</CardDescription>
          </div>
          <Form onSubmit={handleSearch} className="flex items-center gap-2">
            <div className="relative w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                name="q"
                defaultValue={search || ""}
                placeholder="Search plans, customers..." 
                className="pl-8 bg-background border-border text-foreground h-9 text-sm focus-visible:ring-blue-500"
              />
            </div>
            <Button type="submit" variant="secondary" className="h-9">Search</Button>
          </Form>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border border-border overflow-hidden">
            <Table>
              <TableHeader className="bg-muted/50">
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground font-semibold">Invoice ID</TableHead>
                  <TableHead className="text-muted-foreground font-semibold">Customer</TableHead>
                  <TableHead className="text-muted-foreground font-semibold">Device</TableHead>
                  <TableHead className="text-muted-foreground font-semibold">Amount Progress</TableHead>
                  <TableHead className="text-muted-foreground font-semibold">Next Due</TableHead>
                  <TableHead className="text-muted-foreground font-semibold">Status</TableHead>
                  <TableHead className="text-muted-foreground font-semibold text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {installmentsData.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                      No installment plans found.
                    </TableCell>
                  </TableRow>
                )}
                {installmentsData.map((plan: any) => (
                  <TableRow key={plan.id} className="border-border hover:bg-muted/50 transition-colors">
                    <TableCell className="font-medium text-foreground">{plan.id}</TableCell>
                    <TableCell>
                      <div className="text-foreground">{plan.customer}</div>
                      <div className="text-xs text-muted-foreground">{plan.phone}</div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{plan.device}</TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1 w-32">
                        <div className="flex justify-between text-xs">
                          <span className="text-emerald-500">Rs. {plan.paidAmount.toLocaleString()}</span>
                          <span className="text-muted-foreground">Rs. {plan.totalAmount.toLocaleString()}</span>
                        </div>
                        <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${plan.status === 'Completed' ? 'bg-emerald-500' : 'bg-blue-500'}`} 
                            style={{ width: `${(plan.paidAmount / plan.totalAmount) * 100}%` }}
                          />
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-foreground text-sm">
                      {plan.nextDueDate}
                      {plan.status === 'Overdue' && (
                        <div className="text-xs text-destructive mt-0.5">Past Due</div>
                      )}
                    </TableCell>
                    <TableCell>
                      {plan.status === 'On Track' && (
                        <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20 flex w-fit items-center">
                          <CheckCircle2 className="w-3 h-3 mr-1" /> On Track
                        </Badge>
                      )}
                      {plan.status === 'Overdue' && (
                        <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20 flex w-fit items-center">
                          <XCircle className="w-3 h-3 mr-1" /> Overdue
                        </Badge>
                      )}
                      {plan.status === 'Pending' && (
                        <Badge variant="outline" className="bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20 flex w-fit items-center">
                          <Clock className="w-3 h-3 mr-1" /> Pending
                        </Badge>
                      )}
                      {plan.status === 'Completed' && (
                        <Badge variant="outline" className="bg-muted text-muted-foreground border-border flex w-fit items-center">
                          <CheckCircle2 className="w-3 h-3 mr-1" /> Completed
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground hover:bg-accent inline-flex items-center justify-center rounded-md cursor-pointer transition-colors">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="bg-popover border-border text-popover-foreground">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuSeparator className="bg-border" />
                          <DropdownMenuItem 
                            className="focus:bg-accent focus:text-accent-foreground cursor-pointer"
                            onClick={() => setPaymentPlanId(plan.id)}
                            disabled={plan.status === 'Completed' || navigation.state !== 'idle'}
                          >
                            Record Payment
                          </DropdownMenuItem>
                          <DropdownMenuItem className="focus:bg-accent focus:text-accent-foreground cursor-pointer">
                            View Schedule
                          </DropdownMenuItem>
                          <DropdownMenuItem className="focus:bg-accent focus:text-accent-foreground cursor-pointer">
                            Send Reminder
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Record Payment Dialog */}
      <Dialog open={!!paymentPlanId} onOpenChange={(open) => !open && setPaymentPlanId(null)}>
        <DialogContent className="sm:max-w-[400px] bg-card border-border text-foreground">
          <DialogHeader>
            <DialogTitle>Record Payment</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Enter the payment amount received for invoice <strong className="text-foreground">{paymentPlanId}</strong>.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handlePaymentSubmit} className="space-y-4 pt-2">
            <div className="space-y-2">
              <Label htmlFor="amount">Payment Amount (Rs.)</Label>
              <Input 
                id="amount" 
                name="amount" 
                type="number" 
                min="1" 
                placeholder="e.g. 5000" 
                required 
                className="bg-background border-border text-lg font-bold" 
                autoFocus
              />
            </div>
            <DialogFooter className="mt-4">
              <Button type="button" variant="outline" onClick={() => setPaymentPlanId(null)} className="border-border">
                Cancel
              </Button>
              <Button type="submit" className="bg-emerald-600 hover:bg-emerald-500 text-white">
                Submit Payment
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const INSTALLMENTS_FILE = path.join(DATA_DIR, 'installments.json');
const IMEIS_FILE = path.join(DATA_DIR, 'imeis.json');
const ACTIVITY_FILE = path.join(DATA_DIR, 'activity.json');

// Initialize DB if it doesn't exist
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

if (!fs.existsSync(INSTALLMENTS_FILE)) {
  const initialInstallments = [
    { id: "INV-2023-001", customer: "Ahmad Raza", phone: "0300-1234567", device: "iPhone 14 Pro Max", totalAmount: 350000, paidAmount: 150000, remainingAmount: 200000, status: "On Track", nextDueDate: "2026-06-05" },
    { id: "INV-2023-045", customer: "Zain Ali", phone: "0333-9876543", device: "Samsung S23", totalAmount: 220000, paidAmount: 180000, remainingAmount: 40000, status: "Overdue", nextDueDate: "2026-05-20" },
    { id: "INV-2023-089", customer: "Fatima Noor", phone: "0321-4567890", device: "Oppo F21 Pro", totalAmount: 85000, paidAmount: 85000, remainingAmount: 0, status: "Completed", nextDueDate: "-" },
    { id: "INV-2023-102", customer: "Usman Tariq", phone: "0312-3456789", device: "Vivo V27e", totalAmount: 95000, paidAmount: 25000, remainingAmount: 70000, status: "On Track", nextDueDate: "2026-06-10" },
    { id: "INV-2023-115", customer: "Kamran Shah", phone: "0345-6789012", device: "Redmi Note 12", totalAmount: 65000, paidAmount: 15000, remainingAmount: 50000, status: "Pending", nextDueDate: "2026-05-28" },
  ];
  fs.writeFileSync(INSTALLMENTS_FILE, JSON.stringify(initialInstallments, null, 2));
}

if (!fs.existsSync(IMEIS_FILE)) {
  const initialImeis = [
    { id: "IM-1001", imei: "352345678901234", model: "iPhone 13 Pro", customer: "Ahmad Raza", status: "Active", risk: "Low", lastPing: "2 hours ago" },
    { id: "IM-1002", imei: "359876543210987", model: "Samsung S23", customer: "Zain Ali", status: "Warning", risk: "Medium", lastPing: "1 day ago" },
    { id: "IM-1003", imei: "354567890123456", model: "Oppo F21 Pro", customer: "Fatima Noor", status: "Active", risk: "Low", lastPing: "5 days ago" },
    { id: "IM-1004", imei: "351234567890123", model: "Vivo V27e", customer: "Usman Tariq", status: "Active", risk: "Low", lastPing: "10 mins ago" },
    { id: "IM-1005", imei: "358765432109876", model: "Redmi Note 12", customer: "Kamran Shah", status: "Pending Block", risk: "High", lastPing: "1 hour ago" },
  ];
  fs.writeFileSync(IMEIS_FILE, JSON.stringify(initialImeis, null, 2));
}

if (!fs.existsSync(ACTIVITY_FILE)) {
  const initialActivity = [
    { id: 1, action: "System Started", details: "InstaManage prototype initialized.", time: "Just now", type: "info" }
  ];
  fs.writeFileSync(ACTIVITY_FILE, JSON.stringify(initialActivity, null, 2));
}

function readJson(filePath: string) {
  try {
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

function writeJson(filePath: string, data: any) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

// --- Activity Feed ---
export function getActivity() {
  return readJson(ACTIVITY_FILE).sort((a: any, b: any) => b.id - a.id).slice(0, 5); // Return latest 5
}

function logActivity(action: string, details: string, type: 'success' | 'info' | 'warning' | 'danger') {
  const activities = readJson(ACTIVITY_FILE);
  const newActivity = {
    id: Date.now(),
    action,
    details,
    time: "Just now",
    type
  };
  activities.push(newActivity);
  writeJson(ACTIVITY_FILE, activities);
}


// --- Installments ---
export function getInstallments(search?: string) {
  let installments = readJson(INSTALLMENTS_FILE);
  if (search) {
    const s = search.toLowerCase();
    installments = installments.filter((p: any) => 
      p.id.toLowerCase().includes(s) || 
      p.customer.toLowerCase().includes(s) || 
      p.phone.includes(s) ||
      p.device.toLowerCase().includes(s)
    );
  }
  return installments;
}

export function recordPayment(id: string, amount: number) {
  const installments = getInstallments();
  const planIndex = installments.findIndex((p: any) => p.id === id);
  if (planIndex !== -1) {
    const plan = installments[planIndex];
    plan.paidAmount += amount;
    plan.remainingAmount -= amount;
    
    if (plan.remainingAmount <= 0) {
      plan.remainingAmount = 0;
      plan.status = "Completed";
      plan.nextDueDate = "-";
      logActivity("Payment Completed", `Plan ${id} fully paid by ${plan.customer}`, "success");
    } else {
      plan.status = "On Track";
      logActivity("Payment Received", `Rs. ${amount.toLocaleString()} received for ${id}`, "success");
    }
    
    writeJson(INSTALLMENTS_FILE, installments);
  }
}

export function addInstallmentPlan(customer: string, phone: string, device: string, totalAmount: number, downPayment: number, nextDueDate: string) {
  const installments = readJson(INSTALLMENTS_FILE);
  const remainingAmount = totalAmount - downPayment;
  const status = remainingAmount <= 0 ? "Completed" : "On Track";
  const actualNextDueDate = remainingAmount <= 0 ? "-" : nextDueDate;
  
  const newPlan = {
    id: `INV-${new Date().getFullYear()}-${String(installments.length + 1).padStart(3, '0')}`,
    customer,
    phone,
    device,
    totalAmount,
    paidAmount: downPayment,
    remainingAmount,
    status,
    nextDueDate: actualNextDueDate
  };
  
  installments.unshift(newPlan); // Add to top
  logActivity("New Plan Created", `Plan ${newPlan.id} created for ${customer} (${device})`, "info");
  writeJson(INSTALLMENTS_FILE, installments);
}

// --- IMEIs ---
export function getImeis(search?: string, statusFilter?: string) {
  let imeis = readJson(IMEIS_FILE);
  if (search) {
    const s = search.toLowerCase();
    imeis = imeis.filter((i: any) => 
      i.imei.includes(s) || 
      i.customer.toLowerCase().includes(s) || 
      i.model.toLowerCase().includes(s)
    );
  }
  if (statusFilter) {
    imeis = imeis.filter((i: any) => i.status === statusFilter);
  }
  return imeis;
}

export function getImeiStats() {
  const imeis = readJson(IMEIS_FILE);
  return {
    active: imeis.filter((i: any) => i.status === "Active").length,
    warnings: imeis.filter((i: any) => i.status === "Warning").length,
    blocked: imeis.filter((i: any) => i.status === "Blocked").length,
  };
}

export function blockImei(id: string) {
  const imeis = readJson(IMEIS_FILE);
  const imeiIndex = imeis.findIndex((i: any) => i.id === id);
  if (imeiIndex !== -1) {
    const device = imeis[imeiIndex];
    device.status = "Blocked";
    device.risk = "High";
    logActivity("IMEI Blocked", `Device ${device.imei} blocked (${device.customer})`, "danger");
    writeJson(IMEIS_FILE, imeis);
  }
}

export function addImei(imei: string, model: string, customer: string) {
  const imeis = readJson(IMEIS_FILE);
  const newDevice = {
    id: `IM-${1000 + imeis.length + 1}`,
    imei,
    model,
    customer,
    status: "Active",
    risk: "Low",
    lastPing: "Just now"
  };
  imeis.unshift(newDevice); // add to top
  logActivity("New Device Added", `Added ${model} for ${customer} (${imei})`, "info");
  writeJson(IMEIS_FILE, imeis);
}

// --- Dashboard Stats ---
export function getDashboardStats() {
  const installments = getInstallments();
  const imeis = getImeis();
  
  const activePlansCount = installments.filter((p: any) => p.status !== "Completed").length;
  
  const overdueAmount = installments
    .filter((p: any) => p.status === "Overdue")
    .reduce((sum: number, p: any) => sum + p.remainingAmount, 0);
    
  const blockedDevicesCount = imeis.filter((i: any) => i.status === "Blocked").length;
  
  return {
    activePlansCount,
    overdueAmount,
    blockedDevicesCount
  };
}

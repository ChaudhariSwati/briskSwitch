"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { User } from "firebase/auth";
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  Download,
  ExternalLink,
  Inbox,
  Loader2,
  LogOut,
  MessageCircle,
  Phone,
  Plus,
  Search,
  ShieldAlert,
  Sun,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { clients } from "@/data/clients";
import { industries } from "@/data/industries";
import { services } from "@/data/services";
import {
  adminSignOut,
  createFirestoreLead,
  deleteLeadRecord,
  isAuthorizedAdminEmail,
  isFirebaseConfigured,
  LEAD_STATUS_OPTIONS,
  subscribeAuthState,
  subscribeLeads,
  updateLeadFields,
  type LeadRecord,
  type LeadStatus,
} from "@/lib/firebase";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import { BUDGET_RANGE_OPTIONS, BUSINESS_TYPE_OPTIONS } from "@/lib/validators";

function formatLeadDate(ms: number): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(ms));
}

function getStatusBadgeVariant(status: LeadStatus): "default" | "accent" | "success" | "warning" {
  switch (status) {
    case "New":
      return "accent";
    case "Won":
      return "success";
    case "Demo Scheduled":
    case "Proposal Sent":
      return "warning";
    default:
      return "default";
  }
}

export function AdminDashboard() {
  const router = useRouter();
  const configured = isFirebaseConfigured();

  const [authReady, setAuthReady] = React.useState(false);
  const [user, setUser] = React.useState<User | null>(null);

  const [leads, setLeads] = React.useState<LeadRecord[]>([]);
  const [leadsError, setLeadsError] = React.useState<string | null>(null);
  const [leadsLoading, setLeadsLoading] = React.useState(true);

  const [searchQuery, setSearchQuery] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<"All" | LeadStatus>("All");
  const [businessFilter, setBusinessFilter] = React.useState<string>("All");
  const [selectedLeadId, setSelectedLeadId] = React.useState<string | null>(null);
  const [notesDraft, setNotesDraft] = React.useState("");
  const [savingLead, setSavingLead] = React.useState(false);
  const [saveFeedback, setSaveFeedback] = React.useState<string | null>(null);

  // Manual lead dialog state
  const [addOpen, setAddOpen] = React.useState(false);
  const [newName, setNewName] = React.useState("");
  const [newPhone, setNewPhone] = React.useState("");
  const [newBusiness, setNewBusiness] = React.useState<string>("Solar EPC");
  const [newBudget, setNewBudget] = React.useState<string>("₹25k–50k");
  const [newDetails, setNewDetails] = React.useState("");
  const [addingLead, setAddingLead] = React.useState(false);
  const [addError, setAddError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!configured) {
      setAuthReady(true);
      setLeadsLoading(false);
      return;
    }
    const unsub = subscribeAuthState((currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      if (!currentUser) {
        router.replace("/admin/login");
      }
    });
    return unsub;
  }, [configured, router]);

  React.useEffect(() => {
    if (!configured || !user || !isAuthorizedAdminEmail(user.email)) {
      return;
    }
    setLeadsLoading(true);
    setLeadsError(null);
    const unsub = subscribeLeads(
      (rows) => {
        setLeads(rows);
        setLeadsLoading(false);
      },
      (err) => {
        setLeadsError(err.message);
        setLeadsLoading(false);
      }
    );
    return unsub;
  }, [configured, user]);

  const filteredLeads = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return leads.filter((lead) => {
      if (statusFilter !== "All" && lead.status !== statusFilter) return false;
      if (businessFilter !== "All" && lead.businessType !== businessFilter) return false;
      if (!q) return true;
      return (
        lead.name.toLowerCase().includes(q) ||
        lead.phone.toLowerCase().includes(q) ||
        lead.leadRef.toLowerCase().includes(q) ||
        lead.details.toLowerCase().includes(q) ||
        lead.businessType.toLowerCase().includes(q)
      );
    });
  }, [leads, searchQuery, statusFilter, businessFilter]);

  const selectedLead = React.useMemo(() => {
    if (!filteredLeads.length) return null;
    return filteredLeads.find((l) => l.id === selectedLeadId) ?? filteredLeads[0] ?? null;
  }, [filteredLeads, selectedLeadId]);

  React.useEffect(() => {
    setNotesDraft(selectedLead?.notes ?? "");
    setSaveFeedback(null);
  }, [selectedLead?.id, selectedLead?.notes]);

  const metrics = React.useMemo(() => {
    return {
      total: leads.length,
      newCount: leads.filter((l) => l.status === "New").length,
      demoCount: leads.filter((l) => l.status === "Demo Scheduled").length,
      solarCount: leads.filter((l) => l.businessType === "Solar EPC").length,
    };
  }, [leads]);

  const handleStatusChange = async (leadId: string, nextStatus: LeadStatus) => {
    setSavingLead(true);
    setSaveFeedback(null);
    try {
      await updateLeadFields(leadId, { status: nextStatus });
      setSaveFeedback(`Status updated to ${nextStatus}`);
    } catch (err) {
      setLeadsError(err instanceof Error ? err.message : "Failed to update status.");
    } finally {
      setSavingLead(false);
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedLead) return;
    setSavingLead(true);
    setSaveFeedback(null);
    try {
      await updateLeadFields(selectedLead.id, { notes: notesDraft });
      setSaveFeedback("Notes saved");
    } catch (err) {
      setLeadsError(err instanceof Error ? err.message : "Failed to save notes.");
    } finally {
      setSavingLead(false);
    }
  };

  const handleDeleteLead = async (leadId: string) => {
    if (!window.confirm("Delete this lead permanently from Firestore?")) return;
    setSavingLead(true);
    try {
      await deleteLeadRecord(leadId);
      if (selectedLeadId === leadId) setSelectedLeadId(null);
    } catch (err) {
      setLeadsError(err instanceof Error ? err.message : "Failed to delete lead.");
    } finally {
      setSavingLead(false);
    }
  };

  const handleAddManualLead = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddError(null);
    if (newName.trim().length < 2 || newPhone.trim().length < 10 || newDetails.trim().length < 5) {
      setAddError("Enter a valid name, 10-digit phone number, and requirement note.");
      return;
    }
    setAddingLead(true);
    try {
      const refCode = `SETU-${Date.now().toString(36).toUpperCase()}`;
      await createFirestoreLead({
        leadRef: refCode,
        name: newName.trim(),
        phone: newPhone.trim(),
        businessType: newBusiness,
        budgetRange: newBudget,
        details: newDetails.trim(),
        source: "admin-manual",
        status: "New",
      });
      setNewName("");
      setNewPhone("");
      setNewDetails("");
      setAddOpen(false);
    } catch (err) {
      setAddError(err instanceof Error ? err.message : "Failed to add lead.");
    } finally {
      setAddingLead(false);
    }
  };

  const handleExportCsv = () => {
    const header = [
      "Ref",
      "Name",
      "Phone",
      "Business Type",
      "Budget",
      "Status",
      "Details",
      "Notes",
      "Created",
    ];
    const escape = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const rows = filteredLeads.map((l) => [
      escape(l.leadRef),
      escape(l.name),
      escape(l.phone),
      escape(l.businessType),
      escape(l.budgetRange),
      escape(l.status),
      escape(l.details),
      escape(l.notes),
      escape(formatLeadDate(l.createdAtMs)),
    ]);
    const csv = [header.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `setu-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!configured) {
    return (
      <div className="container-page py-16">
        <div className="border-warning/35 bg-warning-subtle mx-auto max-w-2xl space-y-4 rounded-[var(--radius-xl)] border p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <AlertTriangle aria-hidden="true" className="text-warning h-5 w-5" />
            <h1 className="text-xl font-bold">Firebase Web SDK configuration required</h1>
          </div>
          <p className="text-text-secondary text-sm leading-relaxed">
            Set <code>NEXT_PUBLIC_FIREBASE_API_KEY</code>,{" "}
            <code>NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN</code>,{" "}
            <code>NEXT_PUBLIC_FIREBASE_PROJECT_ID</code>,{" "}
            <code>NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID</code>, and{" "}
            <code>NEXT_PUBLIC_FIREBASE_APP_ID</code> in <code>.env</code> and Vercel, then rebuild
            to activate Firebase Authentication and Firestore leads.
          </p>
          <Button asChild variant="outline" size="sm">
            <Link href="/">Back to home</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (!authReady || !user) {
    return (
      <div className="container-page flex min-h-[55vh] items-center justify-center py-20">
        <div className="text-text-muted flex items-center gap-2.5 text-sm">
          <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
          Checking admin session...
        </div>
      </div>
    );
  }

  if (!isAuthorizedAdminEmail(user.email)) {
    return (
      <div className="container-page py-16">
        <div className="border-danger/35 bg-danger-subtle mx-auto max-w-lg space-y-4 rounded-[var(--radius-xl)] border p-6">
          <div className="flex items-center gap-2.5">
            <ShieldAlert aria-hidden="true" className="text-danger h-5 w-5" />
            <h1 className="text-xl font-bold">Access denied</h1>
          </div>
          <p className="text-text-secondary text-sm">
            Signed in as <strong>{user.email}</strong>, which is not in{" "}
            <code>NEXT_PUBLIC_ADMIN_EMAILS</code>.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={async () => {
              await adminSignOut();
              router.replace("/admin/login");
            }}
          >
            <LogOut aria-hidden="true" className="h-4 w-4" />
            Sign out
          </Button>
        </div>
      </div>
    );
  }

  return (
    <section className="py-10 sm:py-14">
      <div className="container-page space-y-8">
        {/* Header Bar */}
        <div className="border-border flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge variant="accent">Admin Dashboard</Badge>
              <span className="text-text-muted font-mono text-xs">{user.email}</span>
            </div>
            <h1 className="text-2xl font-bold sm:text-3xl">Setu Solution Operations</h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Dialog open={addOpen} onOpenChange={setAddOpen}>
              <DialogTrigger asChild>
                <Button size="sm">
                  <Plus aria-hidden="true" className="h-4 w-4" />
                  Add lead
                </Button>
              </DialogTrigger>
              <DialogContent className="overflow-y-auto">
                <DialogTitle className="text-lg font-bold">Log New Lead</DialogTitle>
                <form onSubmit={handleAddManualLead} className="mt-4 space-y-4">
                  {addError && (
                    <p role="alert" className="text-danger text-xs">
                      {addError}
                    </p>
                  )}
                  <div className="space-y-1">
                    <label htmlFor="manual-name" className="text-xs font-medium">
                      Name
                    </label>
                    <Input
                      id="manual-name"
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="Customer name"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="manual-phone" className="text-xs font-medium">
                      Phone
                    </label>
                    <Input
                      id="manual-phone"
                      value={newPhone}
                      onChange={(e) => setNewPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="manual-business" className="text-xs font-medium">
                      Business Type
                    </label>
                    <Select value={newBusiness} onValueChange={setNewBusiness}>
                      <SelectTrigger id="manual-business">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {BUSINESS_TYPE_OPTIONS.map((opt) => (
                          <SelectItem key={opt} value={opt}>
                            {opt}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="manual-budget" className="text-xs font-medium">
                      Budget
                    </label>
                    <Select value={newBudget} onValueChange={setNewBudget}>
                      <SelectTrigger id="manual-budget">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {BUDGET_RANGE_OPTIONS.map((opt) => (
                          <SelectItem key={opt} value={opt}>
                            {opt}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="manual-details" className="text-xs font-medium">
                      Requirement Notes
                    </label>
                    <Textarea
                      id="manual-details"
                      value={newDetails}
                      onChange={(e) => setNewDetails(e.target.value)}
                      placeholder="Notes from call or WhatsApp..."
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={addingLead}>
                    {addingLead ? "Saving..." : "Save to Firestore"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>

            <Button variant="outline" size="sm" onClick={handleExportCsv} disabled={!leads.length}>
              <Download aria-hidden="true" className="h-4 w-4" />
              Export CSV
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={async () => {
                await adminSignOut();
                router.replace("/admin/login");
              }}
            >
              <LogOut aria-hidden="true" className="h-4 w-4" />
              Sign out
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="border-border bg-surface rounded-[var(--radius-lg)] border p-5">
            <div className="flex items-center justify-between">
              <span className="text-text-muted text-xs font-medium">Total Enquiries</span>
              <Inbox aria-hidden="true" className="text-text-muted h-4 w-4" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold">{metrics.total}</p>
          </div>
          <div className="border-border bg-surface rounded-[var(--radius-lg)] border p-5">
            <div className="flex items-center justify-between">
              <span className="text-text-muted text-xs font-medium">New (Uncontacted)</span>
              <span className="bg-accent h-2.5 w-2.5 rounded-full" aria-hidden="true" />
            </div>
            <p className="text-accent-strong mt-2 font-mono text-2xl font-bold">
              {metrics.newCount}
            </p>
          </div>
          <div className="border-border bg-surface rounded-[var(--radius-lg)] border p-5">
            <div className="flex items-center justify-between">
              <span className="text-text-muted text-xs font-medium">Demos Scheduled</span>
              <CalendarClock aria-hidden="true" className="text-text-muted h-4 w-4" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold">{metrics.demoCount}</p>
          </div>
          <div className="border-border bg-surface rounded-[var(--radius-lg)] border p-5">
            <div className="flex items-center justify-between">
              <span className="text-text-muted text-xs font-medium">Solar EPC Leads</span>
              <Sun aria-hidden="true" className="text-accent h-4 w-4" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold">{metrics.solarCount}</p>
          </div>
        </div>

        <Tabs defaultValue="leads" className="w-full">
          <TabsList>
            <TabsTrigger value="leads">Leads Pipeline ({leads.length})</TabsTrigger>
            <TabsTrigger value="inventory">Site Inventory &amp; Links</TabsTrigger>
          </TabsList>

          <TabsContent value="leads" className="space-y-5">
            {leadsError && (
              <div
                role="alert"
                className="border-danger/30 bg-danger-subtle text-danger rounded-[var(--radius-md)] border px-4 py-3 text-sm"
              >
                {leadsError}
              </div>
            )}

            {/* Filter Toolbar */}
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="relative max-w-sm flex-1">
                <Search
                  aria-hidden="true"
                  className="text-text-muted pointer-events-none absolute top-3.5 left-3.5 h-4 w-4"
                />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, phone, ref, or notes..."
                  aria-label="Search leads"
                  className="pl-10"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Select
                  value={statusFilter}
                  onValueChange={(v) => setStatusFilter(v as "All" | LeadStatus)}
                >
                  <SelectTrigger className="w-[170px]" aria-label="Filter by status">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All Statuses</SelectItem>
                    {LEAD_STATUS_OPTIONS.map((st) => (
                      <SelectItem key={st} value={st}>
                        {st}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={businessFilter} onValueChange={setBusinessFilter}>
                  <SelectTrigger className="w-[210px]" aria-label="Filter by business type">
                    <SelectValue placeholder="Business Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All Industries</SelectItem>
                    {BUSINESS_TYPE_OPTIONS.map((bt) => (
                      <SelectItem key={bt} value={bt}>
                        {bt}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {leadsLoading ? (
              <div className="border-border bg-surface flex items-center justify-center rounded-[var(--radius-lg)] border p-12 text-sm">
                <Loader2 aria-hidden="true" className="mr-2 h-4 w-4 animate-spin" />
                Loading Firestore leads...
              </div>
            ) : filteredLeads.length === 0 ? (
              <div className="border-border bg-surface rounded-[var(--radius-lg)] border p-10 text-center">
                <p className="text-text font-semibold">No enquiries match these filters</p>
                <p className="text-text-muted mt-1 text-sm">
                  New submissions from the website demo form appear here automatically.
                </p>
              </div>
            ) : (
              <div className="grid gap-6 lg:grid-cols-12">
                {/* Lead Rows */}
                <div className="space-y-2.5 lg:col-span-7">
                  {filteredLeads.map((lead) => {
                    const isSelected = selectedLead?.id === lead.id;
                    return (
                      <button
                        key={lead.id}
                        type="button"
                        onClick={() => setSelectedLeadId(lead.id)}
                        className={cn(
                          "w-full cursor-pointer rounded-[var(--radius-lg)] border p-4 text-left transition-colors",
                          isSelected
                            ? "border-accent bg-surface shadow-xs"
                            : "border-border bg-surface hover:border-border-strong"
                        )}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-accent-strong font-mono text-xs font-semibold">
                              {lead.leadRef}
                            </span>
                            <span className="text-text text-sm font-bold">{lead.name}</span>
                          </div>
                          <Badge variant={getStatusBadgeVariant(lead.status)}>{lead.status}</Badge>
                        </div>
                        <div className="text-text-muted mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                          <span>{lead.phone}</span>
                          <span>• {lead.businessType}</span>
                          <span>• {lead.budgetRange}</span>
                        </div>
                        <p className="text-text-secondary mt-2 line-clamp-2 text-xs leading-relaxed">
                          {lead.details}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Lead Inspector */}
                {selectedLead && (
                  <aside className="border-border-strong bg-surface h-fit space-y-5 rounded-[var(--radius-xl)] border p-6 lg:sticky lg:top-24 lg:col-span-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-accent-strong font-mono text-xs font-semibold">
                          {selectedLead.leadRef}
                        </p>
                        <h2 className="text-xl font-bold">{selectedLead.name}</h2>
                        <p className="text-text-muted mt-0.5 text-xs">
                          {formatLeadDate(selectedLead.createdAtMs)} • {selectedLead.source}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteLead(selectedLead.id)}
                        aria-label="Delete lead"
                        className="text-text-muted hover:text-danger cursor-pointer rounded-md p-2"
                        disabled={savingLead}
                      >
                        <Trash2 aria-hidden="true" className="h-4 w-4" />
                      </button>
                    </div>

                    <dl className="grid grid-cols-2 gap-3 text-xs">
                      <div className="border-border bg-bg/60 rounded-[var(--radius-md)] border p-3">
                        <dt className="text-text-muted">Business Type</dt>
                        <dd className="text-text mt-0.5 font-semibold">
                          {selectedLead.businessType}
                        </dd>
                      </div>
                      <div className="border-border bg-bg/60 rounded-[var(--radius-md)] border p-3">
                        <dt className="text-text-muted">Estimated Budget</dt>
                        <dd className="text-text mt-0.5 font-semibold">
                          {selectedLead.budgetRange}
                        </dd>
                      </div>
                    </dl>

                    <div className="space-y-1.5">
                      <p className="text-text-muted text-xs font-semibold uppercase">Requirement</p>
                      <p className="border-border bg-bg/60 text-text-secondary rounded-[var(--radius-md)] border p-3 text-sm leading-relaxed">
                        {selectedLead.details}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Button asChild variant="outline" size="sm">
                        <a href={`tel:${selectedLead.phone.replace(/\s+/g, "")}`}>
                          <Phone aria-hidden="true" className="h-3.5 w-3.5" />
                          Call {selectedLead.phone}
                        </a>
                      </Button>
                      <Button asChild variant="outline" size="sm">
                        <a
                          href={buildWhatsAppUrl(
                            selectedLead.phone,
                            `Hello ${selectedLead.name}, this is Setu Solution following up on your ${selectedLead.businessType} enquiry (${selectedLead.leadRef}).`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <MessageCircle aria-hidden="true" className="text-success h-3.5 w-3.5" />
                          Reply on WhatsApp
                        </a>
                      </Button>
                    </div>

                    <div className="border-border space-y-2 border-t pt-4">
                      <label htmlFor="inspector-status" className="block text-xs font-semibold">
                        Pipeline Status
                      </label>
                      <Select
                        value={selectedLead.status}
                        onValueChange={(v) => handleStatusChange(selectedLead.id, v as LeadStatus)}
                        disabled={savingLead}
                      >
                        <SelectTrigger id="inspector-status">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {LEAD_STATUS_OPTIONS.map((st) => (
                            <SelectItem key={st} value={st}>
                              {st}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="inspector-notes" className="block text-xs font-semibold">
                        Internal Follow-up Notes
                      </label>
                      <Textarea
                        id="inspector-notes"
                        value={notesDraft}
                        onChange={(e) => setNotesDraft(e.target.value)}
                        placeholder="Add call notes, demo date, or quote version..."
                      />
                      <div className="flex items-center justify-between gap-2">
                        <Button
                          type="button"
                          size="sm"
                          onClick={handleSaveNotes}
                          disabled={savingLead}
                        >
                          {savingLead ? "Saving..." : "Save notes"}
                        </Button>
                        {saveFeedback && (
                          <span className="text-success inline-flex items-center gap-1 text-xs">
                            <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5" />
                            {saveFeedback}
                          </span>
                        )}
                      </div>
                    </div>
                  </aside>
                )}
              </div>
            )}
          </TabsContent>

          <TabsContent value="inventory" className="space-y-6">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="border-border bg-surface space-y-2 rounded-[var(--radius-lg)] border p-5">
                <p className="text-accent-strong font-mono text-xs font-semibold">
                  {industries.length} Verticals
                </p>
                <h3 className="text-base font-bold">Industry Landing Pages</h3>
                <ul className="space-y-1 text-xs">
                  {industries.map((ind) => (
                    <li key={ind.slug}>
                      <Link
                        href={`/industries/${ind.slug}`}
                        className="text-text-secondary hover:text-accent-strong inline-flex items-center gap-1"
                      >
                        {ind.shortName} <ExternalLink aria-hidden="true" className="h-3 w-3" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-border bg-surface space-y-2 rounded-[var(--radius-lg)] border p-5">
                <p className="text-accent-strong font-mono text-xs font-semibold">
                  {services.length + 1} Solutions
                </p>
                <h3 className="text-base font-bold">Core Offerings</h3>
                <ul className="space-y-1 text-xs">
                  <li>
                    <Link
                      href="/solutions/solar-crm"
                      className="text-text-secondary hover:text-accent-strong inline-flex items-center gap-1"
                    >
                      Solar EPC CRM (Flagship){" "}
                      <ExternalLink aria-hidden="true" className="h-3 w-3" />
                    </Link>
                  </li>
                  {services.map((svc) => (
                    <li key={svc.slug}>
                      <Link
                        href={`/services/${svc.slug}`}
                        className="text-text-secondary hover:text-accent-strong inline-flex items-center gap-1"
                      >
                        {svc.name} <ExternalLink aria-hidden="true" className="h-3 w-3" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-border bg-surface space-y-2 rounded-[var(--radius-lg)] border p-5">
                <p className="text-accent-strong font-mono text-xs font-semibold">
                  {clients.length} Active Clients
                </p>
                <h3 className="text-base font-bold">Public Assets &amp; Content</h3>
                <ul className="text-text-secondary space-y-1 text-xs">
                  <li>
                    <Link href="/work" className="hover:text-accent-strong underline">
                      Case Studies (/work)
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog" className="hover:text-accent-strong underline">
                      Blog Articles (/blog)
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="hover:text-accent-strong underline">
                      Contact &amp; Lead Form (/contact)
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

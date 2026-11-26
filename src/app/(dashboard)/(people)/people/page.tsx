"use client";

import React, { useEffect, useMemo } from "react";
import {
  Users,
  UserPlus,
  Search,
  Building2,
  Mail,
  Phone,
  Calendar,
  RefreshCw,
  Plus,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { SiteHeader } from "@/components/site-header";
import { useEmployeeStore } from "@/stores/use-employee-store";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

export default function PeoplePage() {
  const employees = useEmployeeStore((state) => state.employees);
  const loading = useEmployeeStore((state) => state.loading);
  const actionLoading = useEmployeeStore((state) => state.actionLoading);
  const searchQuery = useEmployeeStore((state) => state.searchQuery);
  const page = useEmployeeStore((state) => state.page);
  const limit = useEmployeeStore((state) => state.limit);
  const isAddOpen = useEmployeeStore((state) => state.isAddOpen);
  const formData = useEmployeeStore((state) => state.formData);

  const setSearchQuery = useEmployeeStore((state) => state.setSearchQuery);
  const setPage = useEmployeeStore((state) => state.setPage);
  const setAddOpen = useEmployeeStore((state) => state.setAddOpen);
  const setFormData = useEmployeeStore((state) => state.setFormData);
  const fetchEmployees = useEmployeeStore((state) => state.fetchEmployees);
  const createEmployee = useEmployeeStore((state) => state.createEmployee);
  const deleteEmployee = useEmployeeStore((state) => state.deleteEmployee);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees, searchQuery]);

  const filteredEmployees = useMemo(() => {
    return employees.filter((emp) => {
      const q = searchQuery.toLowerCase();
      return (
        emp.firstName.toLowerCase().includes(q) ||
        emp.lastName.toLowerCase().includes(q) ||
        emp.email.toLowerCase().includes(q) ||
        emp.phoneNumber.toLowerCase().includes(q) ||
        (emp.departmentName && emp.departmentName.toLowerCase().includes(q))
      );
    });
  }, [employees, searchQuery]);

  const totalPages = Math.ceil(filteredEmployees.length / limit) || 1;
  const paginatedEmployees = useMemo(() => {
    const start = (page - 1) * limit;
    return filteredEmployees.slice(start, start + limit);
  }, [filteredEmployees, page, limit]);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    createEmployee();
  };

  return (
    <div className="flex flex-1 flex-col min-h-screen bg-background">
      <SiteHeader title="Employee Directory" />

      <DashboardContent className="flex flex-1 flex-col gap-6">
        {/* Page Header */}
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="type-page-title text-[var(--ink)] flex items-center gap-2.5">
              <Users className="size-6 text-primary shrink-0" />
              Employee Directory
            </h1>
            <p className="text-sm text-muted-foreground">
              Manage organization members, onboardings, contacts, and roles.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={fetchEmployees}
              disabled={loading}
              className="gap-1.5"
            >
              <RefreshCw className={`size-4 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </Button>

            {/* Add Employee Drawer */}
            <Drawer open={isAddOpen} onOpenChange={setAddOpen}>
              <DrawerTrigger
                render={
                  <Button size="sm" className="gap-1.5 shadow-sm" />
                }
              >
                <UserPlus className="size-4" />
                Add Employee
              </DrawerTrigger>
              <DrawerContent>
                <div className="mx-auto w-full max-w-md">
                  <DrawerHeader>
                    <DrawerTitle>New Employee Onboarding</DrawerTitle>
                    <DrawerDescription>
                      Add a new team member to your Dayflow company workspace.
                    </DrawerDescription>
                  </DrawerHeader>

                  <form onSubmit={handleFormSubmit} className="p-4 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          value={formData.firstName}
                          onChange={(e) => setFormData({ firstName: e.target.value })}
                          placeholder="e.g. Alex"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          value={formData.lastName}
                          onChange={(e) => setFormData({ lastName: e.target.value })}
                          placeholder="e.g. Morgan"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Work Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ email: e.target.value })}
                        placeholder="alex.m@company.com"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phoneNumber">Phone Number</Label>
                      <Input
                        id="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={(e) => setFormData({ phoneNumber: e.target.value })}
                        placeholder="+1 (555) 000-0000"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="dept">Department</Label>
                        <Input
                          id="dept"
                          value={formData.departmentName || ""}
                          onChange={(e) => setFormData({ departmentName: e.target.value })}
                          placeholder="Engineering"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="role">Role Title</Label>
                        <Input
                          id="role"
                          value={formData.roleName || ""}
                          onChange={(e) => setFormData({ roleName: e.target.value })}
                          placeholder="Software Engineer"
                        />
                      </div>
                    </div>

                    <DrawerFooter className="px-0 pt-4">
                      <Button type="submit" disabled={actionLoading}>
                        {actionLoading ? "Adding..." : "Add to Team"}
                      </Button>
                      <DrawerClose
                        render={
                          <Button variant="outline" type="button" />
                        }
                      >
                        Cancel
                      </DrawerClose>
                    </DrawerFooter>
                  </form>
                </div>
              </DrawerContent>
            </Drawer>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center justify-between">
                <span>Total Workforce</span>
                <Users className="size-4 text-primary" />
              </CardDescription>
              <CardTitle className="font-display text-4xl font-[var(--display-weight)] tabular-nums">{employees.length}</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              Active full-time & contractors
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center justify-between">
                <span>Engineering</span>
                <Sparkles className="size-4 text-sky-500" />
              </CardDescription>
              <CardTitle className="font-display text-4xl font-[var(--display-weight)] tabular-nums">
                {employees.filter((e) => e.departmentName?.toLowerCase().includes("engineer") || e.departmentId === 1).length || 1}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              Core product developers
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center justify-between">
                <span>Human Resources</span>
                <Building2 className="size-4 text-emerald-500" />
              </CardDescription>
              <CardTitle className="font-display text-4xl font-[var(--display-weight)] tabular-nums">
                {employees.filter((e) => e.departmentName?.toLowerCase().includes("resource") || e.departmentId === 2).length || 1}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              People & operations
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center justify-between">
                <span>New This Month</span>
                <Calendar className="size-4 text-amber-500" />
              </CardDescription>
              <CardTitle className="font-display text-4xl font-[var(--display-weight)] tabular-nums text-amber-600 dark:text-amber-400">
                +2
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              Recent onboarding batch
            </CardContent>
          </Card>
        </div>

        {/* Filter / Search Bar */}
        <Card className="p-4">
          <div className="relative max-w-md">
            <Search className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, email, phone, or department..."
              className="pl-9 h-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </Card>

        {/* Employee Table */}
        <Card>
          <CardHeader className="px-6 py-4 border-b">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base">All Employees</CardTitle>
                <CardDescription className="text-xs">
                  Showing {paginatedEmployees.length} of {filteredEmployees.length} total staff
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-[80px]">ID</TableHead>
                  <TableHead>Employee</TableHead>
                  <TableHead>Contact Email</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Role Title</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                      <div className="flex flex-col items-center justify-center gap-2">
                        <RefreshCw className="size-5 animate-spin text-primary" />
                        <span>Loading directory...</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : paginatedEmployees.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                      <div className="flex flex-col items-center justify-center gap-1">
                        <Users className="size-6 text-muted-foreground" />
                        <span className="text-sm font-medium">No employees found</span>
                        <span className="text-xs">Try adjusting search query or onboard a new member.</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  paginatedEmployees.map((emp) => (
                    <TableRow key={emp.id}>
                      <TableCell className="font-mono text-xs text-muted-foreground">
                        #{emp.id}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2.5">
                          <div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-semibold">
                            {emp.firstName[0]}{emp.lastName[0]}
                          </div>
                          <div>
                            <div className="font-medium text-xs">
                              {emp.firstName} {emp.lastName}
                            </div>
                            <div className="text-[11px] text-muted-foreground">
                              Joined {emp.createdAt ? new Date(emp.createdAt).toLocaleDateString() : "2026"}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        <div className="flex items-center gap-1.5">
                          <Mail className="size-3 text-muted-foreground" />
                          <span>{emp.email}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        <div className="flex items-center gap-1.5">
                          <Phone className="size-3 text-muted-foreground" />
                          <span>{emp.phoneNumber}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="text-xs font-normal">
                          {emp.departmentName || "Engineering"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-xs font-medium">
                        {emp.roleName || "Software Engineer"}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[11px] font-medium">
                          Active
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>

          {/* Pagination Footer */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-6 py-3 border-t">
              <p className="text-xs text-muted-foreground">
                Page {page} of {totalPages}
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => setPage(page - 1)}
                  className="h-8 gap-1 text-xs"
                >
                  <ChevronLeft className="size-3.5" />
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page >= totalPages}
                  onClick={() => setPage(page + 1)}
                  className="h-8 gap-1 text-xs"
                >
                  Next
                  <ChevronRight className="size-3.5" />
                </Button>
              </div>
            </div>
          )}
        </Card>
      </DashboardContent>
    </div>
  );
}

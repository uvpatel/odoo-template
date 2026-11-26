import { redirect } from "next/navigation";
import { SearchUsers } from "./SearchUsers";
import { removeRole, setRole } from "./_actions";
import { db } from "@/db";
import { employees } from "@/db/schema";
import { ilike, or } from "drizzle-orm";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { SiteHeader } from "@/components/site-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type AdminDashboardProps = {
  searchParams: Promise<{
    search?: string | string[] | undefined;
  }>;
};

export default async function AdminDashboard({
  searchParams,
}: AdminDashboardProps) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/sign-in");
  }

  const { search } = await searchParams;
  const query = typeof search === "string" ? search.trim() : Array.isArray(search) ? search[0]?.trim() : undefined;

  const usersList = query
    ? await db
        .select()
        .from(employees)
        .where(
          or(
            ilike(employees.firstName, `%${query}%`),
            ilike(employees.lastName, `%${query}%`),
            ilike(employees.email, `%${query}%`)
          )
        )
        .limit(20)
    : await db.select().from(employees).limit(20);

  return (
    <div className="flex flex-1 flex-col min-h-screen bg-background">
      <SiteHeader title="Admin User Management" />

      <main className="mx-auto max-w-4xl w-full space-y-6 p-6">
        <SearchUsers />

        {!query && usersList.length === 0 && (
          <p className="text-sm text-muted-foreground">
            Search for a user by name or email.
          </p>
        )}

        <div className="space-y-4">
          {usersList.map((emp) => (
            <Card key={emp.id} className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <CardTitle className="text-base">
                  {emp.firstName} {emp.lastName}
                </CardTitle>
                <p className="text-xs text-muted-foreground">{emp.email}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Phone: {emp.phoneNumber} {emp.role ? `· Role: ${emp.role}` : ""}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <form action={setRole} className="flex items-center gap-2">
                  <input type="hidden" value={emp.id} name="id" />
                  <input type="hidden" value="Lead" name="role" />
                  <Button type="submit" size="sm" variant="outline">
                    Make Lead
                  </Button>
                </form>

                <form action={removeRole}>
                  <input type="hidden" value={emp.id} name="id" />
                  <Button type="submit" size="sm" variant="ghost" className="text-destructive">
                    Clear Role
                  </Button>
                </form>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
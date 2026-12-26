"use client";

import { useMemo, useState } from "react";
import { UserButton, useUser } from "@clerk/nextjs";
import { Button } from "../../../components/ui/button";
import { Dialog } from "../../../components/ui/dialog";
import { Input } from "../../../components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/ui/table";
import StatusModal from "../../../components/ui/status-modal";
import BrandLogo from "../../../components/BrandLogo";

const initialUsers = [
  { id: 1, name: "Olivia Martin", email: "olivia@northstar.io", role: "Admin", status: "Active", initials: "OM", color: "bg-orange-100 text-orange-700" },
  { id: 2, name: "Noah Williams", email: "noah@northstar.io", role: "Editor", status: "Active", initials: "NW", color: "bg-blue-100 text-blue-700" },
  { id: 3, name: "Emma Thompson", email: "emma@northstar.io", role: "Viewer", status: "Invited", initials: "ET", color: "bg-amber-100 text-amber-700" },
  { id: 4, name: "Liam Garcia", email: "liam@northstar.io", role: "Editor", status: "Inactive", initials: "LG", color: "bg-emerald-100 text-emerald-700" },
];

const emptyForm = { name: "", email: "", role: "Viewer", status: "Active" };

export default function UsersPage() {
  const { isLoaded, isSignedIn, user } = useUser();
  const [users, setUsers] = useState(initialUsers);
  const [query, setQuery] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [statusModal, setStatusModal] = useState(null);

  const filteredUsers = useMemo(() => {
    const value = query.trim().toLowerCase();
    return users.filter((user) =>
      `${user.name} ${user.email} ${user.role}`.toLowerCase().includes(value),
    );
  }, [query, users]);

  function openCreate() {
    setEditingId(null);
    setForm(emptyForm);
    setDialogOpen(true);
  }

  function openEdit(user) {
    setEditingId(user.id);
    setForm({ name: user.name, email: user.email, role: user.role, status: user.status });
    setDialogOpen(true);
  }

  function saveUser(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      setStatusModal({
        type: "error",
        title: "Unable to save user",
        message: "Name and email are required.",
      });
      return;
    }

    if (editingId) {
      setUsers((current) =>
        current.map((user) =>
          user.id === editingId ? { ...user, ...form, name: form.name.trim(), email: form.email.trim() } : user,
        ),
      );
    } else {
      const name = form.name.trim();
      setUsers((current) => [
        ...current,
        {
          id: Date.now(),
          ...form,
          name,
          email: form.email.trim(),
          initials: name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase(),
          color: "bg-fuchsia-100 text-fuchsia-700",
        },
      ]);
    }
    setDialogOpen(false);
    setStatusModal({
      type: "success",
      title: editingId ? "User updated" : "User added",
      message: editingId
        ? "The user details were updated successfully."
        : "The user was added successfully.",
    });
  }

  function deleteUser(id) {
    setUsers((current) => current.filter((user) => user.id !== id));
    setStatusModal({
      type: "success",
      title: "User deleted",
      message: "The user was removed successfully.",
    });
  }

  const activeCount = users.filter((user) => user.status === "Active").length;

  return (
    <main className="min-h-screen bg-[#f7f7f5] text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50">
      <div className="mx-auto max-w-[1440px] px-6 py-6 sm:px-6 lg:px-10">
        <header className="mb-10 flex h-16 items-center justify-between border-b border-zinc-200/80">
          <BrandLogo subtitle="Workspace admin" />

          <div className="flex items-center gap-2">
            {isLoaded === false ? (
              <div className="size-12 animate-spin rounded-full border-4 border-zinc-200 border-t-zinc-950 dark:border-zinc-800 dark:border-t-zinc-50" />
            ) : isSignedIn ? (
              <div className="flex items-center gap-3 rounded-full border border-zinc-200 bg-white py-1 pl-3 pr-1 dark:border-zinc-800 dark:bg-zinc-900">
                <div className="hidden text-right sm:block">
                  <p className="max-w-40 truncate text-base font-semibold">
                    {user.fullName || user.username || "Signed-in user"}
                  </p>
                  <p className="max-w-40 truncate text-[11px] text-zinc-500">
                    {user.primaryEmailAddress?.emailAddress}
                  </p>
                </div>
                <UserButton
                  appearance={{
                    elements: {
                      avatarBox: "size-9",
                    },
                  }}
                />
              </div>
            ) : (
              <div className="size-9 animate-pulse rounded-full bg-zinc-200 dark:bg-zinc-800" />
            )}
          </div>
        </header>

        <section className="mb-7">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-orange-600">Directory</p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Manage people</h1>
          <p className="mt-2 text-sm text-zinc-500">Add teammates, assign roles, and control workspace access.</p>
        </section>

        <section className="mb-6 grid gap-3 sm:grid-cols-3">
          {[
            ["Total users", users.length, "Across all roles"],
            ["Active", activeCount, "Can access workspace"],
            ["Pending", users.filter((user) => user.status === "Invited").length, "Invitations sent"],
          ].map(([label, value, hint]) => (
            <div key={label} className="rounded-2xl border border-zinc-200/80 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
              <p className="text-sm text-zinc-500">{label}</p>
              <div className="mt-2 flex items-end justify-between">
                <span className="text-3xl font-semibold">{value}</span>
                <span className="text-right text-xs text-zinc-400">{hint}</span>
              </div>
            </div>
          ))}
        </section>

        <section className="overflow-hidden rounded-2xl border border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex flex-col gap-3 border-b border-zinc-200 p-4 dark:border-zinc-800 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-sm">
              <span className="absolute left-3 top-2.5 text-zinc-400">⌕</span>
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search users..."
                className="pl-9"
              />
            </div>
            <Button onClick={openCreate}>
              <span className="text-lg leading-none">+</span> Add user
            </Button>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className={`grid size-9 shrink-0 place-items-center rounded-full text-xs font-semibold ${user.color}`}>{user.initials}</div>
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-xs text-zinc-500">{user.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="rounded-md bg-zinc-100 px-2 py-1 text-xs font-medium dark:bg-zinc-800">{user.role}</span>
                  </TableCell>
                  <TableCell>
                    <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${user.status === "Active" ? "text-emerald-700" : user.status === "Invited" ? "text-amber-700" : "text-zinc-500"}`}>
                      <span className={`size-1.5 rounded-full ${user.status === "Active" ? "bg-emerald-500" : user.status === "Invited" ? "bg-amber-500" : "bg-zinc-400"}`} />
                      {user.status}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="sm" onClick={() => openEdit(user)}>Edit</Button>
                      <Button variant="ghost" size="sm" onClick={() => deleteUser(user.id)} className="text-red-600 hover:text-red-700">Delete</Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {filteredUsers.length === 0 && (
            <div className="py-16 text-center text-sm text-zinc-500">No users found.</div>
          )}
        </section>
      </div>

      <Dialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        title={editingId ? "Edit user" : "Add a new user"}
        description={editingId ? "Update account and workspace access." : "Create an account and assign a role."}
      >
        <form onSubmit={saveUser} className="space-y-4">
          <label className="block text-sm font-medium">
            Full name
            <Input
              required
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              className="mt-1.5"
              placeholder="Jordan Lee"
            />
          </label>
          <label className="block text-sm font-medium">
            Email address
            <Input
              required
              type="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              className="mt-1.5"
              placeholder="jordan@company.com"
            />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-sm font-medium">
              Role
              <select
                value={form.role}
                onChange={(event) => setForm({ ...form, role: event.target.value })}
                className="mt-1.5 h-10 w-full rounded-lg border border-zinc-200 bg-white px-3 text-sm outline-none dark:border-zinc-800 dark:bg-zinc-950"
              >
                <option>Admin</option>
                <option>Editor</option>
                <option>Viewer</option>
              </select>
            </label>
            <label className="text-sm font-medium">
              Status
              <select
                value={form.status}
                onChange={(event) => setForm({ ...form, status: event.target.value })}
                className="mt-1.5 h-10 w-full rounded-lg border border-zinc-200 bg-white px-3 text-sm outline-none dark:border-zinc-800 dark:bg-zinc-950"
              >
                <option>Active</option>
                <option>Invited</option>
                <option>Inactive</option>
              </select>
            </label>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button type="submit">{editingId ? "Save changes" : "Create user"}</Button>
          </div>
        </form>
      </Dialog>
      <StatusModal
        open={Boolean(statusModal)}
        type={statusModal?.type}
        title={statusModal?.title}
        message={statusModal?.message}
        onClose={() => setStatusModal(null)}
      />
    </main>
  );
}

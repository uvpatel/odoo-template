'use server';

import { revalidatePath } from 'next/cache';
import { db } from '@/db';
import { employees } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function setRole(formData: FormData): Promise<void> {
  const id = formData.get('id') as string;
  const role = formData.get('role') as string;

  try {
    if (id) {
      await db
        .update(employees)
        .set({ roleId: Number(role) || null })
        .where(eq(employees.id, Number(id)));
    }
    revalidatePath('/admin');
  } catch (err) {
    console.error('Failed to set role:', err);
  }
}

export async function removeRole(formData: FormData): Promise<void> {
  const id = formData.get('id') as string;

  try {
    if (id) {
      await db
        .update(employees)
        .set({ roleId: null })
        .where(eq(employees.id, Number(id)));
    }
    revalidatePath('/admin');
  } catch (err) {
    console.error('Failed to remove role:', err);
  }
}
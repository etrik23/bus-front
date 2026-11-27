"use server";

import { api } from "@/helpers/api";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export default async function deleteEmployee(employeeId: string): Promise<ActionResult> {
    return safe(async () => {
        await api(`/employees/${employeeId}`, { method: "DELETE" });
        revalidatePath("/dashboard/employees");
        redirect("/dashboard/employees");
    });
}

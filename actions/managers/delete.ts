"use server";

import { api } from "@/helpers/api";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export default async function deleteManager(managerId: string): Promise<ActionResult> {
    return safe(async () => {
        await api(`/managers/${managerId}`, { method: "DELETE" });
        revalidatePath("/dashboard/managers");
        redirect("/dashboard/managers");
    });
}

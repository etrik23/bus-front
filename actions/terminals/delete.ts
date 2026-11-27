"use server";

import { api } from "@/helpers/api";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";
import { revalidatePath } from "next/cache";

// Los managers y empleados de la terminal quedan "sin terminal"
export default async function deleteTerminal(terminalId: string): Promise<ActionResult> {
    return safe(async () => {
        await api(`/terminals/${terminalId}`, { method: "DELETE" });
        revalidatePath("/dashboard/terminals");
    }, "Terminal eliminada");
}

"use server";

import { api } from "@/helpers/api";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";
import { revalidatePath } from "next/cache";

export default async function deleteTicket(ticketId: string): Promise<ActionResult> {
    return safe(async () => {
        await api(`/tickets/${ticketId}`, { method: "DELETE" });
        revalidatePath("/dashboard/tickets");
        revalidatePath("/mis-boletos");
    }, "Boleto eliminado");
}

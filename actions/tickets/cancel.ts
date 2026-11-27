"use server";

import { api } from "@/helpers/api";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";
import { revalidatePath } from "next/cache";

export default async function cancelTicket(ticketId: string): Promise<ActionResult> {
    return safe(async () => {
        await api(`/tickets/${ticketId}/cancel`, { method: "PATCH" });
        revalidatePath("/mis-boletos");
        revalidatePath("/dashboard/tickets");
        revalidatePath("/viajes");
    }, "Boleto cancelado");
}

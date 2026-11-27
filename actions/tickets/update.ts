"use server";

import { api } from "@/helpers/api";
import { str } from "@/helpers/form";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";
import { revalidatePath } from "next/cache";

export default async function updateTicket(ticketId: string, formData: FormData): Promise<ActionResult> {
    return safe(async () => {
        await api(`/tickets/${ticketId}`, {
            method: "PATCH",
            body: { ticketPassengerName: str(formData, "ticketPassengerName") },
        });
        revalidatePath("/dashboard/tickets");
    }, "Boleto actualizado");
}

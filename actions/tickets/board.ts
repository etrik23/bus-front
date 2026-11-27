"use server";

import { Ticket } from "@/entities";
import { api } from "@/helpers/api";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";
import { revalidatePath } from "next/cache";

// Abordaje: valida el código del boleto cuando el pasajero sube al autobús
export default async function boardTicket(ticketCode: string): Promise<ActionResult<Ticket>> {
    return safe(async () => {
        const ticket = await api<Ticket>("/tickets/board", { method: "POST", body: { ticketCode } });
        revalidatePath("/dashboard/tickets");
        revalidatePath("/dashboard/reports");
        return ticket;
    });
}

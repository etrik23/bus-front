"use server";

import { Ticket } from "@/entities";
import { api } from "@/helpers/api";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";
import { revalidatePath } from "next/cache";

interface PassengerInput {
    seatId: string;
    passengerName: string;
}

export default async function purchaseTickets(tripId: string, passengers: PassengerInput[]): Promise<ActionResult<Ticket[]>> {
    return safe(async () => {
        const tickets = await api<Ticket[]>("/tickets/purchase", {
            method: "POST",
            body: { tripId, passengers },
        });
        revalidatePath("/mis-boletos");
        revalidatePath("/viajes");
        return tickets;
    }, "¡Compra confirmada!");
}

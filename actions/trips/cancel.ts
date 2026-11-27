"use server";

import { api } from "@/helpers/api";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";
import { revalidatePath } from "next/cache";

// Cancela el viaje (el API también cancela sus boletos vigentes)
export default async function cancelTrip(tripId: string): Promise<ActionResult> {
    return safe(async () => {
        await api(`/trips/${tripId}`, { method: "PATCH", body: { tripStatus: "CANCELLED" } });
        revalidatePath("/dashboard/trips");
        revalidatePath("/dashboard/tickets");
        revalidatePath("/viajes");
    }, "Viaje cancelado");
}

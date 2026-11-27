"use server";

import { api } from "@/helpers/api";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";
import { revalidatePath } from "next/cache";

export default async function deleteTrip(tripId: string): Promise<ActionResult> {
    return safe(async () => {
        await api(`/trips/${tripId}`, { method: "DELETE" });
        revalidatePath("/dashboard/trips");
        revalidatePath("/dashboard/tickets");
        revalidatePath("/viajes");
    }, "Viaje eliminado");
}

"use server";

import { api } from "@/helpers/api";
import { optionalNum, str } from "@/helpers/form";
import { toApiDate } from "@/helpers/format";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";
import { revalidatePath } from "next/cache";

export default async function createTrip(formData: FormData): Promise<ActionResult> {
    const departure = str(formData, "tripDepartureAt");
    if (!departure) return { ok: false, message: "Indica la fecha y hora de salida" };

    return safe(async () => {
        await api("/trips", {
            method: "POST",
            body: {
                routeId: str(formData, "routeId"),
                tripDepartureAt: toApiDate(departure),
                // Si se omiten, el API usa el precio base de la ruta y 40 asientos
                tripPrice: optionalNum(formData, "tripPrice"),
                tripTotalSeats: optionalNum(formData, "tripTotalSeats"),
            },
        });
        revalidatePath("/dashboard/trips");
        revalidatePath("/viajes");
    }, "Viaje programado");
}

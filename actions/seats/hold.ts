"use server";

import { HoldResult } from "@/entities";
import { api } from "@/helpers/api";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";

// Aparta los asientos unos minutos. Si otra persona los tomó antes, el API responde 409.
export default async function holdSeats(tripId: string, seatIds: string[]): Promise<ActionResult<HoldResult>> {
    return safe(() => api<HoldResult>("/seats/hold", { method: "POST", body: { tripId, seatIds } }));
}

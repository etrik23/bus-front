"use server";

import { api } from "@/helpers/api";
import { ActionResult } from "@/helpers/result";
import { safe } from "@/helpers/safe";

export default async function releaseSeats(seatIds: string[]): Promise<ActionResult> {
    return safe(async () => {
        await api("/seats/release", { method: "POST", body: { seatIds } });
    });
}

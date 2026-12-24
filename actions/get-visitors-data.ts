"use server";

import { db } from "@/lib/db";
import { assertStaff } from "@/lib/auth";
import { subDays, format } from "date-fns"

type TimeRange = "7d" | "30d" | "90d"

export async function getVisitorsData(
  timeRange: TimeRange
): Promise<{ date: string; desktop: number; mobile: number }[]> {
  // Mantém a consulta dos dados históricos exibidos no painel; novas visitas não são registradas.
  await assertStaff();

  let days = 90
  if (timeRange === "30d") days = 30
  if (timeRange === "7d") days = 7

  const startDate = subDays(new Date(), days)

  const visitors = await db.visitor.findMany({
    where: {
      date: {
        gte: startDate,
      },
    },
    orderBy: {
      date: "asc",
    },
  })

  return visitors.map((entry) => ({
    date: format(entry.date, "yyyy-MM-dd"),
    desktop: entry.web,
    mobile: entry.mobile,
  }))
}

import { unstable_cache } from "next/cache";
import { formatInTimeZone } from "date-fns-tz";

import { db } from "@/lib/db";
import {
  BIO_WHATSAPP_CLICK_TIME_ZONE,
  getBioWhatsappClickPeriod,
  getSaoPauloDayStart,
} from "@/lib/bio-whatsapp-click-period";

export async function recordBioWhatsappClick(date = new Date()) {
  const dayStart = getSaoPauloDayStart(date);

  await db.bioWhatsappClickDaily.upsert({
    where: { date: dayStart },
    create: { date: dayStart, count: 1 },
    update: { count: { increment: 1 } },
  });
}

const getCachedCycleClickCount = unstable_cache(
  async (start: string, endExclusive: string) => {
    const result = await db.bioWhatsappClickDaily.aggregate({
      where: {
        date: {
          gte: new Date(start),
          lt: new Date(endExclusive),
        },
      },
      _sum: { count: true },
    });

    return result._sum.count ?? 0;
  },
  ["bio-whatsapp-click-count-v1"],
  { revalidate: 60 }
);

export async function getBioWhatsappClickStats(date = new Date()) {
  const period = getBioWhatsappClickPeriod(date);
  const count = await getCachedCycleClickCount(
    period.start.toISOString(),
    period.endExclusive.toISOString()
  );
  const lastDay = new Date(period.endExclusive.getTime() - 1);

  return {
    count,
    periodLabel: `${formatInTimeZone(
      period.start,
      BIO_WHATSAPP_CLICK_TIME_ZONE,
      "dd/MM/yyyy"
    )} a ${formatInTimeZone(
      lastDay,
      BIO_WHATSAPP_CLICK_TIME_ZONE,
      "dd/MM/yyyy"
    )}`,
  };
}

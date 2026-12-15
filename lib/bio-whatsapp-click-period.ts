import { formatInTimeZone, fromZonedTime } from "date-fns-tz";

export const BIO_WHATSAPP_CLICK_TIME_ZONE = "America/Sao_Paulo";

function getLocalDateKey(date: Date) {
  return formatInTimeZone(date, BIO_WHATSAPP_CLICK_TIME_ZONE, "yyyy-MM-dd");
}

function getDayStart(dateKey: string) {
  return fromZonedTime(`${dateKey}T00:00:00`, BIO_WHATSAPP_CLICK_TIME_ZONE);
}

function addDaysToDateKey(dateKey: string, days: number) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day + days))
    .toISOString()
    .slice(0, 10);
}

export function getSaoPauloDayStart(date = new Date()) {
  return getDayStart(getLocalDateKey(date));
}

export function getBioWhatsappClickPeriod(date = new Date()) {
  const todayKey = getLocalDateKey(date);
  const [year, month, day] = todayKey.split("-").map(Number);
  const startMonthOffset = day >= 16 ? 0 : -1;
  const cycleStartKey = new Date(
    Date.UTC(year, month - 1 + startMonthOffset, 16)
  )
    .toISOString()
    .slice(0, 10);

  return {
    start: getDayStart(cycleStartKey),
    endExclusive: getDayStart(addDaysToDateKey(todayKey, 1)),
  };
}

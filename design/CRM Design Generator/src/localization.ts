import { Locale } from "./tokens";
const copy = {
  en: { dashboard:"Dashboard", contacts:"Contacts", companies:"Companies", leads:"Leads", deals:"Deals", tasks:"Tasks", calendar:"Calendar",
    workspace:"Workspace", greeting:"Good morning, Avery", subtitle:"Your sales workspace at a glance.", search:"Search everything",
    period:"Jan – Jun 2026", create:"Create contact", activity:"Recent activity", trend:"Won value by month", stages:"Open deals by stage",
    geo:"Confirmed orders by country", pipeline:"Sales pipeline", notification:"Notifications", profile:"Profile", theme:"Appearance",
    language:"Language", active:"Active", data:"Data scope: authorized workspace · USD", title:"Dashboard" },
  fa: { dashboard:"داشبورد", contacts:"مخاطبان", companies:"شرکت‌ها", leads:"سرنخ‌ها", deals:"معاملات", tasks:"وظایف", calendar:"تقویم",
    workspace:"فضای کاری", greeting:"صبح بخیر، اوری", subtitle:"خلاصه عملکرد فروش در فضای کاری شما", search:"جستجوی سراسری",
    period:"۱۱ دی ۱۴۰۴ تا ۹ تیر ۱۴۰۵", create:"ایجاد مخاطب", activity:"فعالیت‌های اخیر", trend:"ارزش معاملات موفق به تفکیک ماه",
    stages:"معاملات باز بر اساس مرحله", geo:"سفارش‌های تأییدشده بر اساس کشور", pipeline:"خط فروش", notification:"اعلان‌ها",
    profile:"نمایه", theme:"ظاهر", language:"زبان", active:"فعال", data:"محدوده مجاز فضای کاری · دلار آمریکا", title:"داشبورد" }
};
export const words = (locale: Locale) => copy[locale];
export const digits = (value: string, locale: Locale): string => locale === "fa" ? value.replace(/[0-9]/g, d => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]) : value;
export const direction = (locale: Locale): "LTR"|"RTL" => locale === "fa" ? "RTL" : "LTR";

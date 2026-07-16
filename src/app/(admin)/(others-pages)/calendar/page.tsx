"use client";

import Calendar from "@/components/calendar/Calendar";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import { useLanguage } from "@/context/LanguageContext";
import React from "react";

export default function page() {
  const { t } = useLanguage();
  return (
    <div>
      <PageBreadcrumb pageTitle={t("calendar.pageTitle")} />
      <Calendar />
    </div>
  );
}

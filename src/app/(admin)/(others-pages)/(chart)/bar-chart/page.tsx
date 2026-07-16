"use client";

import BarChartOne from "@/components/charts/bar/BarChartOne";
import ComponentCard from "@/components/common/ComponentCard";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import { useLanguage } from "@/context/LanguageContext";
import React from "react";

export default function page() {
  const { t } = useLanguage();
  return (
    <div>
      <PageBreadcrumb pageTitle={t("uiElements.barChart.pageTitle")} />
      <div className="space-y-6">
        <ComponentCard title={t("uiElements.barChart.cardTitle")}>
          <BarChartOne />
        </ComponentCard>
      </div>
    </div>
  );
}

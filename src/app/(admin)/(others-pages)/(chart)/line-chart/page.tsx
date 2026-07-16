"use client";

import LineChartOne from "@/components/charts/line/LineChartOne";
import ComponentCard from "@/components/common/ComponentCard";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import { useLanguage } from "@/context/LanguageContext";
import React from "react";

export default function LineChart() {
  const { t } = useLanguage();
  return (
    <div>
      <PageBreadcrumb pageTitle={t("uiElements.lineChart.pageTitle")} />
      <div className="space-y-6">
        <ComponentCard title={t("uiElements.lineChart.cardTitle")}>
          <LineChartOne />
        </ComponentCard>
      </div>
    </div>
  );
}

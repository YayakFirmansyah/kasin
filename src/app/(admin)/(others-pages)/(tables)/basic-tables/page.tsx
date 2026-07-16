"use client";

import ComponentCard from "@/components/common/ComponentCard";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import BasicTableOne from "@/components/tables/BasicTableOne";
import { useLanguage } from "@/context/LanguageContext";
import React from "react";

export default function BasicTables() {
  const { t } = useLanguage();
  return (
    <div>
      <PageBreadcrumb pageTitle={t("tables.basicTable.pageTitle")} />
      <div className="space-y-6">
        <ComponentCard title={t("tables.basicTable.cardTitle")}>
          <BasicTableOne />
        </ComponentCard>
      </div>
    </div>
  );
}

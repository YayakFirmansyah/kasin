"use client";

import ComponentCard from "@/components/common/ComponentCard";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ResponsiveImage from "@/components/ui/images/ResponsiveImage";
import ThreeColumnImageGrid from "@/components/ui/images/ThreeColumnImageGrid";
import TwoColumnImageGrid from "@/components/ui/images/TwoColumnImageGrid";
import { useLanguage } from "@/context/LanguageContext";
import React from "react";

export default function Images() {
  const { t } = useLanguage();
  return (
    <div>
      <PageBreadcrumb pageTitle={t("uiElements.images.pageTitle")} />
      <div className="space-y-5 sm:space-y-6">
        <ComponentCard title={t("uiElements.images.responsiveImageTitle")}>
          <ResponsiveImage />
        </ComponentCard>
        <ComponentCard title={t("uiElements.images.twoGridTitle")}>
          <TwoColumnImageGrid />
        </ComponentCard>
        <ComponentCard title={t("uiElements.images.threeGridTitle")}>
          <ThreeColumnImageGrid />
        </ComponentCard>
      </div>
    </div>
  );
}

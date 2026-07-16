"use client";

import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function BlankPage() {
  const { t } = useLanguage();
  return (
    <div>
      <PageBreadcrumb pageTitle={t("pages.blankPageTitle")} />
      <div className="min-h-screen rounded-2xl border border-gray-200 bg-white px-5 py-7 dark:border-gray-800 dark:bg-white/[0.03] xl:px-10 xl:py-12">
        <div className="mx-auto w-full max-w-[630px] text-center">
          <h3 className="mb-4 font-semibold text-gray-800 text-theme-xl dark:text-white/90 sm:text-2xl">
            {t("pages.blankCardTitle")}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 sm:text-base">
            {t("pages.blankCardDescription")}
          </p>
        </div>
      </div>
    </div>
  );
}

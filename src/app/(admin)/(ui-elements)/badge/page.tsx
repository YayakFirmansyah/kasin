"use client";

import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import Badge from "@/components/ui/badge/Badge";
import { useLanguage } from "@/context/LanguageContext";
import { PlusIcon } from "@/icons";
import React from "react";

export default function BadgePage() {
  const { t } = useLanguage();
  return (
    <div>
      <PageBreadcrumb pageTitle={t("uiElements.badge.pageTitle")} />
      <div className="space-y-5 sm:space-y-6">
        <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
          <div className="px-6 py-5">
            <h3 className="text-base font-medium text-gray-800 dark:text-white/90">
              {t("uiElements.badge.lightBackgroundTitle")}
            </h3>
          </div>
          <div className="p-6 border-t border-gray-100 dark:border-gray-800 xl:p-10">
            <div className="flex flex-wrap gap-4 sm:items-center sm:justify-center">
              {/* Light Variant */}
              <Badge variant="light" color="primary">
                {t("uiElements.badge.primary")}
              </Badge>
              <Badge variant="light" color="success">
                {t("uiElements.badge.success")}
              </Badge>{" "}
              <Badge variant="light" color="error">
                {t("uiElements.badge.error")}
              </Badge>{" "}
              <Badge variant="light" color="warning">
                {t("uiElements.badge.warning")}
              </Badge>{" "}
              <Badge variant="light" color="info">
                {t("uiElements.badge.info")}
              </Badge>
              <Badge variant="light" color="light">
                {t("uiElements.badge.light")}
              </Badge>
              <Badge variant="light" color="dark">
                {t("uiElements.badge.dark")}
              </Badge>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
          <div className="px-6 py-5">
            <h3 className="text-base font-medium text-gray-800 dark:text-white/90">
              {t("uiElements.badge.solidBackgroundTitle")}
            </h3>
          </div>
          <div className="p-6 border-t border-gray-100 dark:border-gray-800 xl:p-10">
            <div className="flex flex-wrap gap-4 sm:items-center sm:justify-center">
              {/* Light Variant */}
              <Badge variant="solid" color="primary">
                {t("uiElements.badge.primary")}
              </Badge>
              <Badge variant="solid" color="success">
                {t("uiElements.badge.success")}
              </Badge>{" "}
              <Badge variant="solid" color="error">
                {t("uiElements.badge.error")}
              </Badge>{" "}
              <Badge variant="solid" color="warning">
                {t("uiElements.badge.warning")}
              </Badge>{" "}
              <Badge variant="solid" color="info">
                {t("uiElements.badge.info")}
              </Badge>
              <Badge variant="solid" color="light">
                {t("uiElements.badge.light")}
              </Badge>
              <Badge variant="solid" color="dark">
                {t("uiElements.badge.dark")}
              </Badge>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
          <div className="px-6 py-5">
            <h3 className="text-base font-medium text-gray-800 dark:text-white/90">
              {t("uiElements.badge.lightWithLeftIconTitle")}
            </h3>
          </div>
          <div className="p-6 border-t border-gray-100 dark:border-gray-800 xl:p-10">
            <div className="flex flex-wrap gap-4 sm:items-center sm:justify-center">
              <Badge variant="light" color="primary" startIcon={<PlusIcon />}>
                {t("uiElements.badge.primary")}
              </Badge>
              <Badge variant="light" color="success" startIcon={<PlusIcon />}>
                {t("uiElements.badge.success")}
              </Badge>{" "}
              <Badge variant="light" color="error" startIcon={<PlusIcon />}>
                {t("uiElements.badge.error")}
              </Badge>{" "}
              <Badge variant="light" color="warning" startIcon={<PlusIcon />}>
                {t("uiElements.badge.warning")}
              </Badge>{" "}
              <Badge variant="light" color="info" startIcon={<PlusIcon />}>
                {t("uiElements.badge.info")}
              </Badge>
              <Badge variant="light" color="light" startIcon={<PlusIcon />}>
                {t("uiElements.badge.light")}
              </Badge>
              <Badge variant="light" color="dark" startIcon={<PlusIcon />}>
                {t("uiElements.badge.dark")}
              </Badge>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
          <div className="px-6 py-5">
            <h3 className="text-base font-medium text-gray-800 dark:text-white/90">
              {t("uiElements.badge.solidWithLeftIconTitle")}
            </h3>
          </div>
          <div className="p-6 border-t border-gray-100 dark:border-gray-800 xl:p-10">
            <div className="flex flex-wrap gap-4 sm:items-center sm:justify-center">
              <Badge variant="solid" color="primary" startIcon={<PlusIcon />}>
                {t("uiElements.badge.primary")}
              </Badge>
              <Badge variant="solid" color="success" startIcon={<PlusIcon />}>
                {t("uiElements.badge.success")}
              </Badge>{" "}
              <Badge variant="solid" color="error" startIcon={<PlusIcon />}>
                {t("uiElements.badge.error")}
              </Badge>{" "}
              <Badge variant="solid" color="warning" startIcon={<PlusIcon />}>
                {t("uiElements.badge.warning")}
              </Badge>{" "}
              <Badge variant="solid" color="info" startIcon={<PlusIcon />}>
                {t("uiElements.badge.info")}
              </Badge>
              <Badge variant="solid" color="light" startIcon={<PlusIcon />}>
                {t("uiElements.badge.light")}
              </Badge>
              <Badge variant="solid" color="dark" startIcon={<PlusIcon />}>
                {t("uiElements.badge.dark")}
              </Badge>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
          <div className="px-6 py-5">
            <h3 className="text-base font-medium text-gray-800 dark:text-white/90">
              {t("uiElements.badge.lightWithRightIconTitle")}
            </h3>
          </div>
          <div className="p-6 border-t border-gray-100 dark:border-gray-800 xl:p-10">
            <div className="flex flex-wrap gap-4 sm:items-center sm:justify-center">
              <Badge variant="light" color="primary" endIcon={<PlusIcon />}>
                {t("uiElements.badge.primary")}
              </Badge>
              <Badge variant="light" color="success" endIcon={<PlusIcon />}>
                {t("uiElements.badge.success")}
              </Badge>{" "}
              <Badge variant="light" color="error" endIcon={<PlusIcon />}>
                {t("uiElements.badge.error")}
              </Badge>{" "}
              <Badge variant="light" color="warning" endIcon={<PlusIcon />}>
                {t("uiElements.badge.warning")}
              </Badge>{" "}
              <Badge variant="light" color="info" endIcon={<PlusIcon />}>
                {t("uiElements.badge.info")}
              </Badge>
              <Badge variant="light" color="light" endIcon={<PlusIcon />}>
                {t("uiElements.badge.light")}
              </Badge>
              <Badge variant="light" color="dark" endIcon={<PlusIcon />}>
                {t("uiElements.badge.dark")}
              </Badge>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
          <div className="px-6 py-5">
            <h3 className="text-base font-medium text-gray-800 dark:text-white/90">
              {t("uiElements.badge.solidWithRightIconTitle")}
            </h3>
          </div>
          <div className="p-6 border-t border-gray-100 dark:border-gray-800 xl:p-10">
            <div className="flex flex-wrap gap-4 sm:items-center sm:justify-center">
              <Badge variant="solid" color="primary" endIcon={<PlusIcon />}>
                {t("uiElements.badge.primary")}
              </Badge>
              <Badge variant="solid" color="success" endIcon={<PlusIcon />}>
                {t("uiElements.badge.success")}
              </Badge>{" "}
              <Badge variant="solid" color="error" endIcon={<PlusIcon />}>
                {t("uiElements.badge.error")}
              </Badge>{" "}
              <Badge variant="solid" color="warning" endIcon={<PlusIcon />}>
                {t("uiElements.badge.warning")}
              </Badge>{" "}
              <Badge variant="solid" color="info" endIcon={<PlusIcon />}>
                {t("uiElements.badge.info")}
              </Badge>
              <Badge variant="solid" color="light" endIcon={<PlusIcon />}>
                {t("uiElements.badge.light")}
              </Badge>
              <Badge variant="solid" color="dark" endIcon={<PlusIcon />}>
                {t("uiElements.badge.dark")}
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

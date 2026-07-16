"use client";

import ComponentCard from "@/components/common/ComponentCard";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import Alert from "@/components/ui/alert/Alert";
import { useLanguage } from "@/context/LanguageContext";
import React from "react";

export default function Alerts() {
  const { t } = useLanguage();
  return (
    <div>
      <PageBreadcrumb pageTitle={t("uiElements.alerts.pageTitle")} />
      <div className="space-y-5 sm:space-y-6">
        <ComponentCard title={t("uiElements.alerts.successTitle")}>
          <Alert
            variant="success"
            title={t("uiElements.alerts.successMessageTitle")}
            message={t("uiElements.alerts.message")}
            showLink={true}
            linkHref="/"
            linkText={t("uiElements.alerts.learnMore")}
          />
          <Alert
            variant="success"
            title={t("uiElements.alerts.successMessageTitle")}
            message={t("uiElements.alerts.message")}
            showLink={false}
          />
        </ComponentCard>
        <ComponentCard title={t("uiElements.alerts.warningTitle")}>
          <Alert
            variant="warning"
            title={t("uiElements.alerts.warningMessageTitle")}
            message={t("uiElements.alerts.message")}
            showLink={true}
            linkHref="/"
            linkText={t("uiElements.alerts.learnMore")}
          />
          <Alert
            variant="warning"
            title={t("uiElements.alerts.warningMessageTitle")}
            message={t("uiElements.alerts.message")}
            showLink={false}
          />
        </ComponentCard>{" "}
        <ComponentCard title={t("uiElements.alerts.errorTitle")}>
          <Alert
            variant="error"
            title={t("uiElements.alerts.errorMessageTitle")}
            message={t("uiElements.alerts.message")}
            showLink={true}
            linkHref="/"
            linkText={t("uiElements.alerts.learnMore")}
          />
          <Alert
            variant="error"
            title={t("uiElements.alerts.errorMessageTitle")}
            message={t("uiElements.alerts.message")}
            showLink={false}
          />
        </ComponentCard>{" "}
        <ComponentCard title={t("uiElements.alerts.infoTitle")}>
          <Alert
            variant="info"
            title={t("uiElements.alerts.infoMessageTitle")}
            message={t("uiElements.alerts.message")}
            showLink={true}
            linkHref="/"
            linkText={t("uiElements.alerts.learnMore")}
          />
          <Alert
            variant="info"
            title={t("uiElements.alerts.infoMessageTitle")}
            message={t("uiElements.alerts.message")}
            showLink={false}
          />
        </ComponentCard>
      </div>
    </div>
  );
}

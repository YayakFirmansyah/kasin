"use client";

import ComponentCard from "@/components/common/ComponentCard";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import Button from "@/components/ui/button/Button";
import { useLanguage } from "@/context/LanguageContext";
import { BoxIcon } from "@/icons";
import React from "react";

export default function Buttons() {
  const { t } = useLanguage();
  return (
    <div>
      <PageBreadcrumb pageTitle={t("uiElements.buttons.pageTitle")} />
      <div className="space-y-5 sm:space-y-6">
        {/* Primary Button */}
        <ComponentCard title={t("uiElements.buttons.primaryButtonTitle")}>
          <div className="flex items-center gap-5">
            <Button size="sm" variant="primary">
              {t("uiElements.buttons.buttonText")}
            </Button>
            <Button size="md" variant="primary">
              {t("uiElements.buttons.buttonText")}
            </Button>
          </div>
        </ComponentCard>
        {/* Primary Button with Start Icon */}
        <ComponentCard title={t("uiElements.buttons.primaryLeftIconTitle")}>
          <div className="flex items-center gap-5">
            <Button size="sm" variant="primary" startIcon={<BoxIcon />}>
              {t("uiElements.buttons.buttonText")}
            </Button>
            <Button size="md" variant="primary" startIcon={<BoxIcon />}>
              {t("uiElements.buttons.buttonText")}
            </Button>
          </div>
        </ComponentCard>{" "}
        {/* Primary Button with Start Icon */}
        <ComponentCard title={t("uiElements.buttons.primaryRightIconTitle")}>
          <div className="flex items-center gap-5">
            <Button size="sm" variant="primary" endIcon={<BoxIcon />}>
              {t("uiElements.buttons.buttonText")}
            </Button>
            <Button size="md" variant="primary" endIcon={<BoxIcon />}>
              {t("uiElements.buttons.buttonText")}
            </Button>
          </div>
        </ComponentCard>
        {/* Outline Button */}
        <ComponentCard title={t("uiElements.buttons.secondaryButtonTitle")}>
          <div className="flex items-center gap-5">
            {/* Outline Button */}
            <Button size="sm" variant="outline">
              {t("uiElements.buttons.buttonText")}
            </Button>
            <Button size="md" variant="outline">
              {t("uiElements.buttons.buttonText")}
            </Button>
          </div>
        </ComponentCard>
        {/* Outline Button with Start Icon */}
        <ComponentCard title={t("uiElements.buttons.outlineLeftIconTitle")}>
          <div className="flex items-center gap-5">
            <Button size="sm" variant="outline" startIcon={<BoxIcon />}>
              {t("uiElements.buttons.buttonText")}
            </Button>
            <Button size="md" variant="outline" startIcon={<BoxIcon />}>
              {t("uiElements.buttons.buttonText")}
            </Button>
          </div>
        </ComponentCard>{" "}
        {/* Outline Button with Start Icon */}
        <ComponentCard title={t("uiElements.buttons.outlineRightIconTitle")}>
          <div className="flex items-center gap-5">
            <Button size="sm" variant="outline" endIcon={<BoxIcon />}>
              {t("uiElements.buttons.buttonText")}
            </Button>
            <Button size="md" variant="outline" endIcon={<BoxIcon />}>
              {t("uiElements.buttons.buttonText")}
            </Button>
          </div>
        </ComponentCard>
      </div>
    </div>
  );
}

"use client";

import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import VideosExample from "@/components/ui/video/VideosExample";
import { useLanguage } from "@/context/LanguageContext";
import React from "react";

export default function VideoPage() {
  const { t } = useLanguage();
  return (
    <div>
      <PageBreadcrumb pageTitle={t("uiElements.videos.pageTitle")} />

      <VideosExample />
    </div>
  );
}

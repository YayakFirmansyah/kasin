"use client";
import React from "react";
import ComponentCard from "../../common/ComponentCard";

import { Modal } from "../../ui/modal";
import Button from "../../ui/button/Button";
import { useModal } from "@/hooks/useModal";
import { useLanguage } from "@/context/LanguageContext";

export default function DefaultModal() {
  const { isOpen, openModal, closeModal } = useModal();
  const { t } = useLanguage();
  const handleSave = () => {
    // Handle save logic here
    console.log("Saving changes...");
    closeModal();
  };
  return (
    <div>
      <ComponentCard title={t("uiElements.modals.defaultModalTitle")}>
        <Button size="sm" onClick={openModal}>
          {t("uiElements.modals.openModalButton")}
        </Button>
        <Modal
          isOpen={isOpen}
          onClose={closeModal}
          className="max-w-[600px] p-5 lg:p-10"
        >
          <h4 className="font-semibold text-gray-800 mb-7 text-title-sm dark:text-white/90">
            {t("uiElements.modals.defaultModalHeading")}
          </h4>
          <p className="text-sm leading-6 text-gray-500 dark:text-gray-400">
            {t("uiElements.modals.defaultModalParagraph1")}
          </p>
          <p className="mt-5 text-sm leading-6 text-gray-500 dark:text-gray-400">
            {t("uiElements.modals.defaultModalParagraph2")}
          </p>
          <div className="flex items-center justify-end w-full gap-3 mt-8">
            <Button size="sm" variant="outline" onClick={closeModal}>
              {t("uiElements.modals.closeButton")}
            </Button>
            <Button size="sm" onClick={handleSave}>
              {t("uiElements.modals.saveChangesButton")}
            </Button>
          </div>
        </Modal>
      </ComponentCard>
    </div>
  );
}

"use client";
import React from "react";
import ComponentCard from "../../common/ComponentCard";
import Button from "../../ui/button/Button";
import { Modal } from "../../ui/modal";
import { useModal } from "@/hooks/useModal";
import { useLanguage } from "@/context/LanguageContext";

export default function VerticallyCenteredModal() {
  const { isOpen, openModal, closeModal } = useModal();
  const { t } = useLanguage();
  const handleSave = () => {
    // Handle save logic here
    console.log("Saving changes...");
    closeModal();
  };
  return (
    <ComponentCard title={t("uiElements.modals.verticallyCenteredModalTitle")}>
      <Button size="sm" onClick={openModal}>
        {t("uiElements.modals.openModalButton")}
      </Button>
      <Modal
        isOpen={isOpen}
        onClose={closeModal}
        showCloseButton={false}
        className="max-w-[507px] p-6 lg:p-10"
      >
        <div className="text-center">
          <h4 className="mb-2 text-2xl font-semibold text-gray-800 dark:text-white/90 sm:text-title-sm">
            {t("uiElements.modals.allDoneTitle")}
          </h4>
          <p className="text-sm leading-6 text-gray-500 dark:text-gray-400">
            {t("uiElements.modals.verticallyCenteredParagraph")}
          </p>

          <div className="flex items-center justify-center w-full gap-3 mt-8">
            <Button size="sm" variant="outline" onClick={closeModal}>
              {t("uiElements.modals.closeButton")}
            </Button>
            <Button size="sm" onClick={handleSave}>
              {t("uiElements.modals.saveChangesButton")}
            </Button>
          </div>
        </div>
      </Modal>
    </ComponentCard>
  );
}

"use client";
import { useModal } from "@/hooks/useModal";
import ComponentCard from "../../common/ComponentCard";

import Button from "../../ui/button/Button";
import { Modal } from "../../ui/modal";
import { useLanguage } from "@/context/LanguageContext";

export default function FullScreenModal() {
  const {
    isOpen: isFullscreenModalOpen,
    openModal: openFullscreenModal,
    closeModal: closeFullscreenModal,
  } = useModal();
  const { t } = useLanguage();
  const handleSave = () => {
    // Handle save logic here
    console.log("Saving changes...");
    closeFullscreenModal();
  };
  return (
    <ComponentCard title={t("uiElements.modals.fullScreenModalTitle")}>
      <Button size="sm" onClick={openFullscreenModal}>
        {t("uiElements.modals.openModalButton")}
      </Button>
      <Modal
        isOpen={isFullscreenModalOpen}
        onClose={closeFullscreenModal}
        isFullscreen={true}
        showCloseButton={true}
      >
        <div className="fixed top-0 left-0 flex flex-col justify-between w-full h-screen p-6 overflow-x-hidden overflow-y-auto bg-white dark:bg-gray-900 lg:p-10">
          <div>
            <h4 className="font-semibold text-gray-800 mb-7 text-title-sm dark:text-white/90">
              {t("uiElements.modals.fullScreenModalHeading")}
            </h4>
            <p className="text-sm leading-6 text-gray-500 dark:text-gray-400">
              {t("uiElements.modals.fullScreenModalParagraph1")}
            </p>
            <p className="mt-5 text-sm leading-6 text-gray-500 dark:text-gray-400">
              {t("uiElements.modals.fullScreenModalParagraph2")}
            </p>
            <p className="mt-5 text-sm leading-6 text-gray-500 dark:text-gray-400">
              {t("uiElements.modals.fullScreenModalParagraph3")}
            </p>
          </div>
          <div className="flex items-center justify-end w-full gap-3 mt-8">
            <Button size="sm" variant="outline" onClick={closeFullscreenModal}>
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

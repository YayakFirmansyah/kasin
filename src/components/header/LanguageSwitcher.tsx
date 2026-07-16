"use client";
import React, { useState } from "react";
import { Dropdown } from "../ui/dropdown/Dropdown";
import { DropdownItem } from "../ui/dropdown/DropdownItem";
import { useLanguage } from "@/context/LanguageContext";

const LANGUAGES = [
  { code: "id", label: "Indonesia" },
  { code: "en", label: "English" },
] as const;

export default function LanguageSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage } = useLanguage();

  function toggleDropdown() {
    setIsOpen((prev) => !prev);
  }

  function closeDropdown() {
    setIsOpen(false);
  }

  const currentLabel = LANGUAGES.find((l) => l.code === language)?.label;

  return (
    <div className="relative">
      <button
        className="flex items-center justify-center gap-1 text-gray-500 transition-colors bg-white border border-gray-200 rounded-full hover:text-gray-700 h-11 px-3 hover:bg-gray-100 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
        onClick={toggleDropdown}
      >
        <svg
          className="fill-current"
          width="18"
          height="18"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10 1.5C5.30558 1.5 1.5 5.30558 1.5 10C1.5 14.6944 5.30558 18.5 10 18.5C14.6944 18.5 18.5 14.6944 18.5 10C18.5 5.30558 14.6944 1.5 10 1.5ZM3.02393 10.6667H6.05988C6.10419 12.0089 6.33532 13.2988 6.72935 14.4419C5.01727 13.5799 3.68724 12.9683 3.02393 10.6667ZM3.02393 9.33333C3.06962 7.98862 3.5162 6.75373 4.25392 5.72857C4.99165 6.75373 5.10419 7.98862 5.14988 9.33333H3.02393ZM7.33333 9.33333C7.28444 8.00947 7.06421 6.79778 6.72935 5.55814C7.72935 6.30814 8.86765 6.79778 10 6.99999C11.1323 6.79778 12.2706 6.30814 13.2706 5.55814C12.9358 6.79778 12.7156 8.00947 12.6667 9.33333H7.33333ZM10 5.66667C9.11539 5.5 8.28889 5.13333 7.55556 4.63333C8.32226 3.90667 9.28889 3.4 10.3333 3.20889C10.1156 3.93556 10 4.79556 10 5.66667ZM7.27065 14.4419C7.66468 13.2988 7.89581 12.0089 7.94012 10.6667H12.0599C12.1042 12.0089 12.3353 13.2988 12.7294 14.4419C11.5988 14.9231 10.3384 15.1935 9 15.1935C7.66163 15.1935 6.40119 14.9231 7.27065 14.4419Z"
          />
        </svg>
        {currentLabel}
      </button>
      <Dropdown
        isOpen={isOpen}
        onClose={closeDropdown}
        className="absolute right-0 mt-[17px] flex w-40 flex-col rounded-2xl border border-gray-200 bg-white p-2 shadow-theme-lg dark:border-gray-800 dark:bg-gray-dark"
      >
        {LANGUAGES.map((lang) => (
          <DropdownItem
            key={lang.code}
            onItemClick={() => {
              setLanguage(lang.code);
              closeDropdown();
            }}
            className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-white/5 ${
              language === lang.code
                ? "text-brand-500 font-medium"
                : "text-gray-700 dark:text-gray-400"
            }`}
          >
            {lang.label}
          </DropdownItem>
        ))}
      </Dropdown>
    </div>
  );
}

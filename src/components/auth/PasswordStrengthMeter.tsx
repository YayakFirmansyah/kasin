"use client";
import React from "react";
import { useLanguage } from "@/context/LanguageContext";

interface PasswordStrengthMeterProps {
  password: string;
}

// Required rules — shown to the user as a checklist.
const REQUIRED_RULES = [
  { key: "minLength", test: (p: string) => p.length >= 8 },
  { key: "uppercase", test: (p: string) => /[A-Z]/.test(p) },
  { key: "lowercase", test: (p: string) => /[a-z]/.test(p) },
  { key: "number", test: (p: string) => /[0-9]/.test(p) },
] as const;

// Optional bonus rules — only affect the strength score/bar, not shown as checklist items.
const BONUS_RULES = [
  { key: "specialChar", test: (p: string) => /[^A-Za-z0-9]/.test(p) },
  { key: "longLength", test: (p: string) => p.length >= 12 },
] as const;

const STRENGTH_STYLES = [
  { barColor: "bg-gray-200 dark:bg-gray-700", textColor: "text-gray-400 dark:text-gray-500" },
  { barColor: "bg-error-500", textColor: "text-error-500" },
  { barColor: "bg-error-500", textColor: "text-error-500" },
  { barColor: "bg-orange-400", textColor: "text-orange-400" },
  { barColor: "bg-warning-500", textColor: "text-warning-500" },
  { barColor: "bg-success-500", textColor: "text-success-500" },
  { barColor: "bg-success-600", textColor: "text-success-600" },
];

export default function PasswordStrengthMeter({
  password,
}: PasswordStrengthMeterProps) {
  const { t } = useLanguage();

  if (!password) return null;

  const requiredPassed = REQUIRED_RULES.map((rule) => rule.test(password));
  const bonusPassed = BONUS_RULES.map((rule) => rule.test(password));
  const requiredScore = requiredPassed.filter(Boolean).length;
  const score = requiredScore + bonusPassed.filter(Boolean).length;
  const strengthLabelKey = [
    "auth.passwordStrengthEmpty",
    "auth.passwordStrengthBad",
    "auth.passwordStrengthBad",
    "auth.passwordStrengthWeak",
    "auth.passwordStrengthGood",
    "auth.passwordStrengthStrong",
    "auth.passwordStrengthStrong",
  ][score];
  const { barColor, textColor } = STRENGTH_STYLES[score];

  return (
    <div className="mt-2">
      <div className="flex items-center gap-2">
        <div className="flex flex-1 gap-1.5">
          {REQUIRED_RULES.map((_, index) => (
            <div
              key={index}
              className="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700"
            >
              <div
                className={`h-full rounded-full transition-all duration-500 ease-out ${
                  index < requiredScore ? barColor : "w-0"
                }`}
                style={{ width: index < requiredScore ? "100%" : "0%" }}
              />
            </div>
          ))}
        </div>
        <span
          className={`text-xs font-medium transition-colors duration-300 ${textColor}`}
        >
          {t(strengthLabelKey)}
        </span>
      </div>

      <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5">
        {REQUIRED_RULES.map((rule, index) => {
          const isMet = requiredPassed[index];
          return (
            <li
              key={rule.key}
              className="flex items-center gap-1.5 text-xs transition-colors duration-300"
            >
              <span
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                  isMet
                    ? "scale-100 bg-success-500"
                    : "scale-90 bg-gray-200 dark:bg-gray-700"
                }`}
              >
                <svg
                  className={`h-2.5 w-2.5 fill-none stroke-white transition-all duration-300 ${
                    isMet ? "scale-100 opacity-100" : "scale-50 opacity-0"
                  }`}
                  viewBox="0 0 12 12"
                >
                  <path
                    d="M2 6L4.5 8.5L10 3"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span
                className={`transition-colors duration-300 ${
                  isMet
                    ? "text-success-600 dark:text-success-500"
                    : "text-gray-500 dark:text-gray-400"
                }`}
              >
                {t(`auth.passwordRule${rule.key[0].toUpperCase()}${rule.key.slice(1)}`)}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

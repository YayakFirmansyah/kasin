"use client";
import React, { useState } from "react";
import ComponentCard from "../../common/ComponentCard";
import Input from "../input/InputField";
import Label from "../Label";
import { useLanguage } from "@/context/LanguageContext";

export default function InputStates() {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [error, setError] = useState(false);

  // Simulate a validation check
  const validateEmail = (value: string) => {
    const isValidEmail =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value);
    setError(!isValidEmail);
    return isValidEmail;
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    validateEmail(value);
  };
  return (
    <ComponentCard
      title={t("forms.inputStates.title")}
      desc={t("forms.inputStates.desc")}
    >
      <div className="space-y-5 sm:space-y-6">
        {/* Error Input */}
        <div>
          <Label>{t("forms.inputStates.email")}</Label>
          <Input
            type="email"
            defaultValue={email}
            error={error}
            onChange={handleEmailChange}
            placeholder={t("forms.inputStates.emailPlaceholder")}
            hint={error ? t("forms.inputStates.invalidEmail") : ""}
          />
        </div>

        {/* Success Input */}
        <div>
          <Label>{t("forms.inputStates.email")}</Label>
          <Input
            type="email"
            defaultValue={email}
            success={!error}
            onChange={handleEmailChange}
            placeholder={t("forms.inputStates.emailPlaceholder")}
            hint={!error ? t("forms.inputStates.validEmail") : ""}
          />
        </div>

        {/* Disabled Input */}
        <div>
          <Label>{t("forms.inputStates.email")}</Label>
          <Input
            type="text"
            defaultValue="disabled@example.com"
            disabled={true}
            placeholder={t("forms.inputStates.disabledPlaceholder")}
            hint={t("forms.inputStates.disabledHint")}
          />
        </div>
      </div>
    </ComponentCard>
  );
}

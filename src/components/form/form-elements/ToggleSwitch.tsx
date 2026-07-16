"use client";
import React from "react";
import ComponentCard from "../../common/ComponentCard";
import Switch from "../switch/Switch";
import { useLanguage } from "@/context/LanguageContext";

export default function ToggleSwitch() {
  const { t } = useLanguage();
  const handleSwitchChange = (checked: boolean) => {
    console.log("Switch is now:", checked ? "ON" : "OFF");
  };
  return (
    <ComponentCard title={t("forms.toggleSwitch.title")}>
      <div className="flex gap-4">
        <Switch
          label={t("forms.toggleSwitch.default")}
          defaultChecked={true}
          onChange={handleSwitchChange}
        />
        <Switch
          label={t("forms.toggleSwitch.checked")}
          defaultChecked={true}
          onChange={handleSwitchChange}
        />
        <Switch label={t("forms.toggleSwitch.disabled")} disabled={true} />
      </div>{" "}
      <div className="flex gap-4">
        <Switch
          label={t("forms.toggleSwitch.default")}
          defaultChecked={true}
          onChange={handleSwitchChange}
          color="gray"
        />
        <Switch
          label={t("forms.toggleSwitch.checked")}
          defaultChecked={true}
          onChange={handleSwitchChange}
          color="gray"
        />
        <Switch label={t("forms.toggleSwitch.disabled")} disabled={true} color="gray" />
      </div>
    </ComponentCard>
  );
}

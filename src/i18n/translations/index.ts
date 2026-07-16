import { common as commonEn } from "./en/common";
import { layout as layoutEn } from "./en/layout";
import { auth as authEn } from "./en/auth";
import { dashboard as dashboardEn } from "./en/dashboard";
import { tables as tablesEn } from "./en/tables";
import { forms as formsEn } from "./en/forms";
import { profile as profileEn } from "./en/profile";
import { calendar as calendarEn } from "./en/calendar";
import { uiElements as uiElementsEn } from "./en/uiElements";
import { pages as pagesEn } from "./en/pages";

import { common as commonId } from "./id/common";
import { layout as layoutId } from "./id/layout";
import { auth as authId } from "./id/auth";
import { dashboard as dashboardId } from "./id/dashboard";
import { tables as tablesId } from "./id/tables";
import { forms as formsId } from "./id/forms";
import { profile as profileId } from "./id/profile";
import { calendar as calendarId } from "./id/calendar";
import { uiElements as uiElementsId } from "./id/uiElements";
import { pages as pagesId } from "./id/pages";

export const en = {
  common: commonEn,
  layout: layoutEn,
  auth: authEn,
  dashboard: dashboardEn,
  tables: tablesEn,
  forms: formsEn,
  profile: profileEn,
  calendar: calendarEn,
  uiElements: uiElementsEn,
  pages: pagesEn,
};

export const id: typeof en = {
  common: commonId,
  layout: layoutId,
  auth: authId,
  dashboard: dashboardId,
  tables: tablesId,
  forms: formsId,
  profile: profileId,
  calendar: calendarId,
  uiElements: uiElementsId,
  pages: pagesId,
};

export const translations = { en, id };

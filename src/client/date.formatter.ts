import moment = require("moment");

const DISPLAY_DATE_FORMAT: string = "D MMMM YYYY";
export const ISO_DATE_FORMAT: string = "YYYY-MM-DD";

export const formatDateForDisplay = (inputDate: string): string => {
  return moment(inputDate).format(DISPLAY_DATE_FORMAT);
};

// parses a YYYY-MM-DD date as local midnight (new Date() would treat it as UTC); returns Invalid Date if not ISO
export const parseIsoDate = (isoDate: string): Date => {
  return moment(isoDate, ISO_DATE_FORMAT, true).toDate();
};

export const formatDateForReason = (day: string, month: string, year: string): string => {
  return moment(`${day}-${month}-${year}`, "DD-MM-YYYY").format(ISO_DATE_FORMAT);
};

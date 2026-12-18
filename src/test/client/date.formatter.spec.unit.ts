import {formatDateForDisplay, formatDateForReason, parseIsoDate} from "../../client/date.formatter";

describe("date formatter tests", () => {
  it("should return a formatted date for displaying when given a date", () => {
    const formattedDate: string = formatDateForDisplay("1906-11-03");
    expect(formattedDate).toEqual("3 November 1906");
  });

  it("should return a formatted date for a reason when given a date", () => {
    const formattedDate: string = formatDateForReason("2", "3", "2007");
    expect(formattedDate).toEqual("2007-03-02");
  });

  it("should parse an ISO date as local midnight", () => {
    const date: Date = parseIsoDate("2020-05-31");
    expect([date.getFullYear(), date.getMonth(), date.getDate(), date.getHours()]).toEqual([2020, 4, 31, 0]);
  });

  it("should return an invalid date when not given an ISO date", () => {
    expect(isNaN(parseIsoDate("").getTime())).toBe(true);
    expect(isNaN(parseIsoDate("31 May 2020").getTime())).toBe(true);
  });
});

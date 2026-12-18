import {NextFunction, Request, Response} from "express";
import logger from "../logger";
import * as sessionService from "../services/session.service";
import {ExtensionsCompanyProfile, getCompanyProfile} from "../client/apiclient";
import * as templatePaths from "../model/template.paths";
import * as errorMessages from "../model/error.messages";
import {formatDateForDisplay, ISO_DATE_FORMAT} from "../client/date.formatter";
import * as moment from "moment";

export const render = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  const companyNumber: string = sessionService.getCompanyInContext(req.chSession);
  if (companyNumber) {
    try {
      logger.info(`Too Soon - Company number ${companyNumber} found in session, retrieving company profile`);
      const token: string = req.chSession.accessToken() as string;
      const company: ExtensionsCompanyProfile = await getCompanyProfile(companyNumber, token);

      const accountsDueDate: moment.Moment = moment(company.accountsDue, ISO_DATE_FORMAT, true);
      if (!accountsDueDate.isValid()) {
        return next(new Error(`Too Soon - Company ${companyNumber} has no valid accounts due date`));
      }
      const canFileFromDate: string = accountsDueDate
        .subtract(Number(process.env.TOO_SOON_DAYS_BEFORE_DUE_DATE), "days")
        .format(ISO_DATE_FORMAT);

      const formattedAccountsDueDate = formatDateForDisplay(company.accountsDue);
      logger.info(`Company ${companyNumber} Too Soon - accountsDueDate = ${formattedAccountsDueDate}`);
      const formattedCanFileFromDate = formatDateForDisplay(canFileFromDate);
      logger.info(`Company ${companyNumber} Too Soon - canFileFromDate = ${formattedCanFileFromDate}`);

      return res.render(templatePaths.TOO_SOON, {
        accountsDue: formattedAccountsDueDate,
        fileFromDate: formattedCanFileFromDate,
        templateName: templatePaths.TOO_SOON,
      });
    } catch (e) {
      logger.error(`Too Soon - Error retrieving company number ${companyNumber} from redis`, e);
      return next(e);
    }
  } else {
    logger.info(errorMessages.NO_COMPANY_NUMBER_IN_SESSION);
    return next(new Error(errorMessages.NO_COMPANY_NUMBER_IN_SESSION));
  }
};

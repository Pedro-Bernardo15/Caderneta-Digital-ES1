'use strict';

const { LoginThrottle } = require('../utils/loginThrottle');
const { createPresenters } = require('./presenters');
const { createSessionService } = require('./session.service');
const { createUserService } = require('./user.service');
const { createAuthService } = require('./auth.service');
const { createAcademicService } = require('./academic.service');
const { createStudentService } = require('./student.service');
const { createOccurrenceService } = require('./occurrence.service');
const { createMeasureService } = require('./measure.service');
const { createHistoryService } = require('./history.service');
const { createGuardianService } = require('./guardian.service');
const { createContactService } = require('./contact.service');
const { createMeetingService } = require('./meeting.service');
const { createNotificationService } = require('./notification.service');
const { createReportService } = require('./report.service');

/** Compõe todos os serviços (regras de negócio), independentes da camada HTTP. */
function createServices(ctx) {
  const presenters = createPresenters(ctx);
  const sessions = createSessionService(ctx);
  const throttle = new LoginThrottle({ ...ctx.config.login, clock: ctx.clock });
  const base = { ...ctx, presenters };

  const users = createUserService({ ...base, sessions });
  const auth = createAuthService({ ...base, sessions, users, throttle });

  return {
    presenters,
    sessions,
    users,
    auth,
    academic: createAcademicService(base),
    students: createStudentService(base),
    occurrences: createOccurrenceService(base),
    measures: createMeasureService(base),
    history: createHistoryService(base),
    guardians: createGuardianService(base),
    contacts: createContactService(base),
    meetings: createMeetingService(base),
    notifications: createNotificationService(base),
    reports: createReportService(base),
  };
}

module.exports = { createServices };

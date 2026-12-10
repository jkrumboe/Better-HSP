// participation-payload.js - Request body for POST /participations (course / waitlist registration)

/**
 * Mirrors what the HSP web app sends when booking a course date. HSP rejects a bare
 * { memberId, bookingId } for products with "bookerMustBeParticipant" ("Wählen Sie mindestens
 * einen Teilnehmer aus, indem Sie den Bucher als Teilnehmer hinzufügen ..."): the booker has to be
 * marked as participant via params.bookerAssisting.
 */
export function buildParticipationPayload(memberId, bookingId) {
  const id = parseInt(bookingId);
  return {
    memberId,
    bookingId: id,
    organizationId: null,
    params: {
      bookingId: id,
      bookerAssisting: true,
      familyMembersInvited: [],
      invitedMemberEmails: [],
      invitedGuests: [],
      invitedOthers: [],
      clickedOnBook: true
    }
  };
}

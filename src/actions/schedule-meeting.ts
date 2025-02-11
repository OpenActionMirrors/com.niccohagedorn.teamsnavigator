import streamDeck, { action, DidReceiveSettingsEvent, KeyDownEvent, SingletonAction, WillAppearEvent } from "@elgato/streamdeck";
import open from "open";


/**
 * An example action class that displays a count that increments by one each time the button is pressed.
 */
@action({ UUID: "com.niccohagedorn.teamsnavigator.schedulemeeting" })
export class ScheduleMeeting extends SingletonAction<ScheduleMeetingSettings> {
    /**
     * The {@link SingletonAction.onWillAppear} event is useful for setting the visual representation of an action when it becomes visible. This could be due to the Stream Deck first
     * starting up, or the user navigating between pages / folders etc.. There is also an inverse of this event in the form of {@link streamDeck.client.onWillDisappear}. In this example,
     * we're setting the title to the "count" that is incremented in {@link ScheduleMeeting.onKeyDown}.
     */
    override onWillAppear(ev: WillAppearEvent<ScheduleMeetingSettings>): void | Promise<void> {
        const { settings } = ev.payload;


    }

    override onDidReceiveSettings(ev: DidReceiveSettingsEvent<ScheduleMeetingSettings>): Promise<void> | void {
        const { settings } = ev.payload;


    }

    /**
     * Listens for the {@link SingletonAction.onKeyDown} event which is emitted by Stream Deck when an action is pressed. Stream Deck provides various events for tracking interaction
     * with devices including key down/up, dial rotations, and device connectivity, etc. When triggered, {@link ev} object contains information about the event including any payloads
     * and action information where applicable. In this example, our action will display a counter that increments by one each press. We track the current count on the action's persisted
     * settings using `setSettings` and `getSettings`.
     */
    override async onKeyDown(ev: KeyDownEvent<ScheduleMeetingSettings>): Promise<void> {
        // Update the count from the settings.
        const { settings } = ev.payload;
        var prefix = "https://";
        if (settings.desktopApp == true) {
            prefix = "msteams://";
        }
        var url = `${prefix}teams.microsoft.com/l/meeting/new?subject=${settings.subject?.replaceAll(" ", "%20")}&attendees=${this.extractAttendees(settings.attendees?? "")}`;

        streamDeck.logger.debug(`Open Chat URL: ${url}`);
        open(url);
        //streamDeck.system.openUrl(url);
    }

    extractAttendees(attendees: string): string {
        streamDeck.logger.debug(`Transmitted Attendee List: ${attendees}`);
        var formattedAttendees = "";
        let regexp = /[\w\.-]+@[\w\.-]+\.\w+/g;
        var lAtt = attendees.match(regexp);;
        streamDeck.logger.debug(`Regex Attendee List: ${lAtt}`);
        if (lAtt) {
            return lAtt.join(","); // Join the email addresses with commas
          } else {
            return ""; // Return an empty string if no email addresses are found
          }
    }
}

/**
 * Settings for {@link ScheduleMeeting}.
 */
type ScheduleMeetingSettings = {
    attendees?: string;
    subject?: string;
    desktopApp?: boolean;

};

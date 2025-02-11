import streamDeck, { action, KeyDownEvent, SingletonAction, WillAppearEvent } from "@elgato/streamdeck";
import axios from "axios";
import open from "open";

/**
 * An example action class that displays a count that increments by one each time the button is pressed.
 */
@action({ UUID: "com.niccohagedorn.teamsnavigator.openchannel" })
export class OpenChannel extends SingletonAction<OpenChannelSettings> {
	/**
	 * The {@link SingletonAction.onWillAppear} event is useful for setting the visual representation of an action when it becomes visible. This could be due to the Stream Deck first
	 * starting up, or the user navigating between pages / folders etc.. There is also an inverse of this event in the form of {@link streamDeck.client.onWillDisappear}. In this example,
	 * we're setting the title to the "count" that is incremented in {@link OpenChat.onKeyDown}.
	 */
	override onWillAppear(ev: WillAppearEvent<OpenChannelSettings>): void | Promise<void> {

	}

	/**
	 * Listens for the {@link SingletonAction.onKeyDown} event which is emitted by Stream Deck when an action is pressed. Stream Deck provides various events for tracking interaction
	 * with devices including key down/up, dial rotations, and device connectivity, etc. When triggered, {@link ev} object contains information about the event including any payloads
	 * and action information where applicable. In this example, our action will display a counter that increments by one each press. We track the current count on the action's persisted
	 * settings using `setSettings` and `getSettings`.
	 */
	override async onKeyDown(ev: KeyDownEvent<OpenChannelSettings>): Promise<void> {
		// Update the count from the settings.
		const { settings } = ev.payload;
		var prefix = "https://";
		if(settings.desktopApp == true){
			prefix = "msteams://";
		}
		var url = `${prefix}teams.microsoft.com/l/channel/${settings.channelID}`;
		streamDeck.logger.debug(`Open Channel URL: ${url}`);
		
		open(url);
		//streamDeck.system.openUrl(url);
	}
}

/**
 * Settings for {@link OpenChat}.
 */
type OpenChannelSettings = {
	channelID?: string;
	desktopApp?: boolean;


};

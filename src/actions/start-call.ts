import streamDeck, { action, DidReceiveSettingsEvent, KeyDownEvent, SingletonAction, WillAppearEvent } from "@elgato/streamdeck";
import open from "open";


/**
 * An example action class that displays a count that increments by one each time the button is pressed.
 */
@action({ UUID: "com.niccohagedorn.teamsnavigator.startcall" })
export class StartCall extends SingletonAction<StartCallSettings> {
	/**
	 * The {@link SingletonAction.onWillAppear} event is useful for setting the visual representation of an action when it becomes visible. This could be due to the Stream Deck first
	 * starting up, or the user navigating between pages / folders etc.. There is also an inverse of this event in the form of {@link streamDeck.client.onWillDisappear}. In this example,
	 * we're setting the title to the "count" that is incremented in {@link StartCall.onKeyDown}.
	 */
	override onWillAppear(ev: WillAppearEvent<StartCallSettings>): void | Promise<void> {
		const { settings } = ev.payload;
		if(settings.email){		
			ev.action.setTitle(this.extractUsername(settings.email));}

	}

	override onDidReceiveSettings(ev: DidReceiveSettingsEvent<StartCallSettings>): Promise<void> | void {
		const { settings } = ev.payload;
		streamDeck.logger.debug(`settings.video:${settings.video}`);
		if (settings.video == false) { 
			ev.action.setImage("imgs/actions/startcall/startcall.png"); } else {
			ev.action.setImage("imgs/actions/startcall/startvideocall.png");
		}
		if(settings.email){		
			ev.action.setTitle(this.extractUsername(settings.email));}
	}

	/**
	 * Listens for the {@link SingletonAction.onKeyDown} event which is emitted by Stream Deck when an action is pressed. Stream Deck provides various events for tracking interaction
	 * with devices including key down/up, dial rotations, and device connectivity, etc. When triggered, {@link ev} object contains information about the event including any payloads
	 * and action information where applicable. In this example, our action will display a counter that increments by one each press. We track the current count on the action's persisted
	 * settings using `setSettings` and `getSettings`.
	 */
	override async onKeyDown(ev: KeyDownEvent<StartCallSettings>): Promise<void> {
		// Update the count from the settings.
		const { settings } = ev.payload;
		var prefix = "https://";
		if(settings.desktopApp == true){
			prefix = "msteams://";
		}
		if (settings.video == false) { 
			var url = `${prefix}teams.microsoft.com/l/call/0/0?users=${settings.email}`; } else {
			var url = `${prefix}teams.microsoft.com/l/call/0/0?users=${settings.email}&withVideo=true`;
		}

		streamDeck.logger.debug(`Open Chat URL: ${url}`);
		open(url);
		//streamDeck.system.openUrl(url);
	}

	extractUsername(email: string ){
		var index = email.indexOf("@");
			var postfix = "";
			if (index > 12){
				index = 11
				postfix = "...";
			}
			var Username = email.substring(0,index )
			return `${Username}${postfix}`;

	}
}

/**
 * Settings for {@link StartCall}.
 */
type StartCallSettings = {
	email?: string;
	video?: boolean;
	desktopApp?: boolean;

};

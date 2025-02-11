import streamDeck, { LogLevel } from "@elgato/streamdeck";

import { OpenChat } from "./actions/open-chat";
import { OpenChannel } from "./actions/open-channel";
import { StartCall } from "./actions/start-call";
import { ScheduleMeeting } from "./actions/schedule-meeting";

// We can enable "trace" logging so that all messages between the Stream Deck, and the plugin are recorded. When storing sensitive information
streamDeck.logger.setLevel(LogLevel.TRACE);

// Register the increment action.
streamDeck.actions.registerAction(new OpenChat());
streamDeck.actions.registerAction(new OpenChannel());
streamDeck.actions.registerAction(new StartCall());
streamDeck.actions.registerAction(new ScheduleMeeting());
// Finally, connect to the Stream Deck.
streamDeck.connect();

import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
app.event(`member_joined_channel` , async ({event, say}) => {
    console.log("MEMBER JOINED EVENT RECEIVED!");
    console.log("User:", event.user);
    console.log("Channel:", event.channel);
    console.log("Expected:", process.env.CHANNEL_ID);
    if (event.channel === process.env.CHANNEL_ID){
        await say(`<@${event.user}> Welcome in my wigless or wigful friend!`)
    }


});

await app.start(process.env.PORT || 3000);

app.logger.info(`Your Slack Bot is Running!`);
})();
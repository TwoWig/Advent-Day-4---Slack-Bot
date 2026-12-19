import { App } from "@slack/bolt";
import { config } from "dotenv";
import { VercelReceiver } from "@vercel/slack-bolt";
config();

const receiver = new VercelReceiver();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
    receiver,
    deferInitialization: true,
});

(async () => {
app.event(`member_joined_channel`, async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID) {
    await say(`<@${event.user}> Welcome in my wigless or wigful friend`);
    }


})
});

// This will match any message that contains 👋
app.message('bald', async ({ message, say }) => {
 
    await say(`I'm not balding! Look at my lucious (totally real) hair!`);
  
    });

    // The echo command simply echoes on command
app.command('/toupeed', async ({ command, ack, say }) => {
  // Acknowledge command request
  await ack();

  await say(`*He takes his toupee off and throws it at you with the speed of a professional baseball pitcher*`);
})

export default { fetch: receiver.fetch };


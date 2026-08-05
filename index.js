require("dotenv").config();



const { App } = require("@slack/bolt");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true
});

app.command("/elind269-bot-ping", async ({ command, ack, respond }) => {
  const start = Date.now();
  await ack();
  const latency = Date.now() - start;
  await respond({ text: `Pong!\nLatency: ${latency}ms` });
});

app.command("/elind269-weather-hq", async ({ command, ack, respond }) => {
 await ack(); 

    const USER_AGENT = "hack club project weather api (elind269@gmail.com)";
    const LAT = 40.739;
    const LON = -73.990;

    try {
        const pointRes = await fetch(
            `https://api.weather.gov/points/${LAT},${LON}`,
            {
                headers: {
                    "User-Agent": USER_AGENT,
                    "Accept": "application/geo+json"
                }
            }
        );

        const pointData = await pointRes.json();

        const hourlyRes = await fetch(pointData.properties.forecastHourly, {
            headers: {
                "User-Agent": USER_AGENT,
                "Accept": "application/geo+json"
            }
        });

        const hourlyData = await hourlyRes.json();
        const current = hourlyData.properties.periods[0];

        await respond(
`**Hack Club HQ Weather*

• Temperature: ${current.temperature}°${current.temperatureUnit}
• Conditions: ${current.shortForecast}
• Wind: ${current.windSpeed} ${current.windDirection}
• Humidity: ${current.relativeHumidity?.value ?? "N/A"}%
• Chance of Rain: ${current.probabilityOfPrecipitation?.value ?? 0}%`
        );

    } catch (err) {
        console.error(err);
        await respond("Couldn't get the weather.");
    }
});

app.command("/elind269-help", async ({ command, ack, respond }) => {
  await ack();
  await respond(`*/elind269-help* shows this menu
    */elind269-bot-ping* pings the bot
    */elind269-weather-hq* gives you the current weather at hackclub hq
    (based on nws data)`)

});

(async () => {
  await app.start();
  console.log("bot is running!");
})();
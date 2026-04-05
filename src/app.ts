import readLine from "readline/promises";
import { processEvents, processInput } from "./common/utils";
import { fetchActivity } from "./api/activity";
import defaults from "./common/defaults";

const rl = readLine.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const runApp = async (): Promise<void> => {
  while (true) {
    const rawInput = await rl.question("> ");

    const { command, userName } = processInput(rawInput);

    if (command === "github-activity") {
      const response = await fetchActivity(defaults.BASE_URL, userName);
      const processedResult = processEvents(response);

      processedResult.forEach((entry) => {
        console.log(`- ${entry}`);
      });
      //   console.log(JSON.stringify(processedResult, null, 1));
    } else {
      console.log("Exiting the program...");
      break;
    }
  }
};

(async () => {
  await runApp();
  rl.close();
})();

import { EventDataType, UserInput } from "./types";
import defaults from "./defaults";

export const processInput = (input: string): UserInput => {
  let params = input
    .toString() // convert to string
    .trim() // remove leading spaces
    .split(" ") // split by spaces
    .filter(Boolean) // remove empty spaces
    .map((p: string) => p.toLowerCase()); // make lowercase

  const request: UserInput = { command: params[0]!, userName: params[1]! };
  return request || null;
};

export const processEvents = (events: any): any[] => {
  let data = {} as any;

  events.map((e: any) => {
    const repo = e.repo.name;
    const type = e.type;

    // is repo there
    if (!data[repo]) {
      data[repo] = {};
    }

    // is type there
    if (!data[repo][type]) {
      data[repo][type] = 0;
    }

    data[repo][type]++;
  });

  return prepareSummary(data);
};

export const prepareSummary = (eventData: EventDataType): string[] => {
  const oneLiners: string[] = [];

  for (const [repo, events] of Object.entries(eventData)) {
    for (const type in events) {
      const count = events[type];
      let liner;

      if (type === defaults.EVENT_TYPES.ISSUE) {
        liner = `Opened ${count} new ${count! > 1 ? "issues" : "issue"} in ${repo}`;
      } else if (type === defaults.EVENT_TYPES.PULL_REQUEST) {
        liner = `Created ${count} pull ${count! > 1 ? "requests" : "request"} in ${repo}`;
      } else if (type === defaults.EVENT_TYPES.ISSUE_COMMENT) {
        liner = `Made ${count} ${count! > 1 ? "comments" : "comment"} in ${repo}`;
      } else if (type === defaults.EVENT_TYPES.PUSH) {
        liner = `Pushed ${count} ${count! > 1 ? "commits" : "commit"} to ${repo}`;
      } else {
        liner = `Made ${count} new ${count! > 1 ? "releases" : "release"} in ${repo}`;
      }
      oneLiners.push(liner);
    }
  }

  return oneLiners;
};

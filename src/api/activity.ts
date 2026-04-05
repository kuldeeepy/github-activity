export const fetchActivity = async (
  url: string,
  userName: string,
): Promise<any> => {
  try {
    const repsonse = await fetch(`${url}/${userName}/events`);
    const parsedRes = await repsonse.json();
    return parsedRes;
  } catch (error) {
    throw new Error("Something broke:", error as object);
  }
};

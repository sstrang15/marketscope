import { fetchChannel } from "./youtube.js";


export async function getChannel(channel) {
  const data = await fetchChannel(channel);

  console.log(data);
}
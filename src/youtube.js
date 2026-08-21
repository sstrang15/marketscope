import { getYouTubeKey } from "./authorize.js";

export async function fetchChannel(channel) {
	const url = new URL("https://www.googleapis.com/youtube/v3/channels");

	url.searchParams.set("part", "snippet,statistics");
	url.searchParams.set("forHandle",channel);		
	url.searchParams.set("key", getYouTubeKey());
		
	const response = await fetch(url);

  	return response.json();

}
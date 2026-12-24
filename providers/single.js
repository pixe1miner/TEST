// === PUT YOUR SOURCE LINK HERE ===
const BASE_URL = "https://fli.cx/";

function getStreams(tmdbId, mediaType, season, episode) {
  // Build the request URL using the IDs Nuvio passes in
  var targetUrl =
    mediaType === "tv"
      ? BASE_URL + "/streams/tv/" + tmdbId + "/" + season + "/" + episode
      : BASE_URL + "/streams/movie/" + tmdbId;

  return fetch(targetUrl, {
    method: "GET",
    headers: {
      "User-Agent": "Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36",
      "Referer": BASE_URL + "/"
    }
  })
    .then(function (response) {
      if (!response.ok) {
        throw new Error("HTTP " + response.status);
      }
      return response.json();
    })
    .then(function (data) {
      // Adjust "data.streams" and property names (url, quality, title)
      // to match the JSON your source actually returns.
      var list = Array.isArray(data) ? data : (data.streams || []);

      return list
        .filter(function (item) {
          return item && item.url;
        })
        .map(function (item) {
          return {
            name: "My Single Source",
            title: item.title || item.quality || "HTTP Stream",
            url: item.url,
            quality: item.quality || "Auto",
            headers: {
              "Referer": BASE_URL + "/",
              "User-Agent": "Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36"
            }
          };
        });
    })
    .catch(function (error) {
      console.log("[MySingleSource] Error:", error.message);
      return [];
    });
}

module.exports = { getStreams };

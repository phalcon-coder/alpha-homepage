const input = document.getElementById("searchInput");

input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    let query = input.value.trim();
    if (!query) return;

    // If it looks like a URL
    if (query.includes(".") || query.startsWith("http")) {
      if (!query.startsWith("http")) {
        query = "https://" + query;
      }
      window.location.href = query;
    } else {
      // Brave search
      const braveSearch = "https://search.brave.com/search?q=" + encodeURIComponent(query) + "&source=web";
      window.location.href = braveSearch;
    }
  }
});

function openSite(url) {
  window.location.href = url;
}

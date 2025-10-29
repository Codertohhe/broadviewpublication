const container = document.getElementById("subjectsContainer");

// Replace the placeholder below with your actual YouTube playlist URL.
// Example: 'https://www.youtube.com/playlist?list=PLxxxxxx'
const YOUTUBE_PLAYLIST_URL =
  "https://youtube.com/playlist?list=PLZ_VokPnDau8cUZP-BXkhGRkogTTuXApK&si=xnTUTSq0yRCyphXe";

container.innerHTML = `
  <div class="single-card" role="article" aria-label="Curio LKG Aarambh Shabdmala">
    <h2 class="single-title">Computer Class 01</h2>
    <p class="single-desc">Welcome! Choose a tab below to watch guided lessons or ask the AI for help.</p>

    <div class="single-tabs">
      <a class="big-tab youtube-tab" id="youtubeLink" href="${YOUTUBE_PLAYLIST_URL}" target="_blank" rel="noopener noreferrer" aria-label="Open YouTube Playlist">
        <lottie-player class="icon" src="./assets/Youtube.json" background="transparent" speed="1" loop autoplay aria-hidden="true"></lottie-player>
        <span class="tab-label">Watch on YouTube</span>
      </a>

      <a class="big-tab ai-tab" id="aiLink" href="https://ai.mirandapublisher.in/" target="_blank" rel="noopener noreferrer" aria-label="Open AI helper">
        <lottie-player class="icon" src="./assets/eve.json" background="transparent" speed="1" loop autoplay aria-hidden="true"></lottie-player>
        <span class="tab-label">Ask the AI</span>
      </a>

      <a class="big-tab flipbook-tab" id="flipbookLink" href="https://broadviewpublications.com/websupport/assets/files/flipbooks/computer/computer_class_03/mobile/index.html" target="_blank" rel="noopener noreferrer" aria-label="Open Flip Book">
        <lottie-player class="icon" src="./assets/book.json" background="transparent" speed="1" loop autoplay aria-hidden="true"></lottie-player>
        <span class="tab-label">Flip Book</span>
      </a>
    </div>
  </div>
`;

// Add robust click fallback: try window.open and if blocked, navigate in the same tab
function addRobustLink(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener("click", function (e) {
    e.preventDefault();
    const url = this.href;
    // Try to open in a new tab
    const newWin = window.open(url, "_blank");
    // If popup was blocked, open in the same tab
    if (!newWin) {
      window.location.href = url;
    }
  });
}

addRobustLink("youtubeLink");
addRobustLink("aiLink");
addRobustLink("flipbookLink");
// Links are semantic <a> elements with target="_blank" — robust JS fallback added above.

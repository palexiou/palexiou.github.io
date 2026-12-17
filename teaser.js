// The link opens the MP4 directly when a dialog isn't available.
const teaser = document.querySelector("a.teaser");

if (teaser && window.HTMLDialogElement) {
  const player = document.createElement("dialog");
  player.className = "player";
  player.setAttribute("aria-labelledby", "teaser-title");
  player.setAttribute("closedby", "any");
  player.innerHTML = `
    <form method="dialog">
      <h2 id="teaser-title">Agentomics</h2>
      <button aria-label="Close video" autofocus>
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M6 18 18 6"/></svg>
      </button>
    </form>
    <video controls playsinline preload="none" width="1080" height="1350"
      aria-label="Agentomics teaser" aria-describedby="teaser-description"></video>
    <p class="playback-error" role="alert" hidden>Playback failed. <a>Open the MP4 directly</a>.</p>
    <details>
      <summary>Video description and credits</summary>
      <p id="teaser-description">A DNA helix appears with the question “What can you predict from your data?” A researcher selects a dataset. An edited replay shows Agentomics writing code, training models and linking each score on a graph to its experiment. The video ends with the project’s GitHub address.</p>
      <p>BioGeMT used <a href="https://doi.org/10.1371/journal.pone.0171410">promoter data from Umarov and Solovyev</a> and the DNA structure PDB 1BNA (CC0).</p>
      <p><a href="https://commons.wikimedia.org/?curid=173025842">Microscopy by Howard Vindin</a>, cropped and recoloured. Music from <a href="https://www.scottbuckley.com.au/library/electric-dreams/">“Electric Dreams” by Scott Buckley</a>, edited for length and synchronised with the video and interface sounds. Both works use the <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0 licence</a>.</p>
    </details>`;
  document.body.append(player);
  const video = player.querySelector("video");
  const playbackError = player.querySelector(".playback-error");
  playbackError.querySelector("a").href = teaser.href;
  teaser.setAttribute("aria-haspopup", "dialog");

  video.addEventListener("error", () => {
    playbackError.hidden = false;
  });

  teaser.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    player.showModal();
    playbackError.hidden = true;
    if (!video.src || video.error) video.src = teaser.href;
    video.play().catch(error => {
      // The visitor may close the dialog or use native controls during loading.
      if (error.name !== "AbortError" && error.name !== "NotAllowedError") playbackError.hidden = false;
    });
  });

  player.addEventListener("close", () => {
    video.pause();
    video.currentTime = 0;
    player.querySelector("details").open = false;
  });
}

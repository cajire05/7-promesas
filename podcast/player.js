'use strict';

const episodeAudio = document.getElementById('episode-audio');
const episodeStatus = document.getElementById('episode-status');
const episodeDownload = document.getElementById('episode-download');

function showPlaybackError() {
  episodeAudio.hidden = true;
  episodeStatus.textContent = 'No se pudo cargar el audio.';
  episodeDownload.hidden = false;
}

async function loadEpisode() {
  episodeDownload.hidden = true;
  episodeStatus.textContent = 'Cargando el audio…';

  try {
    const response = await fetch(episodeDownload.href, {
      headers: { Range: 'bytes=0-0' },
      cache: 'no-store'
    });
    if (response.status === 206 && /^bytes 0-0\/\d+$/.test(response.headers.get('Content-Range'))) {
      await response.body?.cancel();
      episodeAudio.src = episodeDownload.href;
      return;
    }
    if (response.status !== 200) {
      await response.body?.cancel();
      showPlaybackError();
      return;
    }

    // Hosting that ignores byte ranges sends the entire file in this response.
    // The local URL lets the media controls seek without another server request.
    episodeAudio.src = URL.createObjectURL(await response.blob());
  } catch {
    showPlaybackError();
  }
}

episodeAudio.addEventListener('loadedmetadata', () => {
  episodeAudio.hidden = false;
  episodeStatus.textContent = '';
});
episodeAudio.addEventListener('error', showPlaybackError);
loadEpisode();

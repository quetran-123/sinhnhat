import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

let ytApiPromise = null;

function loadYouTubeIframeApi() {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (window.YT && window.YT.Player) {
    return Promise.resolve(window.YT);
  }
  if (!ytApiPromise) {
    ytApiPromise = new Promise((resolve) => {
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prevCallback === 'function') prevCallback();
        resolve(window.YT);
      };
      if (!document.getElementById('yt-iframe-api-script')) {
        const script = document.createElement('script');
        script.id = 'yt-iframe-api-script';
        script.src = 'https://www.youtube.com/iframe_api';
        script.async = true;
        document.head.appendChild(script);
      }
    });
  }
  return ytApiPromise;
}

const YouTubeMusicPlayer = forwardRef(function YouTubeMusicPlayer(
  { videoId, onPlayingChange },
  ref
) {
  const containerRef = useRef(null);
  const playerRef = useRef(null);
  const readyRef = useRef(false);
  const wantPlayRef = useRef(true);

  useEffect(() => {
    let destroyed = false;

    loadYouTubeIframeApi().then((YT) => {
      if (destroyed || !YT || !containerRef.current) return;

      playerRef.current = new YT.Player(containerRef.current, {
        width: '1',
        height: '1',
        videoId,
        playerVars: {
          autoplay: 1,
          loop: 1,
          playlist: videoId,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: (event) => {
            if (destroyed) return;
            readyRef.current = true;
            try {
              const iframe = event.target.getIframe?.();
              if (iframe) {
                iframe.removeAttribute('allowfullscreen');
                iframe.setAttribute('playsinline', '1');
                iframe.setAttribute('webkit-playsinline', '1');
              }
              event.target.setVolume(85);
              if (wantPlayRef.current) {
                event.target.playVideo();
              }
            } catch {
              // Autoplay may wait for first user tap
            }
          },
          onStateChange: (event) => {
            if (destroyed) return;
            // 1 = PLAYING, 2 = PAUSED, 0 = ENDED
            if (event.data === YT.PlayerState.PLAYING) {
              onPlayingChange?.(true);
            } else if (event.data === YT.PlayerState.PAUSED) {
              onPlayingChange?.(false);
            } else if (event.data === YT.PlayerState.ENDED) {
              event.target.playVideo();
            }
          },
        },
      });
    });

    return () => {
      destroyed = true;
      readyRef.current = false;
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // Ignore destroy errors
        }
        playerRef.current = null;
      }
    };
  }, [videoId, onPlayingChange]);

  useImperativeHandle(ref, () => ({
    play() {
      wantPlayRef.current = true;
      if (readyRef.current && playerRef.current) {
        try {
          playerRef.current.unMute();
          playerRef.current.setVolume(85);
          playerRef.current.playVideo();
        } catch {
          // Ignore
        }
      }
    },
    pause() {
      wantPlayRef.current = false;
      if (readyRef.current && playerRef.current) {
        try {
          playerRef.current.pauseVideo();
        } catch {
          // Ignore
        }
      }
    },
    toggle() {
      if (wantPlayRef.current) {
        this.pause();
        onPlayingChange?.(false);
        return false;
      }
      this.play();
      onPlayingChange?.(true);
      return true;
    },
  }));

  return (
    <div
      style={{
        position: 'fixed',
        width: '1px',
        height: '1px',
        opacity: 0.001,
        pointerEvents: 'none',
        bottom: 0,
        right: 0,
        overflow: 'hidden',
      }}
      aria-hidden="true"
    >
      <div ref={containerRef} />
    </div>
  );
});

export default YouTubeMusicPlayer;

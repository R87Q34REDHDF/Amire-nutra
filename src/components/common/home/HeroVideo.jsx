'use client';

import {useEffect, useRef, useState} from 'react';
import {Pause, Play} from 'lucide-react';
import s from './Home.module.css';

// Keep this in sync with the portrait composition breakpoint in Home.module.css.
const portraitQuery = '(max-width: 599px), (max-width: 1024px) and (orientation: portrait)';
const desktop = '/videos/Your-Logo-Hero';
const portrait = '/videos/Your-Logo-Mobile';

export default function HeroVideo() {
  const videoRef = useRef(null);
  const toggleRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const layout = window.matchMedia(portraitQuery);
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let userPreference;

    const syncPlayback = () => {
      const source = (layout.matches ? portrait : desktop) + '.mp4';
      const hasSource = video.getAttribute('src') === source;
      const canPlay = visible && !document.hidden && (userPreference ?? !motion.matches);
      video.autoplay = canPlay;
      if (!hasSource || (motion.matches && userPreference !== true)) {
        delete video.dataset.ready;
      }
      if (!canPlay) {
        video.pause();
        if (!hasSource && video.hasAttribute('src')) {
          video.removeAttribute('src');
          video.load();
        }
        return;
      }
      if (!hasSource) video.src = source;
      video.play().catch(() => {});
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    observer.observe(video.parentElement);
    const onMotionChange = () => {
      if (motion.matches && userPreference === true) userPreference = undefined;
      syncPlayback();
    };
    toggleRef.current = () => {
      userPreference = video.paused;
      syncPlayback();
    };

    layout.addEventListener('change', syncPlayback);
    motion.addEventListener('change', onMotionChange);
    document.addEventListener('visibilitychange', syncPlayback);
    return () => {
      observer.disconnect();
      layout.removeEventListener('change', syncPlayback);
      motion.removeEventListener('change', onMotionChange);
      document.removeEventListener('visibilitychange', syncPlayback);
      toggleRef.current = null;
      video.autoplay = false;
      video.pause();
    };
  }, []);

  return (
    <>
      <picture className={s.heroPoster}>
        <source media={portraitQuery} srcSet={portrait + '.webp'}/>
        {/* The supplied first-frame posters are already sized and compressed. */}
        <img src={desktop + '.webp'} alt="" fetchPriority="high"/>
      </picture>
      <video
        ref={videoRef}
        className={s.heroVideo}
        aria-hidden="true"
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
        disableRemotePlayback
        onPlaying={event => {
          event.currentTarget.dataset.ready = '';
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        onError={event => {
          delete event.currentTarget.dataset.ready;
          setPlaying(false);
        }}
      />
      <button
        type="button"
        className={s.videoToggle}
        aria-label={playing ? 'Pause background video' : 'Play background video'}
        onClick={() => toggleRef.current?.()}
      >
        {playing ? <Pause size={17} aria-hidden="true"/> : <Play size={17} aria-hidden="true"/>}
      </button>
    </>
  );
}

import { create } from "zustand";

export const usePlayerStore = create((set) => ({

  track: null,
  playing: false,

  playTrack: (track) =>
    set({
      track,
      playing: true
    }),

  pause: () =>
    set({
      playing: false
    }),

  resume: () =>
    set({
      playing: true
    })

}));
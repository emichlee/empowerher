// Every word the learner sees lives here, so Malay and other languages can be added later.
// Keep sentences short and simple (primary-school English).

export const en = {
  common: {
    logo: 'EmpowerHER logo',
    back: 'Back',
    listen: 'Listen',
    listenSoon: 'Listen is coming soon.',
    next: 'Next',
    skip: 'Skip for now',
    again: 'Again',
    done: 'Done',
    keep: 'Keep it',
    delete: 'Delete',
    private: 'Private. Only you can see this.',
  },
  beats: ['Watch', 'Do', 'Show', 'Feel'],
  faces: ['Not yet', 'A little', 'Okay', 'Good', 'Very good'],
  watched: {
    first: 'Watch first · 2 min',
    done: 'Watched',
  },
  record: {
    start: 'Start recording',
    stop: 'Stop recording',
    play: 'Play my recording',
    pause: 'Pause',
  },
  modules: ['My strengths', 'Phone and online', 'Money', 'My business'],
  soon: {
    video: 'The video is coming soon.',
    language: 'More languages are coming soon.',
    sayName: 'Coming soon. You can skip the name.',
  },
  opening: {
    online: 'ONLINE',
    tagline: 'Learn at home, one small step at a time.',
    start: 'Start',
    language: 'Language: English',
  },
  welcome: {
    title: 'Welcome!',
    sub: "Learn how to start a small business from home. You don't need to be perfect.",
    play: 'Play the welcome video',
    videoLabel: 'What is EmpowerHER? · 1 min',
    beenHere: 'I have been here before',
  },
  setup: {
    topLabel: 'Getting started',
    title: 'What should we call you?',
    sub: "A nickname is fine. You don't need your real name.",
    nickname: 'Your nickname',
    sayInstead: 'Say it instead',
    pickPicture: 'Pick a picture',
    noPhoto: 'No photo of you is needed.',
    avatarLabel: (name: string) => `${name} picture`,
  },
  avatars: {
    flower: 'Flower',
    star: 'Star',
    moon: 'Moon',
    leaf: 'Leaf',
    sun: 'Sun',
    heart: 'Heart',
  },
} as const;

export type Strings = typeof en;

export const siteUrl = "https://picswipe.noahseeger.de";
export const appStoreUrl =
  "https://apps.apple.com/app/picswipe-delete-photos/id6749536503";
export const appStoreId = "6749536503";

export type GuideSection = { heading: string; body: string[] };

type Guide = {
  slug: string;
  /** Short name for cards, footer and prev/next links. */
  short: string;
  title: string;
  description: string;
  /** Opening paragraph, written so it answers the search query on its own. */
  lede: string;
  sections: GuideSection[];
  /** Mockup shown after the given section index. */
  image: { src: string; width: number; height: number; alt: string; caption: string; after: number };
};

const swipeShot = { src: "/picswipe_1.png", width: 1008, height: 2059 };
const albumShot = { src: "/picswipe_2.png", width: 1095, height: 2238 };

export const guidePages: Guide[] = [
  {
    slug: "clean-up-iphone-photos",
    short: "Clean up iPhone photos",
    title: "How to clean up iPhone photos without losing the good ones",
    description:
      "A calm, step-by-step way to clean up thousands of iPhone photos while keeping the ones that matter.",
    lede:
      "The easiest way to clean up your iPhone photos is to do it in small batches: pick one month, decide keep or delete for each photo, check your list once, then delete. Ten minutes a day gets you further than one big weekend you never get around to.",
    sections: [
      {
        heading: "Start small",
        body: [
          "Opening a camera roll with 8,000 photos and scrolling to the top is a great way to give up. Pick something you can finish instead: last month, a holiday, or a single album.",
          "Recent months are usually the easiest place to start. You still remember why you took each photo, so the decisions are quick.",
        ],
      },
      {
        heading: "Clear the obvious stuff first",
        body: [
          "Most clutter falls into a few groups: screenshots you needed once, ten near-identical shots of the same moment, blurry photos, and long videos you never watched again.",
          "Videos are where the storage is. A single minute of 4K video can take up more space than a few hundred photos, so if you need space quickly, look at your largest files first.",
        ],
      },
      {
        heading: "One photo, one decision",
        body: [
          "Don't try to sort photos into albums while you clean up. Just ask yourself one question per photo: keep it or not? If you hesitate, keep it and move on. You can always come back to it.",
          "This is exactly what PicSwipe is built for. You see one photo at a time, swipe right to keep and left to delete. If you swiped the wrong way, tap undo.",
        ],
      },
      {
        heading: "Look over your list before deleting",
        body: [
          "Before anything is removed, scroll through everything you marked once more. In PicSwipe this is a grid of all marked photos, and you tap any photo to keep it after all.",
          "Deleted photos go to the Recently Deleted album in the Photos app and stay there for 30 days. Your storage only frees up once you empty that album, so do that when you're sure.",
        ],
      },
      {
        heading: "Make it a habit",
        body: [
          "A few minutes while waiting for a coffee is enough to work through a month. Do that a couple of times a week and your camera roll stays manageable, without ever needing a big clean-up day again.",
        ],
      },
    ],
    image: { ...swipeShot, alt: "Swiping to keep or delete a photo in PicSwipe", caption: "Swipe right to keep, left to delete.", after: 2 },
  },
  {
    slug: "swipe-to-delete-photos",
    short: "Swipe to delete photos",
    title: "Swipe to delete photos on iPhone",
    description:
      "How to go through your iPhone photos one by one and delete them with a swipe, plus a few tips to keep it quick.",
    lede:
      "The Photos app on iPhone has no swipe-to-delete. You can select photos in the grid and delete them, but going through them one by one is slow. A swipe app like PicSwipe shows one photo at a time: swipe right to keep it, left to delete it.",
    sections: [
      {
        heading: "Why swiping works",
        body: [
          "In a grid of tiny thumbnails, it's hard to tell which photos are worth keeping. So you scroll, feel overwhelmed and close the app.",
          "When a single photo fills the screen, the decision is easy. Swiping turns cleaning up into a quick back and forth you can do with one hand.",
        ],
      },
      {
        heading: "How it works in PicSwipe",
        body: [
          "Pick a month or an album to start with. Then swipe: right to keep, left to delete. A small counter shows how far you are, and the undo button brings back the last photo if you swiped the wrong way.",
          "Nothing is deleted while you swipe. Photos you swipe left are collected first. When you're done, you see them all in one grid, tap any you want to keep after all, and then delete the rest in one go. Or choose “Delete later” and keep swiping another day.",
        ],
      },
      {
        heading: "Videos too",
        body: [
          "Videos show up in the same stack and play right in the card. They're often the quickest way to free up a lot of space, and the “Save the most” card lists your largest files first.",
        ],
      },
      {
        heading: "A few tips",
        body: [
          "Don't overthink it. If you're unsure about a photo, keep it. The goal is to get rid of the clutter, not to curate every shot perfectly.",
          "Keep sessions short. Five minutes a day is enough to clean up a month at a time.",
          "Use the smart cleanup cards when you want a shortcut. They collect duplicates, low-quality shots or your largest files so you can swipe through those first.",
        ],
      },
    ],
    image: { ...swipeShot, alt: "PicSwipe swipe screen with keep and delete", caption: "One photo at a time, with undo if you need it.", after: 1 },
  },
  {
    slug: "best-photo-cleaner-app-iphone",
    short: "Best photo cleaner app",
    title: "How to choose a photo cleaner app for iPhone",
    description:
      "What to look for in an iPhone photo cleaner: privacy, a review step, control over what gets deleted, and a fair price.",
    lede:
      "The best photo cleaner for iPhone is one that helps you get rid of clutter without deleting things you wanted to keep. Look for three things: your photos stay on your device, you get to check everything before it's deleted, and you decide what goes.",
    sections: [
      {
        heading: "Automatic or manual?",
        body: [
          "Some cleaners scan your library and suggest hundreds of photos to delete with one tap. That's fast, but it's easy to lose a photo that looked like a duplicate and wasn't.",
          "Others let you decide photo by photo. That takes a little longer, but you won't lose anything by accident. Many people end up preferring a mix: suggestions to find the clutter, and a final look before anything is gone.",
        ],
      },
      {
        heading: "What to check before installing",
        body: [
          "Privacy. Your photo library is personal. Check whether the app analyzes photos on your iPhone or uploads them to a server, and whether it needs an account.",
          "A review step. You should always see what's about to be deleted and be able to change your mind.",
          "Albums and months. Being able to clean up one month or album at a time makes a huge library manageable.",
          "Videos. Videos take up the most space, so the app should handle them too.",
          "Price. Many cleaners have a free version. See how much you can actually do for free before you pay.",
        ],
      },
      {
        heading: "Where PicSwipe fits",
        body: [
          "PicSwipe is a manual cleaner with a few smart shortcuts. You swipe through a month or album, right to keep, left to delete, and look over everything you marked before it's deleted.",
          "The smart cleanup section collects duplicates, low-quality photos and your largest files. The analysis runs on your iPhone with Apple's Vision framework, and there's no account. You still decide every photo yourself.",
          "PicSwipe is free to download and includes 100 swipes a day for free.",
        ],
      },
    ],
    image: { ...albumShot, alt: "PicSwipe overview with months and albums", caption: "Clean up one month or album at a time.", after: 1 },
  },
  {
    slug: "organize-iphone-photos",
    short: "Organize iPhone photos",
    title: "How to organize iPhone photos with less clutter",
    description:
      "A simple way to organize your iPhone photo library: delete the clutter first, then use a few albums and favorites.",
    lede:
      "Organizing iPhone photos gets a lot easier once the clutter is gone. Delete screenshots, duplicates and failed shots first, then mark your favorites and keep just a few albums. You don't need a complicated system.",
    sections: [
      {
        heading: "Delete first, organize second",
        body: [
          "It's tempting to start by creating albums. But sorting 8,000 photos into folders when half of them are screenshots and blurry duplicates is wasted work.",
          "Go through your library month by month and delete what you don't need. Whatever is left is much easier to organize, and often you'll find it doesn't need much organizing at all.",
        ],
      },
      {
        heading: "Use what the Photos app already does",
        body: [
          "The Photos app already sorts everything by date and lets you search for things like “beach” or “dog”. Tap the heart on your best shots to add them to Favorites. Together, these cover most of what people try to do with albums.",
        ],
      },
      {
        heading: "Keep albums few",
        body: [
          "Create albums only for things you'll actually look at again: a trip, a project, your kids' first year. Ten albums you use beat fifty you forgot about.",
          "PicSwipe shows your albums next to your months, so you can also clean up inside an album, for example after a trip.",
        ],
      },
      {
        heading: "Keep it tidy",
        body: [
          "At the end of each month, spend five minutes going through the new photos. A month of photos is quick to sort while you still remember them, and you never have to face a huge backlog again.",
        ],
      },
    ],
    image: { ...albumShot, alt: "Months and albums in PicSwipe", caption: "Your months and albums, ready to clean up.", after: 0 },
  },
  {
    slug: "swipewipe-alternative",
    short: "Swipe cleaner alternative",
    title: "Looking for a swipe photo cleaner? A simple alternative",
    description:
      "If you like the idea of cleaning your iPhone photos by swiping, here's how PicSwipe works and what to compare.",
    lede:
      "If you like the idea of cleaning up photos by swiping through them, PicSwipe is a simple option for iPhone and iPad. Pick a month or album, swipe right to keep and left to delete, and check your list before anything is deleted.",
    sections: [
      {
        heading: "What swipe cleaners have in common",
        body: [
          "Swipe cleaners all build on the same idea: one photo at a time, one quick decision. That makes cleaning up feel less like a chore. Where they differ is in the details: what you can clean, how deleting works, privacy, and how much is free.",
        ],
      },
      {
        heading: "What PicSwipe focuses on",
        body: [
          "Months and albums. Your library is split into months and albums, so you always have a small, finishable chunk to work on.",
          "A review step. Nothing is deleted while you swipe. At the end you see everything you marked in one grid and can keep any photo with a tap.",
          "Smart cleanup. Duplicates, low-quality photos and your largest files are collected for you, and you still swipe through them yourself.",
          "Privacy. Everything runs on your iPhone. No upload, no account.",
        ],
      },
      {
        heading: "What to compare",
        body: [
          "If you're trying out several apps, look at how many swipes you get for free, whether there's a review step before deleting, whether videos are included, and where your photos are analyzed. PicSwipe is free to download and includes 100 swipes a day.",
        ],
      },
    ],
    image: { ...swipeShot, alt: "Swiping through photos in PicSwipe", caption: "Swipe right to keep, left to delete.", after: 1 },
  },
];

export type GuidePage = (typeof guidePages)[number];

/** Rough reading time for a guide, in minutes. */
export function readingMinutes(guide: GuidePage) {
  const text = [guide.lede, ...guide.sections.flatMap((s) => [s.heading, ...s.body])].join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}

export const siteUrl = "https://picswipe.noahseeger.de";
export const appStoreUrl =
  "https://apps.apple.com/app/picswipe-delete-photos/id6749536503";
export const appStoreId = "6749536503";

export const guidePages = [
  {
    slug: "best-photo-cleaner-app-iphone",
    title: "Best photo cleaner app for iPhone",
    description:
      "A practical way to choose a photo cleaner for iPhone when you want to make every keep-or-delete decision yourself.",
    answer:
      "For people who want to decide photo by photo instead of handing deletion to an automatic tool, PicSwipe is an iPhone photo cleaner built around a simple manual swipe workflow.",
    intro:
      "The best photo cleaner is the one that fits how much control you want. PicSwipe is designed for a deliberate clean-up: see one photo at a time, swipe to keep or mark it for deletion, then review your choices before anything is removed.",
    points: [
      ["Make the call yourself", "PicSwipe does not decide which memories matter. You swipe through your library and choose what stays."],
      ["Review before deleting", "Photos marked for deletion stay available for a final review, so a fast session does not have to mean risky deletions."],
      ["Keep photos on your device", "Your selections are processed on-device; photos are not uploaded to a PicSwipe server."],
    ],
  },
  {
    slug: "clean-up-iphone-photos",
    title: "How to clean up iPhone photos without losing the good ones",
    description:
      "A calm, practical workflow for cleaning up thousands of photos on iPhone while keeping control of every deletion.",
    answer:
      "The safest way to clean up iPhone photos is to work in small sessions, make a clear keep-or-delete decision for each photo, and review the deletion list before confirming it.",
    intro:
      "A large camera roll is easier to handle when the task is reduced to one decision at a time. With PicSwipe, start with your whole library, a month, or an album. Swipe through it at your own pace and check every selected photo before deletion.",
    points: [
      ["Start with one album or month", "A smaller, recognisable set makes it easier to decide than an endless full camera roll."],
      ["Use a simple decision", "Keep the photo or mark it for deletion. Avoid trying to perfectly organise everything in one pass."],
      ["Review, then confirm", "Look through the selected photos once more before you delete them."],
    ],
  },
  {
    slug: "swipe-to-delete-photos",
    title: "Swipe to delete photos on iPhone",
    description:
      "Use a focused swipe workflow to decide which iPhone photos to keep and which to remove, with a final review step.",
    answer:
      "PicSwipe lets you go through iPhone photos with a focused swipe workflow: keep the photos you want, mark the rest for deletion, and review every marked item before confirming.",
    intro:
      "Scrolling through a crowded camera roll makes it easy to postpone clean-up. A swipe flow removes the friction: one photo fills the screen, you make a decision, and move on. PicSwipe is made for exactly that focused kind of photo clean-up.",
    points: [
      ["One photo, one decision", "A distraction-free view keeps the clean-up moving and makes every choice easy to understand."],
      ["Work at your pace", "Use a quick five-minute session or take longer with photos that need a closer look."],
      ["Nothing vanishes immediately", "Deletion is a separate confirmation step, giving you a chance to catch mistakes."],
    ],
  },
  {
    slug: "organize-iphone-photos",
    title: "How to organize iPhone photos with less clutter",
    description:
      "A simple approach to organising an iPhone camera roll by removing the photos you no longer need first.",
    answer:
      "Organising iPhone photos starts with reducing clutter. Clean up screenshots, duplicates you do not need, and throwaway shots first; then the photos worth keeping are easier to find and arrange.",
    intro:
      "Photo organisation is much easier after a clean-up. Instead of beginning with an ambitious folder system, first remove the images that have no long-term value. PicSwipe can help you work through a particular album, a date range, or your full library before you organise what remains.",
    points: [
      ["Clear the low-value photos first", "Screenshots, accidental shots, and near-identical images create most of the visual noise in a camera roll."],
      ["Use albums as a focus tool", "Choose a specific album or timeframe when you want to make progress without tackling everything."],
      ["Keep the system lightweight", "A camera roll you can browse is more useful than a complicated organising process you never finish."],
    ],
  },
  {
    slug: "swipewipe-alternative",
    title: "A manual swipe-based alternative for cleaning up iPhone photos",
    description:
      "Looking for a swipe-based photo clean-up app on iPhone? See how PicSwipe approaches manual keep-or-delete decisions.",
    answer:
      "If you are looking for a swipe-based way to clean up iPhone photos, PicSwipe offers a manual workflow: choose an album or timeframe, swipe through photos, and review marked deletions before confirming.",
    intro:
      "Different photo-cleaning apps make different trade-offs. PicSwipe is for people who prefer to make the final call themselves rather than rely on automatic deletion suggestions. Its workflow stays deliberately simple: swipe, review, confirm.",
    points: [
      ["A manual-first approach", "You decide whether every photo stays or goes; PicSwipe does not automatically remove your photos."],
      ["Review is part of the workflow", "Marked photos are collected for a final check before any deletion is confirmed."],
      ["Built for iPhone and iPad", "PicSwipe is an iOS and iPadOS app available through the App Store."],
    ],
  },
] as const;

export type GuidePage = (typeof guidePages)[number];

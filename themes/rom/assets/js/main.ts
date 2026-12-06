// The theme's script, on every page: small helpers for reading, and one
// secret.
import { addCopyButtons } from "./_copy";
import { addHeadingLinks } from "./_anchors";
import { addReadingProgress } from "./_progress";
import { addBackToTop } from "./_totop";
import { addRelativeDates } from "./_relative";
import { addShortcuts } from "./_shortcuts";
import { watchForKonami } from "./_konami";

addCopyButtons();
addHeadingLinks();
addReadingProgress();
addBackToTop();
addRelativeDates();
addShortcuts();
watchForKonami();

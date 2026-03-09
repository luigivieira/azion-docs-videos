/** All timing constants in frames @ 30fps */
export const FPS = 30;

const s = (seconds: number) => Math.round(seconds * FPS);

// ─── Shared ────────────────────────────────────────────────────────────────

export const RIPPLE_DURATION = 20;
export const CHARS_PER_SEC_NAME = 80;
export const CHARS_PER_SEC_CODE = 100;

// ─── Video 1: Create Function ──────────────────────────────────────────────
//
//  Flow:
//    1. Click hamburger → drawer opens
//    2. Scroll drawer to find "Functions" under Edge Libraries
//    3. Click Functions → drawer closes, list page appears
//    4. Click "+ Function" → Create form opens (Main Settings tab)
//    5. Fill Name field
//    6. Click "Code" tab → code editor appears
//    7. Type code
//    8. Click Save → toast → back to list showing function as Active

export const V1 = {
  // ── Drawer navigation ───────────────────────────────────────────────────
  hamburgerClick:     s(1.0),   // open drawer
  drawerOpen:         s(1.8),   // spring settles
  scrollStart:        s(2.2),   // start scrolling sidebar to find Functions
  scrollEnd:          s(3.2),   // Functions is now visible (scrollOffset ≈ 340)
  functionsClick:     s(3.7),   // click Functions in Edge Libraries
  drawerClosed:       s(4.3),   // drawer slides out

  // ── Functions list page ─────────────────────────────────────────────────
  listAppears:        s(4.7),
  createButtonClick:  s(5.6),   // click "+ Function"

  // ── Main Settings form ──────────────────────────────────────────────────
  formAppears:        s(6.2),
  nameFieldFocus:     s(7.0),
  nameTypingStart:    s(7.4),   // "PokemonOfTheDay-Function" 24 chars @ 80/s → 0.3s
  nameTypingEnd:      s(7.7),

  // ── Code tab ────────────────────────────────────────────────────────────
  codeTabClick:       s(8.4),
  codeEditorAppears:  s(8.9),
  codeEditorFocus:    s(9.4),
  codeTypingStart:    s(9.8),   // 803 chars @ 100/s → 8.0s
  codeTypingEnd:      s(17.9),

  // ── Save → back to list ─────────────────────────────────────────────────
  saveButtonClick:    s(19.5),  // 1.6s after typing ends
  toastAppears:       s(19.8),
  backToList:         s(21.3),  // transition to list page
  listWithFunction:   s(21.8),  // list appears with function as Active

  end:                s(25.0),
};

// Drawer scroll offset in pixels (sidebar nav translateY)
// Functions nav_y = 888px from nav top; with offset=340 → canvas_y = 52 + 888 - 340 + 18 = 618
export const V1_DRAWER_SCROLL_MAX = 340;

// ─── Video 2: Create Application ──────────────────────────────────────────

export const V2 = {
  hamburgerClick:           s(1.0),
  drawerOpen:               s(1.8),
  applicationsClick:        s(2.4),
  listAppears:              s(3.0),
  createButtonClick:        s(3.8),
  formAppears:              s(4.4),
  nameTypingStart:          s(5.2),
  nameTypingEnd:            s(6.1),   // "PokemonOfTheDay-Application" 28 chars
  saveClick:                s(6.8),
  detailAppears:            s(7.5),
  functionsTabClick:        s(8.5),
  addFunctionClick:         s(9.3),
  functionDropdownOpen:     s(9.8),
  functionSelected:         s(10.5),
  instanceNameTypingStart:  s(11.0),
  instanceNameTypingEnd:    s(12.1),  // "PokemonOfTheDay-Function-Instance" 33 chars
  instanceSaveClick:        s(12.8),
  rulesTabClick:            s(14.0),
  createRuleClick:          s(14.8),
  ruleFormAppears:          s(15.4),
  rulePathTypingStart:      s(16.0),
  rulePathTypingEnd:        s(16.6),  // "/pokemon-of-the-day" 19 chars
  ruleBehaviorClick:        s(17.5),
  ruleInstanceSelected:     s(18.5),
  ruleSaveClick:            s(19.2),
  ruleConfirmed:            s(20.0),
  end:                      s(22.0),
};

// ─── Video 3: Create Workload ──────────────────────────────────────────────

export const V3 = {
  hamburgerClick:           s(1.0),
  drawerOpen:               s(1.8),
  workloadsClick:           s(2.3),
  listAppears:              s(3.0),
  createButtonClick:        s(3.8),
  formAppears:              s(4.4),
  nameTypingStart:          s(5.2),
  nameTypingEnd:            s(6.0),   // "PokemonOfTheDay-Workload" 24 chars
  appSelectClick:           s(6.8),
  appSelected:              s(7.8),
  domainTypingStart:        s(8.6),
  domainTypingEnd:          s(9.0),   // "doc-examples" 12 chars
  saveClick:                s(9.8),
  workloadConfirmed:        s(10.5),
  end:                      s(12.0),
};

// ─── Video 4: Test ─────────────────────────────────────────────────────────

export const V4 = {
  browserAppears:       s(0.5),
  urlTypingStart:       s(1.5),
  urlTypingEnd:         s(3.2),   // "https://doc-examples.azion.app/pokemon-of-the-day" 50 chars
  enterKey:             s(3.5),
  page404Appears:       s(5.0),
  calloutAppears:       s(6.5),
  refreshClick:         s(8.5),
  pokemonAppears:       s(10.5),
  end:                  s(14.0),
};

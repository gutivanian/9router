var __webpack_modules__={"../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/components/devtools-indicator/devtools-indicator.css"(e,t,r){"use strict";r.d(t,{A:()=>s});var n=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/noSourceMaps.js"),a=r.n(n),o=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/api.js"),i=r.n(o)()(a());i.push([e.id,`[data-nextjs-toast] {
  &[data-hidden='true'] {
    display: none;
  }
}

.dev-tools-indicator-menu {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  background: var(--color-background-100);
  border: 1px solid var(--color-gray-alpha-400);
  background-clip: padding-box;
  box-shadow: var(--shadow-menu);
  border-radius: var(--rounded-xl);
  position: absolute;
  font-family: var(--font-stack-sans);
  z-index: 3;
  overflow: hidden;
  opacity: 0;
  outline: 0;
  min-width: 248px;
  transition: opacity var(--animate-out-duration-ms)
    var(--animate-out-timing-function);

  &[data-rendered='true'] {
    opacity: 1;
    scale: 1;
  }
}

.dev-tools-indicator-inner {
  padding: 6px;
  width: 100%;
}

.dev-tools-indicator-item {
  display: flex;
  align-items: center;
  padding: 8px 6px;
  height: var(--size-36);
  border-radius: 6px;
  text-decoration: none !important;
  user-select: none;
  white-space: nowrap;

  svg {
    width: var(--size-16);
    height: var(--size-16);
  }

  &:focus-visible {
    outline: 0;
  }
}

.dev-tools-indicator-footer {
  background: var(--color-background-200);
  padding: 6px;
  border-top: 1px solid var(--color-gray-400);
  width: 100%;
}

.dev-tools-indicator-item[data-selected='true'] {
  cursor: pointer;
  background-color: var(--color-gray-200);
}

/* Rows that only report a value are not actions: mute the label so they read
   as status next to the rows that open something. */
.dev-tools-indicator-item[data-interactive='false'] .dev-tools-indicator-label {
  color: var(--color-gray-900);
}

.dev-tools-indicator-label {
  font-size: var(--size-14);
  line-height: var(--size-20);
  color: var(--color-gray-1000);
}

.dev-tools-indicator-value {
  font-size: var(--size-14);
  line-height: var(--size-20);
  color: var(--color-gray-900);
  margin-left: auto;
}

.dev-tools-indicator-issue-counts {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.dev-tools-indicator-issue-count {
  --color-primary: var(--color-gray-800);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--color-gray-1000);
  font-weight: 500;
  font-size: var(--size-14);
  font-variant-numeric: tabular-nums;

  &[data-has-issues='true'] {
    --color-primary: var(--color-red-800);
  }

  &[data-has-issues='true'][data-variant='insight'] {
    --color-primary: var(--color-amber-800);
  }

  /* A plain solid dot, the same as the badge; no halo, no pill. */
  .dev-tools-indicator-issue-count-indicator {
    width: 7px;
    height: 7px;
    background: var(--color-primary);
    border-radius: 50%;
  }
}

/* The gear's 20px viewBox has built-in padding; draw it larger so it matches
   the weight of the other row icons. */
.dev-tools-indicator-item[data-preferences] svg {
  width: var(--size-18);
  height: var(--size-18);
}

.dev-tools-indicator-shortcut {
  display: flex;
  gap: 4px;

  kbd {
    width: var(--size-20);
    height: var(--size-20);
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: var(--rounded-md);
    border: 1px solid var(--color-gray-400);
    font-family: var(--font-stack-sans);
    background: var(--color-background-100);
    color: var(--color-gray-1000);
    text-align: center;
    font-size: var(--size-12);
    line-height: var(--size-16);
  }
}

.dev-tools-grabbing {
  cursor: grabbing;

  > * {
    pointer-events: none;
  }
}
`,""]);let s=i},"../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/components/devtools-indicator/indicator-visibility-notice.css"(e,t,r){"use strict";r.d(t,{A:()=>s});var n=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/noSourceMaps.js"),a=r.n(n),o=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/api.js"),i=r.n(o)()(a());i.push([e.id,`/* Matches the badge: dark, in the badge's corner, with one action. */
.indicator-visibility-notice {
  position: fixed;
  z-index: var(--top-z-index);
  display: flex;
  align-items: center;
  gap: var(--size-16);
  max-width: min(360px, calc(100vw - 40px));
  padding: var(--size-10) var(--size-10) var(--size-10) var(--size-14);
  border-radius: var(--rounded-xl);
  background: rgba(0, 0, 0, 0.85);
  box-shadow:
    0 0 0 1px #171717,
    inset 0 0 0 1px hsla(0, 0%, 100%, 0.14),
    0px 16px 32px -8px rgba(0, 0, 0, 0.24);
  backdrop-filter: blur(48px);
  color: #fff;
  font-family: var(--font-stack-sans);
  font-size: var(--size-13);

  strong {
    display: block;
    font-weight: 500;
  }

  .indicator-visibility-notice-text > span {
    display: block;
    margin-top: 2px;
    color: hsla(0, 0%, 100%, 0.65);
    line-height: var(--size-18);
  }

  .indicator-visibility-notice-keys {
    display: inline-flex;
    gap: 3px;
    margin: 0 2px;
    vertical-align: middle;
  }

  kbd {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: var(--size-18);
    height: var(--size-18);
    padding: 0 3px;
    box-sizing: border-box;
    border-radius: 4px;
    background: hsla(0, 0%, 100%, 0.14);
    color: #fff;
    font: inherit;
    font-size: var(--size-12);
  }

  button {
    flex-shrink: 0;
    height: var(--size-28);
    padding: 0 var(--size-12);
    border: 0;
    border-radius: var(--rounded-full);
    background: hsla(0, 0%, 100%, 0.12);
    color: #fff;
    font: inherit;
    font-weight: 500;
    cursor: pointer;
    transition: background 150ms ease;

    &:hover {
      background: hsla(0, 0%, 100%, 0.2);
    }

    &:focus-visible {
      outline: 2px solid #fff;
      outline-offset: 2px;
    }
  }
}
`,""]);let s=i},"../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/components/devtools-panel/resize/resize-handle.css"(e,t,r){"use strict";r.d(t,{A:()=>s});var n=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/noSourceMaps.js"),a=r.n(n),o=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/api.js"),i=r.n(o)()(a());i.push([e.id,`.resize-container {
  position: absolute;
  /* todo: better z index */
  z-index: 10;
  /* todo: is this needed */
  background: transparent;
}

.resize-line {
  position: absolute;
  /* todo smarter z index */
  z-index: -1;
  pointer-events: none;
  /* a normal exit animation curve- at this point the exit animation is */
  /* immediately responsive so we don't need a bespoke curve */
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  /* todo: better var? */
  border: 1px solid var(--color-gray-400);
}

/* start really fast because we start super hidden initially behind the panel, otherwise feels like an unintended animation delay */
.resize-container:hover ~ .resize-line {
  transition: transform 0.25s cubic-bezier(0.23, 1, 0.32, 0.9);
}

.resize-container.right,
.resize-container.left {
  top: 0;
  height: 100%;
  width: 22px;
  cursor: ew-resize;
}

/* todo: don't hard code all these values/use vars */

.resize-container.bottom,
.resize-container.top {
  left: 0;
  width: 100%;
  height: 22px;
  cursor: ns-resize;
}

.resize-container.top {
  top: -7px;
}
.resize-container.bottom {
  bottom: -7px;
}
.resize-container.left {
  left: -7px;
}
.resize-container.right {
  right: -7px;
}

.resize-container.top-left,
.resize-container.top-right,
.resize-container.bottom-left,
.resize-container.bottom-right {
  width: 26px;
  height: 26px;
  z-index: 15;
}

.resize-container.top-left {
  top: -5px;
  left: -5px;
  cursor: nwse-resize;
}
.resize-container.top-right {
  top: -5px;
  right: -5px;
  cursor: nesw-resize;
}
.resize-container.bottom-left {
  bottom: -5px;
  left: -5px;
  cursor: nesw-resize;
}
.resize-container.bottom-right {
  bottom: -5px;
  right: -5px;
  cursor: nwse-resize;
}

.resize-line.top,
.resize-line.bottom {
  height: 18px;
  width: 100%;
  background-color: var(--color-background-200);
}

.resize-line.left,
.resize-line.right {
  width: 18px;
  height: 100%;
  background-color: var(--color-background-200);
}

.resize-line.top {
  top: -7px;
  left: calc(-1 * var(--border-left, 2px));
  width: calc(100% + var(--border-horizontal, 4px));
  border-radius: var(--rounded-lg) var(--rounded-lg) 0 0;
  transform: translateY(18px);
}

.resize-line.bottom {
  bottom: -7px;
  left: calc(-1 * var(--border-left, 2px));
  width: calc(100% + var(--border-horizontal, 4px));
  border-radius: 0 0 var(--rounded-lg) var(--rounded-lg);
  transform: translateY(-18px);
}

.resize-line.left {
  top: calc(-1 * var(--border-top, 2px));
  left: -7px;
  height: calc(100% + var(--border-vertical, 4px));
  border-radius: var(--rounded-lg) 0 0 var(--rounded-lg);
  transform: translateX(18px);
}

.resize-line.right {
  top: calc(-1 * var(--border-top, 2px));
  right: -7px;
  height: calc(100% + var(--border-vertical, 4px));
  border-radius: 0 var(--rounded-lg) var(--rounded-lg) 0;
  transform: translateX(-18px);
}

.resize-container.right:hover ~ .resize-line.right,
.resize-container.left:hover ~ .resize-line.left,
.resize-line.right.dragging,
.resize-line.left.dragging {
  transform: translateX(0);
}

.resize-container.bottom:hover ~ .resize-line.bottom,
.resize-container.top:hover ~ .resize-line.top,
.resize-line.bottom.dragging,
.resize-line.top.dragging {
  transform: translateY(0);
}

/* make sure that we don't show multiple handles at once
 * we should only ever show the currently resizing handle
 * regardless of hover state 
 */
.resize-container.no-hover.right:hover ~ .resize-line.right {
  transform: translateX(-20px);
}
.resize-container.no-hover.left:hover ~ .resize-line.left {
  transform: translateX(20px);
}
.resize-container.no-hover.bottom:hover ~ .resize-line.bottom {
  transform: translateY(-20px);
}
.resize-container.no-hover.top:hover ~ .resize-line.top {
  transform: translateY(20px);
}
`,""]);let s=i},"../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/components/instant-navs/instant-navs-panel.css"(e,t,r){"use strict";r.d(t,{A:()=>s});var n=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/noSourceMaps.js"),a=r.n(n),o=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/api.js"),i=r.n(o)()(a());i.push([e.id,`.instant-nav-panel {
  display: flex;
  flex-direction: column;
  height: auto;
}

.instant-nav-content {
  overflow: hidden;
}

.instant-nav-content-container {
  position: relative;
  overflow: hidden;
}

.instant-nav-transition-layer {
  position: absolute;
  inset: 0;
  opacity: var(--instant-nav-layer-opacity, 0);
  pointer-events: none;
  transition: opacity var(--instant-nav-layer-transition-duration, 100ms)
    cubic-bezier(0.25, 0.8, 0.5, 1)
    var(--instant-nav-layer-transition-delay, 0ms);
}

.instant-nav-transition-layer.is-visible {
  z-index: 1;
  pointer-events: auto;
}

.instant-nav-transition-layer--no-enter {
  transition: none;
}

.instant-nav-state--pending {
  display: flex;
  flex-direction: column;
}

.instant-nav-state-details {
  padding: 16px 20px 0;
}

.instant-nav-state-title {
  margin: 0;
  font-size: var(--size-14);
  font-weight: 600;
  line-height: 21px;
  color: var(--color-gray-1000);
  display: flex;
  align-items: center;
  gap: 8px;
}

.instant-nav-state-title-type {
  color: var(--color-gray-900);
  font-size: var(--size-11);
  font-weight: 500;
  background-color: var(--color-gray-100);
  padding: 4px 5px;
  line-height: 1;
  border-radius: 4px;
  margin-left: 2px;
}

.instant-nav-state-description {
  margin-top: 4px;
  font-size: var(--size-14);
  color: var(--color-gray-800);
}

.instant-nav-waiting-status {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  height: 42px;
  padding: 0 20px;
  background: var(--color-blue-100);
  box-sizing: border-box;
}
:host(.dark) {
  .instant-nav-waiting-status {
    background: var(--color-blue-300);
  }
}
@media (prefers-color-scheme: dark) {
  :host(:not(.light)) {
    .instant-nav-waiting-status {
      background: var(--color-blue-300);
    }
  }
}

.instant-nav-waiting-status-dot {
  position: relative;
  flex: 0 0 auto;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #b8cffb;
}
:host(.dark) {
  .instant-nav-waiting-status-dot {
    background: #25548f;
  }
}
@media (prefers-color-scheme: dark) {
  :host(:not(.light)) {
    .instant-nav-waiting-status-dot {
      background: #25548f;
    }
  }
}

.instant-nav-waiting-status-dot::after {
  content: '';
  position: absolute;
  top: 4px;
  left: 4px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-blue-700);
}
:host(.dark) {
  .instant-nav-waiting-status-dot::after {
    background: #468be2;
  }
}
@media (prefers-color-scheme: dark) {
  :host(:not(.light)) {
    .instant-nav-waiting-status-dot::after {
      background: #468be2;
    }
  }
}

.instant-nav-waiting-status-title {
  margin: 0;
  color: var(--color-gray-1000);
  font-size: var(--size-13);
  font-weight: 400;
  line-height: 1;
}

.instant-nav-waiting-description {
  margin: 16px 0 0;
  padding: 0 20px;
  color: var(--color-gray-1000);
  font-size: var(--size-14);
  line-height: 21px;
}

.instant-nav-state-url-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 21px;
}

.instant-nav-url-row {
  display: flex;
  flex-direction: column;
  margin-top: 21px;
  min-width: 0;
  font-size: var(--size-14);
  line-height: 21px;
  color: var(--color-gray-1000);
}

.instant-nav-state-url-list .instant-nav-url-row {
  margin-top: 0;
}

.instant-nav-url-label {
  flex: 0 0 auto;
  text-transform: uppercase;
  font-size: var(--size-10);
  color: var(--color-gray-700);
  font-weight: 600;
  letter-spacing: 5%;
  line-height: 12px;
}

.instant-nav-url-value {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  /* font-family: monospace; */
  font-weight: 500;
  font-size: var(--size-12);
  /* line-height: 1; */
}

.instant-nav-debugger-paused {
  --instant-nav-paused-background: #fef4ab;
  --instant-nav-paused-button-background: white;
  --instant-nav-paused-button-hover: #fafafa;
  --instant-nav-paused-button-color: #171717;
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  height: 42px;
  padding: 0 20px;
  border: 0;
  background: var(--instant-nav-paused-background);
  color: #171717;
  font-size: var(--size-13);
  font-weight: 400;
  line-height: 1;
}

:host(.dark) .instant-nav-debugger-paused {
  --instant-nav-paused-background: #e7c755;
  --instant-nav-paused-button-background: #000000;
  --instant-nav-paused-button-hover: #2e2e2e;
  --instant-nav-paused-button-color: #ededed;
}

@media (prefers-color-scheme: dark) {
  :host(:not(.light)) {
    .instant-nav-debugger-paused {
      --instant-nav-paused-background: #e7c755;
      --instant-nav-paused-button-background: #000000;
      --instant-nav-paused-button-hover: #2e2e2e;
      --instant-nav-paused-button-color: #ededed;
    }
  }
}

.instant-nav-debugger-paused-button {
  margin-left: auto;
  font-size: var(--size-12);
  font-weight: 500;
  color: var(--instant-nav-paused-button-color);
  padding: 7px 12px 7px 14px;
  border-radius: 9999px;
  background-color: var(--instant-nav-paused-button-background);
  border: 1px solid var(--color-gray-alpha-300);
  display: inline-flex;
  gap: 8px;
  align-items: center;
}
.instant-nav-debugger-paused-button:hover {
  background: var(--instant-nav-paused-button-hover);
}

.instant-nav-debugger-paused-button:focus-visible {
  outline: var(--focus-ring);
  outline-offset: 2px;
}

.instant-nav-debugger-paused-button svg {
  flex: 0 0 auto;
}

.instant-nav-debugger-paused-button span {
  flex: 1;
  text-align: left;
}

.instant-nav-pause-control {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 18px 20px;
  border-top: 1px solid var(--color-gray-400);
  margin-top: -1px;
}

.instant-nav-pause-copy {
  flex: 1;
  min-width: 0;
}

.instant-nav-pause-copy label {
  margin: 0;
  color: var(--color-gray-1000);
  font-size: var(--size-14);
  font-weight: 500;
  line-height: 21px;
}

.instant-nav-pause-copy p {
  margin: 0px;
  color: var(--color-gray-900);
  font-size: var(--size-14);
  line-height: 21px;
}

.instant-nav-pause-toggle {
  position: relative;
  flex: 0 0 auto;
  width: 36px;
  height: 20px;
  padding: 0;
  border: 0;
  border-radius: 9999px;
  background: var(--color-gray-300);
  box-shadow: inset 0 0 0 1px var(--color-gray-alpha-300);
  cursor: pointer;
  transition:
    background-color 150ms var(--timing-swift),
    box-shadow 150ms var(--timing-swift);
}

.instant-nav-pause-toggle[aria-checked='true'] {
  background: var(--color-blue-700);
  box-shadow: inset 0 0 0 1px var(--color-blue-700);
}

.instant-nav-pause-toggle:focus-visible {
  outline: var(--focus-ring);
  outline-offset: 2px;
}

.instant-nav-pause-toggle-thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--color-background-100);
  box-shadow: 0 1px 2px var(--color-gray-alpha-400);
  transition: transform 150ms var(--timing-swift);
}

.instant-nav-pause-toggle[aria-checked='true'] .instant-nav-pause-toggle-thumb {
  transform: translateX(16px);
}
`,""]);let s=i},"../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/components/overview/segment-boundary-trigger.css"(e,t,r){"use strict";r.d(t,{A:()=>s});var n=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/noSourceMaps.js"),a=r.n(n),o=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/api.js"),i=r.n(o)()(a());i.push([e.id,`.segment-boundary-trigger {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 6px;
  line-height: 16px;
  font-weight: 500;
  color: var(--color-gray-1000);
  border-radius: 999px;
  border: none;
  font-size: var(--size-12);
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.segment-boundary-trigger-text {
  font-size: var(--size-12);
  font-weight: 500;
  user-select: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.segment-boundary-trigger-text .plus-icon {
  transition: transform 0.25s ease;
}

.segment-boundary-trigger-text:hover .plus-icon {
  color: var(--color-gray-800);
}

.segment-boundary-trigger svg {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  vertical-align: middle;
}

.segment-boundary-trigger:hover svg {
  color: var(--color-gray-700);
}

.segment-boundary-trigger[disabled] svg,
.segment-boundary-trigger[disabled]:hover svg {
  color: var(--color-gray-400);
  cursor: not-allowed;
}

.segment-boundary-dropdown {
  padding: 8px;
  background: var(--color-background-100);
  border: 1px solid var(--color-gray-400);
  border-radius: 16px;
  min-width: 120px;
  user-select: none;
  cursor: default;
  box-shadow: 0px 4px 8px -4px
    color-mix(in srgb, var(--color-gray-900) 4%, transparent);
}

.segment-boundary-dropdown-positioner {
  z-index: var(--top-z-index);
}

.segment-boundary-dropdown-item {
  display: flex;
  align-items: center;
  padding: 8px;
  line-height: 20px;
  font-size: 14px;
  border-radius: 6px;
  color: var(--color-gray-1000);
  cursor: pointer;
  min-width: 220px;
  border: none;
  background: none;
  width: 100%;
}

.segment-boundary-dropdown-item[data-disabled] {
  color: var(--color-gray-400);
  cursor: not-allowed;
}

.segment-boundary-dropdown-item svg {
  margin-right: 12px;
  color: currentColor;
}

.segment-boundary-dropdown-item:hover {
  background: var(--color-gray-200);
}

.segment-boundary-dropdown-item:first-child {
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
}

.segment-boundary-dropdown-item:last-child {
  border-bottom-left-radius: 4px;
  border-bottom-right-radius: 4px;
}

.segment-boundary-group-label {
  padding: 8px;
  font-size: 13px;
  line-height: 16px;
  font-weight: 400;
  color: var(--color-gray-900);
}
`,""]);let s=i},"../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/components/overview/segment-explorer.css"(e,t,r){"use strict";r.d(t,{A:()=>s});var n=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/noSourceMaps.js"),a=r.n(n),o=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/api.js"),i=r.n(o)()(a());i.push([e.id,`.segment-explorer-content {
  font-size: var(--size-14);
  padding: 0 8px;
  width: 100%;
  height: 100%;
}

.segment-explorer-page-route-bar {
  display: flex;
  align-items: center;
  padding: 14px 16px;
  background-color: var(--color-background-200);
  gap: 12px;
}

.segment-explorer-page-route-bar-path {
  font-size: var(--size-14);
  font-weight: 500;
  color: var(--color-gray-1000);
  font-family: var(--font-mono);
  white-space: nowrap;
  line-height: 20px;
}

.segment-explorer-item {
  margin: 4px 0;
  border-radius: 6px;
}

.segment-explorer-item:nth-child(even) {
  background-color: var(--color-background-200);
}
.segment-explorer-item-row {
  display: flex;
  flex-direction: column;
  padding-top: 10px;
  padding-bottom: 10px;
  padding-right: 4px;
}
.segment-explorer-item-row-main {
  display: flex;
  align-items: center;
  white-space: pre;
  color: var(--color-gray-1000);
}

.segment-explorer-children--intended {
  padding-left: 16px;
}

.segment-explorer-filename {
  display: inline-flex;
  width: 100%;
  align-items: center;
}

.segment-explorer-filename select {
  margin-left: auto;
}
.segment-explorer-filename--path {
  margin-right: 8px;
}
.segment-explorer-filename--path small {
  display: inline-block;
  width: 0;
  opacity: 0;
}
.segment-explorer-filename--name {
  color: var(--color-gray-800);
}

.segment-explorer-files {
  display: inline-flex;
  gap: 8px;
  margin-left: auto;
}

.segment-explorer-files + .segment-boundary-trigger {
  margin-left: 8px;
}

.segment-explorer-file-label {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 6px;
  height: 20px;
  border-radius: 16px;
  line-height: 16px;
  font-size: var(--size-12);
  font-weight: 500;
  background-color: var(--color-gray-300);
  color: var(--color-gray-1000);
  cursor: pointer;
  text-align: center;
}

.segment-explorer-file-label:focus-visible {
  outline: var(--focus-ring);
  outline-offset: 2px;
}
.segment-explorer-file-label-text {
  display: inline-flex;
  align-items: center;
}

.segment-explorer-file-label--overridden {
  background-color: var(--color-amber-300);
  color: var(--color-amber-900);
}

.segment-explorer-file-label .code-icon {
  opacity: 0;
  margin-left: 0;
  width: 0;
  transition: all 0.15s ease-in-out;
}
.segment-explorer-file-label:hover .code-icon {
  opacity: 1;
  width: 12px;
  margin-left: 4px;
}

.segment-explorer-file-label:hover {
  filter: brightness(0.95);
}

.segment-explorer-file-label--builtin {
  background-color: transparent;
  color: var(--color-gray-900);
  border: 1px dashed var(--color-gray-500);
  height: 24px;
}
.segment-explorer-file-label--builtin svg {
  margin-left: 4px;
  margin-right: -4px;
}

/* Footer styles */
.segment-explorer-footer {
  padding: 8px;
  border-top: 1px solid var(--color-gray-400);
  user-select: none;
}

.segment-explorer-footer-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 6px;
  background: var(--color-background-100);
  border: 1px solid var(--color-gray-400);
  border-radius: 6px;
  color: var(--color-gray-1000);
  font-size: var(--size-14);
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.segment-explorer-footer-button:hover:not(:disabled) {
  background: var(--color-gray-200);
}

.segment-explorer-footer-button--disabled {
  cursor: not-allowed;
}

.segment-explorer-footer-text {
  text-align: center;
}

.segment-explorer-footer-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  background: var(--color-amber-300);
  color: var(--color-amber-900);
  border-radius: 10px;
  font-size: var(--size-12);
  font-weight: 600;
  line-height: 1;
}

.segment-explorer-file-label-tooltip--sm {
  white-space: nowrap;
}

.segment-explorer-file-label-tooltip--lg {
  min-width: 200px;
}

.segment-explorer-suggestions {
  display: inline-flex;
  gap: 8px;
}

.segment-explorer-suggestions-tooltip {
  width: 200px;
}
`,""]);let s=i},"../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/components/request-insights/request-insights-panel.css"(e,t,r){"use strict";r.d(t,{A:()=>s});var n=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/noSourceMaps.js"),a=r.n(n),o=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/api.js"),i=r.n(o)()(a());i.push([e.id,`.request-insights-panel-container {
  container-type: inline-size;
  height: 100%;
  min-height: 0;
}

.request-insights-panel {
  display: grid;
  grid-template-columns: minmax(210px, 320px) minmax(420px, 1fr);
  height: 100%;
  min-height: 0;
  color: var(--color-gray-1000);
}

.request-insights-empty {
  padding: 16px 20px;
  color: var(--color-gray-900);
  font-size: var(--size-14);
}

.request-insights-list-empty {
  padding: 16px 20px;
  color: var(--color-gray-900);
  font-size: var(--size-12);
  line-height: 1.5;
}

.request-insights-list {
  display: flex;
  flex-direction: column;
  border-right: 1px solid var(--color-gray-400);
  overflow: hidden;
  min-width: 0;
  min-height: 0;
}

.request-insights-list-toolbar {
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 36px;
  padding: 4px 10px;
  border-bottom: 1px solid var(--color-gray-400);
  background: var(--color-background-100);
  font-size: var(--size-12);
}

.request-insights-list-controls,
.request-insights-update-status {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 6px;
}

.request-insights-update-status {
  color: var(--color-gray-800);
  font-size: var(--size-11);
  white-space: nowrap;
}

.request-insights-paused-state::before {
  display: inline-block;
  width: 6px;
  height: 6px;
  margin-right: 4px;
  border-radius: 999px;
  background: var(--color-amber-800);
  content: '';
}

.request-insights-filter-trigger {
  display: inline-flex;
  min-height: 24px;
  align-items: center;
  gap: 4px;
  border: 1px solid var(--color-gray-400);
  border-radius: 4px;
  padding: 2px 6px;
  background: transparent;
  color: var(--color-gray-900);
  cursor: pointer;
  font: inherit;
}

.request-insights-filter-trigger:hover,
.request-insights-filter-trigger[aria-expanded='true'] {
  background: var(--color-gray-200);
  color: var(--color-gray-1000);
}

.request-insights-filter-active-count {
  min-width: 16px;
  border-radius: 999px;
  padding: 0 4px;
  background: var(--color-blue-800);
  color: var(--color-background-100);
  font-size: var(--size-10);
  line-height: 16px;
  text-align: center;
}

.request-insights-filter-positioner {
  z-index: var(--top-z-index);
}

.request-insights-filter-menu {
  overflow-y: auto;
  overscroll-behavior-y: contain;
  width: min(280px, calc(100vw - 24px));
  max-height: min(560px, calc(100vh - 48px));
  border: 1px solid var(--color-gray-400);
  border-radius: 8px;
  background: var(--color-background-100);
  box-shadow: 0px 4px 8px -4px
    color-mix(in srgb, var(--color-gray-900) 4%, transparent);
  padding: 4px;
  user-select: none;
}

.request-insights-filter-group-label {
  padding: 8px 8px 3px;
  color: var(--color-gray-800);
  font-size: var(--size-10);
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.request-insights-filter-item {
  display: grid;
  grid-template-columns: 14px minmax(0, 1fr) auto;
  align-items: center;
  gap: 6px;
  border-radius: 6px;
  padding: 5px 8px;
  color: var(--color-gray-1000);
  cursor: pointer;
  font-size: var(--size-12);
}

.request-insights-filter-item[data-highlighted] {
  background: var(--color-gray-200);
}

.request-insights-filter-item[data-disabled] {
  color: var(--color-gray-700);
  cursor: default;
}

.request-insights-filter-option-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.request-insights-filter-option-count {
  min-width: 20px;
  color: var(--color-gray-800);
  font-family: var(--font-mono);
  font-size: var(--size-11);
  text-align: right;
}

.request-insights-filter-reset {
  display: flex;
  min-height: 28px;
  align-items: center;
  margin-top: 4px;
  border-top: 1px solid var(--color-gray-400);
  padding: 6px 8px 2px;
  color: var(--color-blue-900);
  cursor: pointer;
  font-size: var(--size-12);
}

.request-insights-filter-reset[data-disabled] {
  color: var(--color-gray-700);
  cursor: default;
}

.request-insights-filter-status {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 10px;
  border-bottom: 1px solid var(--color-gray-400);
  background: var(--color-gray-100);
  color: var(--color-gray-900);
  font-size: var(--size-11);
}

.request-insights-filter-status button,
.request-insights-list-empty button {
  border: 0;
  padding: 0;
  background: transparent;
  color: var(--color-blue-900);
  cursor: pointer;
  font: inherit;
}

.request-insights-settings {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.request-insights-settings-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--color-red-800);
}

.request-insights-settings-trigger {
  display: inline-flex;
  width: 24px;
  height: 24px;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--color-gray-900);
  cursor: pointer;
}

.request-insights-settings-trigger:hover,
.request-insights-settings-trigger[aria-expanded='true'] {
  background: var(--color-gray-300);
  color: var(--color-gray-1000);
}

.request-insights-settings-positioner {
  z-index: var(--top-z-index);
}

.request-insights-settings-menu {
  min-width: 160px;
  border: 1px solid var(--color-gray-400);
  border-radius: 8px;
  background: var(--color-background-100);
  box-shadow: 0px 4px 8px -4px
    color-mix(in srgb, var(--color-gray-900) 4%, transparent);
  padding: 4px;
  user-select: none;
}

.request-insights-settings-item {
  display: flex;
  align-items: center;
  gap: 6px;
  border-radius: 6px;
  padding: 6px 8px;
  cursor: pointer;
  font-size: var(--size-12);
  color: var(--color-gray-1000);
}

.request-insights-settings-item[data-highlighted] {
  background: var(--color-gray-200);
}

.request-insights-settings-checkbox {
  display: inline-flex;
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--color-gray-500);
  border-radius: 4px;
  background: var(--color-background-100);
  color: var(--color-background-100);
}

.request-insights-settings-checkbox[data-checked] {
  border-color: var(--color-gray-1000);
  background: var(--color-gray-1000);
}

.request-insights-copy-error {
  flex-shrink: 0;
  padding: 6px 10px;
  border-bottom: 1px solid var(--color-gray-400);
  color: var(--color-red-900);
  font-size: var(--size-12);
}

.request-insights-context-positioner {
  z-index: var(--top-z-index);
}

.request-insights-context-backdrop {
  position: fixed;
  z-index: var(--top-z-index);
  inset: 0;
}

.request-insights-context-menu {
  overflow: hidden;
  width: min(260px, calc(100vw - 24px));
  border: 1px solid var(--color-gray-400);
  border-radius: 8px;
  background: var(--color-background-100);
  box-shadow: 0px 8px 24px rgb(0 0 0 / 16%);
  padding: 4px;
  color: var(--color-gray-1000);
  user-select: none;
}

.request-insights-context-label {
  padding: 6px 8px 3px;
  color: var(--color-gray-800);
  font-size: var(--size-10);
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.request-insights-context-preview {
  display: grid;
  gap: 3px;
  padding: 4px 8px 8px;
  color: var(--color-gray-800);
  font-size: var(--size-11);
}

.request-insights-context-preview strong {
  overflow: hidden;
  color: var(--color-gray-1000);
  font-size: var(--size-12);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.request-insights-context-preview code {
  display: block;
  margin-top: 2px;
  font-family: var(--font-mono);
  font-size: var(--size-10);
  overflow-wrap: anywhere;
}

.request-insights-context-separator {
  height: 1px;
  margin: 3px 4px;
  background: var(--color-gray-400);
}

.request-insights-context-item {
  display: flex;
  min-height: 28px;
  align-items: center;
  border-radius: 6px;
  padding: 5px 8px;
  cursor: pointer;
  font-size: var(--size-12);
}

.request-insights-context-item[data-highlighted] {
  background: var(--color-gray-200);
}

.request-insights-row {
  display: grid;
  grid-template-columns: 8px minmax(0, 1fr) auto;
  grid-template-rows: auto auto;
  align-items: center;
  column-gap: 8px;
  row-gap: 2px;
  width: 100%;
  min-height: 44px;
  height: 52px;
  padding: 7px 10px;
  border: 0;
  border-bottom: 1px solid var(--color-gray-400);
  background: transparent;
  color: inherit;
  cursor: pointer;
  text-align: left;
}

.request-insights-list-scroll {
  position: relative;
  flex: 1;
  min-height: 0;
  overflow-x: hidden;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: none;
}

.request-insights-list-scroll::-webkit-scrollbar {
  display: none;
}

.request-insights-list-scrollbar {
  position: absolute;
  z-index: 1;
  top: 0;
  right: 2px;
  width: 4px;
  cursor: pointer;
}

.request-insights-list-scrollbar-thumb {
  width: 4px;
  min-height: 24px;
  border-radius: 999px;
  background: var(--color-gray-600);
  cursor: grab;
}

.request-insights-list-scrollbar-thumb:active {
  cursor: grabbing;
}

.request-insights-list-virtual-content {
  position: relative;
  min-width: 0;
}

.request-insights-list-virtual-row {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
}

.request-insights-row:hover,
.request-insights-row[data-selected='true'] {
  background: var(--color-gray-100);
}

.request-insights-row[data-selected='true'] {
  box-shadow: inset 2px 0 0 var(--color-blue-800);
}

.request-insights-status {
  grid-row: 1 / span 2;
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: var(--color-gray-700);
}

.request-insights-status[data-status='ok'] {
  background: var(--color-green-800);
}

.request-insights-status[data-status='error'] {
  background: var(--color-red-800);
}

.request-insights-route {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  font-size: var(--size-13);
  font-weight: 500;
}

.request-insights-route-label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.request-insights-row[data-internal='true'] .request-insights-route-label {
  color: var(--color-gray-900);
  font-weight: 400;
}

.request-insights-row[data-nested='true'] .request-insights-route {
  padding-left: 18px;
}

.request-insights-nested-arrow {
  flex-shrink: 0;
  color: var(--color-gray-700);
}

.request-insights-row-metadata {
  display: flex;
  min-width: 0;
  overflow: hidden;
  align-items: center;
  gap: 5px;
  grid-column: 2;
  grid-row: 2;
  text-overflow: ellipsis;
}

.request-insights-request-type,
.request-insights-request-activity {
  flex-shrink: 0;
  color: var(--color-gray-900);
  font-size: var(--size-11);
  white-space: nowrap;
}

.request-insights-request-type[data-type='page-load'],
.request-insights-request-type[data-type='rsc'] {
  color: var(--color-blue-900);
}

.request-insights-request-type[data-type='api'] {
  color: var(--color-purple-900);
}

.request-insights-request-type[data-type='image'],
.request-insights-request-type[data-type='asset'],
.request-insights-request-type[data-type='proxy'] {
  color: var(--color-green-900);
}

.request-insights-request-activity {
  color: var(--color-gray-800);
}

.request-insights-duration,
.request-insights-meta {
  color: var(--color-gray-900);
  font-size: var(--size-12);
  white-space: nowrap;
}

.request-insights-duration {
  justify-self: end;
  color: var(--color-gray-1000);
  font-family: var(--font-mono);
  text-align: right;
}

.request-insights-fetch-summary {
  justify-self: end;
  text-align: right;
}

.request-insights-details {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  overflow: auto;
  overscroll-behavior: contain;
}

.request-insights-summary {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--color-gray-400);
}

.request-insights-heading {
  min-width: 0;
}

.request-insights-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.request-insights-title {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: var(--size-15);
  font-weight: 600;
}

.request-insights-copy {
  flex-shrink: 0;
}

.request-insights-total {
  flex-shrink: 0;
  color: var(--color-gray-1000);
  font-family: var(--font-mono);
  font-size: var(--size-13);
}

.request-insights-overview {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 8px 16px;
  border-bottom: 1px solid var(--color-gray-400);
}

.request-insights-overview span {
  overflow: hidden;
  max-width: 100%;
  min-width: 0;
  border: 1px solid var(--color-gray-400);
  border-radius: 4px;
  padding: 2px 6px;
  color: var(--color-gray-900);
  font-size: var(--size-12);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.request-insights-overview .request-insights-route-template {
  border-style: dashed;
  font-family: var(--font-mono);
}

.request-insights-params-trigger {
  border: 0;
  padding: 0;
  background: transparent;
  color: inherit;
  cursor: help;
  font: inherit;
}

.request-insights-params-trigger:focus-visible {
  outline: var(--focus-ring);
  outline-offset: 2px;
}

.request-insights-params-tooltip,
.request-insights-fetch-tooltip,
.request-insights-trace-tooltip {
  --tooltip-background: var(--color-background-100);

  border: 1px solid var(--color-gray-alpha-400);
  box-shadow: 0 4px 14px rgb(0 0 0 / 16%);
  color: var(--color-gray-1000);
}

.request-insights-params-tooltip {
  max-width: min(420px, calc(100vw - 32px));
  font-family: var(--font-mono);
  overflow-wrap: anywhere;
  text-align: left;
  white-space: pre-wrap;
}

.request-insights-fetch-tooltip,
.request-insights-trace-tooltip {
  max-width: min(640px, calc(100vw - 32px));
  font-family: var(--font-mono);
  overflow-wrap: anywhere;
  white-space: normal;
}

.request-insights-trace-tooltip {
  text-align: left;
  white-space: pre-line;
}

.request-insights-error {
  padding: 8px 16px;
  border-bottom: 1px solid var(--color-gray-400);
  color: var(--color-red-900);
  font-size: var(--size-13);
}

.request-insights-diagnosis {
  padding: 10px 16px;
  border-bottom: 1px solid var(--color-gray-400);
  color: var(--color-gray-1000);
  font-size: var(--size-13);
}

.request-insights-section {
  padding: 10px 16px;
  border-bottom: 1px solid var(--color-gray-400);
}

.request-insights-section-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 8px;
}

.request-insights-section-title {
  margin-bottom: 8px;
  color: var(--color-gray-900);
  font-size: var(--size-12);
  font-weight: 600;
  text-transform: uppercase;
}

.request-insights-section-heading .request-insights-section-title {
  margin-bottom: 0;
}

.request-insights-section-note {
  color: var(--color-gray-800);
  font-size: var(--size-11);
}

.request-insights-muted {
  color: var(--color-gray-900);
  font-size: var(--size-13);
}

.request-insights-trace-viewport {
  overflow-x: auto;
}

.request-insights-trace {
  min-width: 560px;
}

.request-insights-trace-header,
.request-insights-span-row {
  display: grid;
  grid-template-columns: minmax(180px, 320px) minmax(240px, 1fr) 64px;
  align-items: center;
  gap: 10px;
}

.request-insights-trace-header {
  min-height: 24px;
  border-bottom: 1px solid var(--color-gray-400);
  color: var(--color-gray-800);
  font-size: var(--size-11);
  font-weight: 600;
  text-transform: uppercase;
}

.request-insights-trace-axis {
  position: relative;
  align-self: stretch;
  font-family: var(--font-mono);
  font-weight: 400;
  text-transform: none;
}

.request-insights-trace-tick {
  position: absolute;
  top: 3px;
  transform: translateX(-50%);
  white-space: nowrap;
}

.request-insights-trace-tick::after {
  position: absolute;
  top: 14px;
  left: 50%;
  width: 1px;
  height: 4px;
  background: var(--color-gray-500);
  content: '';
}

.request-insights-trace-tick[data-edge='start'] {
  transform: none;
}

.request-insights-trace-tick[data-edge='start']::after {
  left: 0;
}

.request-insights-trace-tick[data-edge='end'] {
  transform: translateX(-100%);
}

.request-insights-trace-tick[data-edge='end']::after {
  right: 0;
  left: auto;
}

.request-insights-trace-duration-heading {
  text-align: right;
}

.request-insights-trace-rows {
  display: flex;
  flex-direction: column;
}

.request-insights-trace-rows:focus-visible {
  outline: var(--focus-ring);
  outline-offset: -1px;
}

.request-insights-span-row {
  min-height: 28px;
  border-bottom: 1px solid var(--color-gray-300);
}

.request-insights-span-row[data-active='true'] {
  background: var(--color-gray-200);
}

.request-insights-span-row:last-child {
  border-bottom: 0;
}

.request-insights-span-name {
  min-width: 0;
  overflow: hidden;
  color: var(--color-gray-900);
  font-size: var(--size-12);
}

.request-insights-span-name[data-react-source-link] {
  cursor: pointer;
}

.request-insights-span-name[data-react-source-link]:hover
  .request-insights-span-label
  > span:last-child {
  color: var(--color-gray-1000);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.request-insights-span-label {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.request-insights-span-label > span:last-child,
.request-insights-fetch-url > span:first-child {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.request-insights-span-marker {
  width: 6px;
  height: 6px;
  flex: 0 0 auto;
  border-radius: 999px;
  background: var(--color-blue-800);
}

.request-insights-span-marker[data-kind='fetch'] {
  background: var(--color-purple-700);
}

.request-insights-span-row .request-insights-span-marker[data-status='error'] {
  background: var(--color-red-800);
}

.request-insights-cache-reason {
  min-width: 0;
  overflow: hidden;
  color: var(--color-gray-800);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.request-insights-span-duration {
  color: var(--color-gray-900);
  font-family: var(--font-mono);
  font-size: var(--size-12);
  text-align: right;
  white-space: nowrap;
}

.request-insights-span-track {
  position: relative;
  height: 8px;
  border-radius: 999px;
}

.request-insights-span-bar {
  position: absolute;
  top: 0;
  bottom: 0;
  min-width: 2px;
  border-radius: 999px;
  background: var(--color-blue-800);
}

.request-insights-span-row[data-kind='fetch'] .request-insights-span-bar {
  background: var(--color-purple-700);
}

.request-insights-span-row .request-insights-span-bar[data-status='error'] {
  background: var(--color-red-800);
}

.request-insights-fetch-table {
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--color-gray-400);
}

.request-insights-fetch {
  display: grid;
  grid-template-columns: 46px minmax(0, 1fr) 58px 42px 58px minmax(92px, 160px);
  gap: 8px;
  min-height: 28px;
  align-items: center;
  border-bottom: 1px solid var(--color-gray-400);
  color: var(--color-gray-900);
  font-family: var(--font-mono);
  font-size: var(--size-12);
}

.request-insights-fetch-header {
  min-height: 24px;
  color: var(--color-gray-800);
  font-family: inherit;
  font-size: var(--size-11);
  font-weight: 600;
  text-transform: uppercase;
}

.request-insights-method {
  color: var(--color-gray-1000);
}

.request-insights-fetch-url {
  display: flex;
  min-width: 0;
  overflow: hidden;
  gap: 8px;
}

.request-insights-fetch-url-trigger {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 8px;
  cursor: help;
}

.request-insights-fetch-path,
.request-insights-fetch-origin {
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
}

.request-insights-fetch-path {
  color: var(--color-gray-1000);
  text-overflow: ellipsis;
}

.request-insights-fetch-origin {
  max-width: 240px;
  flex-shrink: 0;
  border: 1px solid var(--color-gray-400);
  border-radius: 999px;
  padding: 0 5px;
  color: var(--color-gray-800);
  font-family: inherit;
  font-size: var(--size-10);
  text-overflow: ellipsis;
}

.request-insights-fetch-origin[data-origin='external'] {
  border-color: var(--color-purple-500);
  color: var(--color-purple-900);
}

@media (forced-colors: active) {
  .request-insights-trace-rows:focus-visible,
  .request-insights-span-row[data-active='true'] {
    outline: 1px solid Highlight;
    outline-offset: -1px;
  }
}

@container (width <= 900px) {
  .request-insights-summary {
    align-items: flex-start;
  }

  .request-insights-title-row {
    flex-wrap: wrap;
  }
}

@container (width < 630px) {
  .request-insights-panel {
    grid-template-columns: 1fr;
  }

  .request-insights-list {
    max-height: 180px;
    border-right: 0;
    border-bottom: 1px solid var(--color-gray-400);
  }

  .request-insights-fetch {
    grid-template-columns: 44px minmax(0, 1fr) 56px;
  }

  .request-insights-fetch > span:nth-child(n + 4) {
    display: none;
  }
}
`,""]);let s=i},"../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/components/toast/style.css"(e,t,r){"use strict";r.d(t,{A:()=>s});var n=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/noSourceMaps.js"),a=r.n(n),o=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/api.js"),i=r.n(o)()(a());i.push([e.id,`.nextjs-toast {
  position: fixed;
  z-index: var(--top-z-index);
  max-width: 420px;
  box-shadow: 0px 16px 32px rgba(0, 0, 0, 0.25);
}

.nextjs-toast-errors-parent {
  padding: 16px;
  border-radius: var(--rounded-4xl);
  font-weight: 500;
  color: var(--color-ansi-bright-white);
  background-color: var(--color-ansi-red);
}
`,""]);let s=i},"../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/components/tooltip/tooltip.css"(e,t,r){"use strict";r.d(t,{A:()=>s});var n=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/noSourceMaps.js"),a=r.n(n),o=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/api.js"),i=r.n(o)()(a());i.push([e.id,`.tooltip-wrapper {
  position: relative;
  display: inline-block;
  line-height: 1;
}

.tooltip {
  --tooltip-background: var(--color-gray-1000);

  position: relative;
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 14px;
  line-height: 1.4;
  pointer-events: none;
  color: var(--color-gray-100);
  background-color: var(--tooltip-background);
}

.tooltip-arrow {
  position: absolute;
  width: 0;
  height: 0;
  border-style: solid;
  border-width: var(--arrow-size, 6px);
  border-color: transparent;
}

.tooltip-arrow--top {
  border-width: var(--arrow-size, 6px) var(--arrow-size, 6px) 0
    var(--arrow-size, 6px);
  border-top-color: var(--tooltip-background);
  bottom: 0;
  transform: translateY(100%);
}

.tooltip-arrow--bottom {
  border-width: 0 var(--arrow-size, 6px) var(--arrow-size, 6px)
    var(--arrow-size, 6px);
  border-bottom-color: var(--tooltip-background);
  top: 0;
  transform: translateY(-100%);
}

.tooltip-arrow--left {
  border-width: var(--arrow-size, 6px) 0 var(--arrow-size, 6px)
    var(--arrow-size, 6px);
  border-left-color: var(--tooltip-background);
  right: 0;
  transform: translateX(100%);
}

.tooltip-arrow--right {
  border-width: var(--arrow-size, 6px) var(--arrow-size, 6px)
    var(--arrow-size, 6px) 0;
  border-right-color: var(--tooltip-background);
  left: 0;
  transform: translateX(-100%);
}

.tooltip-positioner {
  z-index: var(--top-z-index);
}
`,""]);let s=i},"../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/global.css"(e,t,r){"use strict";r.d(t,{A:()=>f});var n=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/noSourceMaps.js"),a=r.n(n),o=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/api.js"),i=r.n(o),s=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/normalize.css"),l=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/styles/default-theme.css"),c=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/styles/dark-theme.css"),u=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/styles/colors.css"),d=i()(a());d.i(s.A),d.i(l.A),d.i(c.A),d.i(u.A),d.push([e.id,`/* devtool global css variables */
:host {
  /* variables */
  --top-z-index: 2147483647;
}

/* global styles */
* {
  -webkit-font-smoothing: antialiased;
}

/* global reset for draggable content scrollbar styles */
[data-nextjs-scrollable-content],
[data-nextjs-scrollable-content] * {
  &::-webkit-scrollbar {
    width: 6px;
    height: 6px;
    border-radius: 0 0 1rem 1rem;
    margin-bottom: 1rem;
  }

  &::-webkit-scrollbar-button {
    display: none;
  }

  &::-webkit-scrollbar-track {
    border-radius: 0 0 1rem 1rem;
    background-color: var(--color-background-100);
  }

  &::-webkit-scrollbar-thumb {
    border-radius: 1rem;
    background-color: var(--color-gray-500);
  }
}

/* Place overflow: hidden on this so we can break out from [data-nextjs-dialog] */
[data-nextjs-scrollable-content] {
  overflow: hidden;
  border-radius: inherit;
}
`,""]);let f=d},"../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/menu/panel-router.css"(e,t,r){"use strict";r.d(t,{A:()=>s});var n=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/noSourceMaps.js"),a=r.n(n),o=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/api.js"),i=r.n(o)()(a());i.push([e.id,`/* Panel content padding styles */
.panel-content {
  padding: 16px;
  padding-top: 8px;
  overflow: hidden;
}

/* User preferences wrapper styles */
.user-preferences-wrapper {
  padding: 20px;
  padding-top: 8px;
  overflow: hidden;
}

/* Panel route base styles */
.panel-route {
  opacity: var(--panel-opacity);
  transition: var(--panel-transition);
}

.turbopack-upgrade-link {
  text-decoration: underline;
  font-weight: 500;
}
`,""]);let s=i},"../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/normalize.css"(e,t,r){"use strict";r.d(t,{A:()=>s});var n=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/noSourceMaps.js"),a=r.n(n),o=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/api.js"),i=r.n(o)()(a());i.push([e.id,`:host {
  all: initial;

  /* the direction property is not reset by 'all' */
  direction: ltr;
}

/*!
 * Bootstrap Reboot v4.4.1 (https://getbootstrap.com/)
 * Copyright 2011-2019 The Bootstrap Authors
 * Copyright 2011-2019 Twitter, Inc.
 * Licensed under MIT (https://github.com/twbs/bootstrap/blob/master/LICENSE)
 * Forked from Normalize.css, licensed MIT (https://github.com/necolas/normalize.css/blob/master/LICENSE.md)
 */
*,
*::before,
*::after {
  box-sizing: border-box;
}

:host {
  font-family: sans-serif;
  line-height: 1.15;
  -webkit-text-size-adjust: 100%;
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
}

article,
aside,
figcaption,
figure,
footer,
header,
hgroup,
main,
nav,
section {
  display: block;
}

:host {
  margin: 0;
  font-family:
    -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue',
    Arial, 'Noto Sans', sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji',
    'Segoe UI Symbol', 'Noto Color Emoji';
  font-size: 16px;
  font-weight: 400;
  line-height: 1.5;
  color: var(--color-font);
  text-align: left;
}

:host:not(button) {
  background-color: #fff;
}

[tabindex='-1']:focus:not(:focus-visible) {
  outline: 0 !important;
}

hr {
  box-sizing: content-box;
  height: 0;
  overflow: visible;
}

h1,
h2,
h3,
h4,
h5,
h6 {
  margin-top: 0;
  margin-bottom: 8px;
}

p {
  margin-top: 0;
  margin-bottom: 16px;
}

abbr[title],
abbr[data-original-title] {
  text-decoration: underline;
  -webkit-text-decoration: underline dotted;
  text-decoration: underline dotted;
  cursor: help;
  border-bottom: 0;
  -webkit-text-decoration-skip-ink: none;
  text-decoration-skip-ink: none;
}

address {
  margin-bottom: 16px;
  font-style: normal;
  line-height: inherit;
}

ol,
ul,
dl {
  margin-top: 0;
  margin-bottom: 16px;
}

ol ol,
ul ul,
ol ul,
ul ol {
  margin-bottom: 0;
}

dt {
  font-weight: 700;
}

dd {
  margin-bottom: 8px;
  margin-left: 0;
}

blockquote {
  margin: 0 0 16px;
}

b,
strong {
  font-weight: bolder;
}

small {
  font-size: 80%;
}

sub,
sup {
  position: relative;
  font-size: 75%;
  line-height: 0;
  vertical-align: baseline;
}

sub {
  bottom: -0.25em;
}

sup {
  top: -0.5em;
}

a {
  color: #007bff;
  text-decoration: none;
  background-color: transparent;
}

a:hover {
  color: #0056b3;
  text-decoration: underline;
}

a:not([href]) {
  color: inherit;
  text-decoration: none;
}

a:not([href]):hover {
  color: inherit;
  text-decoration: none;
}

pre,
code,
kbd,
samp {
  font-family:
    SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New',
    monospace;
  font-size: 1em;
}

pre {
  margin-top: 0;
  margin-bottom: 16px;
  overflow: auto;
}

figure {
  margin: 0 0 16px;
}

img {
  vertical-align: middle;
  border-style: none;
}

svg {
  overflow: hidden;
  vertical-align: middle;
}

table {
  border-collapse: collapse;
}

caption {
  padding-top: 12px;
  padding-bottom: 12px;
  color: #6c757d;
  text-align: left;
  caption-side: bottom;
}

th {
  text-align: inherit;
}

label {
  display: inline-block;
  margin-bottom: 8px;
}

button {
  border-radius: 0;
  border: 0;
  padding: 0;
  margin: 0;
  background: none;
  appearance: none;
  -webkit-appearance: none;
}

button:focus {
  outline: 1px dotted;
  outline: 5px auto -webkit-focus-ring-color;
}

button:focus:not(:focus-visible) {
  outline: none;
}

input,
button,
select,
optgroup,
textarea {
  margin: 0;
  font-family: inherit;
  font-size: inherit;
  line-height: inherit;
}

button,
input {
  overflow: visible;
}

button,
select {
  text-transform: none;
}

select {
  word-wrap: normal;
}

button,
[type='button'],
[type='reset'],
[type='submit'] {
  -webkit-appearance: button;
}

button:not(:disabled),
[type='button']:not(:disabled),
[type='reset']:not(:disabled),
[type='submit']:not(:disabled) {
  cursor: pointer;
}

button::-moz-focus-inner,
[type='button']::-moz-focus-inner,
[type='reset']::-moz-focus-inner,
[type='submit']::-moz-focus-inner {
  padding: 0;
  border-style: none;
}

input[type='radio'],
input[type='checkbox'] {
  box-sizing: border-box;
  padding: 0;
}

input[type='date'],
input[type='time'],
input[type='datetime-local'],
input[type='month'] {
  -webkit-appearance: listbox;
}

textarea {
  overflow: auto;
  resize: vertical;
}

fieldset {
  min-width: 0;
  padding: 0;
  margin: 0;
  border: 0;
}

legend {
  display: block;
  width: 100%;
  max-width: 100%;
  padding: 0;
  margin-bottom: 8px;
  font-size: 24px;
  line-height: inherit;
  color: inherit;
  white-space: normal;
}

progress {
  vertical-align: baseline;
}

[type='number']::-webkit-inner-spin-button,
[type='number']::-webkit-outer-spin-button {
  height: auto;
}

[type='search'] {
  outline-offset: -2px;
  -webkit-appearance: none;
}

[type='search']::-webkit-search-decoration {
  -webkit-appearance: none;
}

::-webkit-file-upload-button {
  font: inherit;
  -webkit-appearance: button;
}

output {
  display: inline-block;
}

summary {
  display: list-item;
  cursor: pointer;
}

template {
  display: none;
}

[hidden] {
  display: none !important;
}
`,""]);let s=i},"../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/panel/dynamic-panel.css"(e,t,r){"use strict";r.d(t,{A:()=>s});var n=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/noSourceMaps.js"),a=r.n(n),o=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/api.js"),i=r.n(o)()(a());i.push([e.id,`/* Panel container base styles with dynamic positioning and sizing */
.dynamic-panel-container {
  position: fixed;
  z-index: 2147483646;
  outline: none;
  top: var(--panel-top, auto);
  bottom: var(--panel-bottom, auto);
  left: var(--panel-left, auto);
  right: var(--panel-right, auto);
  width: var(--panel-width);
  height: var(--panel-height);
  min-width: var(--panel-min-width);
  min-height: var(--panel-min-height);
  max-width: var(--panel-max-width);
  /* Never taller than the window; the content scrolls instead. */
  max-height: min(var(--panel-max-height, 100vh), calc(100vh - 32px));
}

/* Panel content container styles */
.panel-content-container {
  position: relative;
  width: 100%;
  height: 100%;
  border: 1px solid var(--color-gray-alpha-400);
  border-radius: var(--rounded-xl);
  background: var(--color-background-100);
  display: flex;
  flex-direction: column;
}

/* Draggable content area styles. Scoped to the panel so it wins over the
   global [data-nextjs-scrollable-content] { overflow: hidden } reset, which
   otherwise clips panels whose content is taller than the panel. */
.panel-content-container .draggable-content {
  flex: 1;
  min-height: 0;
  overflow: auto;
  border-radius: inherit;
  border-top-left-radius: 0;
  border-top-right-radius: 0;
}
`,""]);let s=i},"../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/styles/colors.css"(e,t,r){"use strict";r.d(t,{A:()=>s});var n=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/noSourceMaps.js"),a=r.n(n),o=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/api.js"),i=r.n(o)()(a());i.push([e.id,`:host {
  /*
   * CAUTION: THIS IS A WORKAROUND!
   * The code frame renderer (next-code-frame) uses hardcoded ANSI colors that don't match
   * our theme colors. We do a workaround mapping to change the ANSI color matching the theme.
   *
   * next-code-frame color scheme:
   *   cyan (36m):    keywords (const, function, return, etc.)
   *   yellow (33m):  capitalized identifiers (Component names, types)
   *   magenta (35m): numbers, regex literals
   *   green (32m):   strings
   *   gray (90m):    comments, gutter
   */
  /* cyan: keyword */
  --color-ansi-cyan: var(--color-syntax-keyword);
  /* yellow: capitalized identifiers */
  --color-ansi-yellow: var(--color-syntax-function);
  /* magenta: number, regex */
  --color-ansi-magenta: var(--color-syntax-keyword);
  /* green: string */
  --color-ansi-green: var(--color-syntax-string);
  /* gray (bright black): comment, gutter */
  --color-ansi-bright-black: var(--color-syntax-comment);

  /* Ansi - Temporary */
  --color-ansi-selection: var(--color-gray-alpha-300);
  --color-ansi-bg: var(--color-background-200);
  --color-ansi-fg: var(--color-gray-1000);

  --color-ansi-white: var(--color-gray-700);
  --color-ansi-black: var(--color-gray-200);
  --color-ansi-blue: var(--color-blue-700);
  --color-ansi-red: var(--color-red-700);
  --color-ansi-bright-white: var(--color-gray-1000);
  --color-ansi-bright-blue: var(--color-blue-800);
  --color-ansi-bright-cyan: var(--color-blue-800);
  --color-ansi-bright-green: var(--color-green-800);
  --color-ansi-bright-magenta: var(--color-blue-800);
  --color-ansi-bright-red: var(--color-red-800);
  --color-ansi-bright-yellow: var(--color-amber-900);

  /* Background Light */
  --color-background-100: #ffffff;
  --color-background-200: #fafafa;

  /* Syntax Light */
  --color-syntax-comment: #545454;
  --color-syntax-constant: #171717;
  --color-syntax-function: #0054ad;
  --color-syntax-keyword: #a51850;
  --color-syntax-link: #066056;
  --color-syntax-parameter: #8f3e00;
  --color-syntax-punctuation: #171717;
  --color-syntax-string: #036157;
  --color-syntax-string-expression: #066056;

  /* Gray Scale Light */
  --color-gray-100: #f2f2f2;
  --color-gray-200: #ebebeb;
  --color-gray-300: #e6e6e6;
  --color-gray-400: #eaeaea;
  --color-gray-500: #c9c9c9;
  --color-gray-600: #a8a8a8;
  --color-gray-700: #8f8f8f;
  --color-gray-800: #7d7d7d;
  --color-gray-900: #666666;
  --color-gray-1000: #171717;

  /* Gray Alpha Scale Light */
  --color-gray-alpha-100: rgba(0, 0, 0, 0.05);
  --color-gray-alpha-200: rgba(0, 0, 0, 0.081);
  --color-gray-alpha-300: rgba(0, 0, 0, 0.1);
  --color-gray-alpha-400: rgba(0, 0, 0, 0.08);
  --color-gray-alpha-500: rgba(0, 0, 0, 0.21);
  --color-gray-alpha-600: rgba(0, 0, 0, 0.34);
  --color-gray-alpha-700: rgba(0, 0, 0, 0.44);
  --color-gray-alpha-800: rgba(0, 0, 0, 0.51);
  --color-gray-alpha-900: rgba(0, 0, 0, 0.605);
  --color-gray-alpha-1000: rgba(0, 0, 0, 0.91);

  /* Blue Scale Light */
  --color-blue-100: #f0f7ff;
  --color-blue-200: #edf6ff;
  --color-blue-300: #e1f0ff;
  --color-blue-400: #cde7ff;
  --color-blue-500: #99ceff;
  --color-blue-600: #52aeff;
  --color-blue-700: #0070f3;
  --color-blue-800: #0060d1;
  --color-blue-900: #0067d6;
  --color-blue-1000: #0025ad;

  /* Purple Scale Light */
  --color-purple-100: #f9f3fd;
  --color-purple-200: #f8f2fd;
  --color-purple-300: #f1ecfb;
  --color-purple-400: #eadff7;
  --color-purple-500: #d4bced;
  --color-purple-600: #bd92e9;
  --color-purple-700: #8250dc;
  --color-purple-800: #6f47c4;
  --color-purple-900: #6a2db5;
  --color-purple-1000: #2e004d;

  /* Red Scale Light */
  --color-red-100: #fff0f0;
  --color-red-200: #ffebeb;
  --color-red-300: #ffe5e5;
  --color-red-400: #fdd8d8;
  --color-red-500: #f8baba;
  --color-red-600: #f87274;
  --color-red-700: #e5484d;
  --color-red-800: #da3036;
  --color-red-900: #ca2a30;
  --color-red-1000: #381316;

  /* Amber Scale Light */
  --color-amber-100: #fff6e5;
  --color-amber-200: #fff4d5;
  --color-amber-300: #fef0cd;
  --color-amber-400: #ffddbf;
  --color-amber-500: #ffc96b;
  --color-amber-600: #f5b047;
  --color-amber-700: #ffb224;
  --color-amber-800: #ff990a;
  --color-amber-900: #a35200;
  --color-amber-1000: #4e2009;

  /* Green Scale Light */
  --color-green-100: #effbef;
  --color-green-200: #eafaea;
  --color-green-300: #dcf6dc;
  --color-green-400: #c8f1c9;
  --color-green-500: #99e59f;
  --color-green-600: #6cda76;
  --color-green-700: #46a758;
  --color-green-800: #388e4a;
  --color-green-900: #297c3b;
  --color-green-1000: #18311e;

  /* Instant Guidance Cards */
  --color-instant-border-blue: rgba(0, 112, 243, 0.4);
  --color-instant-border-purple: rgba(130, 80, 220, 0.4);
  --color-instant-border-red: rgba(229, 72, 77, 0.45);
  --color-instant-border-amber: rgba(180, 110, 0, 0.6);
  --color-instant-border-teal: rgba(0, 160, 140, 0.55);
  --color-instant-text-purple: rgb(130, 80, 220);
  --color-instant-text-amber: rgb(163, 82, 0);
  --color-instant-text-teal: rgb(0, 130, 115);

  /* Turbopack Light - Temporary */
  --color-turbopack-text-red: #ff1e56;
  --color-turbopack-text-blue: #0096ff;
  --color-turbopack-border-red: #f0adbe;
  --color-turbopack-border-blue: #adccea;
  --color-turbopack-background-red: #fff7f9;
  --color-turbopack-background-blue: #f6fbff;
}
`,""]);let s=i},"../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/styles/dark-theme.css"(e,t,r){"use strict";r.d(t,{A:()=>s});var n=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/noSourceMaps.js"),a=r.n(n),o=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/api.js"),i=r.n(o)()(a());i.push([e.id,`:host(.dark) {
  --color-font: white;
  --color-backdrop: rgba(0, 0, 0, 0.8);
  --color-border-shadow: rgba(255, 255, 255, 0.145);

  --color-title-color: #fafafa;
  --color-stack-notes: #a9a9a9;

  /* Background Dark */
  --color-background-100: #0a0a0a;
  --color-background-200: #000000;

  /* Syntax Dark */
  --color-syntax-comment: #a0a0a0;
  --color-syntax-constant: #ededed;
  --color-syntax-function: #52a9ff;
  --color-syntax-keyword: #f76e99;
  --color-syntax-link: #0ac5b2;
  --color-syntax-parameter: #f1a10d;
  --color-syntax-punctuation: #ededed;
  --color-syntax-string: #0ac5b2;
  --color-syntax-string-expression: #0ac5b2;

  /* Gray Scale Dark */
  --color-gray-100: #1a1a1a;
  --color-gray-200: #1f1f1f;
  --color-gray-300: #292929;
  --color-gray-400: #2e2e2e;
  --color-gray-500: #454545;
  --color-gray-600: #878787;
  --color-gray-700: #8f8f8f;
  --color-gray-800: #7d7d7d;
  --color-gray-900: #a0a0a0;
  --color-gray-1000: #ededed;

  /* Gray Alpha Scale Dark */
  --color-gray-alpha-100: rgba(255, 255, 255, 0.066);
  --color-gray-alpha-200: rgba(255, 255, 255, 0.087);
  --color-gray-alpha-300: rgba(255, 255, 255, 0.125);
  --color-gray-alpha-400: rgba(255, 255, 255, 0.145);
  --color-gray-alpha-500: rgba(255, 255, 255, 0.239);
  --color-gray-alpha-600: rgba(255, 255, 255, 0.506);
  --color-gray-alpha-700: rgba(255, 255, 255, 0.54);
  --color-gray-alpha-800: rgba(255, 255, 255, 0.47);
  --color-gray-alpha-900: rgba(255, 255, 255, 0.61);
  --color-gray-alpha-1000: rgba(255, 255, 255, 0.923);

  /* Blue Scale Dark */
  --color-blue-100: #0f1b2d;
  --color-blue-200: #10243e;
  --color-blue-300: #0f3058;
  --color-blue-400: #0d3868;
  --color-blue-500: #0a4481;
  --color-blue-600: #0091ff;
  --color-blue-700: #0070f3;
  --color-blue-800: #0060d1;
  --color-blue-900: #52a9ff;
  --color-blue-1000: #eaf6ff;

  /* Purple Scale Dark */
  --color-purple-100: #391c4a;
  --color-purple-200: #422154;
  --color-purple-300: #53306a;
  --color-purple-400: #5f3a79;
  --color-purple-500: #6d4790;
  --color-purple-600: #8e63d2;
  --color-purple-700: #8e63d2;
  --color-purple-800: #7d53c4;
  --color-purple-900: #c79bfb;
  --color-purple-1000: #f7f0ff;

  /* Red Scale Dark */
  --color-red-100: #2a1314;
  --color-red-200: #3d1719;
  --color-red-300: #551a1e;
  --color-red-400: #671e22;
  --color-red-500: #822025;
  --color-red-600: #e5484d;
  --color-red-700: #e5484d;
  --color-red-800: #da3036;
  --color-red-900: #ff6369;
  --color-red-1000: #ffecee;

  /* Amber Scale Dark */
  --color-amber-100: #271700;
  --color-amber-200: #341c00;
  --color-amber-300: #4a2900;
  --color-amber-400: #573300;
  --color-amber-500: #693f05;
  --color-amber-600: #e79c13;
  --color-amber-700: #ffb224;
  --color-amber-800: #ff990a;
  --color-amber-900: #f1a10d;
  --color-amber-1000: #fef3dd;

  /* Green Scale Dark */
  --color-green-100: #0b2211;
  --color-green-200: #0f2c17;
  --color-green-300: #11351b;
  --color-green-400: #0c461b;
  --color-green-500: #126427;
  --color-green-600: #1a9338;
  --color-green-700: #46a758;
  --color-green-800: #388e4a;
  --color-green-900: #63c174;
  --color-green-1000: #e5fbeb;

  /* Instant Guidance Cards */
  --color-instant-border-blue: rgba(82, 169, 255, 0.45);
  --color-instant-border-purple: rgba(160, 120, 240, 0.45);
  --color-instant-border-red: rgba(255, 99, 105, 0.4);
  --color-instant-border-amber: rgba(231, 156, 19, 0.5);
  --color-instant-border-teal: rgba(45, 212, 191, 0.5);
  --color-instant-text-purple: rgb(160, 120, 240);
  --color-instant-text-amber: rgb(241, 161, 13);
  --color-instant-text-teal: rgb(45, 212, 191);

  /* Turbopack Dark - Temporary */
  --color-turbopack-text-red: #ff6d92;
  --color-turbopack-text-blue: #45b2ff;
  --color-turbopack-border-red: #6e293b;
  --color-turbopack-border-blue: #284f80;
  --color-turbopack-background-red: #250d12;
  --color-turbopack-background-blue: #0a1723;
}

@media (prefers-color-scheme: dark) {
  :host(:not(.light)) {
    --color-font: white;
    --color-backdrop: rgba(0, 0, 0, 0.8);
    --color-border-shadow: rgba(255, 255, 255, 0.145);

    --color-title-color: #fafafa;
    --color-stack-notes: #a9a9a9;

    /* Background Dark */
    --color-background-100: #0a0a0a;
    --color-background-200: #000000;

    /* Syntax Dark */
    --color-syntax-comment: #a0a0a0;
    --color-syntax-constant: #ededed;
    --color-syntax-function: #52a9ff;
    --color-syntax-keyword: #f76e99;
    --color-syntax-link: #0ac5b2;
    --color-syntax-parameter: #f1a10d;
    --color-syntax-punctuation: #ededed;
    --color-syntax-string: #0ac5b2;
    --color-syntax-string-expression: #0ac5b2;

    /* Gray Scale Dark */
    --color-gray-100: #1a1a1a;
    --color-gray-200: #1f1f1f;
    --color-gray-300: #292929;
    --color-gray-400: #2e2e2e;
    --color-gray-500: #454545;
    --color-gray-600: #878787;
    --color-gray-700: #8f8f8f;
    --color-gray-800: #7d7d7d;
    --color-gray-900: #a0a0a0;
    --color-gray-1000: #ededed;

    /* Gray Alpha Scale Dark */
    --color-gray-alpha-100: rgba(255, 255, 255, 0.066);
    --color-gray-alpha-200: rgba(255, 255, 255, 0.087);
    --color-gray-alpha-300: rgba(255, 255, 255, 0.125);
    --color-gray-alpha-400: rgba(255, 255, 255, 0.145);
    --color-gray-alpha-500: rgba(255, 255, 255, 0.239);
    --color-gray-alpha-600: rgba(255, 255, 255, 0.506);
    --color-gray-alpha-700: rgba(255, 255, 255, 0.54);
    --color-gray-alpha-800: rgba(255, 255, 255, 0.47);
    --color-gray-alpha-900: rgba(255, 255, 255, 0.61);
    --color-gray-alpha-1000: rgba(255, 255, 255, 0.923);

    /* Blue Scale Dark */
    --color-blue-100: #0f1b2d;
    --color-blue-200: #10243e;
    --color-blue-300: #0f3058;
    --color-blue-400: #0d3868;
    --color-blue-500: #0a4481;
    --color-blue-600: #0091ff;
    --color-blue-700: #0070f3;
    --color-blue-800: #0060d1;
    --color-blue-900: #52a9ff;
    --color-blue-1000: #eaf6ff;

    /* Purple Scale Dark */
    --color-purple-100: #391c4a;
    --color-purple-200: #422154;
    --color-purple-300: #53306a;
    --color-purple-400: #5f3a79;
    --color-purple-500: #6d4790;
    --color-purple-600: #8e63d2;
    --color-purple-700: #8e63d2;
    --color-purple-800: #7d53c4;
    --color-purple-900: #c79bfb;
    --color-purple-1000: #f7f0ff;

    /* Red Scale Dark */
    --color-red-100: #2a1314;
    --color-red-200: #3d1719;
    --color-red-300: #551a1e;
    --color-red-400: #671e22;
    --color-red-500: #822025;
    --color-red-600: #e5484d;
    --color-red-700: #e5484d;
    --color-red-800: #da3036;
    --color-red-900: #ff6369;
    --color-red-1000: #ffecee;

    /* Amber Scale Dark */
    --color-amber-100: #271700;
    --color-amber-200: #341c00;
    --color-amber-300: #4a2900;
    --color-amber-400: #573300;
    --color-amber-500: #693f05;
    --color-amber-600: #e79c13;
    --color-amber-700: #ffb224;
    --color-amber-800: #ff990a;
    --color-amber-900: #f1a10d;
    --color-amber-1000: #fef3dd;

    /* Green Scale Dark */
    --color-green-100: #0b2211;
    --color-green-200: #0f2c17;
    --color-green-300: #11351b;
    --color-green-400: #0c461b;
    --color-green-500: #126427;
    --color-green-600: #1a9338;
    --color-green-700: #46a758;
    --color-green-800: #388e4a;
    --color-green-900: #63c174;
    --color-green-1000: #e5fbeb;

    /* Instant Guidance Cards */
    --color-instant-border-blue: rgba(82, 169, 255, 0.45);
    --color-instant-border-purple: rgba(160, 120, 240, 0.45);
    --color-instant-border-red: rgba(255, 99, 105, 0.4);
    --color-instant-border-amber: rgba(231, 156, 19, 0.5);
    --color-instant-border-teal: rgba(45, 212, 191, 0.5);
    --color-instant-text-purple: rgb(160, 120, 240);
    --color-instant-text-amber: rgb(241, 161, 13);
    --color-instant-text-teal: rgb(45, 212, 191);

    /* Turbopack Dark - Temporary */
    --color-turbopack-text-red: #ff6d92;
    --color-turbopack-text-blue: #45b2ff;
    --color-turbopack-border-red: #6e293b;
    --color-turbopack-border-blue: #284f80;
    --color-turbopack-background-red: #250d12;
    --color-turbopack-background-blue: #0a1723;
  }
}
`,""]);let s=i},"../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/styles/default-theme.css"(e,t,r){"use strict";r.d(t,{A:()=>s});var n=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/noSourceMaps.js"),a=r.n(n),o=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/api.js"),i=r.n(o)()(a());i.push([e.id,`:host {
  /* 
   * Although the style applied to the shadow host is isolated,
   * the element that attached the shadow host (i.e. "nextjs-portal")
   * is still affected by the parent's style (e.g. "body"). This may
   * occur style conflicts like "display: flex", with other children
   * elements therefore give the shadow host an absolute position.
   */
  position: absolute;

  --color-font: #757575;
  --color-backdrop: rgba(250, 250, 250, 0.8);
  --color-border-shadow: rgba(0, 0, 0, 0.145);

  --color-title-color: #1f1f1f;
  --color-stack-notes: #777;

  --color-accents-1: #808080;
  --color-accents-2: #222222;
  --color-accents-3: #404040;

  --font-stack-monospace:
    '__nextjs-Geist Mono', 'Geist Mono', 'SFMono-Regular', Consolas,
    'Liberation Mono', Menlo, Courier, monospace;
  --font-stack-sans:
    '__nextjs-Geist', 'Geist', -apple-system, 'Source Sans Pro', sans-serif;

  font-family: var(--font-stack-sans);
  font-variant-ligatures: none;

  /* TODO: Remove replaced ones. */
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  --shadow-lg:
    0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  --shadow-xl:
    0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
  --shadow-2xl: 0 25px 50px -12px rgb(0 0 0 / 0.25);
  --shadow-inner: inset 0 2px 4px 0 rgb(0 0 0 / 0.05);
  --shadow-none: 0 0 #0000;

  --shadow-small: 0px 2px 2px rgba(0, 0, 0, 0.04);
  --shadow-menu:
    0px 1px 1px rgba(0, 0, 0, 0.02), 0px 4px 8px -4px rgba(0, 0, 0, 0.04),
    0px 16px 24px -8px rgba(0, 0, 0, 0.06);

  --focus-color: var(--color-blue-800);
  --focus-ring: 2px solid var(--focus-color);

  --timing-swift: cubic-bezier(0.23, 0.88, 0.26, 0.92);
  --timing-overlay: cubic-bezier(0.175, 0.885, 0.32, 1.1);
  /* prettier-ignore */
  --timing-bounce: linear(0 0%, 0.005871 1%, 0.022058 2%, 0.046612 3%, 0.077823 4%, 0.114199 5%, 0.154441 6%, 0.197431 7.000000000000001%, 0.242208 8%, 0.287959 9%, 0.333995 10%, 0.379743 11%, 0.424732 12%, 0.46858 13%, 0.510982 14.000000000000002%, 0.551702 15%, 0.590564 16%, 0.627445 17%, 0.662261 18%, 0.694971 19%, 0.725561 20%, 0.754047 21%, 0.780462 22%, 0.804861 23%, 0.82731 24%, 0.847888 25%, 0.866679 26%, 0.883775 27%, 0.899272 28.000000000000004%, 0.913267 28.999999999999996%, 0.925856 30%, 0.937137 31%, 0.947205 32%, 0.956153 33%, 0.96407 34%, 0.971043 35%, 0.977153 36%, 0.982479 37%, 0.987094 38%, 0.991066 39%, 0.994462 40%, 0.997339 41%, 0.999755 42%, 1.001761 43%, 1.003404 44%, 1.004727 45%, 1.00577 46%, 1.006569 47%, 1.007157 48%, 1.007563 49%, 1.007813 50%, 1.007931 51%, 1.007939 52%, 1.007855 53%, 1.007697 54%, 1.007477 55.00000000000001%, 1.00721 56.00000000000001%, 1.006907 56.99999999999999%, 1.006576 57.99999999999999%, 1.006228 59%, 1.005868 60%, 1.005503 61%, 1.005137 62%, 1.004776 63%, 1.004422 64%, 1.004078 65%, 1.003746 66%, 1.003429 67%, 1.003127 68%, 1.00284 69%, 1.002571 70%, 1.002318 71%, 1.002082 72%, 1.001863 73%, 1.00166 74%, 1.001473 75%, 1.001301 76%, 1.001143 77%, 1.001 78%, 1.000869 79%, 1.000752 80%, 1.000645 81%, 1.00055 82%, 1.000464 83%, 1.000388 84%, 1.000321 85%, 1.000261 86%, 1.000209 87%, 1.000163 88%, 1.000123 89%, 1.000088 90%);

  --rounded-none: 0px;
  --rounded-sm: 2px;
  --rounded-md: 4px;
  --rounded-md-2: 6px;
  --rounded-lg: 8px;
  --rounded-xl: 12px;
  --rounded-2xl: 16px;
  --rounded-3xl: 24px;
  --rounded-4xl: 32px;
  --rounded-full: 9999px;

  /* 
    This value gets set from the Dev Tools preferences,
    and we use the following --size-* variables to 
    scale the relevant elements.

    The reason why we don't rely on rem values is because
    if an app sets their root font size to something tiny, 
    it feels unexpected to have the app root size leak 
    into a Next.js surface.

    https://github.com/vercel/next.js/discussions/76812
  */
  --nextjs-dev-tools-scale: 1;
  --size-1: calc(1px / var(--nextjs-dev-tools-scale));
  --size-2: calc(2px / var(--nextjs-dev-tools-scale));
  --size-3: calc(3px / var(--nextjs-dev-tools-scale));
  --size-4: calc(4px / var(--nextjs-dev-tools-scale));
  --size-5: calc(5px / var(--nextjs-dev-tools-scale));
  --size-6: calc(6px / var(--nextjs-dev-tools-scale));
  --size-7: calc(7px / var(--nextjs-dev-tools-scale));
  --size-8: calc(8px / var(--nextjs-dev-tools-scale));
  --size-9: calc(9px / var(--nextjs-dev-tools-scale));
  --size-10: calc(10px / var(--nextjs-dev-tools-scale));
  --size-11: calc(11px / var(--nextjs-dev-tools-scale));
  --size-12: calc(12px / var(--nextjs-dev-tools-scale));
  --size-13: calc(13px / var(--nextjs-dev-tools-scale));
  --size-14: calc(14px / var(--nextjs-dev-tools-scale));
  --size-15: calc(15px / var(--nextjs-dev-tools-scale));
  --size-16: calc(16px / var(--nextjs-dev-tools-scale));
  --size-17: calc(17px / var(--nextjs-dev-tools-scale));
  --size-18: calc(18px / var(--nextjs-dev-tools-scale));
  --size-20: calc(20px / var(--nextjs-dev-tools-scale));
  --size-22: calc(22px / var(--nextjs-dev-tools-scale));
  --size-24: calc(24px / var(--nextjs-dev-tools-scale));
  --size-26: calc(26px / var(--nextjs-dev-tools-scale));
  --size-28: calc(28px / var(--nextjs-dev-tools-scale));
  --size-30: calc(30px / var(--nextjs-dev-tools-scale));
  --size-32: calc(32px / var(--nextjs-dev-tools-scale));
  --size-34: calc(34px / var(--nextjs-dev-tools-scale));
  --size-36: calc(36px / var(--nextjs-dev-tools-scale));
  --size-38: calc(38px / var(--nextjs-dev-tools-scale));
  --size-40: calc(40px / var(--nextjs-dev-tools-scale));
  --size-42: calc(42px / var(--nextjs-dev-tools-scale));
  --size-44: calc(44px / var(--nextjs-dev-tools-scale));
  --size-46: calc(46px / var(--nextjs-dev-tools-scale));
  --size-48: calc(48px / var(--nextjs-dev-tools-scale));

  @media print {
    display: none;
  }
}

h1,
h2,
h3,
h4,
h5,
h6 {
  margin-bottom: 8px;
  font-weight: 500;
  line-height: 1.5;
}

a {
  color: var(--color-blue-900);
  &:hover {
    color: var(--color-blue-900);
  }
  &:focus-visible {
    outline: var(--focus-ring);
  }
}
`,""]);let s=i},"../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/api.js"(e){"use strict";e.exports=function(e){var t=[];return t.toString=function(){return this.map(function(t){var r="",n=void 0!==t[5];return t[4]&&(r+="@supports (".concat(t[4],") {")),t[2]&&(r+="@media ".concat(t[2]," {")),n&&(r+="@layer".concat(t[5].length>0?" ".concat(t[5]):""," {")),r+=e(t),n&&(r+="}"),t[2]&&(r+="}"),t[4]&&(r+="}"),r}).join("")},t.i=function(e,r,n,a,o){"string"==typeof e&&(e=[[null,e,void 0]]);var i={};if(n)for(var s=0;s<this.length;s++){var l=this[s][0];null!=l&&(i[l]=!0)}for(var c=0;c<e.length;c++){var u=[].concat(e[c]);n&&i[u[0]]||(void 0!==o&&(void 0===u[5]||(u[1]="@layer".concat(u[5].length>0?" ".concat(u[5]):""," {").concat(u[1],"}")),u[5]=o),r&&(u[2]&&(u[1]="@media ".concat(u[2]," {").concat(u[1],"}")),u[2]=r),a&&(u[4]?(u[1]="@supports (".concat(u[4],") {").concat(u[1],"}"),u[4]=a):u[4]="".concat(a)),t.push(u))}},t}},"../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/runtime/noSourceMaps.js"(e){"use strict";e.exports=function(e){return e[1]}},"../../node_modules/.pnpm/style-loader@4.0.0_webpack@5.98.0_@swc+core@1.11.24_@swc+helpers@0.5.24__esbuild@0.25.9_uglify-js@3.17.4_/node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"(e){"use strict";var t=[];function r(e){for(var r=-1,n=0;n<t.length;n++)if(t[n].identifier===e){r=n;break}return r}function n(e,n){for(var a={},o=[],i=0;i<e.length;i++){var s=e[i],l=n.base?s[0]+n.base:s[0],c=a[l]||0,u="".concat(l," ").concat(c);a[l]=c+1;var d=r(u),f={css:s[1],media:s[2],sourceMap:s[3],supports:s[4],layer:s[5]};if(-1!==d)t[d].references++,t[d].updater(f);else{var p=function(e,t){var r=t.domAPI(t);return r.update(e),function(t){t?(t.css!==e.css||t.media!==e.media||t.sourceMap!==e.sourceMap||t.supports!==e.supports||t.layer!==e.layer)&&r.update(e=t):r.remove()}}(f,n);n.byIndex=i,t.splice(i,0,{identifier:u,updater:p,references:1})}o.push(u)}return o}e.exports=function(e,a){var o=n(e=e||[],a=a||{});return function(e){e=e||[];for(var i=0;i<o.length;i++){var s=r(o[i]);t[s].references--}for(var l=n(e,a),c=0;c<o.length;c++){var u=r(o[c]);0===t[u].references&&(t[u].updater(),t.splice(u,1))}o=l}}},"../../node_modules/.pnpm/style-loader@4.0.0_webpack@5.98.0_@swc+core@1.11.24_@swc+helpers@0.5.24__esbuild@0.25.9_uglify-js@3.17.4_/node_modules/style-loader/dist/runtime/insertStyleElement.js"(e){"use strict";e.exports=function(e){var t=document.createElement("style");return e.setAttributes(t,e.attributes),e.insert(t,e.options),t}},"../../node_modules/.pnpm/style-loader@4.0.0_webpack@5.98.0_@swc+core@1.11.24_@swc+helpers@0.5.24__esbuild@0.25.9_uglify-js@3.17.4_/node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"(e,t,r){"use strict";e.exports=function(e){var t=r.nc;t&&e.setAttribute("nonce",t)}},"../../node_modules/.pnpm/style-loader@4.0.0_webpack@5.98.0_@swc+core@1.11.24_@swc+helpers@0.5.24__esbuild@0.25.9_uglify-js@3.17.4_/node_modules/style-loader/dist/runtime/styleDomAPI.js"(e){"use strict";e.exports=function(e){if("undefined"==typeof document)return{update:function(){},remove:function(){}};var t=e.insertStyleElement(e);return{update:function(r){var n,a,o;n="",r.supports&&(n+="@supports (".concat(r.supports,") {")),r.media&&(n+="@media ".concat(r.media," {")),(a=void 0!==r.layer)&&(n+="@layer".concat(r.layer.length>0?" ".concat(r.layer):""," {")),n+=r.css,a&&(n+="}"),r.media&&(n+="}"),r.supports&&(n+="}"),(o=r.sourceMap)&&"undefined"!=typeof btoa&&(n+="\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(o))))," */")),e.styleTagTransform(n,t,e.options)},remove:function(){var e;null===(e=t).parentNode||e.parentNode.removeChild(e)}}}},"../../node_modules/.pnpm/style-loader@4.0.0_webpack@5.98.0_@swc+core@1.11.24_@swc+helpers@0.5.24__esbuild@0.25.9_uglify-js@3.17.4_/node_modules/style-loader/dist/runtime/styleTagTransform.js"(e){"use strict";e.exports=function(e,t){if(t.styleSheet)t.styleSheet.cssText=e;else{for(;t.firstChild;)t.removeChild(t.firstChild);t.appendChild(document.createTextNode(e))}}},"./dist/compiled/anser/index.js"(e){(()=>{"use strict";var t={621:e=>{var t=function(){function e(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}return function(t,r,n){return r&&e(t.prototype,r),n&&e(t,n),t}}(),r=[[{color:"0, 0, 0",class:"ansi-black"},{color:"187, 0, 0",class:"ansi-red"},{color:"0, 187, 0",class:"ansi-green"},{color:"187, 187, 0",class:"ansi-yellow"},{color:"0, 0, 187",class:"ansi-blue"},{color:"187, 0, 187",class:"ansi-magenta"},{color:"0, 187, 187",class:"ansi-cyan"},{color:"255,255,255",class:"ansi-white"}],[{color:"85, 85, 85",class:"ansi-bright-black"},{color:"255, 85, 85",class:"ansi-bright-red"},{color:"0, 255, 0",class:"ansi-bright-green"},{color:"255, 255, 85",class:"ansi-bright-yellow"},{color:"85, 85, 255",class:"ansi-bright-blue"},{color:"255, 85, 255",class:"ansi-bright-magenta"},{color:"85, 255, 255",class:"ansi-bright-cyan"},{color:"255, 255, 255",class:"ansi-bright-white"}]];e.exports=function(){function e(){if(!(this instanceof e))throw TypeError("Cannot call a class as a function");this.fg=this.bg=this.fg_truecolor=this.bg_truecolor=null,this.bright=0}return t(e,null,[{key:"escapeForHtml",value:function(t){return(new e).escapeForHtml(t)}},{key:"linkify",value:function(t){return(new e).linkify(t)}},{key:"ansiToHtml",value:function(t,r){return(new e).ansiToHtml(t,r)}},{key:"ansiToJson",value:function(t,r){return(new e).ansiToJson(t,r)}},{key:"ansiToText",value:function(t){return(new e).ansiToText(t)}}]),t(e,[{key:"setupPalette",value:function(){this.PALETTE_COLORS=[];for(var e=0;e<2;++e)for(var t=0;t<8;++t)this.PALETTE_COLORS.push(r[e][t].color);for(var n=[0,95,135,175,215,255],a=function(e,t,r){return n[e]+", "+n[t]+", "+n[r]},o=0;o<6;++o)for(var i=0;i<6;++i)for(var s=0;s<6;++s)this.PALETTE_COLORS.push(a(o,i,s));for(var l=8,c=0;c<24;++c,l+=10)this.PALETTE_COLORS.push(a(l,l,l))}},{key:"escapeForHtml",value:function(e){return e.replace(/[&<>]/gm,function(e){return"&"==e?"&amp;":"<"==e?"&lt;":">"==e?"&gt;":""})}},{key:"linkify",value:function(e){return e.replace(/(https?:\/\/[^\s]+)/gm,function(e){return'<a href="'+e+'">'+e+"</a>"})}},{key:"ansiToHtml",value:function(e,t){return this.process(e,t,!0)}},{key:"ansiToJson",value:function(e,t){return(t=t||{}).json=!0,t.clearLine=!1,this.process(e,t,!0)}},{key:"ansiToText",value:function(e){return this.process(e,{},!1)}},{key:"process",value:function(e,t,r){var n=this,a=e.split(/\033\[/),o=a.shift();null==t&&(t={}),t.clearLine=/\r/.test(e);var i=a.map(function(e){return n.processChunk(e,t,r)});if(t&&t.json){var s=this.processChunkJson("");return s.content=o,s.clearLine=t.clearLine,i.unshift(s),t.remove_empty&&(i=i.filter(function(e){return!e.isEmpty()})),i}return i.unshift(o),i.join("")}},{key:"processChunkJson",value:function(e,t,n){var a=(t=void 0===t?{}:t).use_classes=void 0!==t.use_classes&&t.use_classes,o=t.key=a?"class":"color",i={content:e,fg:null,bg:null,fg_truecolor:null,bg_truecolor:null,clearLine:t.clearLine,decoration:null,was_processed:!1,isEmpty:function(){return!i.content}},s=e.match(/^([!\x3c-\x3f]*)([\d;]*)([\x20-\x2c]*[\x40-\x7e])([\s\S]*)/m);if(!s)return i;i.content=s[4];var l=s[2].split(";");if(""!==s[1]||"m"!==s[3]||!n)return i;for(this.decoration=null;l.length>0;){var c=parseInt(l.shift());if(isNaN(c)||0===c)this.fg=this.bg=this.decoration=null;else if(1===c)this.decoration="bold";else if(2===c)this.decoration="dim";else if(3==c)this.decoration="italic";else if(4==c)this.decoration="underline";else if(5==c)this.decoration="blink";else if(7===c)this.decoration="reverse";else if(8===c)this.decoration="hidden";else if(9===c)this.decoration="strikethrough";else if(39==c)this.fg=null;else if(49==c)this.bg=null;else if(c>=30&&c<38)this.fg=r[0][c%10][o];else if(c>=90&&c<98)this.fg=r[1][c%10][o];else if(c>=40&&c<48)this.bg=r[0][c%10][o];else if(c>=100&&c<108)this.bg=r[1][c%10][o];else if(38===c||48===c){var u=38===c;if(l.length>=1){var d=l.shift();if("5"===d&&l.length>=1){var f=parseInt(l.shift());if(f>=0&&f<=255)if(a){var p=f>=16?"ansi-palette-"+f:r[+(f>7)][f%8].class;u?this.fg=p:this.bg=p}else this.PALETTE_COLORS||this.setupPalette(),u?this.fg=this.PALETTE_COLORS[f]:this.bg=this.PALETTE_COLORS[f]}else if("2"===d&&l.length>=3){var h=parseInt(l.shift()),m=parseInt(l.shift()),g=parseInt(l.shift());if(h>=0&&h<=255&&m>=0&&m<=255&&g>=0&&g<=255){var v=h+", "+m+", "+g;a?u?(this.fg="ansi-truecolor",this.fg_truecolor=v):(this.bg="ansi-truecolor",this.bg_truecolor=v):u?this.fg=v:this.bg=v}}}}}return null===this.fg&&null===this.bg&&null===this.decoration||(i.fg=this.fg,i.bg=this.bg,i.fg_truecolor=this.fg_truecolor,i.bg_truecolor=this.bg_truecolor,i.decoration=this.decoration,i.was_processed=!0),i}},{key:"processChunk",value:function(e,t,r){var n=this;t=t||{};var a=this.processChunkJson(e,t,r);if(t.json)return a;if(a.isEmpty())return"";if(!a.was_processed)return a.content;var o=t.use_classes,i=[],s=[],l={},c=function(e){var t=[],r=void 0;for(r in e)e.hasOwnProperty(r)&&t.push("data-"+r+'="'+n.escapeForHtml(e[r])+'"');return t.length>0?" "+t.join(" "):""};return(a.fg&&(o?(s.push(a.fg+"-fg"),null!==a.fg_truecolor&&(l["ansi-truecolor-fg"]=a.fg_truecolor,a.fg_truecolor=null)):i.push("color:rgb("+a.fg+")")),a.bg&&(o?(s.push(a.bg+"-bg"),null!==a.bg_truecolor&&(l["ansi-truecolor-bg"]=a.bg_truecolor,a.bg_truecolor=null)):i.push("background-color:rgb("+a.bg+")")),a.decoration&&(o?s.push("ansi-"+a.decoration):"bold"===a.decoration?i.push("font-weight:bold"):"dim"===a.decoration?i.push("opacity:0.5"):"italic"===a.decoration?i.push("font-style:italic"):"reverse"===a.decoration?i.push("filter:invert(100%)"):"hidden"===a.decoration?i.push("visibility:hidden"):"strikethrough"===a.decoration?i.push("text-decoration:line-through"):i.push("text-decoration:"+a.decoration)),o)?'<span class="'+s.join(" ")+'"'+c(l)+">"+a.content+"</span>":'<span style="'+i.join(";")+'"'+c(l)+">"+a.content+"</span>"}}]),e}()}},r={};function n(e){var a=r[e];if(void 0!==a)return a.exports;var o=r[e]={exports:{}},i=!0;try{t[e](o,o.exports,n),i=!1}finally{i&&delete r[e]}return o.exports}n.ab="//",e.exports=n(621)})()},"./dist/compiled/react-dom/cjs/react-dom-client.production.js"(e,t,r){"use strict";var n,a=r("./dist/compiled/scheduler/index.js"),o=r("./dist/compiled/react/index.js"),i=r("./dist/compiled/react-dom/index.js");function s(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var r=2;r<arguments.length;r++)t+="&args[]="+encodeURIComponent(arguments[r])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){for(var t=e,r=t;r&&!r.alternate;)0!=(4098&(t=r).flags)&&(e=t.return),r=t.return;for(;t.return;)t=t.return;return 3===t.tag?e:null}function c(e){if(13===e.tag){var t=e.memoizedState;if(null===t&&null!==(e=e.alternate)&&(t=e.memoizedState),null!==t)return t.dehydrated}return null}function u(e){if(31===e.tag){var t=e.memoizedState;if(null===t&&null!==(e=e.alternate)&&(t=e.memoizedState),null!==t)return t.dehydrated}return null}function d(e){if(l(e)!==e)throw Error(s(188))}function f(e,t,r,n,a,o){for(;null!==e;){if((5===e.tag||27===e.tag||6===e.tag)&&r(e,n,a,o)||(22!==e.tag||null===e.memoizedState)&&(t||5!==e.tag&&27!==e.tag)&&f(e.child,t,r,n,a,o))return!0;e=e.sibling}return!1}function p(e){for(e=e.return;null!==e;){if(3===e.tag||5===e.tag||27===e.tag)return e;e=e.return}return null}function h(e){var t=!1;for(e=e.return;null!==e&&(4===e.tag&&(t=!0),3!==e.tag&&5!==e.tag&&27!==e.tag);)e=e.return;return t}function m(e){var t=[null,null],r=p(e);return null===r||function e(t,r,n,a){for(;null!==n;){if(n===r)a.foundSelf=!0;else if(5===n.tag||27===n.tag||6===n.tag){if(a.foundSelf)return t[1]=n,!0;t[0]=n}else if((22!==n.tag||null===n.memoizedState)&&e(t,r,n.child,a))return!0;n=n.sibling}return!1}(t,e,r.child,{foundSelf:!1}),t}function g(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var v=null,x=null;function b(e,t,r){return e===r||e===t&&(v=e,!0)}function y(e,t,r){return e===r?(x=e,!1):e===t&&(null!==x&&(v=e),!0)}function w(e){if(null===e)return null;do e=null===e?null:e.return;while(e&&5!==e.tag&&27!==e.tag&&3!==e.tag);return e||null}function k(e,t,r){for(var n=0,a=e;a;a=r(a))n++;a=0;for(var o=t;o;o=r(o))a++;for(;0<n-a;)e=r(e),n--;for(;0<a-n;)t=r(t),a--;for(;n--;){if(e===t||null!==t&&e===t.alternate)return e;e=r(e),t=r(t)}return null}var _=Object.assign,j=Symbol.for("react.element"),S=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),E=Symbol.for("react.fragment"),T=Symbol.for("react.strict_mode"),N=Symbol.for("react.profiler"),I=Symbol.for("react.consumer"),z=Symbol.for("react.context"),P=Symbol.for("react.forward_ref"),R=Symbol.for("react.suspense"),L=Symbol.for("react.suspense_list"),O=Symbol.for("react.memo"),M=Symbol.for("react.lazy");Symbol.for("react.scope");var A=Symbol.for("react.activity"),D=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var q=Symbol.for("react.memo_cache_sentinel"),$=Symbol.for("react.view_transition"),F=Symbol.for("react.recoverable"),U=Symbol.iterator;function Z(e){return null===e||"object"!=typeof e?null:"function"==typeof(e=U&&e[U]||e["@@iterator"])?e:null}var V=Symbol.for("react.client.reference"),B=Array.isArray,H=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,W=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,K={pending:!1,data:null,method:null,action:null},G=[],Y=-1;function X(e){return{current:e}}function Q(e){0>Y||(e.current=G[Y],G[Y]=null,Y--)}function J(e,t){G[++Y]=e.current,e.current=t}var ee=X(null),et=X(null),er=X(null),en=X(null);function ea(e,t){switch(J(er,t),J(et,e),J(ee,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?uw(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)e=uk(t=uw(t),e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Q(ee),J(ee,e)}function eo(){Q(ee),Q(et),Q(er)}function ei(e){var t=e.memoizedState;null!==t&&(dq._currentValue=t.memoizedState,J(en,e));var r=uk(t=ee.current,e.type);t!==r&&(J(et,e),J(ee,r))}function es(e){et.current===e&&(Q(ee),Q(et)),en.current===e&&(Q(en),dq._currentValue=K)}function el(e){if(void 0===t0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);t0=t&&t[1]||"",t1=-1<e.stack.indexOf("\n    at")?" (<anonymous>)":-1<e.stack.indexOf("@")?"@unknown:0:0":""}return"\n"+t0+e+t1}var ec=!1;function eu(e,t){if(!e||ec)return"";ec=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var r=function(){throw Error()};if(Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),"object"==typeof Reflect&&Reflect.construct){try{Reflect.construct(r,[])}catch(e){var n=e}Reflect.construct(e,[],r)}else{try{r.call()}catch(e){n=e}r=!1;try{var a=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),r=!0,new e}finally{r&&(void 0!==a?Object.defineProperty(e.prototype,"props",a):delete e.prototype.props)}}}else{try{throw Error()}catch(e){n=e}(r=e())&&"function"==typeof r.catch&&r.catch(function(){})}}catch(e){if(e&&n&&"string"==typeof e.stack)return[e.stack,n.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=n.DetermineComponentFrameRoot(),i=o[0],s=o[1];if(i&&s){var l=i.split("\n"),c=s.split("\n");for(a=n=0;n<l.length&&!l[n].includes("DetermineComponentFrameRoot");)n++;for(;a<c.length&&!c[a].includes("DetermineComponentFrameRoot");)a++;if(n===l.length||a===c.length)for(n=l.length-1,a=c.length-1;1<=n&&0<=a&&l[n]!==c[a];)a--;for(;1<=n&&0<=a;n--,a--)if(l[n]!==c[a]){if(1!==n||1!==a)do if(n--,a--,0>a||l[n]!==c[a]){var u="\n"+l[n].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=n&&0<=a);break}}}finally{ec=!1,Error.prepareStackTrace=r}return(r=e?e.displayName||e.name:"")?el(r):""}function ed(e){try{var t="",r=null;do t+=function(e,t){switch(e.tag){case 26:case 27:case 5:return el(e.type);case 16:return el("Lazy");case 13:return e.child!==t&&null!==t?el("Suspense Fallback"):el("Suspense");case 19:return el("SuspenseList");case 0:case 15:return eu(e.type,!1);case 11:return eu(e.type.render,!1);case 1:return eu(e.type,!0);case 31:return el("Activity");case 30:return el("ViewTransition");default:return""}}(e,r),r=e,e=e.return;while(e);return t}catch(e){return"\nError generating stack: "+e.message+"\n"+e.stack}}var ef=Object.prototype.hasOwnProperty,ep=a.unstable_scheduleCallback,eh=a.unstable_cancelCallback,em=a.unstable_shouldYield,eg=a.unstable_requestPaint,ev=a.unstable_now,ex=a.unstable_getCurrentPriorityLevel,eb=a.unstable_ImmediatePriority,ey=a.unstable_UserBlockingPriority,ew=a.unstable_NormalPriority,ek=a.unstable_LowPriority,e_=a.unstable_IdlePriority,ej=a.log,eS=a.unstable_setDisableYieldValue,eC=null,eE=null;function eT(e){if("function"==typeof ej&&eS(e),eE&&"function"==typeof eE.setStrictMode)try{eE.setStrictMode(eC,e)}catch(e){}}var eN=Math.clz32?Math.clz32:function(e){return 0==(e>>>=0)?32:31-(eI(e)/ez|0)|0},eI=Math.log,ez=Math.LN2,eP=256,eR=262144,eL=4194304;function eO(e){var t=42&e;if(0!==t)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return 3932160&e;case 4194304:case 8388608:case 0x1000000:case 0x2000000:return 0x3c00000&e;case 0x4000000:return 0x4000000;case 0x8000000:return 0x8000000;case 0x10000000:return 0x10000000;case 0x20000000:return 0x20000000;case 0x40000000:return 0;default:return e}}function eM(e,t,r){var n=e.pendingLanes;if(0===n)return 0;var a=0,o=e.suspendedLanes,i=e.pingedLanes;e=e.warmLanes;var s=0x7ffffff&n;return 0!==s?0!=(n=s&~o)?a=eO(n):0!=(i&=s)?a=eO(i):r||0!=(r=s&~e)&&(a=eO(r)):0!=(s=n&~o)?a=eO(s):0!==i?a=eO(i):r||0!=(r=n&~e)&&(a=eO(r)),0===a?0:0!==t&&t!==a&&0==(t&o)&&((o=a&-a)>=(r=t&-t)||32===o&&0!=(4194048&r))?t:a}function eA(e,t){return 0==(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)}function eD(e,t){0!=(8&t)&&(t|=32&t);var r=e.entangledLanes;if(0!==r)for(e=e.entanglements,r&=t;0<r;){var n=31-eN(r),a=1<<n;t|=e[n],r&=~a}return t}function eq(){var e=eL;return 0==(0x3c00000&(eL<<=1))&&(eL=4194304),e}function e$(e){for(var t=[],r=0;31>r;r++)t.push(e);return t}function eF(e,t){e.pendingLanes|=t,0x10000000!==t&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function eU(e,t,r){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-eN(t);e.entangledLanes|=t,e.entanglements[n]=0x40000000|e.entanglements[n]|261930&r}function eZ(e,t){var r=e.entangledLanes|=t;for(e=e.entanglements;r;){var n=31-eN(r),a=1<<n;a&t|e[n]&t&&(e[n]|=t),r&=~a}}function eV(e,t){var r=t&-t;return 0!=((r=0!=(42&r)?1:eB(r))&(e.suspendedLanes|t))?0:r}function eB(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 0x1000000:case 0x2000000:e=128;break;case 0x10000000:e=0x8000000;break;default:e=0}return e}function eH(e){return 2<(e&=-e)?8<e?0!=(0x7ffffff&e)?32:0x10000000:8:2}function eW(){var e=W.p;return 0!==e?e:void 0===(e=window.event)?32:dJ(e.type)}function eK(e,t){var r=W.p;try{return W.p=e,t()}finally{W.p=r}}var eG=Math.random().toString(36).slice(2),eY="__reactFiber$"+eG,eX="__reactProps$"+eG,eQ="__reactContainer$"+eG,eJ="__reactEvents$"+eG,e0="__reactListeners$"+eG,e1="__reactHandles$"+eG,e2="__reactResources$"+eG,e3="__reactMarker$"+eG,e4="__reactLoad$"+eG;function e5(e){delete e[eY],delete e[eX],delete e[e0],delete e[e1]}function e6(e){var t;if(t=e[eY])return t;for(var r=e.parentNode;r;){if(t=r[eQ]||r[eY]){if(r=t.alternate,null!==t.child||null!==r&&null!==r.child)for(e=da(e);null!==e;){if(r=e[eY])return r;e=da(e)}return t}r=(e=r).parentNode}return null}function e7(e){if(e=e[eY]||e[eQ]){var t=e.tag;if(5===t||6===t||13===t||31===t||26===t||27===t||3===t)return e}return null}function e8(e){var t=e.tag;if(5===t||26===t||27===t||6===t)return e.stateNode;throw Error(s(33))}function e9(e){var t=e[e2];return t||(t=e[e2]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function te(e){e[e3]=!0}function tt(e){e[e4]=void 0}var tr=new Set,tn={};function ta(e,t){to(e,t),to(e+"Capture",t)}function to(e,t){for(tn[e]=t,e=0;e<t.length;e++)tr.add(t[e])}var ti=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ts={},tl={},tc=!1;function tu(){var e=tc;return tc=!1,e}function td(e,t,r){if(ef.call(tl,t)||!ef.call(ts,t)&&(ti.test(t)?tl[t]=!0:(ts[t]=!0,!1)))if(null===r)e.removeAttribute(t);else{switch(typeof r){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if("data-"!==n&&"aria-"!==n)return void e.removeAttribute(t)}e.setAttribute(t,r)}}function tf(e,t,r){if(null===r)e.removeAttribute(t);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,r)}}function tp(e,t,r,n){if(null===n)e.removeAttribute(r);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(r);return}e.setAttributeNS(t,r,n)}}function th(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":case"object":return e;default:return""}}function tm(e){var t=e.type;return(e=e.nodeName)&&"input"===e.toLowerCase()&&("checkbox"===t||"radio"===t)}function tg(e){if(!e._valueTracker){var t=tm(e)?"checked":"value";e._valueTracker=function(e,t,r){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&void 0!==n&&"function"==typeof n.get&&"function"==typeof n.set){var a=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(e){r=""+e,o.call(this,e)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(e){r=""+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}(e,t,""+e[t])}}function tv(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var r=t.getValue(),n="";return e&&(n=tm(e)?e.checked?"true":"false":e.value),(e=n)!==r&&(t.setValue(e),!0)}var tx=/[\n"\\]/g;function tb(e){return e.replace(tx,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function ty(e,t,r,n,a,o,i,s){e.name="",null!=i&&"function"!=typeof i&&"symbol"!=typeof i&&"boolean"!=typeof i?e.type=i:e.removeAttribute("type"),null!=t?"number"===i?(0===t&&""===e.value||e.value!=t)&&(e.value=""+th(t)):e.value!==""+th(t)&&(e.value=""+th(t)):"submit"!==i&&"reset"!==i||e.removeAttribute("value"),null!=t?"number"===i&&e.value==t?tk(e,th(e.value)):tk(e,th(t)):null!=r?tk(e,th(r)):null!=n&&e.removeAttribute("value"),null==a&&null!=o&&(e.defaultChecked=!!o),null!=a&&(e.checked=a&&"function"!=typeof a&&"symbol"!=typeof a),null!=s&&"function"!=typeof s&&"symbol"!=typeof s&&"boolean"!=typeof s?e.name=""+th(s):e.removeAttribute("name")}function tw(e,t,r,n,a,o,i,s){if(null!=o&&"function"!=typeof o&&"symbol"!=typeof o&&"boolean"!=typeof o&&(e.type=o),null!=t||null!=r){if(("submit"===o||"reset"===o)&&null==t)return void tg(e);r=null!=r?""+th(r):"",t=null!=t?""+th(t):r,s||t===e.value||(e.value=t),e.defaultValue=t}n="function"!=typeof(n=null!=n?n:a)&&"symbol"!=typeof n&&!!n,e.checked=s?e.checked:!!n,e.defaultChecked=!!n,null!=i&&"function"!=typeof i&&"symbol"!=typeof i&&"boolean"!=typeof i&&(e.name=i),tg(e)}function tk(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function t_(e,t,r,n){if(e=e.options,t){t={};for(var a=0;a<r.length;a++)t["$"+r[a]]=!0;for(r=0;r<e.length;r++)a=t.hasOwnProperty("$"+e[r].value),e[r].selected!==a&&(e[r].selected=a),a&&n&&(e[r].defaultSelected=!0)}else{for(a=0,r=""+th(r),t=null;a<e.length;a++){if(e[a].value===r){e[a].selected=!0,n&&(e[a].defaultSelected=!0);return}null!==t||e[a].disabled||(t=e[a])}null!==t&&(t.selected=!0)}}function tj(e,t,r){if(null!=t&&((t=""+th(t))!==e.value&&(e.value=t),null==r)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=null!=r?""+th(r):""}function tS(e,t,r,n){if(null==t){if(null!=n){if(null!=r)throw Error(s(92));if(B(n)){if(1<n.length)throw Error(s(93));n=n[0]}r=n}null==r&&(r=""),t=r}e.defaultValue=r=th(t),(n=e.textContent)===r&&""!==n&&null!==n&&(e.value=n),tg(e)}function tC(e,t){if(t){var r=e.firstChild;if(r&&r===e.lastChild&&3===r.nodeType){r.nodeValue=t;return}}e.textContent=t}var tE=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function tT(e,t,r){var n=0===t.indexOf("--");null==r||"boolean"==typeof r||""===r?n?e.setProperty(t,""):"float"===t?e.cssFloat="":e[t]="":n?e.setProperty(t,r):"number"!=typeof r||0===r||tE.has(t)?"float"===t?e.cssFloat=r:e[t]=(""+r).trim():e[t]=r+"px"}function tN(e,t,r){if(null!=t&&"object"!=typeof t)throw Error(s(62));if(e=e.style,null!=r){for(var n in r)!r.hasOwnProperty(n)||null!=t&&t.hasOwnProperty(n)||(0===n.indexOf("--")?e.setProperty(n,""):"float"===n?e.cssFloat="":e[n]="",tc=!0);for(var a in t)n=t[a],t.hasOwnProperty(a)&&r[a]!==n&&(tT(e,a,n),tc=!0)}else for(var o in t)t.hasOwnProperty(o)&&tT(e,o,t[o])}function tI(e){if(-1===e.indexOf("-"))return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var tz=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),tP=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function tR(e){return tP.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function tL(){}var tO=null;function tM(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),3===e.nodeType?e.parentNode:e}var tA=null,tD=null;function tq(e){var t=e7(e);if(t&&(e=t.stateNode)){var r=e[eX]||null;switch(e=t.stateNode,t.type){case"input":if(ty(e,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name),t=r.name,"radio"===r.type&&null!=t){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll('input[name="'+tb(""+t)+'"][type="radio"]'),t=0;t<r.length;t++){var n=r[t];if(n!==e&&n.form===e.form){var a=n[eX]||null;if(!a)throw Error(s(90));ty(n,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<r.length;t++)(n=r[t]).form===e.form&&tv(n)}break;case"textarea":tj(e,r.value,r.defaultValue);break;case"select":null!=(t=r.value)&&t_(e,!!r.multiple,t,!1)}}}var t$=!1;function tF(e,t,r){if(t$)return e(t,r);t$=!0;try{return e(t)}finally{if(t$=!1,(null!==tA||null!==tD)&&(cf(),tA&&(t=tA,e=tD,tD=tA=null,tq(t),e)))for(t=0;t<e.length;t++)tq(e[t])}}function tU(e,t){var r=e.stateNode;if(null===r)return null;var n=r[eX]||null;if(null===n)return null;switch(r=n[t],t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(n="button"!==(e=e.type)&&"input"!==e&&"select"!==e&&"textarea"!==e),e=!n;break;default:e=!1}if(e)return null;if(r&&"function"!=typeof r)throw Error(s(231,t,typeof r));return r}var tZ="undefined"!=typeof window&&void 0!==window.document&&void 0!==window.document.createElement,tV=!1;if(tZ)try{var tB={};Object.defineProperty(tB,"passive",{get:function(){tV=!0}}),window.addEventListener("test",tB,tB),window.removeEventListener("test",tB,tB)}catch(e){tV=!1}var tH=null,tW=null,tK=null;function tG(){if(tK)return tK;var e,t,r=tW,n=r.length,a="value"in tH?tH.value:tH.textContent,o=a.length;for(e=0;e<n&&r[e]===a[e];e++);var i=n-e;for(t=1;t<=i&&r[n-t]===a[o-t];t++);return tK=a.slice(e,1<t?1-t:void 0)}function tY(e){var t=e.keyCode;return"charCode"in e?0===(e=e.charCode)&&13===t&&(e=13):e=t,10===e&&(e=13),32<=e||13===e?e:0}function tX(){return!0}function tQ(){return!1}function tJ(e){function t(t,r,n,a,o){for(var i in this._reactName=t,this._targetInst=n,this.type=r,this.nativeEvent=a,this.target=o,this.currentTarget=null,e)e.hasOwnProperty(i)&&(t=e[i],this[i]=t?t(a):a[i]);return this.isDefaultPrevented=(null!=a.defaultPrevented?a.defaultPrevented:!1===a.returnValue)?tX:tQ,this.isPropagationStopped=tQ,this}return _(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():"unknown"!=typeof e.returnValue&&(e.returnValue=!1),this.isDefaultPrevented=tX)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():"unknown"!=typeof e.cancelBubble&&(e.cancelBubble=!0),this.isPropagationStopped=tX)},persist:function(){},isPersistent:tX}),t}var t0,t1,t2,t3,t4,t5={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},t6=tJ(t5),t7=_({},t5,{view:0,detail:0}),t8=tJ(t7),t9=_({},t7,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ru,button:0,buttons:0,relatedTarget:function(e){return void 0===e.relatedTarget?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==t4&&(t4&&"mousemove"===e.type?(t2=e.screenX-t4.screenX,t3=e.screenY-t4.screenY):t3=t2=0,t4=e),t2)},movementY:function(e){return"movementY"in e?e.movementY:t3}}),re=tJ(t9),rt=tJ(_({},t9,{dataTransfer:0})),rr=tJ(_({},t7,{relatedTarget:0})),rn=tJ(_({},t5,{animationName:0,elapsedTime:0,pseudoElement:0})),ra=tJ(_({},t5,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}})),ro=tJ(_({},t5,{data:0})),ri={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},rs={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},rl={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function rc(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):!!(e=rl[e])&&!!t[e]}function ru(){return rc}var rd=tJ(_({},t7,{key:function(e){if(e.key){var t=ri[e.key]||e.key;if("Unidentified"!==t)return t}return"keypress"===e.type?13===(e=tY(e))?"Enter":String.fromCharCode(e):"keydown"===e.type||"keyup"===e.type?rs[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ru,charCode:function(e){return"keypress"===e.type?tY(e):0},keyCode:function(e){return"keydown"===e.type||"keyup"===e.type?e.keyCode:0},which:function(e){return"keypress"===e.type?tY(e):"keydown"===e.type||"keyup"===e.type?e.keyCode:0}})),rf=tJ(_({},t9,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),rp=tJ(_({},t5,{submitter:0})),rh=tJ(_({},t7,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ru})),rm=tJ(_({},t5,{propertyName:0,elapsedTime:0,pseudoElement:0})),rg=tJ(_({},t9,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),rv=tJ(_({},t5,{newState:0,oldState:0,source:0})),rx=[9,13,27,32],rb=tZ&&"CompositionEvent"in window,ry=null;tZ&&"documentMode"in document&&(ry=document.documentMode);var rw=tZ&&"TextEvent"in window&&!ry,rk=tZ&&(!rb||ry&&8<ry&&11>=ry),r_=!1;function rj(e,t){switch(e){case"keyup":return -1!==rx.indexOf(t.keyCode);case"keydown":return 229!==t.keyCode;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function rS(e){return"object"==typeof(e=e.detail)&&"data"in e?e.data:null}var rC=!1,rE={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function rT(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return"input"===t?!!rE[e.type]:"textarea"===t}function rN(e,t,r,n){tA?tD?tD.push(n):tD=[n]:tA=n,0<(t=ui(t,"onChange")).length&&(r=new t6("onChange","change",null,r,n),e.push({event:r,listeners:t}))}var rI=null,rz=null;function rP(e){c8(e,0)}function rR(e){if(tv(e8(e)))return e}function rL(e,t){if("change"===e)return t}var rO=!1;if(tZ){if(tZ){var rM="oninput"in document;if(!rM){var rA=document.createElement("div");rA.setAttribute("oninput","return;"),rM="function"==typeof rA.oninput}n=rM}else n=!1;rO=n&&(!document.documentMode||9<document.documentMode)}function rD(){rI&&(rI.detachEvent("onpropertychange",rq),rz=rI=null)}function rq(e){if("value"===e.propertyName&&rR(rz)){var t=[];rN(t,rz,e,tM(e)),tF(rP,t)}}function r$(e,t,r){"focusin"===e?(rD(),rI=t,rz=r,rI.attachEvent("onpropertychange",rq)):"focusout"===e&&rD()}function rF(e){if("selectionchange"===e||"keyup"===e||"keydown"===e)return rR(rz)}function rU(e,t){if("click"===e)return rR(t)}function rZ(e,t){if("input"===e||"change"===e)return rR(t)}var rV="function"==typeof Object.is?Object.is:function(e,t){return e===t&&(0!==e||1/e==1/t)||e!=e&&t!=t};function rB(e,t){if(rV(e,t))return!0;if("object"!=typeof e||null===e||"object"!=typeof t||null===t)return!1;var r=Object.keys(e),n=Object.keys(t);if(r.length!==n.length)return!1;for(n=0;n<r.length;n++){var a=r[n];if(!ef.call(t,a)||!rV(e[a],t[a]))return!1}return!0}function rH(e){if(void 0===(e=e||("undefined"!=typeof document?document:void 0)))return null;try{return e.activeElement||e.body}catch(t){return e.body}}function rW(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function rK(e,t){var r,n=rW(e);for(e=0;n;){if(3===n.nodeType){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=rW(n)}}function rG(e){e=null!=e&&null!=e.ownerDocument&&null!=e.ownerDocument.defaultView?e.ownerDocument.defaultView:window;for(var t=rH(e.document);t instanceof e.HTMLIFrameElement;){try{var r="string"==typeof t.contentWindow.location.href}catch(e){r=!1}if(r)e=t.contentWindow;else break;t=rH(e.document)}return t}function rY(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&("input"===t&&("text"===e.type||"search"===e.type||"tel"===e.type||"url"===e.type||"password"===e.type)||"textarea"===t||"true"===e.contentEditable)}var rX=tZ&&"documentMode"in document&&11>=document.documentMode,rQ=null,rJ=null,r0=null,r1=!1;function r2(e,t,r){var n=r.window===r?r.document:9===r.nodeType?r:r.ownerDocument;r1||null==rQ||rQ!==rH(n)||(n="selectionStart"in(n=rQ)&&rY(n)?{start:n.selectionStart,end:n.selectionEnd}:{anchorNode:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection()).anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset},r0&&rB(r0,n)||(r0=n,0<(n=ui(rJ,"onSelect")).length&&(t=new t6("onSelect","select",null,t,r),e.push({event:t,listeners:n}),t.target=rQ)))}function r3(e,t){var r={};return r[e.toLowerCase()]=t.toLowerCase(),r["Webkit"+e]="webkit"+t,r["Moz"+e]="moz"+t,r}var r4={animationcancel:r3("Animation","AnimationCancel"),animationend:r3("Animation","AnimationEnd"),animationiteration:r3("Animation","AnimationIteration"),animationstart:r3("Animation","AnimationStart"),transitionrun:r3("Transition","TransitionRun"),transitionstart:r3("Transition","TransitionStart"),transitioncancel:r3("Transition","TransitionCancel"),transitionend:r3("Transition","TransitionEnd")},r5={},r6={};function r7(e){if(r5[e])return r5[e];if(!r4[e])return e;var t,r=r4[e];for(t in r)if(r.hasOwnProperty(t)&&t in r6)return r5[e]=r[t];return e}tZ&&(r6=document.createElement("div").style,"AnimationEvent"in window||(delete r4.animationcancel.animation,delete r4.animationend.animation,delete r4.animationiteration.animation,delete r4.animationstart.animation),"TransitionEvent"in window||delete r4.transitionend.transition);var r8=r7("animationcancel"),r9=r7("animationend"),ne=r7("animationiteration"),nt=r7("animationstart"),nr=r7("transitionrun"),nn=r7("transitionstart"),na=r7("transitioncancel"),no=r7("transitionend"),ni=new Map,ns="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function nl(e,t){ni.set(e,t),ta(t,[e])}ns.push("scrollEnd");var nc=0;function nu(e,t){return null!=e.name&&"auto"!==e.name?e.name:null!==t.autoName?t.autoName:t.autoName=e="_"+(e=l4.identifierPrefix)+"t_"+(nc++).toString(32)+"_"}function nd(e){if(null==e||"string"==typeof e)return e;var t=null,r=cr;if(null!==r)for(var n=0;n<r.length;n++){var a=e[r[n]];if(null!=a){if("none"===a)return"none";t=null==t?a:t+" "+a}}return null==t?e.default:t}function nf(e,t){return e=nd(e),null==(t=nd(t))?"auto"===e?null:e:"auto"===t?null:t}var np="function"==typeof reportError?reportError:function(e){if("object"==typeof window&&"function"==typeof window.ErrorEvent){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:"object"==typeof e&&null!==e&&"string"==typeof e.message?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if("object"==typeof process&&"function"==typeof process.emit)return void process.emit("uncaughtException",e);console.error(e)},nh=[],nm=0,ng=0;function nv(){for(var e=nm,t=ng=nm=0;t<e;){var r=nh[t];nh[t++]=null;var n=nh[t];nh[t++]=null;var a=nh[t];nh[t++]=null;var o=nh[t];if(nh[t++]=null,null!==n&&null!==a){var i=n.pending;null===i?a.next=a:(a.next=i.next,i.next=a),n.pending=a}0!==o&&nw(r,a,o)}}function nx(e,t,r,n){nh[nm++]=e,nh[nm++]=t,nh[nm++]=r,nh[nm++]=n,ng|=n,e.lanes|=n,null!==(e=e.alternate)&&(e.lanes|=n)}function nb(e,t,r,n){return nx(e,t,r,n),nk(e)}function ny(e,t){return nx(e,null,null,t),nk(e)}function nw(e,t,r){e.lanes|=r;var n=e.alternate;null!==n&&(n.lanes|=r);for(var a=!1,o=e.return;null!==o;)o.childLanes|=r,null!==(n=o.alternate)&&(n.childLanes|=r),22===o.tag&&(null===(e=o.stateNode)||1&e._visibility||(a=!0)),e=o,o=o.return;return 3===e.tag?(o=e.stateNode,a&&null!==t&&(a=31-eN(r),null===(n=(e=o.hiddenUpdates)[a])?e[a]=[t]:n.push(t),t.lane=0x20000000|r),o):null}function nk(e){if(50<cn)throw cn=0,ca=null,Error(s(185));for(var t=e.return;null!==t;)t=(e=t).return;return 3===e.tag?e.stateNode:null}var n_={};function nj(e,t,r,n){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function nS(e,t,r,n){return new nj(e,t,r,n)}function nC(e){return!(!(e=e.prototype)||!e.isReactComponent)}function nE(e,t){var r=e.alternate;return null===r?((r=nS(e.tag,t,e.key,e.mode)).elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=t,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=0x47f00000&e.flags,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,t=e.dependencies,r.dependencies=null===t?null:{lanes:t.lanes,firstContext:t.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r.refCleanup=e.refCleanup,r}function nT(e,t){e.flags&=0x47f00002;var r=e.alternate;return null===r?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=r.childLanes,e.lanes=r.lanes,e.child=r.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=r.memoizedProps,e.memoizedState=r.memoizedState,e.updateQueue=r.updateQueue,e.type=r.type,e.dependencies=null===(t=r.dependencies)?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function nN(e,t,r,n,a,o){var i=0;if("function"==typeof(n=e))nC(n)&&(i=1);else if("string"==typeof n)i=!function(e,t,r){if(1===r||null!=t.itemProp)return!1;switch(e){case"meta":case"title":return!0;case"style":if("string"!=typeof t.precedence||"string"!=typeof t.href||""===t.href)break;return!0;case"link":if("string"!=typeof t.rel||"string"!=typeof t.href||""===t.href||t.onLoad||t.onError)break;if("stylesheet"===t.rel)return e=t.disabled,"string"==typeof t.precedence&&null==e;return!0;case"script":if(t.async&&"function"!=typeof t.async&&"symbol"!=typeof t.async&&!t.onLoad&&!t.onError&&t.src&&"string"==typeof t.src)return!0}return!1}(e,r,ee.current)?"html"===e||"head"===e||"body"===e?27:5:26;else e:switch(n){case A:return(e=nS(31,r,t,a)).elementType=A,e.lanes=o,e;case E:return nI(r.children,a,o,t);case T:i=8,a|=24;break;case N:return(e=nS(12,r,t,2|a)).elementType=N,e.lanes=o,e;case R:return(e=nS(13,r,t,a)).elementType=R,e.lanes=o,e;case L:return(e=nS(19,r,t,a)).elementType=L,e.lanes=o,e;case D:case $:return(e=nS(30,r,t,e=32|a)).elementType=$,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if("object"==typeof n&&null!==n)switch(n.$$typeof){case z:i=10;break e;case I:i=9;break e;case P:i=11;break e;case O:i=14;break e;case M:i=16,n=null;break e}i=29,r=Error(s(130,null===e?"null":typeof e,"")),n=null}return(t=nS(i,r,t,a)).elementType=e,t.type=n,t.lanes=o,t}function nI(e,t,r,n){return(e=nS(7,e,n,t)).lanes=r,e}function nz(e,t,r){return(e=nS(6,e,null,t)).lanes=r,e}function nP(e){var t=nS(18,null,null,0);return t.stateNode=e,t}function nR(e,t,r){return(t=nS(4,null!==e.children?e.children:[],e.key,t)).lanes=r,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var nL=new WeakMap;function nO(e,t){if("object"==typeof e&&null!==e){var r=nL.get(e);return void 0!==r?r:(t={value:e,source:t,stack:ed(t)},nL.set(e,t),t)}return{value:e,source:t,stack:ed(t)}}var nM=[],nA=0,nD=null,nq=0,n$=[],nF=0,nU=null,nZ=1,nV="";function nB(e,t){nM[nA++]=nq,nM[nA++]=nD,nD=e,nq=t}function nH(e,t,r){n$[nF++]=nZ,n$[nF++]=nV,n$[nF++]=nU,nU=e;var n=nZ;e=nV;var a=32-eN(n)-1;n&=~(1<<a),r+=1;var o=32-eN(t)+a;if(30<o){var i=a-a%5;o=(n&(1<<i)-1).toString(32).padStart(i/5,"0"),n>>=i,a-=i,nZ=1<<32-eN(t)+a|r<<a|n,nV=o+e}else nZ=1<<o|r<<a|n,nV=e}function nW(e){null!==e.return&&(nB(e,1),nH(e,1,0))}function nK(e){for(;e===nD;)nD=nM[--nA],nM[nA]=null,nq=nM[--nA],nM[nA]=null;for(;e===nU;)nU=n$[--nF],n$[nF]=null,nV=n$[--nF],n$[nF]=null,nZ=n$[--nF],n$[nF]=null}function nG(e,t){n$[nF++]=nZ,n$[nF++]=nV,n$[nF++]=nU,nZ=t.id,nV=t.overflow,nU=e}var nY=null,nX=null,nQ=!1,nJ=null,n0=!1,n1=Error(s(519));function n2(e){var t=Error(s(418,1<arguments.length&&void 0!==arguments[1]&&arguments[1]?"text":"HTML",""));throw n8(nO(t,e)),n1}function n3(e){var t=e.stateNode,r=e.type,n=e.memoizedProps;switch(t[eY]=e,t[eX]=n,r){case"dialog":c9("cancel",t),c9("close",t);break;case"iframe":case"object":case"embed":c9("load",t);break;case"video":case"audio":for(r=0;r<c6.length;r++)c9(c6[r],t);break;case"source":c9("error",t);break;case"img":case"image":case"link":c9("error",t),c9("load",t);break;case"details":c9("toggle",t);break;case"input":c9("invalid",t),tw(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":c9("invalid",t);break;case"textarea":c9("invalid",t),tS(t,n.value,n.defaultValue,n.children)}"string"!=typeof(r=n.children)&&"number"!=typeof r&&"bigint"!=typeof r||t.textContent===""+r||!0===n.suppressHydrationWarning||uf(t.textContent,r)?(null!=n.popover&&(c9("beforetoggle",t),c9("toggle",t)),null!=n.onScroll&&c9("scroll",t),null!=n.onScrollEnd&&c9("scrollend",t),null!=n.onClick&&(t.onclick=tL),t=!0):t=!1,t||n2(e,!0)}function n4(e){for(nY=e.return;nY;)switch(nY.tag){case 5:case 31:case 13:n0=!1;return;case 27:case 3:n0=!0;return;default:nY=nY.return}}function n5(e){if(e!==nY)return!1;if(!nQ)return n4(e),nQ=!0,!1;var t,r=e.tag;if((t=3!==r&&27!==r)&&((t=5===r)&&(t="form"===(t=e.type)||"button"===t||uj(e.type,e.memoizedProps)),t=!t),t&&nX&&n2(e),n4(e),13===r){if(!(e=null!==(e=e.memoizedState)?e.dehydrated:null))throw Error(s(317));nX=dn(e)}else if(31===r){if(!(e=null!==(e=e.memoizedState)?e.dehydrated:null))throw Error(s(317));nX=dn(e)}else 27===r?(r=nX,uP(e.type)?(e=dr,dr=null,nX=e):nX=r):nX=nY?dt(e.stateNode.nextSibling):null;return!0}function n6(){nX=nY=null,nQ=!1}function n7(){var e=nJ;return null!==e&&(null===lY?lY=e:lY.push.apply(lY,e),nJ=null),e}function n8(e){null===nJ?nJ=[e]:nJ.push(e)}var n9=X(null),ae=null,at=null;function ar(e,t,r){J(n9,t._currentValue),t._currentValue=r}function an(e){e._currentValue=n9.current,Q(n9)}function aa(e,t,r){for(;null!==e;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,null!==n&&(n.childLanes|=t)):null!==n&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===r)break;e=e.return}}function ao(e,t,r,n){var a=e.child;for(null!==a&&(a.return=e);null!==a;){var o=a.dependencies;if(null!==o){var i=a.child;o=o.firstContext;e:for(;null!==o;){var l=o;o=a;for(var c=0;c<t.length;c++)if(l.context===t[c]){o.lanes|=r,null!==(l=o.alternate)&&(l.lanes|=r),aa(o.return,r,e),n||(i=null);break e}o=l.next}}else if(18===a.tag){if(null===(i=a.return))throw Error(s(341));i.lanes|=r,null!==(o=i.alternate)&&(o.lanes|=r),aa(i,r,e),i=null}else 13===a.tag&&null!==a.memoizedState&&null===a.memoizedState.dehydrated?(a.lanes|=r,null!==(i=a.alternate)&&(i.lanes|=r),aa(a.return,r,e),i=null!==(i=a.child)?i.sibling:null):i=a.child;if(null!==i)i.return=a;else for(i=a;null!==i;){if(i===e){i=null;break}if(null!==(a=i.sibling)){a.return=i.return,i=a;break}i=i.return}a=i}}function ai(e,t,r,n){e=null;for(var a=t,o=!1;null!==a;){if(!o){if(0!=(524288&a.flags))o=!0;else if(0!=(262144&a.flags))break}if(10===a.tag){var i=a.alternate;if(null===i)throw Error(s(387));if(null!==(i=i.memoizedProps)){var l=a.type;rV(a.pendingProps.value,i.value)||(null!==e?e.push(l):e=[l])}}else if(a===en.current){if(null===(i=a.alternate))throw Error(s(387));i.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(null!==e?e.push(dq):e=[dq])}a=a.return}return null!==e&&ao(t,e,r,n),t.flags|=262144,null!==e}function as(e){for(e=e.firstContext;null!==e;){if(!rV(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function al(e){ae=e,at=null,null!==(e=e.dependencies)&&(e.firstContext=null)}function ac(e){return ad(ae,e)}function au(e,t){return null===ae&&al(e),ad(e,t)}function ad(e,t){var r=t._currentValue;if(t={context:t,memoizedValue:r,next:null},null===at){if(null===e)throw Error(s(308));at=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else at=at.next=t;return r}var af="undefined"!=typeof AbortController?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,r){e.push(r)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},ap=a.unstable_scheduleCallback,ah=a.unstable_NormalPriority,am={$$typeof:z,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ag(){return{controller:new af,data:new Map,refCount:0}}function av(e){e.refCount--,0===e.refCount&&ap(ah,function(){e.controller.abort()})}function ax(e,t){if(0!=(4194048&e.pendingLanes)){var r=e.transitionTypes;for(null===r&&(r=e.transitionTypes=[]),e=0;e<t.length;e++){var n=t[e];-1===r.indexOf(n)&&r.push(n)}}}var ab=null,ay=null,aw=0,ak=0,a_=null;function aj(){if(0==--aw&&(ab=null,null!==ay)){null!==a_&&(a_.status="fulfilled");var e=ay;ay=null,ak=0,a_=null;for(var t=0;t<e.length;t++)(0,e[t])()}}var aS=H.S;H.S=function(e,t){if(lJ=ev(),"object"==typeof t&&null!==t&&"function"==typeof t.then&&function(e,t){if(null===ay){var r=ay=[];aw=0,ak=c2(),a_={status:"pending",value:void 0,then:function(e){r.push(e)}}}aw++,t.then(aj,aj)}(0,t),null!==ab)for(var r=cZ;null!==r;)ax(r,ab),r=r.next;if(null!==(r=e.types)){for(var n=cZ;null!==n;)ax(n,r),n=n.next;if(0!==ak){null===(n=ab)&&(n=ab=[]);for(var a=0;a<r.length;a++){var o=r[a];-1===n.indexOf(o)&&n.push(o)}}}null!==aS&&aS(e,t)};var aC=X(null);function aE(){var e=aC.current;return null!==e?e:lL.pooledCache}function aT(e,t){null===t?J(aC,aC.current):J(aC,t.pool)}function aN(){var e=aE();return null===e?null:{parent:am._currentValue,pool:e}}var aI=Error(s(460)),az=Error(s(474)),aP=Error(s(542)),aR={then:function(){}};function aL(e){return"fulfilled"===(e=e.status)||"rejected"===e}function aO(e,t,r){switch(void 0===(r=e[r])?e.push(t):r!==t&&(t.then(tL,tL),t=r),t.status){case"fulfilled":return t.value;case"rejected":if(aq(e=t.reason),void 0===e&&!("reason"in t))throw Error(s(600));throw e;default:if("string"==typeof t.status)t.then(tL,tL);else{if(null!==(e=lL)&&100<e.shellSuspendCounter)throw Error(s(482));(e=t).status="pending",e.then(function(e){if("pending"===t.status){var r=t;r.status="fulfilled",r.value=e}},function(e){if("pending"===t.status){var r=t;r.status="rejected",r.reason=e}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw aq(e=t.reason),e}throw aA=t,aI}}function aM(e){try{return(0,e._init)(e._payload)}catch(e){if(null!==e&&"object"==typeof e&&"function"==typeof e.then)throw aA=e,aI;throw e}}var aA=null;function aD(){if(null===aA)throw Error(s(459));var e=aA;return aA=null,e}function aq(e){if(e===aI||e===aP)throw Error(s(483))}var a$=null,aF=0;function aU(e){var t=aF;return aF+=1,null===a$&&(a$=[]),aO(a$,e,t)}function aZ(e,t){e.ref=void 0!==(t=t.props.ref)?t:null}function aV(e,t){if(t.$$typeof===j)throw Error(s(525));throw Error(s(31,"[object Object]"===(e=Object.prototype.toString.call(t))?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function aB(e){function t(t,r){if(e){var n=t.deletions;null===n?(t.deletions=[r],t.flags|=16):n.push(r)}}function r(r,n){if(!e)return null;for(;null!==n;)t(r,n),n=n.sibling;return null}function n(e){for(var t=new Map;null!==e;)null===e.key?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return(e=nE(e,t)).index=0,e.sibling=null,e}function o(t,r,n){return(t.index=n,e)?null!==(n=t.alternate)?(n=n.index)<r?(t.flags|=2,r):n:(t.flags|=0x8000002,r):(t.flags|=1048576,r)}function i(t){return e&&null===t.alternate&&(t.flags|=0x8000002),t}function l(e,t,r,n){return null===t||6!==t.tag?(t=nz(r,e.mode,n)).return=e:(t=a(t,r)).return=e,t}function c(e,t,r,n){var o=r.type;return o===E?(aZ(e=d(e,t,r.props.children,n,r.key),r),e):(null!==t&&(t.elementType===o||"object"==typeof o&&null!==o&&o.$$typeof===M&&aM(o)===t.type)?aZ(t=a(t,r.props),r):aZ(t=nN(r.type,r.key,r.props,null,e.mode,n),r),t.return=e,t)}function u(e,t,r,n){return null===t||4!==t.tag||t.stateNode.containerInfo!==r.containerInfo||t.stateNode.implementation!==r.implementation?(t=nR(r,e.mode,n)).return=e:(t=a(t,r.children||[])).return=e,t}function d(e,t,r,n,o){return null===t||7!==t.tag?(t=nI(r,e.mode,n,o)).return=e:(t=a(t,r)).return=e,t}function f(e,t,r){if("string"==typeof t&&""!==t||"number"==typeof t||"bigint"==typeof t)return(t=nz(""+t,e.mode,r)).return=e,t;if("object"==typeof t&&null!==t){switch(t.$$typeof){case S:return aZ(r=nN(t.type,t.key,t.props,null,e.mode,r),t),r.return=e,r;case C:return(t=nR(t,e.mode,r)).return=e,t;case M:return f(e,t=aM(t),r)}if(B(t)||Z(t))return(t=nI(t,e.mode,r,null)).return=e,t;if("function"==typeof t.then)return f(e,aU(t),r);if(t.$$typeof===z)return f(e,au(e,t),r);aV(e,t)}return null}function p(e,t,r,n){var a=null!==t?t.key:null;if("string"==typeof r&&""!==r||"number"==typeof r||"bigint"==typeof r)return null!==a?null:l(e,t,""+r,n);if("object"==typeof r&&null!==r){switch(r.$$typeof){case S:return r.key===a?c(e,t,r,n):null;case C:return r.key===a?u(e,t,r,n):null;case M:return p(e,t,r=aM(r),n)}if(B(r)||Z(r))return null!==a?null:d(e,t,r,n,null);if("function"==typeof r.then)return p(e,t,aU(r),n);if(r.$$typeof===z)return p(e,t,au(e,r),n);aV(e,r)}return null}function h(e,t,r,n,a){if("string"==typeof n&&""!==n||"number"==typeof n||"bigint"==typeof n)return l(t,e=e.get(r)||null,""+n,a);if("object"==typeof n&&null!==n){switch(n.$$typeof){case S:return c(t,e=e.get(null===n.key?r:n.key)||null,n,a);case C:return u(t,e=e.get(null===n.key?r:n.key)||null,n,a);case M:return h(e,t,r,n=aM(n),a)}if(B(n)||Z(n))return d(t,e=e.get(r)||null,n,a,null);if("function"==typeof n.then)return h(e,t,r,aU(n),a);if(n.$$typeof===z)return h(e,t,r,au(t,n),a);aV(t,n)}return null}return function(l,c,u,d){try{aF=0;var m=function l(c,u,d,m){if("object"==typeof d&&null!==d&&d.type===E&&null===d.key&&void 0===d.props.ref&&(d=d.props.children),"object"==typeof d&&null!==d){switch(d.$$typeof){case S:e:{for(var g=d.key;null!==u;){if(u.key===g){if((g=d.type)===E){if(7===u.tag){r(c,u.sibling),aZ(m=a(u,d.props.children),d),m.return=c,c=m;break e}}else if(u.elementType===g||"object"==typeof g&&null!==g&&g.$$typeof===M&&aM(g)===u.type){r(c,u.sibling),aZ(m=a(u,d.props),d),m.return=c,c=m;break e}r(c,u);break}t(c,u),u=u.sibling}d.type===E?aZ(m=nI(d.props.children,c.mode,m,d.key),d):aZ(m=nN(d.type,d.key,d.props,null,c.mode,m),d),m.return=c,c=m}return i(c);case C:e:{for(g=d.key;null!==u;){if(u.key===g)if(4===u.tag&&u.stateNode.containerInfo===d.containerInfo&&u.stateNode.implementation===d.implementation){r(c,u.sibling),(m=a(u,d.children||[])).return=c,c=m;break e}else{r(c,u);break}t(c,u),u=u.sibling}(m=nR(d,c.mode,m)).return=c,c=m}return i(c);case M:return l(c,u,d=aM(d),m)}if(B(d))return function(a,i,s,l){for(var c=null,u=null,d=i,m=i=0,g=null;null!==d&&m<s.length;m++){d.index>m?(g=d,d=null):g=d.sibling;var v=p(a,d,s[m],l);if(null===v){null===d&&(d=g);break}e&&d&&null===v.alternate&&t(a,d),i=o(v,i,m),null===u?c=v:u.sibling=v,u=v,d=g}if(m===s.length)return r(a,d),nQ&&nB(a,m),c;if(null===d){for(;m<s.length;m++)null!==(d=f(a,s[m],l))&&(i=o(d,i,m),null===u?c=d:u.sibling=d,u=d);return nQ&&nB(a,m),c}for(d=n(d);m<s.length;m++)null!==(g=h(d,a,m,s[m],l))&&(e&&null!==(v=g.alternate)&&d.delete(null===v.key?m:v.key),i=o(g,i,m),null===u?c=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(a,e)}),nQ&&nB(a,m),c}(c,u,d,m);if(Z(d)){if("function"!=typeof(g=Z(d)))throw Error(s(150));return function(a,i,l,c){if(null==l)throw Error(s(151));for(var u=null,d=null,m=i,g=i=0,v=null,x=l.next();null!==m&&!x.done;g++,x=l.next()){m.index>g?(v=m,m=null):v=m.sibling;var b=p(a,m,x.value,c);if(null===b){null===m&&(m=v);break}e&&m&&null===b.alternate&&t(a,m),i=o(b,i,g),null===d?u=b:d.sibling=b,d=b,m=v}if(x.done)return r(a,m),nQ&&nB(a,g),u;if(null===m){for(;!x.done;g++,x=l.next())null!==(x=f(a,x.value,c))&&(i=o(x,i,g),null===d?u=x:d.sibling=x,d=x);return nQ&&nB(a,g),u}for(m=n(m);!x.done;g++,x=l.next())null!==(x=h(m,a,g,x.value,c))&&(e&&null!==(v=x.alternate)&&m.delete(null===v.key?g:v.key),i=o(x,i,g),null===d?u=x:d.sibling=x,d=x);return e&&m.forEach(function(e){return t(a,e)}),nQ&&nB(a,g),u}(c,u,d=g.call(d),m)}if("function"==typeof d.then)return l(c,u,aU(d),m);if(d.$$typeof===z)return l(c,u,au(c,d),m);aV(c,d)}return"string"==typeof d&&""!==d||"number"==typeof d||"bigint"==typeof d?(d=""+d,null!==u&&6===u.tag?(r(c,u.sibling),(m=a(u,d)).return=c):(r(c,u),(m=nz(d,c.mode,m)).return=c),i(c=m)):r(c,u)}(l,c,u,d);return a$=null,m}catch(e){if(e===aI||e===aP)throw e;var g=nS(29,e,null,l.mode);return g.lanes=d,g.return=l,g}finally{}}}var aH=aB(!0),aW=aB(!1),aK=!1;function aG(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function aY(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function aX(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function aQ(e,t,r){var n=e.updateQueue;if(null===n)return null;if(n=n.shared,0!=(2&lR)){var a=n.pending;return null===a?t.next=t:(t.next=a.next,a.next=t),n.pending=t,t=nk(e),nw(e,null,r),t}return nx(e,n,t,r),nk(e)}function aJ(e,t,r){if(null!==(t=t.updateQueue)&&(t=t.shared,0!=(4194048&r))){var n=t.lanes;n&=e.pendingLanes,r|=n,t.lanes=r,eZ(e,r)}}function a0(e,t){var r=e.updateQueue,n=e.alternate;if(null!==n&&r===(n=n.updateQueue)){var a=null,o=null;if(null!==(r=r.firstBaseUpdate)){do{var i={lane:r.lane,tag:r.tag,payload:r.payload,callback:null,next:null};null===o?a=o=i:o=o.next=i,r=r.next}while(null!==r);null===o?a=o=t:o=o.next=t}else a=o=t;r={baseState:n.baseState,firstBaseUpdate:a,lastBaseUpdate:o,shared:n.shared,callbacks:n.callbacks},e.updateQueue=r;return}null===(e=r.lastBaseUpdate)?r.firstBaseUpdate=t:e.next=t,r.lastBaseUpdate=t}var a1=!1;function a2(){if(a1){var e=a_;if(null!==e)throw e}}function a3(e,t,r,n){a1=!1;var a=e.updateQueue;aK=!1;var o=a.firstBaseUpdate,i=a.lastBaseUpdate,s=a.shared.pending;if(null!==s){a.shared.pending=null;var l=s,c=l.next;l.next=null,null===i?o=c:i.next=c,i=l;var u=e.alternate;null!==u&&(s=(u=u.updateQueue).lastBaseUpdate)!==i&&(null===s?u.firstBaseUpdate=c:s.next=c,u.lastBaseUpdate=l)}if(null!==o){var d=a.baseState;for(i=0,u=c=l=null,s=o;;){var f=-0x20000001&s.lane,p=f!==s.lane;if(p?(lM&f)===f:(n&f)===f){0!==f&&f===ak&&(a1=!0),null!==u&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var h=e,m=s;switch(f=t,m.tag){case 1:if("function"==typeof(h=m.payload)){d=h.call(r,d,f);break e}d=h;break e;case 3:h.flags=-65537&h.flags|128;case 0:if(null==(f="function"==typeof(h=m.payload)?h.call(r,d,f):h))break e;d=_({},d,f);break e;case 2:aK=!0}}null!==(f=s.callback)&&(e.flags|=64,p&&(e.flags|=8192),null===(p=a.callbacks)?a.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},null===u?(c=u=p,l=d):u=u.next=p,i|=f;if(null===(s=s.next))if(null===(s=a.shared.pending))break;else s=(p=s).next,p.next=null,a.lastBaseUpdate=p,a.shared.pending=null}null===u&&(l=d),a.baseState=l,a.firstBaseUpdate=c,a.lastBaseUpdate=u,null===o&&(a.shared.lanes=0),lV|=i,e.lanes=i,e.memoizedState=d}}function a4(e,t){if("function"!=typeof e)throw Error(s(191,e));e.call(t)}function a5(e,t){var r=e.callbacks;if(null!==r)for(e.callbacks=null,e=0;e<r.length;e++)a4(r[e],t)}var a6=X(null),a7=X(0);function a8(e,t){J(a7,e=lU),J(a6,t),lU=e|t.baseLanes}function a9(){J(a7,lU),J(a6,a6.current)}function oe(){lU=a7.current,Q(a6),Q(a7)}var ot=X(null),or=null;function on(e){var t=e.alternate;J(ol,1&ol.current),J(ot,e),null===or&&(null===t||null!==a6.current?or=e:null!==t.memoizedState&&(or=e))}function oa(e){J(ol,ol.current),J(ot,e),null===or&&(or=e)}function oo(e){22===e.tag?(J(ol,ol.current),J(ot,e),null===or&&(or=e)):oi()}function oi(){J(ol,ol.current),J(ot,ot.current)}function os(e){Q(ot),or===e&&(or=null),Q(ol)}var ol=X(0);function oc(e,t){J(ot,ot.current),J(ol,t)}function ou(e){Q(ol),Q(ot),or===e&&(or=null)}function od(e){for(var t=e;null!==t;){if(13===t.tag){var r=t.memoizedState;if(null!==r&&(null===(r=r.dehydrated)||u9(r)||de(r)))return t}else if(19===t.tag&&"independent"!==t.memoizedProps.revealOrder){if(0!=(128&t.flags))return t}else if(null!==t.child){t.child.return=t,t=t.child;continue}if(t===e)break;for(;null===t.sibling;){if(null===t.return||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var of=0,op=null,oh=null,om=null,og=!1,ov=!1,ox=!1,ob=0,oy=0,ow=null,ok=0;function o_(){throw Error(s(321))}function oj(e,t){if(null===t)return!1;for(var r=0;r<t.length&&r<e.length;r++)if(!rV(e[r],t[r]))return!1;return!0}function oS(e,t,r,n,a,o){return of=o,op=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,H.H=null===e||null===e.memoizedState?iR:iL,ox=!1,o=r(n,a),ox=!1,ov&&(o=oE(t,r,n,a)),oC(e),o}function oC(e){H.H=iP;var t=null!==oh&&null!==oh.next;if(of=0,om=oh=op=null,og=!1,oy=0,ow=null,t)throw Error(s(300));null===e||iY||null!==(e=e.dependencies)&&as(e)&&(iY=!0)}function oE(e,t,r,n){op=e;var a=0;do{if(ov&&(ow=null),oy=0,ov=!1,25<=a)throw Error(s(301));if(a+=1,om=oh=null,null!=e.updateQueue){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,null!=o.memoCache&&(o.memoCache.index=0)}H.H=iO,o=t(r,n)}while(ov);return o}function oT(){var e=H.H,t=e.useState()[0];return t="function"==typeof t.then?oO(t):t,e=e.useState()[0],(null!==oh?oh.memoizedState:null)!==e&&(op.flags|=1024),t}function oN(){var e=0!==ob;return ob=0,e}function oI(e,t,r){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~r}function oz(e){if(og){for(e=e.memoizedState;null!==e;){var t=e.queue;null!==t&&(t.pending=null),e=e.next}og=!1}of=0,om=oh=op=null,ov=!1,oy=ob=0,ow=null}function oP(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return null===om?op.memoizedState=om=e:om=om.next=e,om}function oR(){if(null===oh){var e=op.alternate;e=null!==e?e.memoizedState:null}else e=oh.next;var t=null===om?op.memoizedState:om.next;if(null!==t)om=t,oh=e;else{if(null===e){if(null===op.alternate)throw Error(s(467));throw Error(s(310))}e={memoizedState:(oh=e).memoizedState,baseState:oh.baseState,baseQueue:oh.baseQueue,queue:oh.queue,next:null},null===om?op.memoizedState=om=e:om=om.next=e}return om}function oL(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function oO(e){var t=oy;return oy+=1,null===ow&&(ow=[]),e=aO(ow,e,t),t=op,null===(null===om?t.memoizedState:om.next)&&(H.H=null===(t=t.alternate)||null===t.memoizedState?iR:iL),e}function oM(e){if(null!==e&&"object"==typeof e){if("function"==typeof e.then)return oO(e);if(e.$$typeof===F)return;if(e.$$typeof===z)return ac(e)}throw Error(s(438,String(e)))}function oA(e){var t=null,r=op.updateQueue;if(null!==r&&(t=r.memoCache),null==t){var n=op.alternate;null!==n&&null!==(n=n.updateQueue)&&null!=(n=n.memoCache)&&(t={data:n.data.map(function(e){return e.slice()}),index:0})}if(null==t&&(t={data:[],index:0}),null===r&&(r=oL(),op.updateQueue=r),r.memoCache=t,void 0===(r=t.data[t.index]))for(r=t.data[t.index]=Array(e),n=0;n<e;n++)r[n]=q;return t.index++,r}function oD(e,t){return"function"==typeof t?t(e):t}function oq(e){return o$(oR(),oh,e)}function o$(e,t,r){var n=e.queue;if(null===n)throw Error(s(311));n.lastRenderedReducer=r;var a=e.baseQueue,o=n.pending;if(null!==o){if(null!==a){var i=a.next;a.next=o.next,o.next=i}t.baseQueue=a=o,n.pending=null}if(o=e.baseState,null===a)e.memoizedState=o;else{t=a.next;var l=i=null,c=null,u=t,d=!1;do{var f=-0x20000001&u.lane;if(f!==u.lane?(lM&f)===f:(of&f)===f){var p=u.revertLane;if(0===p)null!==c&&(c=c.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===ak&&(d=!0);else if((of&p)===p){u=u.next,p===ak&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},null===c?(l=c=f,i=o):c=c.next=f,op.lanes|=p,lV|=p;f=u.action,ox&&r(o,f),o=u.hasEagerState?u.eagerState:r(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},null===c?(l=c=p,i=o):c=c.next=p,op.lanes|=f,lV|=f;u=u.next}while(null!==u&&u!==t);if(null===c?i=o:c.next=l,!rV(o,e.memoizedState)&&(iY=!0,d&&null!==(r=a_)))throw r;e.memoizedState=o,e.baseState=i,e.baseQueue=c,n.lastRenderedState=o}return null===a&&(n.lanes=0),[e.memoizedState,n.dispatch]}function oF(e){var t=oR(),r=t.queue;if(null===r)throw Error(s(311));r.lastRenderedReducer=e;var n=r.dispatch,a=r.pending,o=t.memoizedState;if(null!==a){r.pending=null;var i=a=a.next;do o=e(o,i.action),i=i.next;while(i!==a);rV(o,t.memoizedState)||(iY=!0),t.memoizedState=o,null===t.baseQueue&&(t.baseState=o),r.lastRenderedState=o}return[o,n]}function oU(e,t,r){var n=op,a=oR(),o=nQ;if(o){if(void 0===r)throw Error(s(407));r=r()}else r=t();var i=!rV((oh||a).memoizedState,r);if(i&&(a.memoizedState=r,iY=!0),a=a.queue,ia(oB.bind(null,n,a,e),[e]),o8((e=a.getSnapshot!==t||i||null!==om&&0!=(1&om.memoizedState.tag))?9:8,{destroy:void 0},oV.bind(null,n,a,r,t),null),e){if(n.flags|=2048,null===lL)throw Error(s(349));o||0!=(127&of)||oZ(n,t,r)}return r}function oZ(e,t,r){e.flags|=16384,e={getSnapshot:t,value:r},null===(t=op.updateQueue)?(t=oL(),op.updateQueue=t,t.stores=[e]):null===(r=t.stores)?t.stores=[e]:r.push(e)}function oV(e,t,r,n){t.value=r,t.getSnapshot=n,oH(t)&&oW(e)}function oB(e,t,r){return r(function(){oH(t)&&oW(e)})}function oH(e){var t=e.getSnapshot;e=e.value;try{var r=t();return!rV(e,r)}catch(e){return!0}}function oW(e){var t=ny(e,2);null!==t&&cl(t,e,2)}function oK(e){var t=oP();if("function"==typeof e){var r=e;if(e=r(),ox){eT(!0);try{r()}finally{eT(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:oD,lastRenderedState:e},t}function oG(e,t,r,n){return e.baseState=r,o$(e,oh,"function"==typeof n?n:oD)}function oY(e,t,r,n,a){if(iN(e))throw Error(s(485));if(null!==(e=t.action)){var o={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};null!==H.T?r(!0):o.isTransition=!1,n(o),null===(r=t.pending)?(o.next=t.pending=o,oX(t,o)):(o.next=r.next,t.pending=r.next=o)}}function oX(e,t){var r=t.action,n=t.payload,a=e.state;if(t.isTransition){var o=H.T,i={};i.types=null!==o?o.types:null,H.T=i;try{var s=r(a,n),l=H.S;null!==l&&l(i,s),oQ(e,t,s)}catch(r){o0(e,t,r)}finally{null!==o&&null!==i.types&&(o.types=i.types),H.T=o}}else try{o=r(a,n),oQ(e,t,o)}catch(r){o0(e,t,r)}}function oQ(e,t,r){null!==r&&"object"==typeof r&&"function"==typeof r.then?r.then(function(r){oJ(e,t,r)},function(r){return o0(e,t,r)}):oJ(e,t,r)}function oJ(e,t,r){t.status="fulfilled",t.value=r,o1(t),e.state=r,null!==(t=e.pending)&&((r=t.next)===t?e.pending=null:(r=r.next,t.next=r,oX(e,r)))}function o0(e,t,r){var n=e.pending;if(e.pending=null,null!==n){n=n.next;do t.status="rejected",t.reason=r,o1(t),t=t.next;while(t!==n)}e.action=null}function o1(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function o2(e,t){return t}function o3(e,t){if(nQ){var r=lL.formState;if(null!==r){e:{var n=op;if(nQ){if(nX){t:{for(var a=nX,o=n0;8!==a.nodeType;)if(!o||null===(a=dt(a.nextSibling))){a=null;break t}a="F!"===(o=a.data)||"F"===o?a:null}if(a){nX=dt(a.nextSibling),n="F!"===a.data;break e}}n2(n)}n=!1}n&&(t=r[0])}}return(r=oP()).memoizedState=r.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:o2,lastRenderedState:t},r.queue=n,r=iC.bind(null,op,n),n.dispatch=r,n=oK(!1),o=iT.bind(null,op,!1,n.queue),n=oP(),a={state:t,dispatch:null,action:e,pending:null},n.queue=a,r=oY.bind(null,op,a,o,r),a.dispatch=r,n.memoizedState=e,[t,r,!1]}function o4(e){return o5(oR(),oh,e)}function o5(e,t,r){if(t=o$(e,t,o2)[0],e=oq(oD)[0],"object"==typeof t&&null!==t&&"function"==typeof t.then)try{var n=oO(t)}catch(e){if(e===aI)throw aP;throw e}else n=t;var a=(t=oR()).queue,o=a.dispatch;return r!==t.memoizedState&&(op.flags|=2048,o8(9,{destroy:void 0},o6.bind(null,a,r),null)),[n,o,e]}function o6(e,t){e.action=t}function o7(e){var t=oR(),r=oh;if(null!==r)return o5(t,r,e);oR(),t=t.memoizedState;var n=(r=oR()).queue.dispatch;return r.memoizedState=e,[t,n,!1]}function o8(e,t,r,n){return e={tag:e,create:r,deps:n,inst:t,next:null},null===(t=op.updateQueue)&&(t=oL(),op.updateQueue=t),null===(r=t.lastEffect)?t.lastEffect=e.next=e:(n=r.next,r.next=e,e.next=n,t.lastEffect=e),e}function o9(){return oR().memoizedState}function ie(e,t,r,n){var a=oP();op.flags|=e,a.memoizedState=o8(1|t,{destroy:void 0},r,void 0===n?null:n)}function it(e,t,r,n){var a=oR();n=void 0===n?null:n;var o=a.memoizedState.inst;null!==oh&&null!==n&&oj(n,oh.memoizedState.deps)?a.memoizedState=o8(t,o,r,n):(op.flags|=e,a.memoizedState=o8(1|t,o,r,n))}function ir(e,t){ie(8390656,8,e,t)}function ia(e,t){it(2048,8,e,t)}function io(e){var t=oR().memoizedState,r={ref:t,nextImpl:e};op.flags|=4;var n=op.updateQueue;if(null===n)n=oL(),op.updateQueue=n,n.events=[r];else{var a=n.events;null===a?n.events=[r]:a.push(r)}return function(){if(0!=(2&lR))throw Error(s(440));return t.impl.apply(void 0,arguments)}}function ii(e,t){return it(4,2,e,t)}function is(e,t){return it(4,4,e,t)}function il(e,t){if("function"==typeof t){var r=t(e=e());return function(){"function"==typeof r?r():t(null)}}if(null!=t)return t.current=e=e(),function(){t.current=null}}function ic(e,t,r){r=null!=r?r.concat([e]):null,it(4,4,il.bind(null,t,e),r)}function iu(){}function id(e,t){var r=oR();t=void 0===t?null:t;var n=r.memoizedState;return null!==t&&oj(t,n[1])?n[0]:(r.memoizedState=[e,t],e)}function ip(e,t){var r=oR();t=void 0===t?null:t;var n=r.memoizedState;if(null!==t&&oj(t,n[1]))return n[0];if(n=e(),ox){eT(!0);try{e()}finally{eT(!1)}}return r.memoizedState=[n,t],n}function ih(e,t,r){return void 0===r||rV(t,r)||0!=(0x40000000&of)&&0==(261930&lM)?(e.memoizedState={value:t,isInitial:!1},t):(e.memoizedState={value:r,isInitial:!0},e=ci(),op.lanes|=e,lV|=e,r)}function im(e,t,r,n,a){if(r){if(rV(n,t))return e.memoizedState={value:n,isInitial:!1},n;if(void 0!==a)return rV(e=ih(e,n,a),t)||(iY=!0),e}return rV(n,t)?n:null!==a6.current?(rV(e=ih(e,n,a),t)||(iY=!0),e):0==(106&of)||0!=(0x40000000&of)&&0==(261930&lM)?(iY=!0,e.memoizedState={value:n,isInitial:!1},n):(e=ci(),op.lanes|=e,lV|=e,t)}function ig(e,t,r,n,a){var o=W.p;W.p=0!==o&&8>o?o:8;var i=H.T,s={};s.types=null!==i?i.types:null,H.T=s,iT(e,!1,t,r);try{var l=a(),c=H.S;if(null!==c&&c(s,l),null!==l&&"object"==typeof l&&"function"==typeof l.then){var u,d,f=(u=[],d={status:"pending",value:null,reason:null,then:function(e){u.push(e)}},l.then(function(){d.status="fulfilled",d.value=n;for(var e=0;e<u.length;e++)(0,u[e])(n)},function(e){for(d.status="rejected",d.reason=e,e=0;e<u.length;e++)(0,u[e])(void 0)}),d);iE(e,t,f,co(e))}else iE(e,t,n,co(e))}catch(r){iE(e,t,{then:function(){},status:"rejected",reason:r},co())}finally{W.p=o,null!==i&&null!==s.types&&(i.types=s.types),H.T=i}}function iv(){}function ix(e,t,r,n){if(5!==e.tag)throw Error(s(476));var a=ib(e).queue;ig(e,a,t,K,null===r?iv:function(){return iy(e),r(n)})}function ib(e){var t=e.memoizedState;if(null!==t)return t;var r={};return(t={memoizedState:K,baseState:K,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:oD,lastRenderedState:K},next:null}).next={memoizedState:r,baseState:r,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:oD,lastRenderedState:r},next:null},e.memoizedState=t,null!==(e=e.alternate)&&(e.memoizedState=t),t}function iy(e){var t=ib(e);null===t.next&&(t=e.alternate.memoizedState),iE(e,t.next.queue,{},co())}function iw(){return ac(dq)}function ik(){return oR().memoizedState}function i_(){return oR().memoizedState}function ij(e){for(var t=e.return;null!==t;){switch(t.tag){case 24:case 3:var r=co(),n=aQ(t,e=aX(r),r);null!==n&&(cl(n,t,r),aJ(n,t,r)),t={cache:ag()},e.payload=t;return}t=t.return}}function iS(e,t,r){var n=co();r={lane:n,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},iN(e)?iI(t,r):null!==(r=nb(e,t,r,n))&&(cl(r,e,n),iz(r,t,n))}function iC(e,t,r){iE(e,t,r,co())}function iE(e,t,r,n){var a={lane:n,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null};if(iN(e))iI(t,a);else{var o=e.alternate;if(0===e.lanes&&(null===o||0===o.lanes)&&null!==(o=t.lastRenderedReducer))try{var i=t.lastRenderedState,s=o(i,r);if(a.hasEagerState=!0,a.eagerState=s,rV(s,i))return nx(e,t,a,0),null===lL&&nv(),!1}catch(e){}finally{}if(null!==(r=nb(e,t,a,n)))return cl(r,e,n),iz(r,t,n),!0}return!1}function iT(e,t,r,n){if(n={lane:2,revertLane:c2(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},iN(e)){if(t)throw Error(s(479))}else null!==(t=nb(e,r,n,2))&&cl(t,e,2)}function iN(e){var t=e.alternate;return e===op||null!==t&&t===op}function iI(e,t){ov=og=!0;var r=e.pending;null===r?t.next=t:(t.next=r.next,r.next=t),e.pending=t}function iz(e,t,r){if(0!=(4194048&r)){var n=t.lanes;n&=e.pendingLanes,t.lanes=r|=n,eZ(e,r)}}var iP={readContext:ac,use:oM,useCallback:o_,useContext:o_,useEffect:o_,useImperativeHandle:o_,useLayoutEffect:o_,useInsertionEffect:o_,useMemo:o_,useReducer:o_,useRef:o_,useState:o_,useDebugValue:o_,useDeferredValue:o_,useTransition:o_,useSyncExternalStore:o_,useId:o_,useHostTransitionStatus:o_,useFormState:o_,useActionState:o_,useOptimistic:o_,useMemoCache:o_,useCacheRefresh:o_,useEffectEvent:o_},iR={readContext:ac,use:oM,useCallback:function(e,t){return oP().memoizedState=[e,void 0===t?null:t],e},useContext:ac,useEffect:ir,useImperativeHandle:function(e,t,r){r=null!=r?r.concat([e]):null,ie(4194308,4,il.bind(null,t,e),r)},useLayoutEffect:function(e,t){return ie(4194308,4,e,t)},useInsertionEffect:function(e,t){ie(4,2,e,t)},useMemo:function(e,t){var r=oP();t=void 0===t?null:t;var n=e();if(ox){eT(!0);try{e()}finally{eT(!1)}}return r.memoizedState=[n,t],n},useReducer:function(e,t,r){var n=oP();if(void 0!==r){var a=r(t);if(ox){eT(!0);try{r(t)}finally{eT(!1)}}}else a=t;return n.memoizedState=n.baseState=a,n.queue=e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},e=e.dispatch=iS.bind(null,op,e),[n.memoizedState,e]},useRef:function(e){return oP().memoizedState={current:e}},useState:function(e){var t=(e=oK(e)).queue,r=iC.bind(null,op,t);return t.dispatch=r,[e.memoizedState,r]},useDebugValue:iu,useDeferredValue:function(e,t){return ih(oP(),e,t)},useTransition:function(){var e=oK(!1);return e=ig.bind(null,op,e.queue,!0,!1),oP().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,r){var n=op,a=oP();if(nQ){if(void 0===r)throw Error(s(407));r=r()}else{if(r=t(),null===lL)throw Error(s(349));0!=(127&lM)||oZ(n,t,r)}a.memoizedState=r;var o={value:r,getSnapshot:t};return a.queue=o,ir(oB.bind(null,n,o,e),[e]),n.flags|=2048,o8(9,{destroy:void 0},oV.bind(null,n,o,r,t),null),r},useId:function(){var e=oP(),t=lL.identifierPrefix;if(nQ){var r=nV,n=nZ;t="_"+t+"R_"+(r=(n&~(1<<32-eN(n)-1)).toString(32)+r),0<(r=ob++)&&(t+="H"+r.toString(32)),t+="_"}else t="_"+t+"r_"+(r=ok++).toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:iw,useFormState:o3,useActionState:o3,useOptimistic:function(e){var t=oP();t.memoizedState=t.baseState=e;var r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=r,t=iT.bind(null,op,!0,r),r.dispatch=t,[e,t]},useMemoCache:oA,useCacheRefresh:function(){return oP().memoizedState=ij.bind(null,op)},useEffectEvent:function(e){var t=oP(),r={impl:e};return t.memoizedState=r,function(){if(0!=(2&lR))throw Error(s(440));return r.impl.apply(void 0,arguments)}}},iL={readContext:ac,use:oM,useCallback:id,useContext:ac,useEffect:ia,useImperativeHandle:ic,useInsertionEffect:ii,useLayoutEffect:is,useMemo:ip,useReducer:oq,useRef:o9,useState:function(){return oq(oD)},useDebugValue:iu,useDeferredValue:function(e,t){var r=oR(),n=oh.memoizedState;return im(r,n.value,n.isInitial,e,t)},useTransition:function(){var e=oq(oD)[0],t=oR().memoizedState;return["boolean"==typeof e?e:oO(e),t]},useSyncExternalStore:oU,useId:ik,useHostTransitionStatus:iw,useFormState:o4,useActionState:o4,useOptimistic:function(e,t){return oG(oR(),oh,e,t)},useMemoCache:oA,useCacheRefresh:i_,useEffectEvent:io},iO={readContext:ac,use:oM,useCallback:id,useContext:ac,useEffect:ia,useImperativeHandle:ic,useInsertionEffect:ii,useLayoutEffect:is,useMemo:ip,useReducer:oF,useRef:o9,useState:function(){return oF(oD)},useDebugValue:iu,useDeferredValue:function(e,t){var r=oR();if(null===oh)return ih(r,e,t);var n=oh.memoizedState;return im(r,n.value,n.isInitial,e,t)},useTransition:function(){var e=oF(oD)[0],t=oR().memoizedState;return["boolean"==typeof e?e:oO(e),t]},useSyncExternalStore:oU,useId:ik,useHostTransitionStatus:iw,useFormState:o7,useActionState:o7,useOptimistic:function(e,t){var r=oR();return null!==oh?oG(r,oh,e,t):(r.baseState=e,[e,r.queue.dispatch])},useMemoCache:oA,useCacheRefresh:i_,useEffectEvent:io};function iM(e,t,r,n){r=null==(r=r(n,t=e.memoizedState))?t:_({},t,r),e.memoizedState=r,0===e.lanes&&(e.updateQueue.baseState=r)}var iA={enqueueSetState:function(e,t,r){e=e._reactInternals;var n=co(),a=aX(n);a.payload=t,null!=r&&(a.callback=r),null!==(t=aQ(e,a,n))&&(cl(t,e,n),aJ(t,e,n))},enqueueReplaceState:function(e,t,r){e=e._reactInternals;var n=co(),a=aX(n);a.tag=1,a.payload=t,null!=r&&(a.callback=r),null!==(t=aQ(e,a,n))&&(cl(t,e,n),aJ(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var r=co(),n=aX(r);n.tag=2,null!=t&&(n.callback=t),null!==(t=aQ(e,n,r))&&(cl(t,e,r),aJ(t,e,r))}};function iD(e,t,r,n,a,o,i){return"function"==typeof(e=e.stateNode).shouldComponentUpdate?e.shouldComponentUpdate(n,o,i):!t.prototype||!t.prototype.isPureReactComponent||!rB(r,n)||!rB(a,o)}function iq(e,t,r,n){e=t.state,"function"==typeof t.componentWillReceiveProps&&t.componentWillReceiveProps(r,n),"function"==typeof t.UNSAFE_componentWillReceiveProps&&t.UNSAFE_componentWillReceiveProps(r,n),t.state!==e&&iA.enqueueReplaceState(t,t.state,null)}function i$(e,t){var r=t;if("ref"in t)for(var n in r={},t)"ref"!==n&&(r[n]=t[n]);if(e=e.defaultProps)for(var a in r===t&&(r=_({},r)),e)void 0===r[a]&&(r[a]=e[a]);return r}function iF(e){np(e)}function iU(e){console.error(e)}function iZ(e){np(e)}function iV(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function iB(e,t,r){try{(0,e.onCaughtError)(r.value,{componentStack:r.stack,errorBoundary:1===t.tag?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function iH(e,t,r){return(r=aX(r)).tag=3,r.payload={element:null},r.callback=function(){iV(e,t)},r}function iW(e){return(e=aX(e)).tag=3,e}function iK(e,t,r,n){var a=r.type.getDerivedStateFromError;if("function"==typeof a){var o=n.value;e.payload=function(){return a(o)},e.callback=function(){iB(t,r,n)}}var i=r.stateNode;null!==i&&"function"==typeof i.componentDidCatch&&(e.callback=function(){iB(t,r,n),"function"!=typeof a&&(null===l2?l2=new Set([this]):l2.add(this));var e=n.stack;this.componentDidCatch(n.value,{componentStack:null!==e?e:""})})}var iG=Error(s(461)),iY=!1;function iX(e,t,r,n){t.child=null===e?aW(t,null,r,n):aH(t,e.child,r,n)}function iQ(e,t,r,n,a){r=r.render;var o=t.ref;if("ref"in n){var i={};for(var s in n)"ref"!==s&&(i[s]=n[s])}else i=n;return(al(t),n=oS(e,t,r,i,o,a),s=oN(),null===e||iY)?(nQ&&s&&nW(t),t.flags|=1,iX(e,t,n,a),t.child):(oI(e,t,a),sh(e,t,a))}function iJ(e,t,r,n,a){if(null===e){var o=r.type;return"function"!=typeof o||nC(o)||void 0!==o.defaultProps||null!==r.compare?((e=nN(r.type,null,n,t,t.mode,a)).ref=t.ref,e.return=t,t.child=e):(t.tag=15,t.type=o,i0(e,t,o,n,a))}if(o=e.child,!sm(e,a)){var i=o.memoizedProps;if((r=null!==(r=r.compare)?r:rB)(i,n)&&e.ref===t.ref)return sh(e,t,a)}return t.flags|=1,(e=nE(o,n)).ref=t.ref,e.return=t,t.child=e}function i0(e,t,r,n,a){if(null!==e){var o=e.memoizedProps;if(rB(o,n)&&e.ref===t.ref)if(iY=!1,t.pendingProps=n=o,!sm(e,a))return t.lanes=e.lanes,sh(e,t,a);else 0!=(131072&e.flags)&&(iY=!0)}return i7(e,t,r,n,a)}function i1(e,t,r,n){var a=n.children,o=null!==e?e.memoizedState:null;if(null===e&&null===t.stateNode&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),"hidden"===n.mode){if(0!=(128&t.flags)){if(o=null!==o?o.baseLanes|r:r,null!==e){for(a=0,n=t.child=e.child;null!==n;)a=a|n.lanes|n.childLanes,n=n.sibling;n=a&~o}else n=0,t.child=null;return i3(e,t,o,r,n)}if(0==(0x20000000&r))return n=t.lanes=0x20000000,i3(e,t,null!==o?o.baseLanes|r:r,r,n);t.memoizedState={baseLanes:0,cachePool:null},null!==e&&aT(t,null!==o?o.cachePool:null),null!==o?a8(t,o):a9(),oo(t)}else null!==o?(aT(t,o.cachePool),a8(t,o),oi(),t.memoizedState=null):(null!==e&&aT(t,null),a9(),oi());return iX(e,t,a,r),t.child}function i2(e,t){return null!==e&&22===e.tag||null!==t.stateNode||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function i3(e,t,r,n,a){var o=aE();return t.memoizedState={baseLanes:r,cachePool:o=null===o?null:{parent:am._currentValue,pool:o}},null!==e&&aT(t,null),a9(),oo(t),null!==e&&ai(e,t,n,!0),t.childLanes=a,null}function i4(e,t){return(t=si({mode:t.mode,children:t.children},e.mode)).ref=e.ref,e.child=t,t.return=e,t}function i5(e,t,r){return aH(t,e.child,null,r),e=i4(t,t.pendingProps),e.flags|=2,os(t),t.memoizedState=null,e}function i6(e,t){var r=t.ref;if(null===r)null!==e&&null!==e.ref&&(t.flags|=4194816);else{if("function"!=typeof r&&"object"!=typeof r)throw Error(s(284));(null===e||e.ref!==r)&&(t.flags|=4194816)}}function i7(e,t,r,n,a){return(al(t),r=oS(e,t,r,n,void 0,a),n=oN(),null===e||iY)?(nQ&&n&&nW(t),t.flags|=1,iX(e,t,r,a),t.child):(oI(e,t,a),sh(e,t,a))}function i8(e,t,r,n,a,o){return(al(t),t.updateQueue=null,r=oE(t,n,r,a),oC(e),n=oN(),null===e||iY)?(nQ&&n&&nW(t),t.flags|=1,iX(e,t,r,o),t.child):(oI(e,t,o),sh(e,t,o))}function i9(e,t,r,n,a){if(al(t),null===t.stateNode){var o=n_,i=r.contextType;"object"==typeof i&&null!==i&&(o=ac(i)),t.memoizedState=null!==(o=new r(n,o)).state&&void 0!==o.state?o.state:null,o.updater=iA,t.stateNode=o,o._reactInternals=t,(o=t.stateNode).props=n,o.state=t.memoizedState,o.refs={},aG(t),i=r.contextType,o.context="object"==typeof i&&null!==i?ac(i):n_,o.state=t.memoizedState,"function"==typeof(i=r.getDerivedStateFromProps)&&(iM(t,r,i,n),o.state=t.memoizedState),"function"==typeof r.getDerivedStateFromProps||"function"==typeof o.getSnapshotBeforeUpdate||"function"!=typeof o.UNSAFE_componentWillMount&&"function"!=typeof o.componentWillMount||(i=o.state,"function"==typeof o.componentWillMount&&o.componentWillMount(),"function"==typeof o.UNSAFE_componentWillMount&&o.UNSAFE_componentWillMount(),i!==o.state&&iA.enqueueReplaceState(o,o.state,null),a3(t,n,o,a),a2(),o.state=t.memoizedState),"function"==typeof o.componentDidMount&&(t.flags|=4194308),n=!0}else if(null===e){o=t.stateNode;var s=t.memoizedProps,l=i$(r,s);o.props=l;var c=o.context,u=r.contextType;i=n_,"object"==typeof u&&null!==u&&(i=ac(u));var d=r.getDerivedStateFromProps;u="function"==typeof d||"function"==typeof o.getSnapshotBeforeUpdate,s=t.pendingProps!==s,u||"function"!=typeof o.UNSAFE_componentWillReceiveProps&&"function"!=typeof o.componentWillReceiveProps||(s||c!==i)&&iq(t,o,n,i),aK=!1;var f=t.memoizedState;o.state=f,a3(t,n,o,a),a2(),c=t.memoizedState,s||f!==c||aK?("function"==typeof d&&(iM(t,r,d,n),c=t.memoizedState),(l=aK||iD(t,r,l,n,f,c,i))?(u||"function"!=typeof o.UNSAFE_componentWillMount&&"function"!=typeof o.componentWillMount||("function"==typeof o.componentWillMount&&o.componentWillMount(),"function"==typeof o.UNSAFE_componentWillMount&&o.UNSAFE_componentWillMount()),"function"==typeof o.componentDidMount&&(t.flags|=4194308)):("function"==typeof o.componentDidMount&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=c),o.props=n,o.state=c,o.context=i,n=l):("function"==typeof o.componentDidMount&&(t.flags|=4194308),n=!1)}else{o=t.stateNode,aY(e,t),u=i$(r,i=t.memoizedProps),o.props=u,d=t.pendingProps,f=o.context,c=r.contextType,l=n_,"object"==typeof c&&null!==c&&(l=ac(c)),(c="function"==typeof(s=r.getDerivedStateFromProps)||"function"==typeof o.getSnapshotBeforeUpdate)||"function"!=typeof o.UNSAFE_componentWillReceiveProps&&"function"!=typeof o.componentWillReceiveProps||(i!==d||f!==l)&&iq(t,o,n,l),aK=!1,f=t.memoizedState,o.state=f,a3(t,n,o,a),a2();var p=t.memoizedState;i!==d||f!==p||aK||null!==e&&null!==e.dependencies&&as(e.dependencies)?("function"==typeof s&&(iM(t,r,s,n),p=t.memoizedState),(u=aK||iD(t,r,u,n,f,p,l)||null!==e&&null!==e.dependencies&&as(e.dependencies))?(c||"function"!=typeof o.UNSAFE_componentWillUpdate&&"function"!=typeof o.componentWillUpdate||("function"==typeof o.componentWillUpdate&&o.componentWillUpdate(n,p,l),"function"==typeof o.UNSAFE_componentWillUpdate&&o.UNSAFE_componentWillUpdate(n,p,l)),"function"==typeof o.componentDidUpdate&&(t.flags|=4),"function"==typeof o.getSnapshotBeforeUpdate&&(t.flags|=1024)):("function"!=typeof o.componentDidUpdate||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),"function"!=typeof o.getSnapshotBeforeUpdate||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=p),o.props=n,o.state=p,o.context=l,n=u):("function"!=typeof o.componentDidUpdate||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),"function"!=typeof o.getSnapshotBeforeUpdate||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),n=!1)}return o=n,i6(e,t),n=0!=(128&t.flags),o||n?(o=t.stateNode,r=n&&"function"!=typeof r.getDerivedStateFromError?null:o.render(),t.flags|=1,null!==e&&n?(t.child=aH(t,e.child,null,a),t.child=aH(t,null,r,a)):iX(e,t,r,a),t.memoizedState=o.state,e=t.child):e=sh(e,t,a),e}function se(e,t,r,n){return n6(),t.flags|=256,iX(e,t,r,n),t.child}var st={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function sr(e){return{baseLanes:e,cachePool:aN()}}function sn(e,t,r){return e=null!==e?e.childLanes&~r:0,t&&(e|=lW),e}function sa(e,t,r){var n,a=t.pendingProps,o=!1,i=0!=(128&t.flags);if((n=i)||(n=(null===e||null!==e.memoizedState)&&0!=(2&ol.current)),n&&(o=!0,t.flags&=-129),n=0!=(32&t.flags),t.flags&=-33,null===e){if(nQ){if(o?on(t):oi(),(e=nX)?null!==(e=null!==(e=u8(e,n0))&&"&"!==e.data?e:null)&&(t.memoizedState={dehydrated:e,treeContext:null!==nU?{id:nZ,overflow:nV}:null,retryLane:0x20000000,hydrationErrors:null},(r=nP(e)).return=t,t.child=r,nY=t,nX=null):e=null,null===e)throw n2(t);return de(e)?t.lanes=32:t.lanes=0x20000000,null}return(i=a.children,a=a.fallback,o)?(oi(),i=si({mode:"hidden",children:i},o=t.mode),a=nI(a,o,r,null),i.return=t,a.return=t,i.sibling=a,t.child=i,(a=t.child).memoizedState=sr(r),a.childLanes=sn(e,n,r),t.memoizedState=st,i2(null,a)):(on(t),so(t,i))}var l=e.memoizedState;if(null!==l){var c=l.dehydrated;if(null!==c){var u=e,d=t,f=i,p=n,h=a,m=c,g=l,v=r;if(f)return 256&d.flags?(on(d),d.flags&=-257,ss(u,d,v)):null!==d.memoizedState?(oi(),d.child=u.child,d.flags|=128,null):(oi(),m=h.fallback,g=d.mode,h=si({mode:"visible",children:h.children},g),m=nI(m,g,v,null),m.flags|=2,h.return=d,m.return=d,h.sibling=m,d.child=h,aH(d,u.child,null,v),(h=d.child).memoizedState=sr(v),h.childLanes=sn(u,p,v),d.memoizedState=st,i2(null,h));if(on(d),de(m)){if(p=m.nextSibling&&m.nextSibling.dataset)var x=p.dgst;return""!==(p=x)&&((h=Error(s(419))).stack="",h.digest=p,n8({value:h,source:null,stack:null})),ss(u,d,v)}if(iY||ai(u,d,v,!1),p=0!=(v&u.childLanes),iY||p){if(null!==a6.current)return ss(u,d,v);if(null!==(p=lL)&&0!==(h=eV(p,v))&&h!==g.retryLane)throw g.retryLane=h,ny(u,h),cl(p,u,h),iG;return u9(m)||cb(),ss(u,d,v)}return u9(m)?(d.flags|=192,d.child=u.child,null):(u=g.treeContext,nX=dt(m.nextSibling),nY=d,nQ=!0,nJ=null,n0=!1,null!==u&&nG(d,u),d=so(d,h.children),d.flags|=0x8001000,d)}}return o?(oi(),o=a.fallback,i=t.mode,c=(l=e.child).sibling,(a=nE(l,{mode:"hidden",children:a.children})).subtreeFlags=0x47f00000&l.subtreeFlags,null!==c?o=nE(c,o):(o=nI(o,i,r,null),o.flags|=2),o.return=t,a.return=t,a.sibling=o,t.child=a,i2(null,a),a=t.child,null===(o=e.child.memoizedState)?o=sr(r):(null!==(i=o.cachePool)?(l=am._currentValue,i=i.parent!==l?{parent:l,pool:l}:i):i=aN(),o={baseLanes:o.baseLanes|r,cachePool:i}),a.memoizedState=o,a.childLanes=sn(e,n,r),t.memoizedState=st,i2(e.child,a)):(on(t),e=(r=e.child).sibling,(r=nE(r,{mode:"visible",children:a.children})).return=t,r.sibling=null,null!==e&&(null===(n=t.deletions)?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r)}function so(e,t){return(t=si({mode:"visible",children:t},e.mode)).return=e,e.child=t}function si(e,t){return(e=nS(22,e,null,t)).lanes=0,e}function ss(e,t,r){return aH(t,e.child,null,r),e=so(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function sl(e,t,r){e.lanes|=t;var n=e.alternate;null!==n&&(n.lanes|=t),aa(e.return,t,r)}function sc(e){for(var t=null;null!==e;){var r=e.alternate;null!==r&&null===od(r)&&(t=e),e=e.sibling}return t}function su(e,t,r,n,a,o){var i=e.memoizedState;null===i?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:r,tailMode:a,treeForkCount:o}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=n,i.tail=r,i.tailMode=a,i.treeForkCount=o)}function sd(e){var t=e.child;for(e.child=null;null!==t;){var r=t.sibling;t.sibling=e.child,e.child=t,t=r}}function sf(e,t,r){var n=t.pendingProps,a=n.revealOrder,o=n.tail;n=n.children;var i=ol.current;if(128&t.flags)return oc(t,i),null;var s=0!=(2&i);if(s?(i=1&i|2,t.flags|=128):i&=1,oc(t,i),"backwards"===a&&null!==e?(sd(e),iX(e,t,n,r),sd(e)):iX(e,t,n,r),n=nQ?nq:0,!s&&null!==e&&0!=(128&e.flags))e:for(e=t.child;null!==e;){if(13===e.tag)null!==e.memoizedState&&sl(e,r,t);else if(19===e.tag)sl(e,r,t);else if(null!==e.child){e.child.return=e,e=e.child;continue}if(e===t)break;for(;null===e.sibling;){if(null===e.return||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"backwards":null===(r=sc(t.child))?(a=t.child,t.child=null):(a=r.sibling,r.sibling=null,sd(t)),su(t,!0,a,null,o,n);break;case"unstable_legacy-backwards":for(r=null,a=t.child,t.child=null;null!==a;){if(null!==(e=a.alternate)&&null===od(e)){t.child=a;break}e=a.sibling,a.sibling=r,r=a,a=e}su(t,!0,r,null,o,n);break;case"together":su(t,!1,null,null,void 0,n);break;case"independent":t.memoizedState=null;break;default:null===(r=sc(t.child))?(a=t.child,t.child=null):(a=r.sibling,r.sibling=null),su(t,!1,a,r,o,n)}return t.child}function sp(e,t,r){var n=t.pendingProps;return ar(t,t.type,n.value),iX(e,t,n.children,r),t.child}function sh(e,t,r){if(null!==e&&(t.dependencies=e.dependencies),lV|=t.lanes,0==(r&t.childLanes)){if(null===e)return null;else if(ai(e,t,r,!1),0==(r&t.childLanes))return null}if(null!==e&&t.child!==e.child)throw Error(s(153));if(null!==t.child){for(r=nE(e=t.child,e.pendingProps),t.child=r,r.return=t;null!==e.sibling;)e=e.sibling,(r=r.sibling=nE(e,e.pendingProps)).return=t;r.sibling=null}return t.child}function sm(e,t){return 0!=(e.lanes&t)||!!(null!==(e=e.dependencies)&&as(e))}function sg(e,t,r){if(null!==e)if(e.memoizedProps!==t.pendingProps)iY=!0;else{if(!sm(e,r)&&0==(128&t.flags))return iY=!1,function(e,t,r){switch(t.tag){case 3:ea(t,t.stateNode.containerInfo),ar(t,am,e.memoizedState.cache),n6();break;case 27:case 5:ei(t);break;case 4:ea(t,t.stateNode.containerInfo);break;case 10:ar(t,t.type,t.memoizedProps.value);break;case 31:if(null!==t.memoizedState)return t.flags|=128,oa(t),null;break;case 13:var n=t.memoizedState;if(null!==n){if(null!==n.dehydrated)return on(t),t.flags|=128,null;n=ai(e,t,r,!1);var a=t.child.childLanes;if(n||0!=(r&a))return sa(e,t,r);return on(t),null!==(e=sh(e,t,r))?e.sibling:null}on(t);break;case 19:if(128&t.flags)return sf(e,t,r);if(a=0!=(128&e.flags),(n=0!=(r&t.childLanes))||(ai(e,t,r,!1),n=0!=(r&t.childLanes)),a){if(n)return sf(e,t,r);t.flags|=128}if(null!==(a=t.memoizedState)&&(a.rendering=null,a.tail=null,a.lastEffect=null),oc(t,ol.current),!n)return null;break;case 22:return t.lanes=0,i1(e,t,r,t.pendingProps);case 24:ar(t,am,e.memoizedState.cache)}return sh(e,t,r)}(e,t,r);iY=0!=(131072&e.flags)}else iY=!1,nQ&&0!=(1048576&t.flags)&&nH(t,nq,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=aM(t.elementType),t.type=e,"function"==typeof e)nC(e)?(n=i$(e,n),t.tag=1,t=i9(null,t,e,n,r)):(t.tag=0,t=i7(null,t,e,n,r));else{if(null!=e){var a=e.$$typeof;if(a===P){t.tag=11,t=iQ(null,t,e,n,r);break e}if(a===O){t.tag=14,t=iJ(null,t,e,n,r);break e}if(a===z){t.tag=10,t.type=e,t=sp(null,t,r);break e}}throw Error(s(306,t=function e(t){if(null==t)return null;if("function"==typeof t)return t.$$typeof===V?null:t.displayName||t.name||null;if("string"==typeof t)return t;switch(t){case E:return"Fragment";case N:return"Profiler";case T:return"StrictMode";case R:return"Suspense";case L:return"SuspenseList";case A:return"Activity";case $:return"ViewTransition"}if("object"==typeof t)switch(t.$$typeof){case C:return"Portal";case z:return t.displayName||"Context";case I:return(t._context.displayName||"Context")+".Consumer";case P:var r=t.render;return(t=t.displayName)||(t=""!==(t=r.displayName||r.name||"")?"ForwardRef("+t+")":"ForwardRef"),t;case O:return null!==(r=t.displayName||null)?r:e(t.type)||"Memo";case M:r=t._payload,t=t._init;try{return e(t(r))}catch(e){}}return null}(e)||e,""))}}return t;case 0:return i7(e,t,t.type,t.pendingProps,r);case 1:return a=i$(n=t.type,t.pendingProps),i9(e,t,n,a,r);case 3:e:{if(ea(t,t.stateNode.containerInfo),null===e)throw Error(s(387));n=t.pendingProps;var o=t.memoizedState;a=o.element,aY(e,t),a3(t,n,null,r);var i=t.memoizedState;if(ar(t,am,n=i.cache),n!==o.cache&&ao(t,[am],r,!0),a2(),n=i.element,o.isDehydrated)if(o={element:n,isDehydrated:!1,cache:i.cache},t.updateQueue.baseState=o,t.memoizedState=o,256&t.flags){t=se(e,t,n,r);break e}else if(n!==a){n8(a=nO(Error(s(424)),t)),t=se(e,t,n,r);break e}else for(nX=dt((e=9===(e=t.stateNode.containerInfo).nodeType?e.body:"HTML"===e.nodeName?e.ownerDocument.body:e).firstChild),nY=t,nQ=!0,nJ=null,n0=!0,r=aW(t,null,n,r),t.child=r;r;)r.flags=-3&r.flags|0x8001000,r=r.sibling;else{if(n6(),n===a){t=sh(e,t,r);break e}iX(e,t,n,r)}t=t.child}return t;case 26:return i6(e,t),null===e?(r=dm(t.type,null,t.pendingProps,null))?t.memoizedState=r:nQ||(t.stateNode=u_(t.type,t.pendingProps,er.current,t)):t.memoizedState=dm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ei(t),null===e&&nQ&&(n=t.stateNode=di(t.type,t.pendingProps,er.current),nY=t,n0=!0,a=nX,uP(t.type)?(dr=a,nX=dt(n.firstChild)):nX=a),iX(e,t,t.pendingProps.children,r),i6(e,t),null===e&&(t.flags|=4194304),t.child;case 5:return null===e&&nQ&&((a=n=nX)&&(null!==(n=function(e,t,r,n){for(;1===e.nodeType;){if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&("INPUT"!==e.nodeName||"hidden"!==e.type))break}else if(n){if(!e[e3])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if("stylesheet"===(a=e.getAttribute("rel"))&&e.hasAttribute("data-precedence")||a!==r.rel||e.getAttribute("href")!==(null==r.href||""===r.href?null:r.href)||e.getAttribute("crossorigin")!==(null==r.crossOrigin?null:r.crossOrigin)||e.getAttribute("title")!==(null==r.title?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(((a=e.getAttribute("src"))!==(null==r.src?null:r.src)||e.getAttribute("type")!==(null==r.type?null:r.type)||e.getAttribute("crossorigin")!==(null==r.crossOrigin?null:r.crossOrigin))&&a&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else{if("input"!==t||"hidden"!==e.type)return e;var a=null==r.name?null:""+r.name;if("hidden"===r.type&&e.getAttribute("name")===a)return e}if(null===(e=dt(e.nextSibling)))break}return null}(n,t.type,t.pendingProps,n0))?(t.stateNode=n,nY=t,nX=dt(n.firstChild),n0=!1,a=!0):a=!1),a||n2(t)),ei(t),a=t.type,o=t.pendingProps,i=null!==e?e.memoizedProps:null,n=o.children,uj(a,o)?n=null:null!==i&&uj(a,i)&&(t.flags|=32),null!==t.memoizedState&&(dq._currentValue=a=oS(e,t,oT,null,null,r)),i6(e,t),iX(e,t,n,r),t.child;case 6:return null===e&&nQ&&((e=r=nX)&&(null!==(r=function(e,t,r){if(""===t)return null;for(;3!==e.nodeType;)if((1!==e.nodeType||"INPUT"!==e.nodeName||"hidden"!==e.type)&&!r||null===(e=dt(e.nextSibling)))return null;return e}(r,t.pendingProps,n0))?(t.stateNode=r,nY=t,nX=null,e=!0):e=!1),e||n2(t)),null;case 13:return sa(e,t,r);case 4:return ea(t,t.stateNode.containerInfo),n=t.pendingProps,null===e?t.child=aH(t,null,n,r):iX(e,t,n,r),t.child;case 11:return iQ(e,t,t.type,t.pendingProps,r);case 7:return n=t.pendingProps,i6(e,t),iX(e,t,n,r),t.child;case 8:case 12:return iX(e,t,t.pendingProps.children,r),t.child;case 10:return sp(e,t,r);case 9:return a=t.type._context,n=t.pendingProps.children,al(t),n=n(a=ac(a)),t.flags|=1,iX(e,t,n,r),t.child;case 14:return iJ(e,t,t.type,t.pendingProps,r);case 15:return i0(e,t,t.type,t.pendingProps,r);case 19:return sf(e,t,r);case 31:var l=e,c=t,u=r,d=c.pendingProps,f=0!=(128&c.flags);if(c.flags&=-129,null===l){if(nQ){if("hidden"===d.mode)return l=i4(c,d),c.lanes=0x20000000,l.memoizedState={baseLanes:0,cachePool:null},i2(null,l);if(oa(c),(l=nX)?null!==(l=null!==(l=u8(l,n0))&&"&"===l.data?l:null)&&(c.memoizedState={dehydrated:l,treeContext:null!==nU?{id:nZ,overflow:nV}:null,retryLane:0x20000000,hydrationErrors:null},(u=nP(l)).return=c,c.child=u,nY=c,nX=null):l=null,null===l)throw n2(c);return c.lanes=0x20000000,null}return i4(c,d)}var p=l.memoizedState;if(null!==p){var h=p.dehydrated;if(oa(c),f)if(256&c.flags)c.flags&=-257,c=i5(l,c,u);else if(null!==c.memoizedState)c.child=l.child,c.flags|=128,c=null;else throw Error(s(558));else if(iY||ai(l,c,u,!1),f=0!=(u&l.childLanes),iY||f){if(null===a6.current){if(null!==(d=lL)&&0!==(h=eV(d,u))&&h!==p.retryLane)throw p.retryLane=h,ny(l,h),cl(d,l,h),iG;cb()}c=i5(l,c,u)}else l=p.treeContext,nX=dt(h.nextSibling),nY=c,nQ=!0,nJ=null,n0=!1,null!==l&&nG(c,l),c=i4(c,d),c.flags|=0x8001000;return c}return(l=nE(l.child,{mode:d.mode,children:d.children})).ref=c.ref,c.child=l,l.return=c,l;case 22:return i1(e,t,r,t.pendingProps);case 24:return al(t),n=ac(am),null===e?(null===(a=aE())&&(a=lL,o=ag(),a.pooledCache=o,o.refCount++,null!==o&&(a.pooledCacheLanes|=r),a=o),t.memoizedState={parent:n,cache:a},aG(t),ar(t,am,a)):(0!=(e.lanes&r)&&(aY(e,t),a3(t,null,null,r),a2()),a=e.memoizedState,o=t.memoizedState,a.parent!==n?(a={parent:n,cache:n},t.memoizedState=a,0===t.lanes&&(t.memoizedState=t.updateQueue.baseState=a),ar(t,am,n)):(ar(t,am,n=o.cache),n!==a.cache&&ao(t,[am],r,!0))),iX(e,t,t.pendingProps.children,r),t.child;case 30:return null===t.stateNode&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),null!=(n=t.pendingProps).name&&"auto"!==n.name?t.flags|=null===e?0x1202000:0x1200000:nQ&&nW(t),null!==e&&e.memoizedProps.name!==n.name?t.flags|=4194816:i6(e,t),iX(e,t,n.children,r),t.child;case 29:throw t.pendingProps}throw Error(s(156,t.tag))}function sv(e){e.flags|=4}function sx(e,t,r,n,a){var o;if((o=0!=(32&e.mode))&&(o=null===r?dT(t,n):dT(t,n)&&(n.src!==r.src||n.srcSet!==r.srcSet)),o){if(e.flags|=0x1000000,(0x13ffff40&a)===a)if(e.stateNode.complete)e.flags|=8192;else if(cg())e.flags|=8192;else throw aA=aR,az}else e.flags&=-0x1000001}function sb(e,t){if("stylesheet"!==t.type||0!=(4&t.state.loading))e.flags&=-0x1000001;else if(e.flags|=0x1000000,!dN(t))if(cg())e.flags|=8192;else throw aA=aR,az}function sy(e,t){null!==t&&(e.flags|=4),16384&e.flags&&(t=22!==e.tag?eq():0x20000000,e.lanes|=t,lK|=t)}function sw(e,t){if(!nQ)switch(e.tailMode){case"visible":break;case"collapsed":for(var r=e.tail,n=null;null!==r;)null!==r.alternate&&(n=r),r=r.sibling;null===n?t||null===e.tail?e.tail=null:e.tail.sibling=null:n.sibling=null;break;default:for(r=null,t=e.tail;null!==t;)null!==t.alternate&&(r=t),t=t.sibling;null===r?e.tail=null:r.sibling=null}}function sk(e){var t=null!==e.alternate&&e.alternate.child===e.child,r=0,n=0;if(t)for(var a=e.child;null!==a;)r|=a.lanes|a.childLanes,n|=0x47f00000&a.subtreeFlags,n|=0x47f00000&a.flags,a.return=e,a=a.sibling;else for(a=e.child;null!==a;)r|=a.lanes|a.childLanes,n|=a.subtreeFlags,n|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=n,e.childLanes=r,t}function s_(e,t){switch(nK(t),t.tag){case 3:an(am),eo();break;case 26:case 27:case 5:es(t);break;case 4:eo();break;case 31:null!==t.memoizedState&&os(t);break;case 13:os(t);break;case 19:ou(t);break;case 10:an(t.type);break;case 22:case 23:os(t),oe(),null!==e&&Q(aC);break;case 24:an(am)}}function sj(e,t){try{var r=t.updateQueue,n=null!==r?r.lastEffect:null;if(null!==n){var a=n.next;r=a;do{if((r.tag&e)===e){n=void 0;var o=r.create;r.inst.destroy=n=o()}r=r.next}while(r!==a)}}catch(e){cM(t,t.return,e)}}function sS(e,t,r){try{var n=t.updateQueue,a=null!==n?n.lastEffect:null;if(null!==a){var o=a.next;n=o;do{if((n.tag&e)===e){var i=n.inst,s=i.destroy;if(void 0!==s){i.destroy=void 0,a=t;try{s()}catch(e){cM(a,r,e)}}}n=n.next}while(n!==o)}}catch(e){cM(t,t.return,e)}}function sC(e){var t=e.updateQueue;if(null!==t){var r=e.stateNode;try{a5(t,r)}catch(t){cM(e,e.return,t)}}}function sE(e,t,r){r.props=i$(e.type,e.memoizedProps),r.state=e.memoizedState;try{r.componentWillUnmount()}catch(r){cM(e,t,r)}}function sT(e,t){try{var r=e.ref;if(null!==r){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:var a=e.stateNode,o=nu(e.memoizedProps,a);(null===a.ref||a.ref.name!==o)&&(a.ref=uU(o)),n=a.ref;break;case 7:if(null===e.stateNode){var i=new uZ(e);f(e.child,!1,u4,i,void 0,void 0),e.stateNode=i}n=e.stateNode;break;default:n=e.stateNode}"function"==typeof r?e.refCleanup=r(n):r.current=n}}catch(r){cM(e,t,r)}}function sN(e,t){var r=e.ref,n=e.refCleanup;if(null!==r)if("function"==typeof n)try{n()}catch(r){cM(e,t,r)}finally{e.refCleanup=null,null!=(e=e.alternate)&&(e.refCleanup=null)}else if("function"==typeof r)try{r(null)}catch(r){cM(e,t,r)}else r.current=null}function sI(e,t){if((5===e.tag||27===e.tag||6===e.tag)&&null===e.alternate&&null!==t)for(var r=0;r<t.length;r++)u6(e.stateNode,t[r])}function sz(e){for(var t=e.return;null!==t&&(sL(t)&&u6(e.stateNode,t.stateNode),!sR(t));)t=t.return}function sP(e){for(var t=e.return;null!==t&&(sL(t)&&function(e,t){var r=t._eventListeners;if(null!==r)for(var n=0;n<r.length;n++){var a=r[n];e.removeEventListener(a.type,a.attachedListener,uH(a.optionsOrUseCapture))}3!==e.nodeType&&(null!==(r=t._observers)&&r.forEach(function(r){var n;"string"==typeof r.rootMargin?(u0.push({fragmentInstance:t,observer:r,instance:e}),u1||(u1=!0,n=function(){u1=!1;var e=u0;u0=[];for(var t=0;t<e.length;t++){var r=e[t];r.observer.unobserve(r.instance)}},uN(function(){uN(function(e){return n(e)})}))):r.unobserve(e)}),null!=e.reactFragments&&e.reactFragments.delete(t))}(e.stateNode,t.stateNode),!sR(t));)t=t.return}function sR(e){return 5===e.tag||3===e.tag||27===e.tag}function sL(e){return e&&7===e.tag&&null!==e.stateNode}function sO(e){var t=e.type,r=e.memoizedProps,n=e.stateNode;try{switch(t){case"button":case"input":case"select":case"textarea":r.autoFocus&&n.focus();break;case"img":r.src?n.src=r.src:r.srcSet&&(n.srcset=r.srcSet)}}catch(t){cM(e,e.return,t)}}function sM(e,t,r){try{var n=e.stateNode;(function(e,t,r,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,o=null,i=null,l=null,c=null,u=null,d=null;for(h in r){var f=r[h];if(r.hasOwnProperty(h)&&null!=f)switch(h){case"checked":case"value":break;case"defaultValue":c=f;default:n.hasOwnProperty(h)||up(e,t,h,null,n,f)}}for(var p in n){var h=n[p];if(f=r[p],n.hasOwnProperty(p)&&(null!=h||null!=f))switch(p){case"type":h!==f&&(tc=!0),o=h;break;case"name":h!==f&&(tc=!0),a=h;break;case"checked":h!==f&&(tc=!0),u=h;break;case"defaultChecked":h!==f&&(tc=!0),d=h;break;case"value":h!==f&&(tc=!0),i=h;break;case"defaultValue":h!==f&&(tc=!0),l=h;break;case"children":case"dangerouslySetInnerHTML":if(null!=h)throw Error(s(137,t));break;default:h!==f&&up(e,t,p,h,n,f)}}ty(e,i,l,c,u,d,o,a);return;case"select":for(o in h=i=l=p=null,r)if(c=r[o],r.hasOwnProperty(o)&&null!=c)switch(o){case"value":break;case"multiple":h=c;default:n.hasOwnProperty(o)||up(e,t,o,null,n,c)}for(a in n)if(o=n[a],c=r[a],n.hasOwnProperty(a)&&(null!=o||null!=c))switch(a){case"value":o!==c&&(tc=!0),p=o;break;case"defaultValue":o!==c&&(tc=!0),l=o;break;case"multiple":o!==c&&(tc=!0),i=o;default:o!==c&&up(e,t,a,o,n,c)}t=l,r=i,n=h,null!=p?t_(e,!!r,p,!1):!!n!=!!r&&(null!=t?t_(e,!!r,t,!0):t_(e,!!r,r?[]:"",!1));return;case"textarea":for(l in h=p=null,r)if(a=r[l],r.hasOwnProperty(l)&&null!=a&&!n.hasOwnProperty(l))switch(l){case"value":case"children":break;default:up(e,t,l,null,n,a)}for(i in n)if(a=n[i],o=r[i],n.hasOwnProperty(i)&&(null!=a||null!=o))switch(i){case"value":a!==o&&(tc=!0),p=a;break;case"defaultValue":a!==o&&(tc=!0),h=a;break;case"children":break;case"dangerouslySetInnerHTML":if(null!=a)throw Error(s(91));break;default:a!==o&&up(e,t,i,a,n,o)}tj(e,p,h);return;case"option":for(var m in r)p=r[m],r.hasOwnProperty(m)&&null!=p&&!n.hasOwnProperty(m)&&("selected"===m?e.selected=!1:up(e,t,m,null,n,p));for(c in n)p=n[c],h=r[c],n.hasOwnProperty(c)&&p!==h&&(null!=p||null!=h)&&("selected"===c?(p!==h&&(tc=!0),e.selected=p&&"function"!=typeof p&&"symbol"!=typeof p):up(e,t,c,p,n,h));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var g in r)p=r[g],r.hasOwnProperty(g)&&null!=p&&!n.hasOwnProperty(g)&&up(e,t,g,null,n,p);for(u in n)if(p=n[u],h=r[u],n.hasOwnProperty(u)&&p!==h&&(null!=p||null!=h))switch(u){case"children":case"dangerouslySetInnerHTML":if(null!=p)throw Error(s(137,t));break;default:up(e,t,u,p,n,h)}return;default:if(tI(t)){for(var v in r)p=r[v],r.hasOwnProperty(v)&&void 0!==p&&!n.hasOwnProperty(v)&&uh(e,t,v,void 0,n,p);for(d in n)p=n[d],h=r[d],n.hasOwnProperty(d)&&p!==h&&(void 0!==p||void 0!==h)&&uh(e,t,d,p,n,h);return}}for(var x in r)p=r[x],r.hasOwnProperty(x)&&null!=p&&!n.hasOwnProperty(x)&&up(e,t,x,null,n,p);for(f in n)p=n[f],h=r[f],n.hasOwnProperty(f)&&p!==h&&(null!=p||null!=h)&&up(e,t,f,p,n,h)})(n,e.type,r,t),n[eX]=t}catch(t){cM(e,e.return,t)}}function sA(e){return 5===e.tag||3===e.tag||26===e.tag||27===e.tag&&uP(e.type)||4===e.tag}function sD(e){e:for(;;){for(;null===e.sibling;){if(null===e.return||sA(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;5!==e.tag&&6!==e.tag&&18!==e.tag;){if(27===e.tag&&uP(e.type)||2&e.flags||null===e.child||4===e.tag)continue e;e.child.return=e,e=e.child}if(!(2&e.flags))return e.stateNode}}function sq(e,t,r,n){var a=e.tag;if(5===a||6===a)a=e.stateNode,t?r.insertBefore(a,t):r.appendChild(a),sI(e,n),tc=!0;else if(4!==a&&(27===a&&(sI(e,n),n=null,uP(e.type)&&(r=e.stateNode)),null!==(e=e.child)))for(sq(e,t,r,n),e=e.sibling;null!==e;)sq(e,t,r,n),e=e.sibling}function s$(e){var t=e.stateNode,r=e.memoizedProps;try{for(var n=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);um(t,n,r),t[eY]=e,t[eX]=r}catch(t){cM(e,e.return,t)}}var sF=!1,sU=null;function sZ(e){(30===e.tag||0!=(0x2000000&e.subtreeFlags))&&(sF=!0)}var sV=null;function sB(){var e=sV;return sV=null,e}var sH=0;function sW(e,t,r,n,a){return sH=0,function e(t,r,n,a,o){for(var i=!1;null!==t;){if(5===t.tag){var s=t.stateNode;if(null!==a){var l=uD(s);a.push(l),l.view&&(i=!0)}else i||uD(s).view&&(i=!0);sF=!0,uO(s,0===sH?r:r+"_"+sH,n),sH++}else(22!==t.tag||null===t.memoizedState)&&(30===t.tag&&o||e(t.child,r,n,a,o)&&(i=!0));t=t.sibling}return i}(e.child,t,r,n,a)}function sK(e,t){for(;null!==e;)5===e.tag?uM(e.stateNode,e.memoizedProps):(22!==e.tag||null===e.memoizedState)&&(30===e.tag&&t||sK(e.child,t)),e=e.sibling}function sG(e){if(0!=(0x1200000&e.subtreeFlags))for(e=e.child;null!==e;){if((22!==e.tag||null===e.memoizedState)&&(sG(e),30===e.tag&&0!=(0x1200000&e.flags)&&e.stateNode.paired)){var t=e.memoizedProps;if(null==t.name||"auto"===t.name)throw Error(s(544));var r=t.name;"none"!==(t=nf(t.default,t.share))&&(sW(e,r,t,null,!1)||sK(e.child,!1))}e=e.sibling}}function sY(e,t){if(30===e.tag){var r=e.stateNode,n=e.memoizedProps,a=nu(n,r),o=nf(n.default,r.paired?n.share:n.enter);"none"!==o?sW(e,a,o,null,!1)?(sG(e),r.paired||t||cs(e,n.onEnter)):sK(e.child,!1):sG(e)}else if(0!=(0x2000000&e.subtreeFlags))for(e=e.child;null!==e;)sY(e,t),e=e.sibling;else sG(e)}function sX(e){if(null!==sU&&0!==sU.size){var t=sU;if(0!=(0x1200000&e.subtreeFlags))for(e=e.child;null!==e;){if(22!==e.tag||null===e.memoizedState){if(30===e.tag&&0!=(0x1200000&e.flags)){var r=e.memoizedProps,n=r.name;if(null!=n&&"auto"!==n){var a=t.get(n);if(void 0!==a){var o=nf(r.default,r.share);if("none"!==o&&(sW(e,n,o,null,!1)?(a.paired=o=e.stateNode,o.paired=a,cs(e,r.onShare)):sK(e.child,!1)),t.delete(n),0===t.size)break}}}sX(e)}e=e.sibling}}}function sQ(e){if(30===e.tag){var t=e.memoizedProps,r=nu(t,e.stateNode),n=null!==sU?sU.get(r):void 0,a=nf(t.default,void 0!==n?t.share:t.exit);"none"!==a&&(sW(e,r,a,null,!1)?void 0!==n?(n.paired=a=e.stateNode,a.paired=n,sU.delete(r),cs(e,t.onShare)):cs(e,t.onExit):sK(e.child,!1)),null!==sU&&sX(e)}else if(0!=(0x2000000&e.subtreeFlags))for(e=e.child;null!==e;)sQ(e),e=e.sibling;else null!==sU&&sX(e)}function sJ(e){if(0!=(0x1200000&e.subtreeFlags))for(e=e.child;null!==e;){if(22!==e.tag||null===e.memoizedState){if(30===e.tag&&0!=(0x1200000&e.flags)){var t=e.stateNode;null!==t.paired&&(t.paired=null,sK(e.child,!1))}sJ(e)}e=e.sibling}}function s0(e){if(30===e.tag)e.stateNode.paired=null,sK(e.child,!1),sJ(e);else if(0!=(0x2000000&e.subtreeFlags))for(e=e.child;null!==e;)s0(e),e=e.sibling;else sJ(e)}function s1(e,t,r,n,a,o,i){for(var s=!1;null!==t;){if(5===t.tag){var l=t.stateNode;if(null!==o&&sH<o.length){var c,u=o[sH],d=uD(l);if((u.view||d.view)&&(s=!0),c=0==(4&e.flags))if(d.clip)c=!0;else{c=u.rect;var f=d.rect;c=c.y!==f.y||c.x!==f.x||c.height!==f.height||c.width!==f.width}c&&(e.flags|=4),d.abs?d=!u.abs:(u=u.rect,d=d.rect,d=u.height!==d.height||u.width!==d.width),d&&(e.flags|=32)}else e.flags|=32;0!=(4&e.flags)&&uO(l,0===sH?r:r+"_"+sH,a),s&&0!=(4&e.flags)||(null===sV&&(sV=[]),sV.push(l,0===sH?n:n+"_"+sH,t.memoizedProps)),sH++}else(22!==t.tag||null===t.memoizedState)&&(30===t.tag&&i?e.flags|=32&t.flags:s1(e,t.child,r,n,a,o,i)&&(s=!0));t=t.sibling}return s}var s2=!1,s3=!1,s4=!1,s5=!1,s6="function"==typeof WeakSet?WeakSet:Set,s7=null,s8=!1,s9=!1,le=!1,lt=!1;function lr(e){for(;null!==s7;){var t=s7,r=e,n=t.alternate,a=t.flags;switch(t.tag){case 1:if(0!=(1024&a)&&null!==n){r=void 0,a=n.memoizedProps,n=n.memoizedState;var o=t.stateNode;try{var i=i$(t.type,a);r=o.getSnapshotBeforeUpdate(i,n),o.__reactInternalSnapshotBeforeUpdate=r}catch(e){cM(t,t.return,e)}}break;case 3:if(0!=(1024&a)){if(9===(r=(n=t.stateNode.containerInfo).nodeType))u7(n);else if(1===r)switch(n.nodeName){case"HEAD":case"HTML":case"BODY":u7(n);break;default:n.textContent=""}}break;case 0:case 11:case 15:case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:r&&null!==n&&(r=nu(n.memoizedProps,n.stateNode),"none"!==(a=nf((a=t.memoizedProps).default,a.update))&&sW(n,r,a,n.memoizedState=[],!0));break;default:if(0!=(1024&a))throw Error(s(163))}if(null!==(n=t.sibling)){n.return=t.return,s7=n;break}s7=t.return}}function ln(e,t,r){var n=r.flags;switch(r.tag){case 0:case 11:case 15:lx(e,r),4&n&&sj(5,r);break;case 1:if(lx(e,r),4&n)if(e=r.stateNode,null===t)try{e.componentDidMount()}catch(e){cM(r,r.return,e)}else{var a=i$(r.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){cM(r,r.return,e)}}64&n&&sC(r),512&n&&sT(r,r.return);break;case 3:if(lx(e,r),64&n&&null!==(e=r.updateQueue)){if(t=null,null!==r.child)switch(r.child.tag){case 27:case 5:case 1:t=r.child.stateNode}try{a5(e,t)}catch(e){cM(r,r.return,e)}}break;case 27:null===t&&4&n&&s$(r);case 26:case 5:lx(e,r),null===t&&4&n&&sO(r),512&n&&sT(r,r.return);break;case 12:lx(e,r);break;case 31:lx(e,r),4&n&&lc(e,r);break;case 13:lx(e,r),4&n&&lu(e,r),64&n&&null!==(e=r.memoizedState)&&null!==(e=e.dehydrated)&&function(e,t){var r=e.ownerDocument;if("$~"===e.data)e._reactRetry=t;else if("$?"!==e.data||"loading"!==r.readyState)t();else{var n=function(){t(),r.removeEventListener("DOMContentLoaded",n)};r.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}(e,r=cF.bind(null,r));break;case 22:if(!(n=null!==r.memoizedState||s2)){var o=null!==t&&null!==t.memoizedState||s3;t=s2,a=s3,s2=n,(s3=o)&&!a?(n=2,0!=(8772&r.subtreeFlags)&&(n|=1),function e(t,r,n){for(n=0!=(8772&r.subtreeFlags)?n:-2&n,r=r.child;null!==r;){var a=r.alternate,o=t,i=r,s=i.flags,l=0!=(1&n);switch(i.tag){case 0:case 11:case 15:e(o,i,n),sj(4,i);break;case 1:if(e(o,i,n),"function"==typeof(o=(a=i).stateNode).componentDidMount)try{o.componentDidMount()}catch(e){cM(a,a.return,e)}if(null!==(o=(a=i).updateQueue)){var c=a.stateNode;try{var u=o.shared.hiddenCallbacks;if(null!==u)for(o.shared.hiddenCallbacks=null,o=0;o<u.length;o++)a4(u[o],c)}catch(e){cM(a,a.return,e)}}l&&64&s&&sC(i),sT(i,i.return);break;case 27:0!=(2&n)&&s$(i);case 5:5!==i.tag&&27!==i.tag||sz(i),e(o,i,n),l&&null===a&&4&s&&sO(i),sT(i,i.return);break;case 6:sz(i);break;case 26:c=i.stateNode,null!==i.memoizedState||null===c||s2||dE(dd(c.ownerDocument),i.type,c),e(o,i,n),l&&null===a&&4&s&&sO(i),sT(i,i.return);break;case 12:e(o,i,n);break;case 31:e(o,i,n),l&&4&s&&lc(o,i);break;case 13:e(o,i,n),l&&4&s&&lu(o,i);break;case 22:null===i.memoizedState&&e(o,i,n),sT(i,i.return);break;case 30:e(o,i,n),sT(i,i.return);break;case 7:sT(i,i.return);default:e(o,i,n)}r=r.sibling}}(e,r,n)):lx(e,r),s2=t,s3=a}break;case 30:lx(e,r),512&n&&sT(r,r.return);break;case 7:512&n&&sT(r,r.return);default:lx(e,r)}}function la(e,t){for(e=e.child;null!==e;)(function e(t,r){switch(t.tag){case 5:case 26:try{var n=t.stateNode;if(r){var a=n.style;"function"==typeof a.setProperty?a.setProperty("display","none","important"):a.display="none"}else{var o=t.stateNode,i=t.memoizedProps.style,s=null!=i&&i.hasOwnProperty("display")?i.display:null;o.style.display=null==s||"boolean"==typeof s?"":(""+s).trim()}}catch(e){cM(t,t.return,e)}!function t(r,n){if(0x4000000&r.subtreeFlags)for(r=r.child;null!==r;){e:{var a=r;switch(a.tag){case 4:e(a,n);break e;case 22:null===a.memoizedState&&t(a,n);break e;default:t(a,n)}}r=r.sibling}}(t,r);break;case 6:try{t.stateNode.nodeValue=r?"":t.memoizedProps,tc=!0}catch(e){cM(t,t.return,e)}break;case 18:try{var l=t.stateNode;r?uL(l,!0):uL(t.stateNode,!1)}catch(e){cM(t,t.return,e)}break;case 22:case 23:null===t.memoizedState&&la(t,r);break;default:la(t,r)}})(e,t),e=e.sibling}var lo=null,li=!1;function ls(e,t,r){for(r=r.child;null!==r;)ll(e,t,r),r=r.sibling}function ll(e,t,r){if(eE&&"function"==typeof eE.onCommitFiberUnmount)try{eE.onCommitFiberUnmount(eC,r)}catch(e){}switch(r.tag){case 26:s3||sN(r,t),ls(e,t,r),r.memoizedState?r.memoizedState.count--:r.stateNode&&!s3&&(r=r.stateNode).parentNode.removeChild(r);break;case 27:s3||sN(r,t),sP(r);var n=lo,a=li;uP(r.type)&&(lo=r.stateNode,li=!1),ls(e,t,r),ds(r.stateNode,r.type,r.memoizedProps),lo=n,li=a;break;case 5:s3||sN(r,t),sP(r);case 6:if(6===r.tag&&sP(r),n=lo,a=li,lo=null,ls(e,t,r),lo=n,li=a,null!==lo)if(li)try{(9===lo.nodeType?lo.body:"HTML"===lo.nodeName?lo.ownerDocument.body:lo).removeChild(r.stateNode),tc=!0}catch(e){cM(r,t,e)}else try{lo.removeChild(r.stateNode),tc=!0}catch(e){cM(r,t,e)}break;case 18:null!==lo&&(li?(uR(9===(e=lo).nodeType?e.body:"HTML"===e.nodeName?e.ownerDocument.body:e,r.stateNode),fs(e)):uR(lo,r.stateNode));break;case 4:n=lo,a=li,lo=r.stateNode.containerInfo,li=!0,ls(e,t,r),lo=n,li=a;break;case 0:case 11:case 14:case 15:sS(2,r,t),s3||sS(4,r,t),ls(e,t,r);break;case 1:s3||(sN(r,t),"function"==typeof(n=r.stateNode).componentWillUnmount&&sE(r,t,n)),ls(e,t,r);break;case 21:default:ls(e,t,r);break;case 22:s3=(n=s3)||null!==r.memoizedState,ls(e,t,r),s3=n;break;case 30:sN(r,t),ls(e,t,r);break;case 7:s3||sN(r,t),ls(e,t,r)}}function lc(e,t){if(null===t.memoizedState&&null!==(e=t.alternate)&&null!==(e=e.memoizedState)){e=e.dehydrated;try{fs(e)}catch(e){cM(t,t.return,e)}}}function lu(e,t){if(null===t.memoizedState&&null!==(e=t.alternate)&&null!==(e=e.memoizedState)&&null!==(e=e.dehydrated))try{fs(e)}catch(e){cM(t,t.return,e)}}function ld(e,t){var r=function(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return null===t&&(t=e.stateNode=new s6),t;case 22:return null===(t=(e=e.stateNode)._retryCache)&&(t=e._retryCache=new s6),t;default:throw Error(s(435,e.tag))}}(e);t.forEach(function(t){if(!r.has(t)){r.add(t);var n=cU.bind(null,e,t);cD(t,n)}})}function lf(e,t,r){var n=t.deletions;if(null!==n)for(var a=0;a<n.length;a++){var o=n[a],i=e,l=t,c=l;e:for(;null!==c;){switch(c.tag){case 27:if(uP(c.type)){lo=c.stateNode,li=!1;break e}break;case 5:lo=c.stateNode,li=!1;break e;case 3:case 4:lo=c.stateNode.containerInfo,li=!0;break e}c=c.return}if(null===lo)throw Error(s(160));ll(i,l,o),lo=null,li=!1,null!==(i=o.alternate)&&(i.return=null),o.return=null}if(13886&t.subtreeFlags)for(t=t.child;null!==t;)lh(t,e,r),t=t.sibling}var lp=null;function lh(e,t,r){var n=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(4&a&&null!==(n=null!==(n=e.updateQueue)?n.events:null))for(var o=0;o<n.length;o++){var i=n[o];i.ref.impl=i.nextImpl}lf(t,e,r),lm(e),4&a&&(sS(3,e,e.return),sj(3,e),sS(5,e,e.return));break;case 1:lf(t,e,r),lm(e),512&a&&(s3||null===n||sN(n,n.return)),64&a&&s2&&null!==(e=e.updateQueue)&&null!==(t=e.callbacks)&&(r=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=null===r?t:r.concat(t));break;case 26:if(o=lp,lf(t,e,r),lm(e),512&a&&(s3||null===n||sN(n,n.return)),4&a)if(a=null!==n?n.memoizedState:null,r=e.memoizedState,null===n)if(null===r)if(null===e.stateNode)if(s2)e.stateNode=u_(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,r=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case"title":(!(n=a.getElementsByTagName("title")[0])||n[e3]||n[eY]||"http://www.w3.org/2000/svg"===n.namespaceURI||n.hasAttribute("itemprop"))&&(n=a.createElement(t),a.head.insertBefore(n,a.querySelector("head > title"))),um(n,t,r),n[eY]=e,te(n),t=n;break e;case"link":if(o=dC("link","href",a).get(t+(r.href||""))){for(i=0;i<o.length;i++)if((n=o[i]).getAttribute("href")===(null==r.href||""===r.href?null:r.href)&&n.getAttribute("rel")===(null==r.rel?null:r.rel)&&n.getAttribute("title")===(null==r.title?null:r.title)&&n.getAttribute("crossorigin")===(null==r.crossOrigin?null:r.crossOrigin)){o.splice(i,1);break t}}um(n=a.createElement(t),t,r),a.head.appendChild(n);break;case"meta":if(o=dC("meta","content",a).get(t+(r.content||""))){for(i=0;i<o.length;i++)if((n=o[i]).getAttribute("content")===(null==r.content?null:""+r.content)&&n.getAttribute("name")===(null==r.name?null:r.name)&&n.getAttribute("property")===(null==r.property?null:r.property)&&n.getAttribute("http-equiv")===(null==r.httpEquiv?null:r.httpEquiv)&&n.getAttribute("charset")===(null==r.charSet?null:r.charSet)){o.splice(i,1);break t}}um(n=a.createElement(t),t,r),a.head.appendChild(n);break;default:throw Error(s(468,t))}n[eY]=e,te(n),t=n}e.stateNode=t}else s2||dE(o,e.type,e.stateNode);else e.stateNode=dw(o,r,e.memoizedProps);else a!==r?(null===a?null===(t=n.stateNode)||s3||t.parentNode.removeChild(t):a.count--,null===r?s2||dE(o,e.type,e.stateNode):dw(o,r,e.memoizedProps)):null===r&&null!==e.stateNode&&sM(e,e.memoizedProps,n.memoizedProps);break;case 27:lf(t,e,r),lm(e),512&a&&(s3||null===n||sN(n,n.return)),null!==n&&4&a&&sM(e,e.memoizedProps,n.memoizedProps);break;case 5:if(o=s4,s4=!1,lf(t,e,r),s4=o,lm(e),512&a&&(s3||null===n||sN(n,n.return)),32&e.flags){t=e.stateNode;try{tC(t,""),tc=!0}catch(t){cM(e,e.return,t)}}4&a&&null!=e.stateNode&&(t=e.memoizedProps,sM(e,t,null!==n?n.memoizedProps:t)),1024&a&&(s5=!0);break;case 6:if(lf(t,e,r),lm(e),4&a){if(null===e.stateNode)throw Error(s(162));t=e.memoizedProps,r=e.stateNode;try{r.nodeValue=t,tc=!0}catch(t){cM(e,e.return,t)}}break;case 3:if(tc=!1,dS=null,o=lp,lp=dd(t.containerInfo),lf(t,e,r),lp=o,lm(e),4&a&&null!==n&&n.memoizedState.isDehydrated)try{fs(t.containerInfo)}catch(t){cM(e,e.return,t)}s5&&(s5=!1,function e(t){if(1024&t.subtreeFlags)for(t=t.child;null!==t;){var r=t;e(r),5===r.tag&&1024&r.flags&&(r=r.stateNode,dH=!0,r.reset(),dH=!1),t=t.sibling}}(e)),tc=!1;break;case 4:a=s4,s4=s2,n=tu(),o=lp,lp=dd(e.stateNode.containerInfo),lf(t,e,r),lm(e),lp=o,tc&&s9&&(le=!0),tc=n,s4=a;break;case 12:lf(t,e,r),lm(e);break;case 31:case 19:lf(t,e,r),lm(e),4&a&&null!==(t=e.updateQueue)&&(e.updateQueue=null,ld(e,t));break;case 13:lf(t,e,r),lm(e),8192&e.child.flags&&null!==e.memoizedState!=(null!==n&&null!==n.memoizedState)&&(lQ=ev()),4&a&&null!==(t=e.updateQueue)&&(e.updateQueue=null,ld(e,t));break;case 22:o=null!==e.memoizedState,i=null!==n&&null!==n.memoizedState;var l=s2,c=s3,u=s4;s2=l||o,s4=u||o,s3=c||i,lf(t,e,r),s3=c,s4=u,s2=l,lm(e),8192&a&&((t=e.stateNode)._visibility=o?-2&t._visibility:1|t._visibility,!o||null===n||i||s2||s3||(t=i||s3,r=s2,n=s3,s2=o||s2,s3=t,function e(t,r){for(t=t.child;null!==t;){var n=t;switch(n.tag){case 0:case 11:case 14:case 15:sS(4,n,n.return),e(n,r);break;case 1:sN(n,n.return);var a=n.stateNode;"function"==typeof a.componentWillUnmount&&sE(n,n.return,a),e(n,r);break;case 27:0!=(2&r)&&ds(n.stateNode,n.type,n.memoizedProps);case 5:sN(n,n.return),5!==n.tag&&27!==n.tag||sP(n),e(n,r);break;case 6:sP(n);break;case 26:sN(n,n.return),a=n.stateNode,null!==n.memoizedState||null===a||s3||a.parentNode.removeChild(a),e(n,r);break;case 22:null===n.memoizedState&&e(n,r);break;case 30:sN(n,n.return),e(n,r);break;case 7:sN(n,n.return);default:e(n,r)}t=t.sibling}}(e,2),s2=r,s3=n),!o&&s4||la(e,o)),4&a&&null!==(t=e.updateQueue)&&null!==(r=t.retryQueue)&&(t.retryQueue=null,ld(e,r));break;case 30:512&a&&(s3||null===n||sN(n,n.return)),a=tu(),o=s9,i=(0x13ffff00&r)===r,l=e.memoizedProps,s9=i&&"none"!==nf(l.default,l.update),lf(t,e,r),lm(e),i&&null!==n&&tc&&(e.flags|=4),s9=o,tc=a;break;case 21:break;case 7:512&a&&(s3||null===n||sN(n,n.return)),n&&null!==n.stateNode&&(n.stateNode._fragmentFiber=e);default:lf(t,e,r),lm(e)}}function lm(e){var t=e.flags;if(2&t){try{for(var r,n=e.return;null!==n;){if(sA(n)){r=n;break}n=n.return}n=null;for(var a=e.return;null!==a;){if(sL(a)){var o=a.stateNode;null===n?n=[o]:n.push(o)}if(sR(a))break;a=a.return}var i=n;if(null==r)throw Error(s(160));switch(r.tag){case 27:var l=r.stateNode,c=sD(e);sq(e,c,l,i);break;case 5:var u=r.stateNode;32&r.flags&&(tC(u,""),r.flags&=-33);var d=sD(e);sq(e,d,u,i);break;case 3:case 4:var f=r.stateNode.containerInfo,p=sD(e);!function e(t,r,n,a){var o=t.tag;if(5===o||6===o)o=t.stateNode,r?(9===n.nodeType?n.body:"HTML"===n.nodeName?n.ownerDocument.body:n).insertBefore(o,r):((r=9===n.nodeType?n.body:"HTML"===n.nodeName?n.ownerDocument.body:n).appendChild(o),null!=(n=n._reactRootContainer)||null!==r.onclick||(r.onclick=tL)),sI(t,a),tc=!0;else if(4!==o&&(27===o&&(sI(t,a),a=null,uP(t.type)&&(n=t.stateNode,r=null)),null!==(t=t.child)))for(e(t,r,n,a),t=t.sibling;null!==t;)e(t,r,n,a),t=t.sibling}(e,p,f,i);break;default:throw Error(s(161))}}catch(t){cM(e,e.return,t)}e.flags&=-3}4096&t&&(e.flags&=-4097)}function lg(e,t){if(9270&t.subtreeFlags)for(t=t.child;null!==t;)lv(t,e),t=t.sibling;else!function e(t,r){for(t=t.child;null!==t;){if(30===t.tag){var n=t.memoizedProps,a=t.stateNode,o=nu(n,a),i=nf(n.default,n.update);if(r)var s=null===(a=a.clones)?null:a.map(uq);else s=t.memoizedState,t.memoizedState=null;a=t;var l=t.child;sH=0,o=s1(a,l,o,o,i,s,!1),0!=(4&t.flags)&&o&&(r||cs(t,n.onUpdate))}else 0!=(0x2000000&t.subtreeFlags)&&e(t,r);t=t.sibling}}(t,!1)}function lv(e,t){var r=e.alternate;if(null===r)sY(e,!1);else switch(e.tag){case 3:if(lt=s8=!1,sB(),lg(t,e),!s8&&!le){if(null!==(e=sV))for(var n=0;n<e.length;n+=3){r=e[n];var a=e[n+1];uM(r,e[n+2]),null!==(r=r.ownerDocument.documentElement)&&r.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+a+")"})}null!==(e=9===(e=t.containerInfo).nodeType?e.documentElement:e.ownerDocument.documentElement)&&""===e.style.viewTransitionName&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),lt=!0}sV=null;break;case 5:default:lg(t,e);break;case 4:n=s8,s8=!1,lg(t,e),s8&&(le=!0),s8=n;break;case 22:null===e.memoizedState&&(null!==r.memoizedState?sY(e,!1):lg(t,e));break;case 30:n=s8,a=sB(),s8=!1,lg(t,e),s8&&(e.flags|=4);var o=e.memoizedProps,i=e.stateNode;t=nu(o,i),i=nu(r.memoizedProps,i);var s=nf(o.default,o.update);"none"===s?t=!1:(o=r.memoizedState,r.memoizedState=null,r=e.child,sH=0,t=s1(e,r,t,i,s,o,!0),sH!==(null===o?0:o.length)&&(e.flags|=32)),0!=(4&e.flags)&&t?(cs(e,e.memoizedProps.onUpdate),sV=a):null!==a&&(a.push.apply(a,sV),sV=a),s8=0!=(32&e.flags)||n}}function lx(e,t){if(8772&t.subtreeFlags)for(t=t.child;null!==t;)ln(e,t.alternate,t),t=t.sibling}function lb(e,t){var r=null;null!==e&&null!==e.memoizedState&&null!==e.memoizedState.cachePool&&(r=e.memoizedState.cachePool.pool),e=null,null!==t.memoizedState&&null!==t.memoizedState.cachePool&&(e=t.memoizedState.cachePool.pool),e!==r&&(null!=e&&e.refCount++,null!=r&&av(r))}function ly(e,t){e=null,null!==t.alternate&&(e=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==e&&(t.refCount++,null!=e&&av(e))}function lw(e,t,r,n){var a=(0x13ffff00&r)===r;if(t.subtreeFlags&(a?10262:10256))for(t=t.child;null!==t;)lk(e,t,r,n),t=t.sibling;else a&&function e(t){for(t=t.child;null!==t;)30===t.tag?sK(t.child,!1):0!=(0x2000000&t.subtreeFlags)&&e(t),t=t.sibling}(t)}function lk(e,t,r,n){var a=(0x13ffff00&r)===r;a&&null===t.alternate&&null!==t.return&&null!==t.return.alternate&&s0(t);var o=t.flags;switch(t.tag){case 0:case 11:case 15:lw(e,t,r,n),2048&o&&sj(9,t);break;case 1:case 31:case 13:default:lw(e,t,r,n);break;case 3:lw(e,t,r,n),a&&lt&&("root"===(e=9===(e=e.containerInfo).nodeType?e.body:"HTML"===e.nodeName?e.ownerDocument.body:e).style.viewTransitionName&&(e.style.viewTransitionName=""),null!==(e=e.ownerDocument.documentElement)&&"none"===e.style.viewTransitionName&&(e.style.viewTransitionName="")),2048&o&&(o=null,null!==t.alternate&&(o=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==o&&(t.refCount++,null!=o&&av(o)));break;case 12:if(2048&o){lw(e,t,r,n),o=t.stateNode;try{var i=t.memoizedProps,s=i.id,l=i.onPostCommit;"function"==typeof l&&l(s,null===t.alternate?"mount":"update",o.passiveEffectDuration,-0)}catch(e){cM(t,t.return,e)}}else lw(e,t,r,n);break;case 23:break;case 22:i=t.stateNode,s=t.alternate,null!==t.memoizedState?(a&&null!==s&&null===s.memoizedState&&s0(s),2&i._visibility?lw(e,t,r,n):l_(e,t)):(a&&null!==s&&null!==s.memoizedState&&s0(t),2&i._visibility?lw(e,t,r,n):(i._visibility|=2,function e(t,r,n,a,o){for(o=o&&0!=(10256&r.subtreeFlags),r=r.child;null!==r;){var i=r,s=i.flags;switch(i.tag){case 0:case 11:case 15:e(t,i,n,a,o),sj(8,i);break;case 23:break;case 22:var l=i.stateNode;null!==i.memoizedState?2&l._visibility?e(t,i,n,a,o):l_(t,i):(l._visibility|=2,e(t,i,n,a,o)),o&&2048&s&&lb(i.alternate,i);break;case 24:e(t,i,n,a,o),o&&2048&s&&ly(i.alternate,i);break;default:e(t,i,n,a,o)}r=r.sibling}}(e,t,r,n,0!=(10256&t.subtreeFlags)))),2048&o&&lb(s,t);break;case 24:lw(e,t,r,n),2048&o&&ly(t.alternate,t);break;case 30:a&&null!==(o=t.alternate)&&(sK(o.child,!0),sK(t.child,!0)),lw(e,t,r,n)}}function l_(e,t){if(10256&t.subtreeFlags)for(t=t.child;null!==t;){var r=t,n=r.flags;switch(r.tag){case 22:l_(e,r),2048&n&&lb(r.alternate,r);break;case 24:l_(e,r),2048&n&&ly(r.alternate,r);break;default:l_(e,r)}t=t.sibling}}var lj=8192;function lS(e,t,r){if(e.subtreeFlags&lj)for(e=e.child;null!==e;)lC(e,t,r),e=e.sibling}function lC(e,t,r){switch(e.tag){case 26:lS(e,t,r),e.flags&lj&&(null!==e.memoizedState?function(e,t,r,n){if("stylesheet"===r.type&&("string"!=typeof n.media||!1!==matchMedia(n.media).matches)&&0==(4&r.state.loading)){if(null===r.instance){var a=dg(n.href),o=t.querySelector(dv(a));if(o){null!==(t=o._p)&&"object"==typeof t&&"function"==typeof t.then&&(e.count++,e=dL.bind(e),t.then(e,e)),r.state.loading|=4,r.instance=o,te(o);return}o=t.ownerDocument||t,n=dx(n),(a=dc.get(a))&&d_(n,a),te(o=o.createElement("link"));var i=o;i._p=new Promise(function(e,t){i.onload=e,i.onerror=t}),um(o,"link",n),r.instance=o}null===e.stylesheets&&(e.stylesheets=new Map),e.stylesheets.set(r,t),(t=r.state.preload)&&0==(3&r.state.loading)&&(e.count++,r=dL.bind(e),t.addEventListener("load",r),t.addEventListener("error",r))}}(r,lp,e.memoizedState,e.memoizedProps):(e=e.stateNode,(0x13ffff40&t)===t&&dz(r,e)));break;case 5:lS(e,t,r),e.flags&lj&&(e=e.stateNode,(0x13ffff40&t)===t&&dz(r,e));break;case 3:case 4:var n=lp;lp=dd(e.stateNode.containerInfo),lS(e,t,r),lp=n;break;case 22:null===e.memoizedState&&(null!==(n=e.alternate)&&null!==n.memoizedState?(n=lj,lj=0x1000000,lS(e,t,r),lj=n):lS(e,t,r));break;case 30:if(0!=(e.flags&lj)&&null!=(n=e.memoizedProps.name)&&"auto"!==n){var a=e.stateNode;a.paired=null,null===sU&&(sU=new Map),sU.set(n,a)}lS(e,t,r);break;default:lS(e,t,r)}}function lE(e){var t=e.alternate;if(null!==t&&null!==(e=t.child)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(null!==e)}}function lT(e){var t=e.deletions;if(0!=(16&e.flags)){if(null!==t)for(var r=0;r<t.length;r++){var n=t[r];s7=n,lI(n,e)}lE(e)}if(10256&e.subtreeFlags)for(e=e.child;null!==e;)lN(e),e=e.sibling}function lN(e){switch(e.tag){case 0:case 11:case 15:lT(e),2048&e.flags&&sS(9,e,e.return);break;case 3:case 12:default:lT(e);break;case 22:var t=e.stateNode;null!==e.memoizedState&&2&t._visibility&&(null===e.return||13!==e.return.tag)?(t._visibility&=-3,function e(t){var r=t.deletions;if(0!=(16&t.flags)){if(null!==r)for(var n=0;n<r.length;n++){var a=r[n];s7=a,lI(a,t)}lE(t)}for(t=t.child;null!==t;){switch((r=t).tag){case 0:case 11:case 15:sS(8,r,r.return),e(r);break;case 22:2&(n=r.stateNode)._visibility&&(n._visibility&=-3,e(r));break;default:e(r)}t=t.sibling}}(e)):lT(e)}}function lI(e,t){for(;null!==s7;){var r=s7;switch(r.tag){case 0:case 11:case 15:sS(8,r,t);break;case 23:case 22:if(null!==r.memoizedState&&null!==r.memoizedState.cachePool){var n=r.memoizedState.cachePool.pool;null!=n&&n.refCount++}break;case 24:av(r.memoizedState.cache)}if(null!==(n=r.child))n.return=r,s7=n;else for(r=e;null!==s7;){var a=(n=s7).sibling,o=n.return;if(!function e(t){var r=t.alternate;null!==r&&(t.alternate=null,e(r)),t.child=null,t.deletions=null,t.sibling=null,5===t.tag&&null!==(r=t.stateNode)&&e5(r),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}(n),n===r){s7=null;break}if(null!==a){a.return=o,s7=a;break}s7=o}}}var lz={getCacheForType:function(e){var t=ac(am),r=t.data.get(e);return void 0===r&&(r=e(),t.data.set(e,r)),r},cacheSignal:function(){return ac(am).controller.signal},units:null},lP="function"==typeof WeakMap?WeakMap:Map,lR=0,lL=null,lO=null,lM=0,lA=0,lD=null,lq=!1,l$=!1,lF=!1,lU=0,lZ=0,lV=0,lB=0,lH=0,lW=0,lK=0,lG=null,lY=null,lX=!1,lQ=0,lJ=0,l0=1/0,l1=null,l2=null,l3=0,l4=null,l5=null,l6=0,l7=0,l8=null,l9=null,ce=null,ct=null,cr=null,cn=0,ca=null;function co(){return 0!=(2&lR)&&0!==lM?lM&-lM:null!==H.T?c2():eW()}function ci(){if(0===lW)if(0==(0x20000000&lM)||nQ){var e=eR;0==(3932160&(eR<<=1))&&(eR=262144),lW=e}else lW=0x20000000;return null!==(e=ot.current)&&(e.flags|=32),lW}function cs(e,t){if(null!=t){var r=e.stateNode,n=r.ref;null===n&&(n=r.ref=uU(nu(e.memoizedProps,r))),null===ct&&(ct=[]),ct.push(t.bind(null,n))}}function cl(e,t,r){(e===lL&&(2===lA||9===lA)||null!==e.cancelPendingCommit)&&(ch(e,0),cd(e,lM,lW,!1)),eF(e,r),(0==(2&lR)||e!==lL)&&(e===lL&&(0==(2&lR)&&(lB|=r),4===lZ&&cd(e,lM,lW,!1)),cG(e))}function cc(e,t,r){if(0!=(6&lR))throw Error(s(327));for(var n=!r&&0==(127&t)&&0==(t&e.expiredLanes)||eA(e,t),a=n?function(e,t){var r=lR;lR|=2;var n=cv(),a=cx();lL!==e||lM!==t?(l1=null,l0=ev()+500,ch(e,t)):l$=eA(e,t);e:for(;;)try{if(0!==lA&&null!==lO){t=lO;var o=lD;t:switch(lA){case 1:lA=0,lD=null,c_(e,t,o,1);break;case 2:case 9:if(aL(o)){lA=0,lD=null,ck(t);break}t=function(){2!==lA&&9!==lA||lL!==e||(lA=7),cG(e)},o.then(t,t);break e;case 3:lA=7;break e;case 4:lA=5;break e;case 7:aL(o)?(lA=0,lD=null,ck(t)):(lA=0,lD=null,c_(e,t,o,7));break;case 5:var i=null;switch(lO.tag){case 26:i=lO.memoizedState;case 5:case 27:var l=lO;if(i?dN(i):l.stateNode.complete){lA=0,lD=null;var c=l.sibling;if(null!==c)lO=c;else{var u=l.return;null!==u?(lO=u,cj(u)):lO=null}break t}}lA=0,lD=null,c_(e,t,o,5);break;case 6:lA=0,lD=null,c_(e,t,o,6);break;case 8:cp(),lZ=6;break e;default:throw Error(s(462))}}for(;null!==lO&&!em();)cw(lO);break}catch(t){cm(e,t)}return(at=ae=null,H.H=n,H.A=a,lR=r,null!==lO)?0:(lL=null,lM=0,nv(),lZ)}(e,t):cy(e,t,!0),o=n;;){if(0===a)l$&&!n&&cd(e,t,0,!1);else{if(r=e.current.alternate,o&&!function(e){for(var t=e;;){var r=t.tag;if((0===r||11===r||15===r)&&16384&t.flags&&null!==(r=t.updateQueue)&&null!==(r=r.stores))for(var n=0;n<r.length;n++){var a=r[n],o=a.getSnapshot;a=a.value;try{if(!rV(o(),a))return!1}catch(e){return!1}}if(r=t.child,16384&t.subtreeFlags&&null!==r)r.return=t,t=r;else{if(t===e)break;for(;null===t.sibling;){if(null===t.return||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}(r)){a=cy(e,t,!1),o=!1;continue}if(2===a){if(o=t,e.errorRecoveryDisabledLanes&o)var i=0;else i=0!=(i=-0x20000001&e.pendingLanes)?i:0x20000000&i?0x20000000:0;if(0!==i){t=i;e:{a=lG;var l=e.current.memoizedState.isDehydrated;if(l&&(ch(e,i).flags|=256),6===(i=cy(e,i,!1)))l||(e.errorRecoveryDisabledLanes=e.errorRecoveryDisabledLanes|o|lW);else if(2!==i){if(lF&&!l){e.errorRecoveryDisabledLanes|=o,lB|=o,a=4;break e}o=lY,lY=a,null!==o&&(null===lY?lY=o:lY.push.apply(lY,o))}a=i}if(o=!1,2!==a)continue}}if(1===a){ch(e,0),cd(e,t,0,!0);break}e:{switch(n=e,o=a){case 0:case 1:throw Error(s(345));case 4:if((4194048&t)!==t&&(0x3c00000&t)!==t)break;case 6:cd(n,t,lW,!lq);break e;case 2:lY=null;break;case 3:case 5:break;default:throw Error(s(329))}if((0x3c00000&t)===t&&10<(a=lQ+300-ev())){if(cd(n,t,lW,!lq),0!==eM(n,0,!0))break e;l6=t,n.timeoutHandle=uC(cu.bind(null,n,r,lY,l1,lX,t,lW,lB,lK,lq,o,"Throttled",-0,0),a);break e}cu(n,r,lY,l1,lX,t,lW,lB,lK,lq,o,null,-0,0)}}break}cG(e)}function cu(e,t,r,n,a,o,i,s,l,c,u,d,f,p){e.timeoutHandle=-1;var h,m,g=t.subtreeFlags,v=(0x13ffff00&o)===o;if(d=null,(v||8192&g||0x1002000==(0x1002000&g))&&(sU=null,lC(t,o,d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:tL}),v&&(g=d,null!=(v=(9===(v=e.containerInfo).nodeType?v:v.ownerDocument).__reactViewTransition)&&(g.count++,g.waitingForViewTransition=!0,g=dL.bind(g),v.finished.then(g,g))),null!==(h=d,m=g=(0x3c00000&o)===o?lQ-ev():(4194048&o)===o?lJ-ev():0,h.stylesheets&&0===h.count&&dA(h,h.stylesheets),g=0<h.count||0<h.imgCount?function(e){var t=setTimeout(function(){if(h.stylesheets&&dA(h,h.stylesheets),h.unsuspend){var e=h.unsuspend;h.unsuspend=null,e()}},6e4+m);0<h.imgBytes&&0===dP&&(dP=62500*function(){if("function"==typeof performance.getEntriesByType){for(var e=0,t=0,r=performance.getEntriesByType("resource"),n=0;n<r.length;n++){var a=r[n],o=a.transferSize,i=a.initiatorType,s=a.duration;if(o&&s&&uv(i)){for(i=0,s=a.responseEnd,n+=1;n<r.length;n++){var l=r[n],c=l.startTime;if(c>s)break;var u=l.transferSize,d=l.initiatorType;u&&uv(d)&&(i+=u*((l=l.responseEnd)<s?1:(s-c)/(l-c)))}if(--n,t+=8*(o+i)/(a.duration/1e3),10<++e)break}}if(0<e)return t/e/1e6}return navigator.connection&&"number"==typeof(e=navigator.connection.downlink)?e:5}());var r=setTimeout(function(){if(h.waitingForImages=!1,0===h.count&&(h.stylesheets&&dA(h,h.stylesheets),h.unsuspend)){var e=h.unsuspend;h.unsuspend=null,e()}},(h.imgBytes>dP?50:800)+m);return h.unsuspend=e,function(){h.unsuspend=null,clearTimeout(t),clearTimeout(r)}}:null))){l6=o,e.cancelPendingCommit=g(cC.bind(null,e,t,o,r,n,a,i,s,l,c,u,d,null,f,p)),cd(e,o,i,!c);return}cC(e,t,o,r,n,a,i,s,l,c,u,d)}function cd(e,t,r,n){var a=eD(e,t),o=0;for(0!=(0x40000000&a)?o=a&~(0x40000000|t):t=a,t&=~(a=lH|lB),o&=~a,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes=e.warmLanes|t|o),n=e.expirationTimes,o=t;0<o;){var i=1<<(a=31-eN(o));n[a]=-1,o&=~i}0!==r&&0!=(261930&t)&&eU(e,r,t)}function cf(){return 0!=(6&lR)||(cY(0,!1),!1)}function cp(){if(null!==lO){if(0===lA)var e=lO.return;else e=lO,at=ae=null,oz(e),a$=null,aF=0,e=lO;for(;null!==e;)s_(e.alternate,e),e=e.return;lO=null}}function ch(e,t){var r=e.timeoutHandle;return -1!==r&&(e.timeoutHandle=-1,uE(r),r=l6,e.pingedLanes|=e.suspendedLanes&r,e.warmLanes&=~r),null!==(r=e.cancelPendingCommit)&&(e.cancelPendingCommit=null,r()),l6=0,cp(),lL=e,lO=r=nE(e.current,null),lM=t,lA=0,lD=null,lq=!1,l$=eA(e,t),lF=!1,lK=lW=lH=lB=lV=lZ=0,lY=lG=null,lX=!1,lU=eD(e,t),nv(),r}function cm(e,t){op=null,H.H=iP,t===aI||t===aP?(t=aD(),lA=3):t===az?(t=aD(),lA=4):lA=t===iG?8:null!==t&&"object"==typeof t&&"function"==typeof t.then?6:1,lD=t,null===lO&&(lZ=1,iV(e,nO(t,e.current)))}function cg(){var e=ot.current;return null===e||((4194048&lM)===lM?null===or:((0x3c00000&lM)===lM||0!=(0x20000000&lM))&&e===or)}function cv(){var e=H.H;return H.H=iP,null===e?iP:e}function cx(){var e=H.A;return H.A=lz,e}function cb(){lZ=4,lq||(4194048&lM)!==lM&&null!==ot.current||(l$=!0),0==(0x7ffffff&lV)&&0==(0x7ffffff&lB)||null===lL||cd(lL,lM,lW,!1)}function cy(e,t,r){var n=lR;lR|=2;var a=cv(),o=cx();(lL!==e||lM!==t)&&(l1=null,ch(e,t)),t=!1;var i=lZ;e:for(;;)try{if(0!==lA&&null!==lO){var s=lO,l=lD;switch(lA){case 8:cp(),i=6;break e;case 3:case 2:case 9:case 6:null===ot.current&&(t=!0);var c=lA;if(lA=0,lD=null,c_(e,s,l,c),r&&l$){i=0;break e}break;default:c=lA,lA=0,lD=null,c_(e,s,l,c)}}(function(){for(;null!==lO;)cw(lO)})(),i=lZ;break}catch(t){cm(e,t)}return t&&e.shellSuspendCounter++,at=ae=null,lR=n,H.H=a,H.A=o,null===lO&&(lL=null,lM=0,nv()),i}function cw(e){var t=sg(e.alternate,e,lU);e.memoizedProps=e.pendingProps,null===t?cj(e):lO=t}function ck(e){var t=e,r=t.alternate;switch(t.tag){case 15:case 0:t=i8(r,t,t.pendingProps,t.type,void 0,lM);break;case 11:t=i8(r,t,t.pendingProps,t.type.render,t.ref,lM);break;case 5:oz(t);var n=t;n===nY&&(nQ?(n4(n),5===n.tag&&null!=n.stateNode&&(nX=n.stateNode)):(n4(n),nQ=!0));default:s_(r,t),t=sg(r,t=lO=nT(t,lU),lU)}e.memoizedProps=e.pendingProps,null===t?cj(e):lO=t}function c_(e,t,r,n){at=ae=null,oz(t),a$=null,aF=0;var a=t.return;try{if(function(e,t,r,n,a){if(r.flags|=32768,null!==n&&"object"==typeof n&&"function"==typeof n.then){if(null!==(t=r.alternate)&&ai(t,r,a,!0),null!==(r=ot.current)){switch(r.tag){case 31:case 13:case 19:return null===or?cb():null===r.alternate&&0===lZ&&(lZ=3),r.flags&=-257,r.flags|=65536,r.lanes=a,n===aR?r.flags|=16384:(null===(t=r.updateQueue)?r.updateQueue=new Set([n]):t.add(n),cA(e,n,a)),!1;case 22:return r.flags|=65536,n===aR?r.flags|=16384:(null===(t=r.updateQueue)?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},r.updateQueue=t):null===(r=t.retryQueue)?t.retryQueue=new Set([n]):r.add(n),cA(e,n,a)),!1}throw Error(s(435,r.tag))}return cA(e,n,a),cb(),!1}if(nQ)return null!==(t=ot.current)?(0==(65536&t.flags)&&(t.flags|=256),t.flags|=65536,t.lanes=a,n!==n1&&n8(nO(e=Error(s(422),{cause:n}),r))):(n!==n1&&n8(nO(t=Error(s(423),{cause:n}),r)),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,n=nO(n,r),a=iH(e.stateNode,n,a),a0(e,a),4!==lZ&&(lZ=2)),!1;var o=Error(s(520),{cause:n});if(o=nO(o,r),null===lG?lG=[o]:lG.push(o),4!==lZ&&(lZ=2),null===t)return!0;n=nO(n,r),r=t;do{switch(r.tag){case 3:return r.flags|=65536,e=a&-a,r.lanes|=e,e=iH(r.stateNode,n,e),a0(r,e),!1;case 1:if(t=r.type,o=r.stateNode,0==(128&r.flags)&&("function"==typeof t.getDerivedStateFromError||null!==o&&"function"==typeof o.componentDidCatch&&(null===l2||!l2.has(o))))return r.flags|=65536,a&=-a,r.lanes|=a,iK(a=iW(a),e,r,n),a0(r,a),!1;break;case 22:if(null!==r.memoizedState)return r.flags|=65536,!1}r=r.return}while(null!==r);return!1}(e,a,t,r,lM)){lZ=1,iV(e,nO(r,e.current)),lO=null;return}}catch(t){if(null!==a)throw lO=a,t;lZ=1,iV(e,nO(r,e.current)),lO=null;return}32768&t.flags?(nQ||1===n?e=!0:l$||0!=(0x20000000&lM)?e=!1:(lq=e=!0,(2===n||9===n||3===n||6===n)&&null!==(n=ot.current)&&13===n.tag&&(n.flags|=16384)),cS(t,e)):cj(t)}function cj(e){var t=e;do{if(0!=(32768&t.flags))return void cS(t,lq);e=t.return;var r=function(e,t,r){var n=t.pendingProps;switch(nK(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return sk(t),null;case 3:return r=t.stateNode,n=null,null!==e&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),an(am),eo(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(null===e||null===e.child)&&(n5(t)?sv(t):null===e||e.memoizedState.isDehydrated&&0==(256&t.flags)||(t.flags|=1024,n7())),sk(t),null;case 26:var a=t.type,o=t.memoizedState;return null===e?(sv(t),null!==o?(sk(t),sb(t,o)):(sk(t),sx(t,a,null,n,r))):o?o!==e.memoizedState?(sv(t),sk(t),sb(t,o)):(sk(t),t.flags&=-0x1000001):((e=e.memoizedProps)!==n&&sv(t),sk(t),sx(t,a,e,n,r)),null;case 27:if(es(t),r=er.current,a=t.type,null!==e&&null!=t.stateNode)e.memoizedProps!==n&&sv(t);else{if(!n){if(null===t.stateNode)throw Error(s(166));return sk(t),t.subtreeFlags&=-0x2000001,null}e=ee.current,n5(t)?n3(t,e):(t.stateNode=e=di(a,n,r),sv(t))}return sk(t),t.subtreeFlags&=-0x2000001,null;case 5:if(es(t),a=t.type,null!==e&&null!=t.stateNode)e.memoizedProps!==n&&sv(t);else{if(!n){if(null===t.stateNode)throw Error(s(166));return sk(t),t.subtreeFlags&=-0x2000001,null}if(o=ee.current,n5(t))n3(t,o);else{var i=uy(er.current);switch(o){case 1:o=i.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:o=i.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":o=i.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":o=i.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":(o=i.createElement("div")).innerHTML="<script><\/script>",o=o.removeChild(o.firstChild);break;case"select":o="string"==typeof n.is?i.createElement("select",{is:n.is}):i.createElement("select"),n.multiple?o.multiple=!0:n.size&&(o.size=n.size);break;default:o="string"==typeof n.is?i.createElement(a,{is:n.is}):i.createElement(a)}}o[eY]=t,o[eX]=n;e:for(i=t.child;null!==i;){if(5===i.tag||6===i.tag)o.appendChild(i.stateNode);else if(4!==i.tag&&27!==i.tag&&null!==i.child){i.child.return=i,i=i.child;continue}if(i===t)break;for(;null===i.sibling;){if(null===i.return||i.return===t)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}switch(t.stateNode=o,um(o,a,n),a){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break;case"img":n=!0;break;default:n=!1}n&&sv(t)}}return sk(t),t.subtreeFlags&=-0x2000001,sx(t,t.type,null===e?null:e.memoizedProps,t.pendingProps,r),null;case 6:if(e&&null!=t.stateNode)e.memoizedProps!==n&&sv(t);else{if("string"!=typeof n&&null===t.stateNode)throw Error(s(166));if(e=er.current,n5(t)){if(e=t.stateNode,r=t.memoizedProps,n=null,null!==(a=nY))switch(a.tag){case 27:case 5:n=a.memoizedProps}e[eY]=t,(e=!!(e.nodeValue===r||null!==n&&!0===n.suppressHydrationWarning||uf(e.nodeValue,r)))||n2(t,!0)}else(e=uy(e).createTextNode(n))[eY]=t,t.stateNode=e}return sk(t),null;case 31:if(r=t.memoizedState,null===e||null!==e.memoizedState){if(n=n5(t),null!==r){if(null===e){if(!n)throw Error(s(318));if(!(e=null!==(e=t.memoizedState)?e.dehydrated:null))throw Error(s(557));e[eY]=t}else n6(),0==(128&t.flags)&&(t.memoizedState=null),t.flags|=4;sk(t),e=!1}else r=n7(),null!==e&&null!==e.memoizedState&&(e.memoizedState.hydrationErrors=r),e=!0;if(!e){if(256&t.flags)return os(t),t;return os(t),null}if(0!=(128&t.flags))throw Error(s(558))}return sk(t),null;case 13:if(n=t.memoizedState,null===e||null!==e.memoizedState&&null!==e.memoizedState.dehydrated){if(a=n5(t),null!==n&&null!==n.dehydrated){if(null===e){if(!a)throw Error(s(318));if(!(a=null!==(a=t.memoizedState)?a.dehydrated:null))throw Error(s(317));a[eY]=t}else n6(),0==(128&t.flags)&&(t.memoizedState=null),t.flags|=4;sk(t),a=!1}else a=n7(),null!==e&&null!==e.memoizedState&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a){if(256&t.flags)return os(t),t;return os(t),null}}if(os(t),0!=(128&t.flags))return t.lanes=r,t;return r=null!==n,e=null!==e&&null!==e.memoizedState,r&&(n=t.child,a=null,null!==n.alternate&&null!==n.alternate.memoizedState&&null!==n.alternate.memoizedState.cachePool&&(a=n.alternate.memoizedState.cachePool.pool),o=null,null!==n.memoizedState&&null!==n.memoizedState.cachePool&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048)),r!==e&&r&&(t.child.flags|=8192),sy(t,t.updateQueue),sk(t),null;case 4:return eo(),null===e&&ur(t.stateNode.containerInfo),t.flags|=0x4000000,sk(t),null;case 10:return an(t.type),sk(t),null;case 19:if(ou(t),null===(n=t.memoizedState))return sk(t),null;if(a=0!=(128&t.flags),null===(o=n.rendering))if(a)sw(n,!1);else{if(0!==lZ||null!==e&&0!=(128&e.flags))for(e=t.child;null!==e;){if(null!==(o=od(e))){for(t.flags|=128,sw(n,!1),t.updateQueue=e=o.updateQueue,sy(t,e),t.subtreeFlags=0,e=r,r=t.child;null!==r;)nT(r,e),r=r.sibling;return oc(t,1&ol.current|2),nQ&&nB(t,n.treeForkCount),t.child}e=e.sibling}null!==n.tail&&ev()>l0&&(t.flags|=128,a=!0,sw(n,!1),t.lanes=4194304)}else{if(!a)if(null!==(e=od(o))){if(t.flags|=128,a=!0,t.updateQueue=e=e.updateQueue,sy(t,e),sw(n,!0),null===n.tail&&"collapsed"!==n.tailMode&&"visible"!==n.tailMode&&!o.alternate&&!nQ)return sk(t),null}else 2*ev()-n.renderingStartTime>l0&&0x20000000!==r&&(t.flags|=128,a=!0,sw(n,!1),t.lanes=4194304);n.isBackwards?(o.sibling=t.child,t.child=o):(null!==(e=n.last)?e.sibling=o:t.child=o,n.last=o)}if(null!==n.tail){e=n.tail;e:{for(r=e;null!==r;){if(null!==r.alternate){r=!1;break e}r=r.sibling}r=!0}return n.rendering=e,n.tail=e.sibling,n.renderingStartTime=ev(),e.sibling=null,o=ol.current,o=a?1&o|2:1&o,"visible"===n.tailMode||"collapsed"===n.tailMode||!r||nQ?oc(t,o):(r=o,J(ot,t),J(ol,r),null===or&&(or=t)),nQ&&nB(t,n.treeForkCount),e}return sk(t),null;case 22:case 23:return os(t),oe(),n=null!==t.memoizedState,null!==e?null!==e.memoizedState!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?0!=(0x20000000&r)&&0==(128&t.flags)&&(sk(t),6&t.subtreeFlags&&(t.flags|=8192)):sk(t),null!==(r=t.updateQueue)&&sy(t,r.retryQueue),r=null,null!==e&&null!==e.memoizedState&&null!==e.memoizedState.cachePool&&(r=e.memoizedState.cachePool.pool),n=null,null!==t.memoizedState&&null!==t.memoizedState.cachePool&&(n=t.memoizedState.cachePool.pool),n!==r&&(t.flags|=2048),null!==e&&Q(aC),null;case 24:return r=null,null!==e&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),an(am),sk(t),null;case 25:return null;case 30:return t.flags|=0x2000000,sk(t),null}throw Error(s(156,t.tag))}(t.alternate,t,lU);if(null!==r){lO=r;return}if(null!==(t=t.sibling)){lO=t;return}lO=t=e}while(null!==t);0===lZ&&(lZ=5)}function cS(e,t){do{var r=function(e,t){switch(nK(t),t.tag){case 1:return 65536&(e=t.flags)?(t.flags=-65537&e|128,t):null;case 3:return an(am),eo(),0!=(65536&(e=t.flags))&&0==(128&e)?(t.flags=-65537&e|128,t):null;case 26:case 27:case 5:return es(t),null;case 31:if(null!==t.memoizedState){if(os(t),null===t.alternate)throw Error(s(340));n6()}return 65536&(e=t.flags)?(t.flags=-65537&e|128,t):null;case 13:if(os(t),null!==(e=t.memoizedState)&&null!==e.dehydrated){if(null===t.alternate)throw Error(s(340));n6()}return 65536&(e=t.flags)?(t.flags=-65537&e|128,t):null;case 19:return ou(t),65536&(e=t.flags)?(t.flags=-65537&e|128,null!==(e=t.memoizedState)&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return eo(),null;case 10:return an(t.type),null;case 22:case 23:return os(t),oe(),null!==e&&Q(aC),65536&(e=t.flags)?(t.flags=-65537&e|128,t):null;case 24:return an(am),null;default:return null}}(e.alternate,e);if(null!==r){r.flags&=32767,lO=r;return}if(null!==(r=e.return)&&(r.flags|=32768,r.subtreeFlags=0,r.deletions=null),!t&&null!==(e=e.sibling)){lO=e;return}lO=e=r}while(null!==e);lZ=6,lO=null}function cC(e,t,r,n,a,o,i,l,c,u,d,f){e.cancelPendingCommit=null;do cR();while(0!==l3);if(0!=(6&lR))throw Error(s(327));if(null!==t){if(t===e.current)throw Error(s(177));e===lL&&(lO=lL=null,lM=0),l5=t,l4=e,l6=r,l8=a,l9=n,function(e,t,r,n,a,o,i){var s,l=t.lanes|t.childLanes;if(l7=l,!function(e,t,r,n,a,o){var i=e.pendingLanes;e.pendingLanes=r,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=r,e.entangledLanes&=r,e.errorRecoveryDisabledLanes&=r,e.shellSuspendCounter=0;var s=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(r=i&~r;0<r;){var u=31-eN(r),d=1<<u;s[u]=0,l[u]=-1;var f=c[u];if(null!==f)for(c[u]=null,u=0;u<f.length;u++){var p=f[u];null!==p&&(p.lane&=-0x20000001)}r&=~d}0!==n&&eU(e,n,0),0!==o&&0===a&&0!==e.tag&&(e.suspendedLanes|=o&~(i&~t))}(e,r,l|=ng,n,a,o),ct=null,(0x13ffff00&r)===r?(s=e.transitionTypes,e.transitionTypes=null,cr=s,n=10262):(cr=null,n=10256),0!=(t.subtreeFlags&n)||0!=(t.flags&n)?(e.callbackNode=null,e.callbackPriority=0,ep(ew,function(){return cL(),null})):(e.callbackNode=null,e.callbackPriority=0),sF=!1,n=0!=(13878&t.flags),0!=(13878&t.subtreeFlags)||n){n=H.T,H.T=null,a=W.p,W.p=2,o=lR,lR|=4;try{!function(e,t,r){if(e=e.containerInfo,ux=dH,rY(e=rG(e))){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{var a=(n=(n=e.ownerDocument)&&n.defaultView||window).getSelection&&n.getSelection();if(a&&0!==a.rangeCount){n=a.anchorNode;var o,i=a.anchorOffset,s=a.focusNode;a=a.focusOffset;try{n.nodeType,s.nodeType}catch(e){n=null;break e}var l=0,c=-1,u=-1,d=0,f=0,p=e,h=null;t:for(;;){for(;p!==n||0!==i&&3!==p.nodeType||(c=l+i),p!==s||0!==a&&3!==p.nodeType||(u=l+a),3===p.nodeType&&(l+=p.nodeValue.length),null!==(o=p.firstChild);)h=p,p=o;for(;;){if(p===e)break t;if(h===n&&++d===i&&(c=l),h===s&&++f===a&&(u=l),null!==(o=p.nextSibling))break;h=(p=h).parentNode}p=o}n=-1===c||-1===u?null:{start:c,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(ub={focusedElem:e,selectionRange:n},dH=!1,r=(0x13ffff00&r)===r,s7=t,t=r?9270:1024;null!==s7;){if(e=s7,r&&null!==(n=e.deletions))for(i=0;i<n.length;i++)r&&sQ(n[i]);if(null===e.alternate&&0!=(2&e.flags))r&&sZ(e),lr(r);else{if(22===e.tag){if(n=e.alternate,null!==e.memoizedState){null!==n&&null===n.memoizedState&&r&&sQ(n),lr(r);continue}else if(null!==n&&null!==n.memoizedState){r&&sZ(e),lr(r);continue}}n=e.child,0!=(e.subtreeFlags&t)&&null!==n?(n.return=e,s7=n):(r&&function e(t){for(t=t.child;null!==t;){if(30===t.tag){var r=t.memoizedProps,n=nu(r,t.stateNode);r=nf(r.default,r.update),t.flags&=-5,"none"!==r&&sW(t,n,r,t.memoizedState=[],!1)}else 0!=(0x2000000&t.subtreeFlags)&&e(t);t=t.sibling}}(e),lr(r))}}sU=null}(e,t,r)}finally{lR=o,W.p=a,H.T=n}}l3=1,sF?ce=function(e,t,r,n,a,o,i,s,l){var c=9===t.nodeType?t:t.ownerDocument;try{var u=c.startViewTransition({update:function(){var t=c.defaultView,r=t.navigation&&t.navigation.transition,i=c.fonts.status;n();var s=[];if("loaded"===i&&(c.documentElement.clientHeight,"loading"===c.fonts.status&&s.push(c.fonts.ready)),i=s.length,null!==e)for(var l=e.suspenseyImages,u=0,d=0;d<l.length;d++){var f=l[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if((u+=dI(f))>dP){s.length=i;break}f=new Promise(u$.bind(f)),s.push(f)}}}return 0<s.length?(t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(a,a),(r?Promise.allSettled([r.finished,t]):t).then(o,o)):(a(),r)?r.finished.then(o,o):void o()},types:r});c.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=c.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var r=e[t],n=r.effect,a=n.pseudoElement;if(null!=a&&a.startsWith("::view-transition")){d.push(r),r=n.getKeyframes();for(var o=a=void 0,s=!0,l=0;l<r.length;l++){var u=r[l],f=u.width;if(void 0===a)a=f;else if(a!==f){s=!1;break}if(f=u.height,void 0===o)o=f;else if(o!==f){s=!1;break}delete u.width,delete u.height,"none"===u.transform&&delete u.transform}s&&void 0!==a&&void 0!==o&&(n.setKeyframes(r),(s=getComputedStyle(n.target,n.pseudoElement)).width!==a||s.height!==o)&&((s=r[0]).width=a,s.height=o,(s=r[r.length-1]).width=a,s.height=o,n.setKeyframes(r))}}i()},function(e){c.__reactViewTransition===u&&(c.__reactViewTransition=null);try{if("object"==typeof e&&null!==e&&"InvalidStateError"===e.name)switch(e.message){case"Transition was aborted because of invalid state":case"Transition was aborted because of invalid state.":case"Transition was aborted because of invalid state. Document hidden":case"Transition was aborted because of invalid state. Viewport size changed":case"Skipped ViewTransition due to document being hidden":case"Skipped view transition due to viewport resize":case"View transition was skipped because document visibility state is hidden.":case"Skipping view transition because document visibility state has become hidden.":case"Skipping view transition because viewport size changed.":e=null}null!==e&&l(e)}finally{n(),a(),i()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();c.__reactViewTransition===u&&(c.__reactViewTransition=null),s()}),u}catch(e){return n(),a(),i(),null}}(i,e.containerInfo,cr,cN,cI,cT,cz,cL,cE,null,null):(cN(),cI(),cz())}(e,t,r,i,l,c,f)}}function cE(e){0!==l3&&(0,l4.onRecoverableError)(e,{componentStack:null})}function cT(){3===l3&&(l3=0,lv(l5,l4),l3=4)}function cN(){if(1===l3){l3=0;var e=l4,t=l5,r=l6,n=0!=(13878&t.flags);if(0!=(13878&t.subtreeFlags)||n){n=H.T,H.T=null;var a=W.p;W.p=2;var o=lR;lR|=4;try{s9=le=!1,lh(t,e,r),r=ub;var i=rG(e.containerInfo),s=r.focusedElem,l=r.selectionRange;if(i!==s&&s&&s.ownerDocument&&function e(t,r){return!!t&&!!r&&(t===r||(!t||3!==t.nodeType)&&(r&&3===r.nodeType?e(t,r.parentNode):"contains"in t?t.contains(r):!!t.compareDocumentPosition&&!!(16&t.compareDocumentPosition(r))))}(s.ownerDocument.documentElement,s)){if(null!==l&&rY(s)){var c=l.start,u=l.end;if(void 0===u&&(u=c),"selectionStart"in s)s.selectionStart=c,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),h=s.textContent.length,m=Math.min(l.start,h),g=void 0===l.end?m:Math.min(l.end,h);!p.extend&&m>g&&(i=g,g=m,m=i);var v=rK(s,m),x=rK(s,g);if(v&&x&&(1!==p.rangeCount||p.anchorNode!==v.node||p.anchorOffset!==v.offset||p.focusNode!==x.node||p.focusOffset!==x.offset)){var b=d.createRange();b.setStart(v.node,v.offset),p.removeAllRanges(),m>g?(p.addRange(b),p.extend(x.node,x.offset)):(b.setEnd(x.node,x.offset),p.addRange(b))}}}}for(d=[],p=s;p=p.parentNode;)1===p.nodeType&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for("function"==typeof s.focus&&s.focus(),s=0;s<d.length;s++){var y=d[s];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}dH=!!ux,ub=ux=null}finally{lR=o,W.p=a,H.T=n}}e.current=t,l3=2}}function cI(){if(2===l3){l3=0;var e=l4,t=l5,r=0!=(8772&t.flags);if(0!=(8772&t.subtreeFlags)||r){r=H.T,H.T=null;var n=W.p;W.p=2;var a=lR;lR|=4;try{ln(e,t.alternate,t)}finally{lR=a,W.p=n,H.T=r}}l3=3}}function cz(){if(4===l3||3===l3){l3=0;var e=ce;ce=null,eg();var t=l4,r=l5,n=l6,a=l9,o=(0x13ffff00&n)===n?10262:10256;if(0!=(r.subtreeFlags&o)||0!=(r.flags&o)?l3=5:(l3=0,l5=l4=null,cP(t,t.pendingLanes)),0===(o=t.pendingLanes)&&(l2=null),eH(n),r=r.stateNode,eE&&"function"==typeof eE.onCommitFiberRoot)try{eE.onCommitFiberRoot(eC,r,void 0,128==(128&r.current.flags))}catch(e){}if(null!==a){r=H.T,o=W.p,W.p=2,H.T=null;try{for(var i=t.onRecoverableError,s=0;s<a.length;s++){var l=a[s];i(l.value,{componentStack:l.stack})}}finally{H.T=r,W.p=o}}if(a=ct,i=cr,cr=null,null!==a&&(ct=null,null===i&&(i=[]),null!==e))for(l=0;l<a.length;l++)void 0!==(r=(0,a[l])(i))&&e.finished.finally(r);0!=(3&l6)&&cR(),cG(t),o=t.pendingLanes,0!=(261930&n)&&0!=(42&o)?t===ca?cn++:(cn=0,ca=t):(cn=0,ca=null),cY(0,!1)}}function cP(e,t){0==(e.pooledCacheLanes&=t)&&null!=(t=e.pooledCache)&&(e.pooledCache=null,av(t))}function cR(){return null!==ce&&(ce.skipTransition(),ce=null),cN(),cI(),cz(),cL()}function cL(){if(5!==l3)return!1;var e=l4,t=l7;l7=0;var r=eH(l6),n=H.T,a=W.p;try{W.p=32>r?32:r,H.T=null,r=l8,l8=null;var o=l4,i=l6;if(l3=0,l5=l4=null,l6=0,0!=(6&lR))throw Error(s(331));var l=lR;if(lR|=4,lN(o.current),lk(o,o.current,i,r),lR=l,cY(0,!1),eE&&"function"==typeof eE.onPostCommitFiberRoot)try{eE.onPostCommitFiberRoot(eC,o)}catch(e){}return!0}finally{W.p=a,H.T=n,cP(e,t)}}function cO(e,t,r){t=nO(r,t),t=iH(e.stateNode,t,2),null!==(e=aQ(e,t,2))&&(eF(e,2),cG(e))}function cM(e,t,r){if(3===e.tag)cO(e,e,r);else for(;null!==t;){if(3===t.tag){cO(t,e,r);break}if(1===t.tag){var n=t.stateNode;if("function"==typeof t.type.getDerivedStateFromError||"function"==typeof n.componentDidCatch&&(null===l2||!l2.has(n))){e=nO(r,e),null!==(n=aQ(t,r=iW(2),2))&&(iK(r,n,t,e),eF(n,2),cG(n));break}}t=t.return}}function cA(e,t,r){var n=e.pingCache;if(null===n){n=e.pingCache=new lP;var a=new Set;n.set(t,a)}else void 0===(a=n.get(t))&&(a=new Set,n.set(t,a));a.has(r)||(lF=!0,a.add(r),e=cq.bind(null,e,t,r),cD(t,e))}function cD(e,t){if("function"!=typeof Promise)e.then(t,t);else{var r=tL;new Promise(function(e){r=e}).then(t),t=function(){return r()},e.then(t,t)}}function cq(e,t,r){var n=e.pingCache;null!==n&&n.delete(t),e.pingedLanes|=e.suspendedLanes&r,e.warmLanes&=~r,lL===e&&(lM&r)===r&&((4===lZ||3===lZ&&(0x3c00000&lM)===lM&&300>ev()-lQ)&&0==(2&lR)?ch(e,0):lH|=r,lK===lM&&(lK=0)),cG(e)}function c$(e,t){0===t&&(t=eq()),null!==(e=ny(e,t))&&(eF(e,t),cG(e))}function cF(e){var t=e.memoizedState,r=0;null!==t&&(r=t.retryLane),c$(e,r)}function cU(e,t){var r=0;switch(e.tag){case 31:case 13:var n=e.stateNode,a=e.memoizedState;null!==a&&(r=a.retryLane);break;case 19:n=e.stateNode;break;case 22:if(null===(n=e.stateNode))return;n=n._retryCache;break;default:throw Error(s(314))}null!==n&&n.delete(t),c$(e,r)}var cZ=null,cV=null,cB=!1,cH=!1,cW=!1,cK=0;function cG(e){e!==cV&&null===e.next&&(null===cV?cZ=cV=e:cV=cV.next=e),cH=!0,cB||(cB=!0,uI(function(){0!=(6&lR)?ep(eb,cX):cQ()}))}function cY(e,t){if(!cW&&cH){cW=!0;do for(var r=!1,n=cZ;null!==n;){if(!t)if(0!==e){var a=n.pendingLanes;if(0===a)var o=0;else{var i=n.suspendedLanes,s=n.pingedLanes;o=0xc000095&(o=(1<<31-eN(42|e)+1)-1&(a&~(i&~s)))?0xc000095&o|1:o?2|o:0}0!==o&&(r=!0,c1(n,o))}else o=lM,0==(3&(o=eM(n,n===lL?o:0,null!==n.cancelPendingCommit||-1!==n.timeoutHandle)))||eA(n,o)||(r=!0,c1(n,o));n=n.next}while(r);cW=!1}}function cX(){cQ()}function cQ(){cH=cB=!1;var e,t=0;0===cK||((e=window.event)&&"popstate"===e.type?e===uS||(uS=e,0):(uS=null,1))||(t=cK);for(var r=ev(),n=null,a=cZ;null!==a;){var o=a.next,i=cJ(a,r);0===i?(a.next=null,null===n?cZ=o:n.next=o,null===o&&(cV=n)):(n=a,(0!==t||0!=(3&i))&&(cH=!0)),a=o}0!==l3&&5!==l3||cY(t,!1),0!==cK&&(cK=0)}function cJ(e,t){for(var r=e.suspendedLanes,n=e.pingedLanes,a=e.expirationTimes,o=-0x3c00001&e.pendingLanes;0<o;){var i=31-eN(o),s=1<<i,l=a[i];-1===l?(0==(s&r)||0!=(s&n))&&(a[i]=function(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return -1}}(s,t)):l<=t&&(e.expiredLanes|=s),o&=~s}if(t=lL,r=lM,r=eM(e,e===t?r:0,null!==e.cancelPendingCommit||-1!==e.timeoutHandle),n=e.callbackNode,0===r||e===t&&(2===lA||9===lA)||null!==e.cancelPendingCommit)return null!==n&&null!==n&&eh(n),e.callbackNode=null,e.callbackPriority=0;if(0==(3&r)||eA(e,r)){if((t=r&-r)===e.callbackPriority)return t;switch(null!==n&&eh(n),eH(r)){case 2:case 8:r=ey;break;case 32:default:r=ew;break;case 0x10000000:r=e_}return r=ep(r,n=c0.bind(null,e)),e.callbackPriority=t,e.callbackNode=r,t}return null!==n&&null!==n&&eh(n),e.callbackPriority=2,e.callbackNode=null,2}function c0(e,t){if(0!==l3&&5!==l3)return e.callbackNode=null,e.callbackPriority=0,null;var r=e.callbackNode;if(cR()&&e.callbackNode!==r)return null;var n=lM;return 0===(n=eM(e,e===lL?n:0,null!==e.cancelPendingCommit||-1!==e.timeoutHandle))?null:(cc(e,n,t),cJ(e,ev()),null!=e.callbackNode&&e.callbackNode===r?c0.bind(null,e):null)}function c1(e,t){if(cR())return null;cc(e,t,!0)}function c2(){if(0===cK){var e=ak;0===e&&(e=eP,0==(261888&(eP<<=1))&&(eP=256)),cK=e}return cK}function c3(e){return null==e||"symbol"==typeof e||"boolean"==typeof e?null:"function"==typeof e?e:tR(e)}for(var c4=0;c4<ns.length;c4++){var c5=ns[c4];nl(c5.toLowerCase(),"on"+(c5[0].toUpperCase()+c5.slice(1)))}nl(r8,"onAnimationCancel"),nl(r9,"onAnimationEnd"),nl(ne,"onAnimationIteration"),nl(nt,"onAnimationStart"),nl("dblclick","onDoubleClick"),nl("focusin","onFocus"),nl("focusout","onBlur"),nl(nr,"onTransitionRun"),nl(nn,"onTransitionStart"),nl(na,"onTransitionCancel"),nl(no,"onTransitionEnd"),to("onMouseEnter",["mouseout","mouseover"]),to("onMouseLeave",["mouseout","mouseover"]),to("onPointerEnter",["pointerout","pointerover"]),to("onPointerLeave",["pointerout","pointerover"]),ta("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ta("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ta("onBeforeInput",["compositionend","keypress","textInput","paste"]),ta("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ta("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ta("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var c6="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),c7=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(c6));function c8(e,t){t=0!=(4&t);for(var r=0;r<e.length;r++){var n=e[r],a=n.event;n=n.listeners;e:{var o=void 0;if(t)for(var i=n.length-1;0<=i;i--){var s=n[i],l=s.instance,c=s.currentTarget;if(s=s.listener,l!==o&&a.isPropagationStopped())break e;o=s,a.currentTarget=c;try{o(a)}catch(e){np(e)}a.currentTarget=null,o=l}else for(i=0;i<n.length;i++){if(l=(s=n[i]).instance,c=s.currentTarget,s=s.listener,l!==o&&a.isPropagationStopped())break e;o=s,a.currentTarget=c;try{o(a)}catch(e){np(e)}a.currentTarget=null,o=l}}}}function c9(e,t){var r=t[eJ];void 0===r&&(r=t[eJ]=new Set);var n=e+"__bubble";r.has(n)||(un(t,e,2,!1),r.add(n))}function ue(e,t,r){var n=0;t&&(n|=4),un(r,e,n,t)}var ut="_reactListening"+Math.random().toString(36).slice(2);function ur(e){if(!e[ut]){e[ut]=!0,tr.forEach(function(t){"selectionchange"!==t&&(c7.has(t)||ue(t,!1,e),ue(t,!0,e))});var t=9===e.nodeType?e:e.ownerDocument;null===t||t[ut]||(t[ut]=!0,ue("selectionchange",!1,t))}}function un(e,t,r,n){switch(dJ(t)){case 2:var a=dW;break;case 8:a=dK;break;default:a=dG}r=a.bind(null,t,r,e),a=void 0,tV&&("touchstart"===t||"touchmove"===t||"wheel"===t)&&(a=!0),n?void 0!==a?e.addEventListener(t,r,{capture:!0,passive:a}):e.addEventListener(t,r,!0):void 0!==a?e.addEventListener(t,r,{passive:a}):e.addEventListener(t,r,!1)}function ua(e,t,r,n,a){var o=n;if(0==(1&t)&&0==(2&t)&&null!==n)e:for(;;){if(null===n)return;var i=n.tag;if(3===i||4===i){var s=n.stateNode.containerInfo;if(s===a)break;if(4===i)for(i=n.return;null!==i;){var c=i.tag;if((3===c||4===c)&&i.stateNode.containerInfo===a)return;i=i.return}for(;null!==s;){if(null===(i=e6(s)))return;if(5===(c=i.tag)||6===c||26===c||27===c){n=o=i;continue e}s=s.parentNode}}n=n.return}tF(function(){var n=o,a=tM(r),i=[];e:{var s=ni.get(e);if(void 0!==s){var c=t6,u=e;switch(e){case"keypress":if(0===tY(r))break e;case"keydown":case"keyup":c=rd;break;case"focusin":u="focus",c=rr;break;case"focusout":u="blur",c=rr;break;case"beforeblur":case"afterblur":c=rr;break;case"click":if(2===r.button)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":c=re;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":c=rt;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":c=rh;break;case r8:case r9:case ne:case nt:c=rn;break;case na:case no:case nr:case nn:c=rm;break;case"scroll":case"scrollend":c=t8;break;case"wheel":c=rg;break;case"copy":case"cut":case"paste":c=ra;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":c=rf;break;case"submit":c=rp;break;case"toggle":case"beforetoggle":c=rv}var d=0!=(4&t),f=!d&&("scroll"===e||"scrollend"===e||"toggle"===e||"beforetoggle"===e),p=d?null!==s?s+"Capture":null:s;d=[];for(var h,m=n;null!==m;){var g=m;if(h=g.stateNode,5!==(g=g.tag)&&26!==g&&27!==g||null===h||null===p||null!=(g=tU(m,p))&&d.push(uo(m,g,h)),f)break;m=m.return}0<d.length&&(s=new c(s,u,null,r,a),i.push({event:s,listeners:d}))}}if(0==(7&t)){c="mouseover"===e||"pointerover"===e,s="mouseout"===e||"pointerout"===e,!(c&&r!==tO&&(u=r.relatedTarget||r.fromElement)&&(e6(u)||u[eQ]))&&(s||c)&&(u=a.window===a?a:(c=a.ownerDocument)?c.defaultView||c.parentWindow:window,s?(c=r.relatedTarget||r.toElement,s=n,null!==(c=c?e6(c):null)&&(f=l(c),d=c.tag,c!==f||5!==d&&27!==d&&6!==d)&&(c=null)):(s=null,c=n),s!==c&&(d=re,g="onMouseLeave",p="onMouseEnter",m="mouse",("pointerout"===e||"pointerover"===e)&&(d=rf,g="onPointerLeave",p="onPointerEnter",m="pointer"),f=null==s?u:e8(s),h=null==c?u:e8(c),(u=new d(g,m+"leave",s,r,a)).target=f,u.relatedTarget=h,g=null,e6(a)===n&&((d=new d(p,m+"enter",c,r,a)).target=h,d.relatedTarget=f,g=d),f=g,d=s&&c?k(s,c,us):null,null!==s&&ul(i,u,s,d,!1),null!==c&&null!==f&&ul(i,f,c,d,!0)));e:{if("select"===(c=(s=n?e8(n):window).nodeName&&s.nodeName.toLowerCase())||"input"===c&&"file"===s.type)var v,x=rL;else if(rT(s))if(rO)x=rZ;else{x=rF;var b=r$}else(c=s.nodeName)&&"input"===c.toLowerCase()&&("checkbox"===s.type||"radio"===s.type)?x=rU:n&&tI(n.elementType)&&(x=rL);if(x&&(x=x(e,n))){rN(i,x,r,a);break e}b&&b(e,s,n)}switch(b=n?e8(n):window,e){case"focusin":(rT(b)||"true"===b.contentEditable)&&(rQ=b,rJ=n,r0=null);break;case"focusout":r0=rJ=rQ=null;break;case"mousedown":r1=!0;break;case"contextmenu":case"mouseup":case"dragend":r1=!1,r2(i,r,a);break;case"selectionchange":if(rX)break;case"keydown":case"keyup":r2(i,r,a)}if(rb)t:{switch(e){case"compositionstart":var y="onCompositionStart";break t;case"compositionend":y="onCompositionEnd";break t;case"compositionupdate":y="onCompositionUpdate";break t}y=void 0}else rC?rj(e,r)&&(y="onCompositionEnd"):"keydown"===e&&229===r.keyCode&&(y="onCompositionStart");y&&(rk&&"ko"!==r.locale&&(rC||"onCompositionStart"!==y?"onCompositionEnd"===y&&rC&&(v=tG()):(tW="value"in(tH=a)?tH.value:tH.textContent,rC=!0)),0<(b=ui(n,y)).length&&(y=new ro(y,e,null,r,a),i.push({event:y,listeners:b}),v?y.data=v:null!==(v=rS(r))&&(y.data=v))),(v=rw?function(e,t){switch(e){case"compositionend":return rS(t);case"keypress":if(32!==t.which)return null;return r_=!0," ";case"textInput":return" "===(e=t.data)&&r_?null:e;default:return null}}(e,r):function(e,t){if(rC)return"compositionend"===e||!rb&&rj(e,t)?(e=tG(),tK=tW=tH=null,rC=!1,e):null;switch(e){case"paste":default:return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return rk&&"ko"!==t.locale?null:t.data}}(e,r))&&0<(y=ui(n,"onBeforeInput")).length&&(b=new ro("onBeforeInput","beforeinput",null,r,a),i.push({event:b,listeners:y}),b.data=v);var w=e;if("submit"===w&&n&&n.stateNode===a){var _=c3((a[eX]||null).action),j=r.submitter;j&&null!==(w=(w=j[eX]||null)?c3(w.formAction):j.getAttribute("formAction"))&&(_=w,j=null);var S=new t6("action","action",null,r,a);i.push({event:S,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(0!==cK){var e=new FormData(a,j);ix(n,{pending:!0,data:e,method:a.method,action:_},null,e)}}else"function"==typeof _&&(S.preventDefault(),ix(n,{pending:!0,data:e=new FormData(a,j),method:a.method,action:_},_,e))},currentTarget:a}]})}}c8(i,t)})}function uo(e,t,r){return{instance:e,listener:t,currentTarget:r}}function ui(e,t){for(var r=t+"Capture",n=[];null!==e;){var a=e,o=a.stateNode;if(5!==(a=a.tag)&&26!==a&&27!==a||null===o||(null!=(a=tU(e,r))&&n.unshift(uo(e,a,o)),null!=(a=tU(e,t))&&n.push(uo(e,a,o))),3===e.tag)return n;e=e.return}return[]}function us(e){if(null===e)return null;do e=e.return;while(e&&5!==e.tag&&27!==e.tag);return e||null}function ul(e,t,r,n,a){for(var o=t._reactName,i=[];null!==r&&r!==n;){var s=r,l=s.alternate,c=s.stateNode;if(s=s.tag,null!==l&&l===n)break;5!==s&&26!==s&&27!==s||null===c||(l=c,a?null!=(c=tU(r,o))&&i.unshift(uo(r,c,l)):a||null!=(c=tU(r,o))&&i.push(uo(r,c,l))),r=r.return}0!==i.length&&e.push({event:t,listeners:i})}var uc=/\r\n?/g,uu=/\u0000|\uFFFD/g;function ud(e){return("string"==typeof e?e:""+e).replace(uc,"\n").replace(uu,"")}function uf(e,t){return t=ud(t),ud(e)===t}function up(e,t,r,n,a,o){switch(r){case"children":if("string"==typeof n)"body"===t||"textarea"===t&&""===n||tC(e,n);else{if("number"!=typeof n&&"bigint"!=typeof n)return;"body"!==t&&tC(e,""+n)}break;case"className":tf(e,"class",n);break;case"tabIndex":tf(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":tf(e,r,n);break;case"style":tN(e,n,o);return;case"data":if("object"!==t){tf(e,"data",n);break}case"src":case"href":if(""===n&&("a"!==t||"href"!==r)||null==n||"function"==typeof n||"symbol"==typeof n||"boolean"==typeof n){e.removeAttribute(r);break}n=tR(n),e.setAttribute(r,n);break;case"action":case"formAction":if("function"==typeof n){e.setAttribute(r,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}if("function"==typeof o&&("formAction"===r?("input"!==t&&up(e,t,"name",a.name,a,null),up(e,t,"formEncType",a.formEncType,a,null),up(e,t,"formMethod",a.formMethod,a,null),up(e,t,"formTarget",a.formTarget,a,null)):(up(e,t,"encType",a.encType,a,null),up(e,t,"method",a.method,a,null),up(e,t,"target",a.target,a,null))),null==n||"symbol"==typeof n||"boolean"==typeof n){e.removeAttribute(r);break}n=tR(n),e.setAttribute(r,n);break;case"onClick":null!=n&&(e.onclick=tL);return;case"onScroll":null!=n&&c9("scroll",e);return;case"onScrollEnd":null!=n&&c9("scrollend",e);return;case"dangerouslySetInnerHTML":if(null!=n){if("object"!=typeof n||!("__html"in n))throw Error(s(61));if(null!=(r=n.__html)){if(null!=a.children)throw Error(s(60));(null!=o?o.__html:void 0)!==r&&(e.innerHTML=r)}}break;case"multiple":e.multiple=n&&"function"!=typeof n&&"symbol"!=typeof n;break;case"muted":e.muted=n&&"function"!=typeof n&&"symbol"!=typeof n;break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":case"autoFocus":break;case"xlinkHref":if(null==n||"function"==typeof n||"boolean"==typeof n||"symbol"==typeof n){e.removeAttribute("xlink:href");break}r=tR(n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",r);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":null!=n&&"function"!=typeof n&&"symbol"!=typeof n?e.setAttribute(r,n):e.removeAttribute(r);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&"function"!=typeof n&&"symbol"!=typeof n?e.setAttribute(r,""):e.removeAttribute(r);break;case"capture":case"download":!0===n?e.setAttribute(r,""):!1!==n&&null!=n&&"function"!=typeof n&&"symbol"!=typeof n?e.setAttribute(r,n):e.removeAttribute(r);break;case"cols":case"rows":case"size":case"span":null!=n&&"function"!=typeof n&&"symbol"!=typeof n&&!isNaN(n)&&1<=n?e.setAttribute(r,n):e.removeAttribute(r);break;case"rowSpan":case"start":null==n||"function"==typeof n||"symbol"==typeof n||isNaN(n)?e.removeAttribute(r):e.setAttribute(r,n);break;case"popover":c9("beforetoggle",e),c9("toggle",e),td(e,"popover",n);break;case"xlinkActuate":tp(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":tp(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":tp(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":tp(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":tp(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":tp(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":tp(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":tp(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":tp(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":td(e,"is",n);break;case"innerText":case"textContent":return;default:if(2<r.length&&("o"===r[0]||"O"===r[0])&&("n"===r[1]||"N"===r[1]))return;td(e,r=tz.get(r)||r,n)}tc=!0}function uh(e,t,r,n,a,o){switch(r){case"style":tN(e,n,o);return;case"dangerouslySetInnerHTML":if(null!=n){if("object"!=typeof n||!("__html"in n))throw Error(s(61));if(null!=(r=n.__html)){if(null!=a.children)throw Error(s(60));(null!=o?o.__html:void 0)!==r&&(e.innerHTML=r)}}break;case"children":if("string"==typeof n)tC(e,n);else{if("number"!=typeof n&&"bigint"!=typeof n)return;tC(e,""+n)}break;case"onScroll":null!=n&&c9("scroll",e);return;case"onScrollEnd":null!=n&&c9("scrollend",e);return;case"onClick":null!=n&&(e.onclick=tL);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":case"innerText":case"textContent":return;default:if(!tn.hasOwnProperty(r))e:{if("o"===r[0]&&"n"===r[1]&&(a=r.endsWith("Capture"),o=r.slice(2,a?r.length-7:void 0),"function"==typeof(t=null!=(t=e[eX]||null)?t[r]:null)&&e.removeEventListener(o,t,a),"function"==typeof n)){"function"!=typeof t&&null!==t&&(r in e?e[r]=null:e.hasAttribute(r)&&e.removeAttribute(r)),e.addEventListener(o,n,a);break e}tc=!0,r in e?e[r]=n:!0===n?e.setAttribute(r,""):td(e,r,n)}return}tc=!0}function um(e,t,r){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":c9("error",e),c9("load",e);var n,a=!1,o=!1;for(n in r)if(r.hasOwnProperty(n)){var i=r[n];if(null!=i)switch(n){case"src":a=!0;break;case"srcSet":o=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,t));default:up(e,t,n,i,r,null)}}o&&up(e,t,"srcSet",r.srcSet,r,null),a&&up(e,t,"src",r.src,r,null);return;case"input":c9("invalid",e);var l=n=i=o=null,c=null,u=null;for(a in r)if(r.hasOwnProperty(a)){var d=r[a];if(null!=d)switch(a){case"name":o=d;break;case"type":i=d;break;case"checked":c=d;break;case"defaultChecked":u=d;break;case"value":n=d;break;case"defaultValue":l=d;break;case"children":case"dangerouslySetInnerHTML":if(null!=d)throw Error(s(137,t));break;default:up(e,t,a,d,r,null)}}tw(e,n,l,c,u,i,o,!1);return;case"select":for(o in c9("invalid",e),a=i=n=null,r)if(r.hasOwnProperty(o)&&null!=(l=r[o]))switch(o){case"value":n=l;break;case"defaultValue":i=l;break;case"multiple":a=l;default:up(e,t,o,l,r,null)}t=n,r=i,e.multiple=!!a,null!=t?t_(e,!!a,t,!1):null!=r&&t_(e,!!a,r,!0);return;case"textarea":for(i in c9("invalid",e),n=o=a=null,r)if(r.hasOwnProperty(i)&&null!=(l=r[i]))switch(i){case"value":a=l;break;case"defaultValue":o=l;break;case"children":n=l;break;case"dangerouslySetInnerHTML":if(null!=l)throw Error(s(91));break;default:up(e,t,i,l,r,null)}tS(e,a,o,n);return;case"option":for(c in r)r.hasOwnProperty(c)&&null!=(a=r[c])&&("selected"===c?e.selected=a&&"function"!=typeof a&&"symbol"!=typeof a:up(e,t,c,a,r,null));return;case"dialog":c9("beforetoggle",e),c9("toggle",e),c9("cancel",e),c9("close",e);break;case"iframe":case"object":c9("load",e);break;case"video":case"audio":for(a=0;a<c6.length;a++)c9(c6[a],e);break;case"image":c9("error",e),c9("load",e);break;case"details":c9("toggle",e);break;case"embed":case"source":case"link":c9("error",e),c9("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in r)if(r.hasOwnProperty(u)&&null!=(a=r[u]))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,t));default:up(e,t,u,a,r,null)}return;default:if(tI(t)){for(d in r)r.hasOwnProperty(d)&&void 0!==(a=r[d])&&uh(e,t,d,a,r,void 0);return}}for(l in r)r.hasOwnProperty(l)&&null!=(a=r[l])&&up(e,t,l,a,r,null)}var ug={};function uv(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}var ux=null,ub=null;function uy(e){return 9===e.nodeType?e:e.ownerDocument}function uw(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function uk(e,t){if(0===e)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return 1===e&&"foreignObject"===t?0:e}function u_(e,t,r,n){return(r=uy(r).createElement(e))[eY]=n,r[eX]=t,um(r,e,t),te(r),r}function uj(e,t){return"textarea"===e||"noscript"===e||"string"==typeof t.children||"number"==typeof t.children||"bigint"==typeof t.children||"object"==typeof t.dangerouslySetInnerHTML&&null!==t.dangerouslySetInnerHTML&&null!=t.dangerouslySetInnerHTML.__html}var uS=null,uC="function"==typeof setTimeout?setTimeout:void 0,uE="function"==typeof clearTimeout?clearTimeout:void 0,uT="function"==typeof Promise?Promise:void 0,uN="function"==typeof requestAnimationFrame?requestAnimationFrame:uC,uI="function"==typeof queueMicrotask?queueMicrotask:void 0!==uT?function(e){return uT.resolve(null).then(e).catch(uz)}:uC;function uz(e){setTimeout(function(){throw e})}function uP(e){return"head"===e}function uR(e,t){var r=t,n=0;do{var a=r.nextSibling;if(e.removeChild(r),a&&8===a.nodeType)if("/$"===(r=a.data)||"/&"===r){if(0===n){e.removeChild(a),fs(t);return}n--}else if("$"===r||"$?"===r||"$~"===r||"$!"===r||"&"===r)n++;else if("html"===r)dl(e.ownerDocument.documentElement);else if("head"===r){dl(r=e.ownerDocument.head);for(var o=r.firstChild;o;){var i=o.nextSibling,s=o.nodeName;o[e3]||"SCRIPT"===s||"STYLE"===s||"LINK"===s&&"stylesheet"===o.rel.toLowerCase()||r.removeChild(o),o=i}}else"body"===r&&dl(e.ownerDocument.body);r=a}while(r);fs(t)}function uL(e,t){var r=e;e=0;do{var n=r.nextSibling;if(1===r.nodeType?t?(r._stashedDisplay=r.style.display,r.style.display="none"):(r.style.display=r._stashedDisplay||"",""===r.getAttribute("style")&&r.removeAttribute("style")):3===r.nodeType&&(t?(r._stashedText=r.nodeValue,r.nodeValue=""):r.nodeValue=r._stashedText||""),n&&8===n.nodeType)if("/$"===(r=n.data)||"/&"===r)if(0===e)break;else e--;else"$"!==r&&"$?"!==r&&"$~"!==r&&"$!"!==r&&"&"!==r||e++;r=n}while(r)}function uO(e,t,r){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,null!=r&&(e.style.viewTransitionClass=r),"inline"===(r=getComputedStyle(e)).display){if(1===(t=e.getClientRects()).length)var n=1;else for(var a=n=0;a<t.length;a++){var o=t[a];0<o.width&&0<o.height&&n++}1===n&&((e=e.style).display=1===t.length?"inline-block":"block",e.marginTop="-"+r.paddingTop,e.marginBottom="-"+r.paddingBottom)}}function uM(e,t){e=e.style;var r=null!=(t=t.style)?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=null==r||"boolean"==typeof r?"":(""+r).trim(),r=null!=t?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=null==r||"boolean"==typeof r?"":(""+r).trim(),"inline-block"===e.display&&(null==t?e.display=e.margin="":(r=t.display,e.display=null==r||"boolean"==typeof r?"":r,null!=(r=t.margin)?e.margin=r:(r=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=null==r||"boolean"==typeof r?"":r,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=null==t||"boolean"==typeof t?"":t)))}function uA(e,t,r){return r=r.ownerDocument.defaultView,{rect:e,abs:"absolute"===t.position||"fixed"===t.position,clip:"none"!==t.clipPath||"visible"!==t.overflow||"none"!==t.filter||"none"!==t.mask||"none"!==t.mask||"0px"!==t.borderRadius,view:0<=e.bottom&&0<=e.right&&e.top<=r.innerHeight&&e.left<=r.innerWidth}}function uD(e){return uA(e.getBoundingClientRect(),getComputedStyle(e),e)}function uq(e){var t=e.getBoundingClientRect();return uA(t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height),getComputedStyle(e),e)}function u$(e){this.addEventListener("load",e),this.addEventListener("error",e)}function uF(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}function uU(e){return{name:e,group:new uF("group",e),imagePair:new uF("image-pair",e),old:new uF("old",e),new:new uF("new",e)}}function uZ(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}function uV(e,t,r,n){return g(e).addEventListener(t,r,n),!1}function uB(e,t,r,n){return g(e).removeEventListener(t,r,n),!1}function uH(e){return null!=e&&"boolean"!=typeof e&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function uW(e){return null==e?"c=0":"boolean"==typeof e?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function uK(e,t,r,n){if(0===e.length)return -1;n=uW(n);for(var a=0;a<e.length;a++){var o=e[a];if(o.type===t&&o.listener===r&&uW(o.optionsOrUseCapture)===n)return a}return -1}function uG(e,t){return 6!==e.tag&&function(e,t){function r(){n=!0}if(e.ownerDocument.activeElement===e)return!0;var n=!1;try{e.ownerDocument.addEventListener("focus",r,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",r,!0)}return n}(e=g(e),t)}function uY(e,t){return t.push(e),!1}function uX(e,t){return 6!==e.tag&&!!((e=g(e))===t||e.contains(t))&&(t.blur(),!0)}function uQ(e,t){return 6!==e.tag&&(e=g(e),t.observe(e),!1)}function uJ(e,t){return 6!==e.tag&&(e=g(e),t.unobserve(e),!1)}uF.prototype.animate=function(e,t){return(t="number"==typeof t?{duration:t}:_({},t)).pseudoElement=this._selector,this._scope.animate(e,t)},uF.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,r=e.getAnimations({subtree:!0}),n=[],a=0;a<r.length;a++){var o=r[a].effect;null!==o&&o.target===e&&o.pseudoElement===t&&n.push(r[a])}return n},uF.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)},uZ.prototype.addEventListener=function(e,t,r){var n=null,a=null;if(null==r||"boolean"==typeof r||null===(n=r.signal||null)||!n.aborted){null===this._eventListeners&&(this._eventListeners=[]);var o=this._eventListeners;if(-1===uK(o,e,t,r)){var i=this,s=t;null!=r&&"boolean"!=typeof r&&!0===r.once&&(s=function(n){i.removeEventListener(e,t,r),"function"==typeof t?t.call(this,n):t.handleEvent(n)}),null!==n&&(a=i.removeEventListener.bind(i,e,t,r),n.addEventListener("abort",a,{once:!0}),a=n.removeEventListener.bind(n,"abort",a)),n=uH(r),o.push({type:e,listener:t,optionsOrUseCapture:r,attachedListener:s,cleanup:a}),f(this._fragmentFiber.child,!1,uV,e,s,n)}this._eventListeners=o}},uZ.prototype.removeEventListener=function(e,t,r){var n=this._eventListeners;if(null!==n&&-1!==(t=uK(n,e,t,r))){var a=n[t];r=a.attachedListener;var o=a.cleanup;a=uH(a.optionsOrUseCapture),f(this._fragmentFiber.child,!1,uB,e,r,a),n.splice(t,1),null!==o&&o()}},uZ.prototype.dispatchEvent=function(e){var t=p(this._fragmentFiber);if(null===t)return!0;t=g(t);var r=this._eventListeners;if(null!==r&&0<r.length||!e.bubbles){var n=9===t.nodeType?t.createComment(""):document.createTextNode("");if(r)for(var a=0;a<r.length;a++){var o=r[a];n.addEventListener(o.type,o.attachedListener,uH(o.optionsOrUseCapture))}if(t.appendChild(n),e=n.dispatchEvent(e),r)for(a=0;a<r.length;a++)o=r[a],n.removeEventListener(o.type,o.attachedListener,uH(o.optionsOrUseCapture));return t.removeChild(n),e}return t.dispatchEvent(e)},uZ.prototype.focus=function(e){f(this._fragmentFiber.child,!0,uG,e,void 0,void 0)},uZ.prototype.focusLast=function(e){var t=[];f(this._fragmentFiber.child,!0,uY,t,void 0,void 0);for(var r=t.length-1;0<=r&&!uG(t[r],e);r--);},uZ.prototype.blur=function(){var e=p(this._fragmentFiber);null!==e&&null!==(e=uy(e=g(e)).activeElement)&&f(this._fragmentFiber.child,!1,uX,e,void 0,void 0)},uZ.prototype.observeUsing=function(e){null===this._observers&&(this._observers=new Set),this._observers.add(e),f(this._fragmentFiber.child,!1,uQ,e,void 0,void 0)},uZ.prototype.unobserveUsing=function(e){var t=this._observers;if(null!==t&&t.has(e)){t.delete(e),f(this._fragmentFiber.child,!1,uJ,e,void 0,void 0);for(var r=t=0;r<u0.length;r++){var n=u0[r];n.fragmentInstance===this&&n.observer===e?e.unobserve(n.instance):u0[t++]=n}u0.length=t}};var u0=[],u1=!1;function u2(e,t){if(6===e.tag){var r=(e=e.stateNode).ownerDocument.createRange();r.selectNodeContents(e),t.push.apply(t,r.getClientRects())}else e=g(e),t.push.apply(t,e.getClientRects());return!1}function u3(e,t){var r=e.ownerDocument.createRange();r.selectNodeContents(e),e=r.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}function u4(e,t){return u5(e=g(e),t),!1}function u5(e,t){null==e.reactFragments&&(e.reactFragments=new Set),e.reactFragments.add(t)}function u6(e,t){var r=t._eventListeners;if(null!==r)for(var n=0;n<r.length;n++){var a=r[n];e.addEventListener(a.type,a.attachedListener,uH(a.optionsOrUseCapture))}3!==e.nodeType&&(null!==(r=t._observers)&&r.forEach(function(r){for(var n=0,a=0;a<u0.length;a++){var o=u0[a];(o.fragmentInstance!==t||o.observer!==r||o.instance!==e)&&(u0[n++]=o)}u0.length=n,r.observe(e)}),u5(e,t))}function u7(e){var t=e.firstChild;for(t&&10===t.nodeType&&(t=t.nextSibling);t;){var r=t;switch(t=t.nextSibling,r.nodeName){case"HTML":case"HEAD":case"BODY":u7(r),e5(r);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if("stylesheet"===r.rel.toLowerCase())continue}e.removeChild(r)}}function u8(e,t){for(;8!==e.nodeType;)if((1!==e.nodeType||"INPUT"!==e.nodeName||"hidden"!==e.type)&&!t||null===(e=dt(e.nextSibling)))return null;return e}function u9(e){return"$?"===e.data||"$~"===e.data}function de(e){return"$!"===e.data||"$?"===e.data&&"loading"!==e.ownerDocument.readyState}function dt(e){for(;null!=e;e=e.nextSibling){var t=e.nodeType;if(1===t||3===t)break;if(8===t){if("$"===(t=e.data)||"$!"===t||"$?"===t||"$~"===t||"&"===t||"F!"===t||"F"===t)break;if("/$"===t||"/&"===t)return null}}return e}uZ.prototype.getClientRects=function(){var e=[];return f(this._fragmentFiber.child,!1,u2,e,void 0,void 0),e},uZ.prototype.getRootNode=function(e){var t=p(this._fragmentFiber);return null===t?this:g(t).getRootNode(e)},uZ.prototype.compareDocumentPosition=function(e){var t=p(this._fragmentFiber);if(null===t)return Node.DOCUMENT_POSITION_DISCONNECTED;var r=[];f(this._fragmentFiber.child,!1,uY,r,void 0,void 0);var n=g(t);if(0===r.length){if(r=n,h(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;null!==t;){if(4===t.tag){t=t.stateNode.containerInfo;break e}if(3===t.tag||5===t.tag||27===t.tag)break;t=t.return}t=null}null!=t&&(r=t)}t=this._fragmentFiber;var a=n=r.compareDocumentPosition(e);return r===e?a=Node.DOCUMENT_POSITION_CONTAINS:n&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=null===(r=m(t)[1])?Node.DOCUMENT_POSITION_PRECEDING:0===(e=g(r).compareDocumentPosition(e))||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING),a|Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=g(r[0]),a=g(r[r.length-1]);var o=h(this._fragmentFiber)?t.parentElement:n;if(null==o)return Node.DOCUMENT_POSITION_DISCONNECTED;n=o.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,o=o.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY;var i=t.compareDocumentPosition(e),s=a.compareDocumentPosition(e),l=i&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=n&&o&&i&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,(t=n&&t===e||o&&a===e||l||s?Node.DOCUMENT_POSITION_CONTAINED_BY:(n||t!==e)&&(o||a!==e)?i:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||function(e,t,r,n,a){var o=e6(a);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(r=!!o)e:{for(;null!==o;){if(7===o.tag&&(o===t||o.alternate===t)){r=!0;break e}o=o.return}r=!1}return r}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(null===o){e:{for(o=t.return;null!==o;){if(3===o.tag){o=o.stateNode.containerInfo;break e}o=o.return}o=null}return null!==o&&a.contains(o)}e:{for(o=t,t=p(t);null!==o;){if((5===o.tag||3===o.tag||27===o.tag)&&(o===t||o.alternate===t)){o=!0;break e}o=o.return}o=!1}return o}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!o)&&!(t=o===r)&&(null===(t=k(r,o,w))?t=!1:(f(t,!0,b,o,r),o=v,v=null,t=null!==o)),t):!!(e&Node.DOCUMENT_POSITION_FOLLOWING)&&((t=!!o)&&!(t=o===n)&&(null===(t=k(n,o,w))?t=!1:(f(t,!0,y,o,n),o=v,x=v=null,t=null!==o)),t)}(t,this._fragmentFiber,r[0],r[r.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC},uZ.prototype.scrollIntoView=function(e){if("object"==typeof e)throw Error(s(566));var t=[];f(this._fragmentFiber.child,!1,uY,t,void 0,void 0);var r=!1!==e;if(0===t.length){var n=m(this._fragmentFiber);if(null===(n=r?n[1]||n[0]||p(this._fragmentFiber):n[0]||n[1]))return;if(6===n.tag)return void u3(e=g(n),r);if(9!==(n=g(n)).nodeType){if(11===n.nodeType){null!==(r="host"in n?n.host:null)&&r.scrollIntoView(e);return}n.scrollIntoView(e)}}for(n=r?t.length-1:0;n!==(r?-1:t.length);){var a=t[n];6===a.tag?u3(a=g(a),r):g(a).scrollIntoView(e),n+=r?-1:1}};var dr=null;function dn(e){e=e.nextSibling;for(var t=0;e;){if(8===e.nodeType){var r=e.data;if("/$"===r||"/&"===r){if(0===t)return dt(e.nextSibling);t--}else"$"!==r&&"$!"!==r&&"$?"!==r&&"$~"!==r&&"&"!==r||t++}e=e.nextSibling}return null}function da(e){e=e.previousSibling;for(var t=0;e;){if(8===e.nodeType){var r=e.data;if("$"===r||"$!"===r||"$?"===r||"$~"===r||"&"===r){if(0===t)return e;t--}else"/$"!==r&&"/&"!==r||t++}e=e.previousSibling}return null}function di(e,t,r){switch(t=uy(r),e){case"html":if(!(e=t.documentElement))throw Error(s(452));return e;case"head":if(!(e=t.head))throw Error(s(453));return e;case"body":if(!(e=t.body))throw Error(s(454));return e;default:throw Error(s(451))}}function ds(e,t,r){for(var n in r){var a=r[n];r.hasOwnProperty(n)&&null!=a&&up(e,t,n,null,ug,a)}null!=r.dangerouslySetInnerHTML&&(e.textContent=""),e.onclick===tL&&(e.onclick=null),e5(e)}function dl(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);e5(e)}var dc=new Map,du=new Set;function dd(e){if("function"==typeof e.getRootNode){var t=e.getRootNode();if(9===t.nodeType||11===t.nodeType)return t}return 9===e.nodeType?e:e.ownerDocument}var df=W.d;W.d={f:function(){var e=df.f(),t=cf();return e||t},r:function(e){var t=e7(e);null!==t&&5===t.tag&&"form"===t.type?iy(t):df.r(e)},D:function(e){df.D(e),dh("dns-prefetch",e,null)},C:function(e,t){df.C(e,t),dh("preconnect",e,t)},L:function(e,t,r){if(df.L(e,t,r),dp&&e&&t){var n='link[rel="preload"][as="'+tb(t)+'"]';"image"===t&&r&&r.imageSrcSet?(n+='[imagesrcset="'+tb(r.imageSrcSet)+'"]',"string"==typeof r.imageSizes&&(n+='[imagesizes="'+tb(r.imageSizes)+'"]')):n+='[href="'+tb(e)+'"]';var a=n;switch(t){case"style":a=dg(e);break;case"script":a=db(e)}if(!(dc.has(a)||(e=_({rel:"preload",href:"image"===t&&r&&r.imageSrcSet?void 0:e,as:t},r),dc.set(a,e),null!==dp.querySelector(n)||"style"===t&&dp.querySelector(dv(a))||"script"===t&&dp.querySelector(dy(a))))){var o=dp.createElement("link");um(o,"link",e),"style"===t&&(o[e4]=!0,o.onload=o.onerror=function(){tt(o)}),te(o),dp.head.appendChild(o)}}},m:function(e,t){if(df.m(e,t),dp&&e){var r=t&&"string"==typeof t.as?t.as:"script",n='link[rel="modulepreload"][as="'+tb(r)+'"][href="'+tb(e)+'"]',a=n;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=db(e)}if(!dc.has(a)&&(e=_({rel:"modulepreload",href:e},t),dc.set(a,e),null===dp.querySelector(n))){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(dp.querySelector(dy(a)))return}um(r=dp.createElement("link"),"link",e),te(r),dp.head.appendChild(r)}}},X:function(e,t){if(df.X(e,t),dp&&e){var r=e9(dp).hoistableScripts,n=db(e),a=r.get(n);a||((a=dp.querySelector(dy(n)))||(e=_({src:e,async:!0},t),(t=dc.get(n))&&dj(e,t),te(a=dp.createElement("script")),um(a,"link",e),dp.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},r.set(n,a))}},S:function(e,t,r){if(df.S(e,t,r),dp&&e){var n=e9(dp).hoistableStyles,a=dg(e);t=t||"default";var o=n.get(a);if(!o){var i={loading:0,preload:null};if(o=dp.querySelector(dv(a)))i.loading=5;else{e=_({rel:"stylesheet",href:e,"data-precedence":t},r),(r=dc.get(a))&&d_(e,r);var s=o=dp.createElement("link");te(s),um(s,"link",e),s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),s.addEventListener("load",function(){i.loading|=1}),s.addEventListener("error",function(){i.loading|=2}),i.loading|=4,dk(o,t,dp)}o={type:"stylesheet",instance:o,count:1,state:i},n.set(a,o)}}},M:function(e,t){if(df.M(e,t),dp&&e){var r=e9(dp).hoistableScripts,n=db(e),a=r.get(n);a||((a=dp.querySelector(dy(n)))||(e=_({src:e,async:!0,type:"module"},t),(t=dc.get(n))&&dj(e,t),te(a=dp.createElement("script")),um(a,"link",e),dp.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},r.set(n,a))}}};var dp="undefined"==typeof document?null:document;function dh(e,t,r){if(dp&&"string"==typeof t&&t){var n=tb(t);n='link[rel="'+e+'"][href="'+n+'"]',"string"==typeof r&&(n+='[crossorigin="'+r+'"]'),du.has(n)||(du.add(n),e={rel:e,crossOrigin:r,href:t},null===dp.querySelector(n)&&(um(t=dp.createElement("link"),"link",e),te(t),dp.head.appendChild(t)))}}function dm(e,t,r,n){var a=(a=er.current)?dd(a):null;if(!a)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return"string"==typeof r.precedence&&"string"==typeof r.href?(r=dg(r.href),(n=(t=e9(a).hoistableStyles).get(r))||(n={type:"style",instance:null,count:0,state:null},t.set(r,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if("stylesheet"===r.rel&&"string"==typeof r.href&&"string"==typeof r.precedence){e=dg(r.href);var o=e9(a).hoistableStyles,i=o.get(e);if(i||(a=a.ownerDocument||a,i={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(e,i),(o=a.querySelector(dv(e)))?o._p||(i.instance=o,i.state.loading=5):((o=dc.get(e))||(o={rel:"preload",as:"style",href:r.href,crossOrigin:r.crossOrigin,integrity:r.integrity,media:r.media,hrefLang:r.hrefLang,referrerPolicy:r.referrerPolicy},dc.set(e,o)),function(e,t,r,n){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(!0!==t[e4]){n.loading=1;return}}else(t=e.createElement("link"))[e4]=!0,t.onload=t.onerror=tt.bind(null,t),um(t,"link",r),te(t),e.head.appendChild(t);n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2})}(a,e,o,i.state))),t&&null===n)throw Error(s(528,""));return i}if(t&&null!==n)throw Error(s(529,""));return null;case"script":return t=r.async,"string"==typeof(r=r.src)&&t&&"function"!=typeof t&&"symbol"!=typeof t?(r=db(r),(n=(t=e9(a).hoistableScripts).get(r))||(n={type:"script",instance:null,count:0,state:null},t.set(r,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function dg(e){return'href="'+tb(e)+'"'}function dv(e){return'link[rel="stylesheet"]['+e+"]"}function dx(e){return _({},e,{"data-precedence":e.precedence,precedence:null})}function db(e){return'[src="'+tb(e)+'"]'}function dy(e){return"script[async]"+e}function dw(e,t,r){if(t.count++,null===t.instance)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+tb(r.href)+'"]');if(n)return t.instance=n,te(n),n;var a=_({},r,{"data-href":r.href,"data-precedence":r.precedence,href:null,precedence:null});return te(n=(e.ownerDocument||e).createElement("style")),um(n,"style",a),dk(n,r.precedence,e),t.instance=n;case"stylesheet":a=dg(r.href);var o=e.querySelector(dv(a));if(o)return t.state.loading|=4,t.instance=o,te(o),o;n=dx(r),(a=dc.get(a))&&d_(n,a),te(o=(e.ownerDocument||e).createElement("link"));var i=o;return i._p=new Promise(function(e,t){i.onload=e,i.onerror=t}),um(o,"link",n),t.state.loading|=4,dk(o,r.precedence,e),t.instance=o;case"script":if(o=db(r.src),a=e.querySelector(dy(o)))return t.instance=a,te(a),a;return n=r,(a=dc.get(o))&&dj(n=_({},r),a),te(a=(e=e.ownerDocument||e).createElement("script")),um(a,"link",n),e.head.appendChild(a),t.instance=a;case"void":return null;default:throw Error(s(443,t.type))}return"stylesheet"===t.type&&0==(4&t.state.loading)&&(n=t.instance,t.state.loading|=4,dk(n,r.precedence,e)),t.instance}function dk(e,t,r){for(var n=r.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=n.length?n[n.length-1]:null,o=a,i=0;i<n.length;i++){var s=n[i];if(s.dataset.precedence===t)o=s;else if(o!==a)break}o?o.parentNode.insertBefore(e,o.nextSibling):(t=9===r.nodeType?r.head:r).insertBefore(e,t.firstChild)}function d_(e,t){null==e.crossOrigin&&(e.crossOrigin=t.crossOrigin),null==e.referrerPolicy&&(e.referrerPolicy=t.referrerPolicy),null==e.title&&(e.title=t.title)}function dj(e,t){null==e.crossOrigin&&(e.crossOrigin=t.crossOrigin),null==e.referrerPolicy&&(e.referrerPolicy=t.referrerPolicy),null==e.integrity&&(e.integrity=t.integrity)}var dS=null;function dC(e,t,r){if(null===dS){var n=new Map,a=dS=new Map;a.set(r,n)}else(n=(a=dS).get(r))||(n=new Map,a.set(r,n));if(n.has(e))return n;for(n.set(e,null),r=r.getElementsByTagName(e),a=0;a<r.length;a++){var o=r[a];if(!(o[e3]||o[eY]||"link"===e&&"stylesheet"===o.getAttribute("rel"))&&"http://www.w3.org/2000/svg"!==o.namespaceURI){var i=o.getAttribute(t)||"";i=e+i;var s=n.get(i);s?s.push(o):n.set(i,[o])}}return n}function dE(e,t,r){(e=e.ownerDocument||e).head.insertBefore(r,"title"===t?e.querySelector("head > title"):null)}function dT(e,t){return"img"===e&&null!=t.src&&""!==t.src&&null==t.onLoad&&"lazy"!==t.loading}function dN(e){return"stylesheet"!==e.type||0!=(3&e.state.loading)}function dI(e){return(e.width||100)*(e.height||100)*("number"==typeof devicePixelRatio?devicePixelRatio:1)*.25}function dz(e,t){"function"==typeof t.decode&&(e.imgCount++,t.complete||(e.imgBytes+=dI(t),e.suspenseyImages.push(t)),e=dO.bind(e),t.decode().then(e,e))}var dP=0;function dR(e){if(0===e.count&&(0===e.imgCount||!e.waitingForImages)){if(e.stylesheets)dA(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function dL(){this.count--,dR(this)}function dO(){this.imgCount--,dR(this)}var dM=null;function dA(e,t){e.stylesheets=null,null!==e.unsuspend&&(e.count++,dM=new Map,t.forEach(dD,e),dM=null,dL.call(e))}function dD(e,t){if(!(4&t.state.loading)){var r=dM.get(e);if(r)var n=r.get(null);else{r=new Map,dM.set(e,r);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<a.length;o++){var i=a[o];("LINK"===i.nodeName||"not all"!==i.getAttribute("media"))&&(r.set(i.dataset.precedence,i),n=i)}n&&r.set(null,n)}i=(a=t.instance).getAttribute("data-precedence"),(o=r.get(i)||n)===n&&r.set(null,a),r.set(i,a),this.count++,n=dL.bind(this),a.addEventListener("load",n),a.addEventListener("error",n),o?o.parentNode.insertBefore(a,o.nextSibling):(e=9===e.nodeType?e.head:e).insertBefore(a,e.firstChild),t.state.loading|=4}}var dq={$$typeof:z,Provider:null,Consumer:null,_currentValue:K,_currentValue2:K,_threadCount:0};function d$(e,t,r,n,a,o,i,s,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=e$(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=e$(0),this.hiddenUpdates=e$(null),this.identifierPrefix=n,this.onUncaughtError=a,this.onCaughtError=o,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function dF(e,t,r,n,a,o){a=a?n_:n_,null===n.context?n.context=a:n.pendingContext=a,(n=aX(t)).payload={element:r},null!==(o=void 0===o?null:o)&&(n.callback=o),null!==(r=aQ(e,n,t))&&(cl(r,e,t),aJ(r,e,t))}function dU(e,t){if(null!==(e=e.memoizedState)&&null!==e.dehydrated){var r=e.retryLane;e.retryLane=0!==r&&r<t?r:t}}function dZ(e,t){dU(e,t),(e=e.alternate)&&dU(e,t)}function dV(e){if(13===e.tag||31===e.tag){var t=ny(e,0x4000000);null!==t&&cl(t,e,0x4000000),dZ(e,0x4000000)}}function dB(e){if(13===e.tag||31===e.tag){var t=co(),r=ny(e,t=eB(t));null!==r&&cl(r,e,t),dZ(e,t)}}var dH=!0;function dW(e,t,r,n){var a=H.T;H.T=null;var o=W.p;try{W.p=2,dG(e,t,r,n)}finally{W.p=o,H.T=a}}function dK(e,t,r,n){var a=H.T;H.T=null;var o=W.p;try{W.p=8,dG(e,t,r,n)}finally{W.p=o,H.T=a}}function dG(e,t,r,n){if(dH){var a=dY(n);if(null===a)ua(e,t,n,dX,r),d8(e,n);else if(function(e,t,r,n,a){switch(t){case"focusin":return d1=d9(d1,e,t,r,n,a),!0;case"dragenter":return d2=d9(d2,e,t,r,n,a),!0;case"mouseover":return d3=d9(d3,e,t,r,n,a),!0;case"pointerover":var o=a.pointerId;return d4.set(o,d9(d4.get(o)||null,e,t,r,n,a)),!0;case"gotpointercapture":return o=a.pointerId,d5.set(o,d9(d5.get(o)||null,e,t,r,n,a)),!0}return!1}(a,e,t,r,n))n.stopPropagation();else if(d8(e,n),4&t&&-1<d7.indexOf(e)){for(;null!==a;){var o=e7(a);if(null!==o)switch(o.tag){case 3:if((o=o.stateNode).current.memoizedState.isDehydrated){var i=eO(o.pendingLanes);if(0!==i){var s=o;for(s.pendingLanes|=2,s.entangledLanes|=2;i;){var l=1<<31-eN(i);s.entanglements[1]|=l,i&=~l}cG(o),0==(6&lR)&&(l0=ev()+500,cY(0,!1))}}break;case 31:case 13:null!==(s=ny(o,2))&&cl(s,o,2),cf(),dZ(o,2)}if(null===(o=dY(n))&&ua(e,t,n,dX,r),o===a)break;a=o}null!==a&&n.stopPropagation()}else ua(e,t,n,null,r)}}function dY(e){return dQ(e=tM(e))}var dX=null;function dQ(e){if(dX=null,null!==(e=e6(e))){var t=l(e);if(null===t)e=null;else{var r=t.tag;if(13===r){if(null!==(e=c(t)))return e;e=null}else if(31===r){if(null!==(e=u(t)))return e;e=null}else if(3===r){if(t.stateNode.current.memoizedState.isDehydrated)return 3===t.tag?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return dX=e,null}function dJ(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ex()){case eb:return 2;case ey:return 8;case ew:case ek:return 32;case e_:return 0x10000000;default:return 32}default:return 32}}var d0=!1,d1=null,d2=null,d3=null,d4=new Map,d5=new Map,d6=[],d7="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function d8(e,t){switch(e){case"focusin":case"focusout":d1=null;break;case"dragenter":case"dragleave":d2=null;break;case"mouseover":case"mouseout":d3=null;break;case"pointerover":case"pointerout":d4.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":d5.delete(t.pointerId)}}function d9(e,t,r,n,a,o){return null===e||e.nativeEvent!==o?(e={blockedOn:t,domEventName:r,eventSystemFlags:n,nativeEvent:o,targetContainers:[a]},null!==t&&null!==(t=e7(t))&&dV(t)):(e.eventSystemFlags|=n,t=e.targetContainers,null!==a&&-1===t.indexOf(a)&&t.push(a)),e}function fe(e){var t=e6(e.target);if(null!==t){var r=l(t);if(null!==r){if(13===(t=r.tag)){if(null!==(t=c(r))){e.blockedOn=t,eK(e.priority,function(){dB(r)});return}}else if(31===t){if(null!==(t=u(r))){e.blockedOn=t,eK(e.priority,function(){dB(r)});return}}else if(3===t&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=3===r.tag?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ft(e){if(null!==e.blockedOn)return!1;for(var t=e.targetContainers;0<t.length;){var r=dY(e.nativeEvent);if(null!==r)return null!==(t=e7(r))&&dV(t),e.blockedOn=r,!1;var n=new(r=e.nativeEvent).constructor(r.type,r);tO=n,r.target.dispatchEvent(n),tO=null,t.shift()}return!0}function fr(e,t,r){ft(e)&&r.delete(t)}function fn(){d0=!1,null!==d1&&ft(d1)&&(d1=null),null!==d2&&ft(d2)&&(d2=null),null!==d3&&ft(d3)&&(d3=null),d4.forEach(fr),d5.forEach(fr)}function fa(e,t){e.blockedOn===t&&(e.blockedOn=null,d0||(d0=!0,a.unstable_scheduleCallback(a.unstable_NormalPriority,fn)))}var fo=null;function fi(e){fo!==e&&(fo=e,a.unstable_scheduleCallback(a.unstable_NormalPriority,function(){fo===e&&(fo=null);for(var t=0;t<e.length;t+=3){var r=e[t],n=e[t+1],a=e[t+2];if("function"!=typeof n)if(null===dQ(n||r))continue;else break;var o=e7(r);null!==o&&(e.splice(t,3),t-=3,ix(o,{pending:!0,data:a,method:r.method,action:n},n,a))}}))}function fs(e){function t(t){return fa(t,e)}null!==d1&&fa(d1,e),null!==d2&&fa(d2,e),null!==d3&&fa(d3,e),d4.forEach(t),d5.forEach(t);for(var r=0;r<d6.length;r++){var n=d6[r];n.blockedOn===e&&(n.blockedOn=null)}for(;0<d6.length&&null===(r=d6[0]).blockedOn;)fe(r),null===r.blockedOn&&d6.shift();if(null!=(r=(e.ownerDocument||e).$$reactFormReplay))for(n=0;n<r.length;n+=3){var a=r[n],o=r[n+1],i=a[eX]||null;if("function"==typeof o)i||fi(r);else if(i){var s=null;if(o&&o.hasAttribute("formAction")){if(a=o,i=o[eX]||null)s=i.formAction;else if(null!==dQ(a))continue}else s=i.action;"function"==typeof s?r[n+1]=s:(r.splice(n,3),n-=3),fi(r)}}}function fl(){function e(e){e.canIntercept&&"react-transition"===e.info&&e.intercept({handler:function(){return new Promise(function(e){return a=e})},focusReset:"manual",scroll:"manual"})}function t(){null!==a&&(a(),a=null),n||setTimeout(r,20)}function r(){if(!n&&!navigation.transition){var e=navigation.currentEntry;e&&null!=e.url&&navigation.navigate(e.url,{state:e.getState(),info:"react-transition",history:"replace"})}}if("object"==typeof navigation){var n=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(r,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),null!==a&&(a(),a=null)}}}function fc(e){this._internalRoot=e}function fu(e){this._internalRoot=e}fu.prototype.render=fc.prototype.render=function(e){var t=this._internalRoot;if(null===t)throw Error(s(409));dF(t.current,co(),e,t,null,null)},fu.prototype.unmount=fc.prototype.unmount=function(){var e=this._internalRoot;if(null!==e){this._internalRoot=null;var t=e.containerInfo;dF(e.current,2,null,e,null,null),cf(),t[eQ]=null}},fu.prototype.unstable_scheduleHydration=function(e){if(e){var t=eW();e={blockedOn:null,target:e,priority:t};for(var r=0;r<d6.length&&0!==t&&t<d6[r].priority;r++);d6.splice(r,0,e),0===r&&fe(e)}};var fd=o.version;if("19.3.0-canary-89d7b2b4-20261123"!==fd)throw Error(s(527,fd,"19.3.0-canary-89d7b2b4-20261123"));if(W.findDOMNode=function(e){var t=e._reactInternals;if(void 0===t){if("function"==typeof e.render)throw Error(s(188));throw Error(s(268,e=Object.keys(e).join(",")))}return null===(e=null!==(e=function(e){var t=e.alternate;if(!t){if(null===(t=l(e)))throw Error(s(188));return t!==e?null:e}for(var r=e,n=t;;){var a=r.return;if(null===a)break;var o=a.alternate;if(null===o){if(null!==(n=a.return)){r=n;continue}break}if(a.child===o.child){for(o=a.child;o;){if(o===r)return d(a),e;if(o===n)return d(a),t;o=o.sibling}throw Error(s(188))}if(r.return!==n.return)r=a,n=o;else{for(var i=!1,c=a.child;c;){if(c===r){i=!0,r=a,n=o;break}if(c===n){i=!0,n=a,r=o;break}c=c.sibling}if(!i){for(c=o.child;c;){if(c===r){i=!0,r=o,n=a;break}if(c===n){i=!0,n=o,r=a;break}c=c.sibling}if(!i)throw Error(s(189))}}if(r.alternate!==n)throw Error(s(190))}if(3!==r.tag)throw Error(s(188));return r.stateNode.current===r?e:t}(t))?function e(t){var r=t.tag;if(5===r||26===r||27===r||6===r)return t;for(t=t.child;null!==t;){if(null!==(r=e(t)))return r;t=t.sibling}return null}(e):null)?null:e.stateNode},"undefined"!=typeof __REACT_DEVTOOLS_GLOBAL_HOOK__){var ff=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ff.isDisabled&&ff.supportsFiber)try{eC=ff.inject({bundleType:0,version:"19.3.0-canary-89d7b2b4-20261123",rendererPackageName:"react-dom",currentDispatcherRef:H,reconcilerVersion:"19.3.0-canary-89d7b2b4-20261123"}),eE=ff}catch(e){}}t.createRoot=function(e,t){if(!(r=e)||1!==r.nodeType&&9!==r.nodeType&&11!==r.nodeType)throw Error(s(299));var r,n,a,o,i,l,c,u,d=!1,f="",p=iF,h=iU,m=iZ;return null!=t&&(!0===t.unstable_strictMode&&(d=!0),void 0!==t.identifierPrefix&&(f=t.identifierPrefix),void 0!==t.onUncaughtError&&(p=t.onUncaughtError),void 0!==t.onCaughtError&&(h=t.onCaughtError),void 0!==t.onRecoverableError&&(m=t.onRecoverableError)),n=e,a=1,o=!1,i=null,l=0,c=d,u=null,n=new d$(n,a,o,f,p,h,m,fl,null),a=1,!0===c&&(a|=24),c=nS(3,null,null,a),n.current=c,c.stateNode=n,a=ag(),a.refCount++,n.pooledCache=a,a.refCount++,c.memoizedState={element:null,isDehydrated:o,cache:a},aG(c),t=n,e[eQ]=t.current,ur(e),new fc(t)}},"./dist/compiled/react-dom/cjs/react-dom.production.js"(e,t,r){"use strict";var n=r("./dist/compiled/react/index.js");function a(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var r=2;r<arguments.length;r++)t+="&args[]="+encodeURIComponent(arguments[r])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(){}var i={d:{f:o,r:function(){throw Error(a(522))},D:o,C:o,L:o,m:o,X:o,S:o,M:o},p:0,findDOMNode:null},s=Symbol.for("react.portal"),l=Symbol.for("react.recoverable"),c=Symbol.for("react.optimistic_key"),u=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){return"font"===e?"":"string"==typeof t?"use-credentials"===t?t:"":void 0}t.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,t.browser=function(e){return{$$typeof:l,_reason:e}},t.createPortal=function(e,t){var r=2<arguments.length&&void 0!==arguments[2]?arguments[2]:null;if(!t||1!==t.nodeType&&9!==t.nodeType&&11!==t.nodeType)throw Error(a(299));return function(e,t,r){var n=3<arguments.length&&void 0!==arguments[3]?arguments[3]:null;return{$$typeof:s,key:null==n?null:n===c?c:""+n,children:e,containerInfo:t,implementation:r}}(e,t,null,r)},t.flushSync=function(e){var t=u.T,r=i.p;try{if(u.T=null,i.p=2,e)return e()}finally{u.T=t,i.p=r,i.d.f()}},t.preconnect=function(e,t){"string"==typeof e&&(t=t?"string"==typeof(t=t.crossOrigin)?"use-credentials"===t?t:"":void 0:null,i.d.C(e,t))},t.prefetchDNS=function(e){"string"==typeof e&&i.d.D(e)},t.preinit=function(e,t){if("string"==typeof e&&t&&"string"==typeof t.as){var r=t.as,n=d(r,t.crossOrigin),a="string"==typeof t.integrity?t.integrity:void 0,o="string"==typeof t.fetchPriority?t.fetchPriority:void 0;"style"===r?i.d.S(e,"string"==typeof t.precedence?t.precedence:void 0,{crossOrigin:n,integrity:a,fetchPriority:o}):"script"===r&&i.d.X(e,{crossOrigin:n,integrity:a,fetchPriority:o,nonce:"string"==typeof t.nonce?t.nonce:void 0})}},t.preinitModule=function(e,t){if("string"==typeof e)if("object"==typeof t&&null!==t){if(null==t.as||"script"===t.as){var r=d(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:r,integrity:"string"==typeof t.integrity?t.integrity:void 0,nonce:"string"==typeof t.nonce?t.nonce:void 0,fetchPriority:"string"==typeof t.fetchPriority?t.fetchPriority:void 0})}}else null==t&&i.d.M(e)},t.preload=function(e,t){if("string"==typeof e&&"object"==typeof t&&null!==t&&"string"==typeof t.as){var r=t.as,n=d(r,t.crossOrigin);i.d.L(e,r,{crossOrigin:n,integrity:"string"==typeof t.integrity?t.integrity:void 0,nonce:"string"==typeof t.nonce?t.nonce:void 0,type:"string"==typeof t.type?t.type:void 0,fetchPriority:"string"==typeof t.fetchPriority?t.fetchPriority:void 0,referrerPolicy:"string"==typeof t.referrerPolicy?t.referrerPolicy:void 0,imageSrcSet:"string"==typeof t.imageSrcSet?t.imageSrcSet:void 0,imageSizes:"string"==typeof t.imageSizes?t.imageSizes:void 0,media:"string"==typeof t.media?t.media:void 0})}},t.preloadModule=function(e,t){if("string"==typeof e)if(t){var r=d(t.as,t.crossOrigin);i.d.m(e,{as:"string"==typeof t.as&&"script"!==t.as?t.as:void 0,crossOrigin:r,integrity:"string"==typeof t.integrity?t.integrity:void 0,nonce:"string"==typeof t.nonce?t.nonce:void 0,fetchPriority:"string"==typeof t.fetchPriority?t.fetchPriority:void 0})}else i.d.m(e)},t.requestFormReset=function(e){i.d.r(e)},t.unstable_batchedUpdates=function(e,t){return e(t)},t.useFormState=function(e,t,r){return u.H.useFormState(e,t,r)},t.useFormStatus=function(){return u.H.useHostTransitionStatus()},t.version="19.3.0-canary-89d7b2b4-20261123"},"./dist/compiled/react-dom/client.js"(e,t,r){"use strict";!function e(){if("undefined"!=typeof __REACT_DEVTOOLS_GLOBAL_HOOK__&&"function"==typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(e){console.error(e)}}(),e.exports=r("./dist/compiled/react-dom/cjs/react-dom-client.production.js")},"./dist/compiled/react-dom/index.js"(e,t,r){"use strict";!function e(){if("undefined"!=typeof __REACT_DEVTOOLS_GLOBAL_HOOK__&&"function"==typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(e){console.error(e)}}(),e.exports=r("./dist/compiled/react-dom/cjs/react-dom.production.js")},"./dist/compiled/react/cjs/react-compiler-runtime.production.js"(e,t,r){"use strict";var n=r("./dist/compiled/react/index.js").__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;t.c=function(e){return n.H.useMemoCache(e)}},"./dist/compiled/react/cjs/react-jsx-runtime.production.js"(e,t){"use strict";var r=Symbol.for("react.transitional.element");function n(e,t,n){var a=null;if(void 0!==n&&(a=""+n),void 0!==t.key&&(a=""+t.key),"key"in t)for(var o in n={},t)"key"!==o&&(n[o]=t[o]);else n=t;return{$$typeof:r,type:e,key:a,ref:void 0!==(t=n.ref)?t:null,props:n}}t.Fragment=Symbol.for("react.fragment"),t.jsx=n,t.jsxs=n},"./dist/compiled/react/cjs/react.production.js"(e,t){"use strict";var r=Symbol.for("react.transitional.element"),n=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),o=Symbol.for("react.strict_mode"),i=Symbol.for("react.profiler"),s=Symbol.for("react.consumer"),l=Symbol.for("react.context"),c=Symbol.for("react.forward_ref"),u=Symbol.for("react.suspense"),d=Symbol.for("react.memo"),f=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),h=Symbol.for("react.view_transition"),m=Symbol.iterator,g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},v=Object.assign,x={};function b(e,t,r){this.props=e,this.context=t,this.refs=x,this.updater=r||g}function y(){}function w(e,t,r){this.props=e,this.context=t,this.refs=x,this.updater=r||g}b.prototype.isReactComponent={},b.prototype.setState=function(e,t){if("object"!=typeof e&&"function"!=typeof e&&null!=e)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")},b.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")},y.prototype=b.prototype;var k=w.prototype=new y;k.constructor=w,v(k,b.prototype),k.isPureReactComponent=!0;var _=Array.isArray;function j(){}var S={H:null,A:null,T:null,S:null},C=Object.prototype.hasOwnProperty;function E(e,t,n){var a=n.ref;return{$$typeof:r,type:e,key:t,ref:void 0!==a?a:null,props:n}}function T(e){return"object"==typeof e&&null!==e&&e.$$typeof===r}var N=/\/+/g;function I(e,t){var r,n;return"object"==typeof e&&null!==e&&null!=e.key?(r=""+e.key,n={"=":"=0",":":"=2"},"$"+r.replace(/[=:]/g,function(e){return n[e]})):t.toString(36)}function z(e,t,a){if(null==e)return e;var o=[],i=0;return!function e(t,a,o,i,s){var l,c,u,d=typeof t;("undefined"===d||"boolean"===d)&&(t=null);var p=!1;if(null===t)p=!0;else switch(d){case"bigint":case"string":case"number":p=!0;break;case"object":switch(t.$$typeof){case r:case n:p=!0;break;case f:return e((p=t._init)(t._payload),a,o,i,s)}}if(p)return s=s(t),p=""===i?"."+I(t,0):i,_(s)?(o="",null!=p&&(o=p.replace(N,"$&/")+"/"),e(s,a,o,"",function(e){return e})):null!=s&&(T(s)&&(l=s,c=o+(null==s.key||t&&t.key===s.key?"":(""+s.key).replace(N,"$&/")+"/")+p,s=E(l.type,c,l.props)),a.push(s)),1;p=0;var h=""===i?".":i+":";if(_(t))for(var g=0;g<t.length;g++)d=h+I(i=t[g],g),p+=e(i,a,o,d,s);else if("function"==typeof(g=null===(u=t)||"object"!=typeof u?null:"function"==typeof(u=m&&u[m]||u["@@iterator"])?u:null))for(t=g.call(t),g=0;!(i=t.next()).done;)d=h+I(i=i.value,g++),p+=e(i,a,o,d,s);else if("object"===d){if("function"==typeof t.then)return e(function(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch("string"==typeof e.status?e.then(j,j):(e.status="pending",e.then(function(t){"pending"===e.status&&(e.status="fulfilled",e.value=t)},function(t){"pending"===e.status&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}(t),a,o,i,s);throw Error("Objects are not valid as a React child (found: "+("[object Object]"===(a=String(t))?"object with keys {"+Object.keys(t).join(", ")+"}":a)+"). If you meant to render a collection of children, use an array instead.")}return p}(e,o,"","",function(e){return t.call(a,e,i++)}),o}function P(e){if(-1===e._status){var t=(0,e._result)();t.then(function(r){(0===e._status||-1===e._status)&&(e._status=1,e._result=r,void 0===t.status&&(t.status="fulfilled",t.value=r))},function(r){(0===e._status||-1===e._status)&&(e._status=2,e._result=r,void 0===t.status&&(t.status="rejected",t.reason=r))}),-1===e._status&&(e._status=0,e._result=t)}if(1===e._status)return e._result.default;throw e._result}var R="function"==typeof reportError?reportError:function(e){if("object"==typeof window&&"function"==typeof window.ErrorEvent){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:"object"==typeof e&&null!==e&&"string"==typeof e.message?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if("object"==typeof process&&"function"==typeof process.emit)return void process.emit("uncaughtException",e);console.error(e)};function L(e){var t=S.T,r={};r.types=null!==t?t.types:null,S.T=r;try{var n=e(),a=S.S;null!==a&&a(r,n),"object"==typeof n&&null!==n&&"function"==typeof n.then&&n.then(j,R)}catch(e){R(e)}finally{null!==t&&null!==r.types&&(t.types=r.types),S.T=t}}function O(e){var t=S.T;if(null!==t){var r=t.types;null===r?t.types=[e]:-1===r.indexOf(e)&&r.push(e)}else L(O.bind(null,e))}t.Activity=p,t.Children={map:z,forEach:function(e,t,r){z(e,function(){t.apply(this,arguments)},r)},count:function(e){var t=0;return z(e,function(){t++}),t},toArray:function(e){return z(e,function(e){return e})||[]},only:function(e){if(!T(e))throw Error("React.Children.only expected to receive a single React element child.");return e}},t.Component=b,t.Fragment=a,t.Profiler=i,t.PureComponent=w,t.StrictMode=o,t.Suspense=u,t.ViewTransition=h,t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=S,t.__COMPILER_RUNTIME={__proto__:null,c:function(e){return S.H.useMemoCache(e)}},t.addTransitionType=O,t.cache=function(e){return function(){return e.apply(null,arguments)}},t.cacheSignal=function(){return null},t.cloneElement=function(e,t,r){if(null==e)throw Error("The argument must be a React element, but you passed "+e+".");var n=v({},e.props),a=e.key;if(null!=t)for(o in void 0!==t.key&&(a=""+t.key),t)C.call(t,o)&&"key"!==o&&"__self"!==o&&"__source"!==o&&("ref"!==o||void 0!==t.ref)&&(n[o]=t[o]);var o=arguments.length-2;if(1===o)n.children=r;else if(1<o){for(var i=Array(o),s=0;s<o;s++)i[s]=arguments[s+2];n.children=i}return E(e.type,a,n)},t.createContext=function(e){return(e={$$typeof:l,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null}).Provider=e,e.Consumer={$$typeof:s,_context:e},e},t.createElement=function(e,t,r){var n,a={},o=null;if(null!=t)for(n in void 0!==t.key&&(o=""+t.key),t)C.call(t,n)&&"key"!==n&&"__self"!==n&&"__source"!==n&&(a[n]=t[n]);var i=arguments.length-2;if(1===i)a.children=r;else if(1<i){for(var s=Array(i),l=0;l<i;l++)s[l]=arguments[l+2];a.children=s}if(e&&e.defaultProps)for(n in i=e.defaultProps)void 0===a[n]&&(a[n]=i[n]);return E(e,o,a)},t.createRef=function(){return{current:null}},t.forwardRef=function(e){return{$$typeof:c,render:e}},t.isValidElement=T,t.lazy=function(e){return{$$typeof:f,_payload:{_status:-1,_result:e},_init:P}},t.memo=function(e,t){return{$$typeof:d,type:e,compare:void 0===t?null:t}},t.startTransition=L,t.unstable_useCacheRefresh=function(){return S.H.useCacheRefresh()},t.use=function(e){return S.H.use(e)},t.useActionState=function(e,t,r){return S.H.useActionState(e,t,r)},t.useCallback=function(e,t){return S.H.useCallback(e,t)},t.useContext=function(e){return S.H.useContext(e)},t.useDebugValue=function(){},t.useDeferredValue=function(e,t){return S.H.useDeferredValue(e,t)},t.useEffect=function(e,t){return S.H.useEffect(e,t)},t.useEffectEvent=function(e){return S.H.useEffectEvent(e)},t.useId=function(){return S.H.useId()},t.useImperativeHandle=function(e,t,r){return S.H.useImperativeHandle(e,t,r)},t.useInsertionEffect=function(e,t){return S.H.useInsertionEffect(e,t)},t.useLayoutEffect=function(e,t){return S.H.useLayoutEffect(e,t)},t.useMemo=function(e,t){return S.H.useMemo(e,t)},t.useOptimistic=function(e,t){return S.H.useOptimistic(e,t)},t.useReducer=function(e,t,r){return S.H.useReducer(e,t,r)},t.useRef=function(e){return S.H.useRef(e)},t.useState=function(e){return S.H.useState(e)},t.useSyncExternalStore=function(e,t,r){return S.H.useSyncExternalStore(e,t,r)},t.useTransition=function(){return S.H.useTransition()},t.version="19.3.0-canary-89d7b2b4-20261123"},"./dist/compiled/react/compiler-runtime.js"(e,t,r){"use strict";e.exports=r("./dist/compiled/react/cjs/react-compiler-runtime.production.js")},"./dist/compiled/react/index.js"(e,t,r){"use strict";e.exports=r("./dist/compiled/react/cjs/react.production.js")},"./dist/compiled/react/jsx-runtime.js"(e,t,r){"use strict";e.exports=r("./dist/compiled/react/cjs/react-jsx-runtime.production.js")},"./dist/compiled/scheduler/cjs/scheduler.production.js"(e,t){"use strict";function r(e,t){var r=e.length;for(e.push(t);0<r;){var n=r-1>>>1,a=e[n];if(0<o(a,t))e[n]=t,e[r]=a,r=n;else break}}function n(e){return 0===e.length?null:e[0]}function a(e){if(0===e.length)return null;var t=e[0],r=e.pop();if(r!==t){e[0]=r;for(var n=0,a=e.length,i=a>>>1;n<i;){var s=2*(n+1)-1,l=e[s],c=s+1,u=e[c];if(0>o(l,r))c<a&&0>o(u,l)?(e[n]=u,e[c]=r,n=c):(e[n]=l,e[s]=r,n=s);else if(c<a&&0>o(u,r))e[n]=u,e[c]=r,n=c;else break}}return t}function o(e,t){var r=e.sortIndex-t.sortIndex;return 0!==r?r:e.id-t.id}if(t.unstable_now=void 0,"object"==typeof performance&&"function"==typeof performance.now){var i,s=performance;t.unstable_now=function(){return s.now()}}else{var l=Date,c=l.now();t.unstable_now=function(){return l.now()-c}}var u=[],d=[],f=1,p=null,h=3,m=!1,g=!1,v=!1,x=!1,b="function"==typeof setTimeout?setTimeout:null,y="function"==typeof clearTimeout?clearTimeout:null,w="undefined"!=typeof setImmediate?setImmediate:null;function k(e){for(var t=n(d);null!==t;){if(null===t.callback)a(d);else if(t.startTime<=e)a(d),t.sortIndex=t.expirationTime,r(u,t);else break;t=n(d)}}function _(e){if(v=!1,k(e),!g)if(null!==n(u))g=!0,j||(j=!0,i());else{var t=n(d);null!==t&&P(_,t.startTime-e)}}var j=!1,S=-1,C=5,E=-1;function T(){return!!x||!(t.unstable_now()-E<C)}function N(){if(x=!1,j){var e=t.unstable_now();E=e;var r=!0;try{e:{g=!1,v&&(v=!1,y(S),S=-1),m=!0;var o=h;try{t:{for(k(e),p=n(u);null!==p&&!(p.expirationTime>e&&T());){var s=p.callback;if("function"==typeof s){p.callback=null,h=p.priorityLevel;var l=s(p.expirationTime<=e);if(e=t.unstable_now(),"function"==typeof l){p.callback=l,k(e),r=!0;break t}p===n(u)&&a(u),k(e)}else a(u);p=n(u)}if(null!==p)r=!0;else{var c=n(d);null!==c&&P(_,c.startTime-e),r=!1}}break e}finally{p=null,h=o,m=!1}}}finally{r?i():j=!1}}}if("function"==typeof w)i=function(){w(N)};else if("undefined"!=typeof MessageChannel){var I=new MessageChannel,z=I.port2;I.port1.onmessage=N,i=function(){z.postMessage(null)}}else i=function(){b(N,0)};function P(e,r){S=b(function(){e(t.unstable_now())},r)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(e){e.callback=null},t.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<e?Math.floor(1e3/e):5},t.unstable_getCurrentPriorityLevel=function(){return h},t.unstable_next=function(e){switch(h){case 1:case 2:case 3:var t=3;break;default:t=h}var r=h;h=t;try{return e()}finally{h=r}},t.unstable_requestPaint=function(){x=!0},t.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var r=h;h=e;try{return t()}finally{h=r}},t.unstable_scheduleCallback=function(e,a,o){var s=t.unstable_now();switch(o="object"==typeof o&&null!==o&&"number"==typeof(o=o.delay)&&0<o?s+o:s,e){case 1:var l=-1;break;case 2:l=250;break;case 5:l=0x3fffffff;break;case 4:l=1e4;break;default:l=5e3}return l=o+l,e={id:f++,callback:a,priorityLevel:e,startTime:o,expirationTime:l,sortIndex:-1},o>s?(e.sortIndex=o,r(d,e),null===n(u)&&e===n(d)&&(v?(y(S),S=-1):v=!0,P(_,o-s))):(e.sortIndex=l,r(u,e),g||m||(g=!0,j||(j=!0,i()))),e},t.unstable_shouldYield=T,t.unstable_wrapCallback=function(e){var t=h;return function(){var r=h;h=t;try{return e.apply(this,arguments)}finally{h=r}}}},"./dist/compiled/scheduler/index.js"(e,t,r){"use strict";e.exports=r("./dist/compiled/scheduler/cjs/scheduler.production.js")},"./dist/compiled/stacktrace-parser/stack-trace-parser.cjs.js"(e){(()=>{"use strict";"undefined"!=typeof __nccwpck_require__&&(__nccwpck_require__.ab="//");var t,r,n,a,o,i,s,l,c={};Object.defineProperty(c,"__esModule",{value:!0}),t="<unknown>",r=/^\s*at (.*?) ?\(((?:file|https?|blob|chrome-extension|native|eval|webpack|webpack-internal|rsc|about|turbopack|<anonymous>|\/|[a-z]:\\|\\\\).*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,n=/\((\S*)(?::(\d+))(?::(\d+))\)/,a=/^\s*at (?:((?:\[object object\])?.+) )?\(?((?:file|ms-appx|https?|webpack|webpack-internal|rsc|about|turbopack|blob):.*?):(\d+)(?::(\d+))?\)?\s*$/i,o=/^\s*(.*?)(?:\((.*?)\))?(?:^|@)((?:file|https?|blob|chrome|webpack|webpack-internal|rsc|about|turbopack|resource|\[native).*?|[^@]*bundle)(?::(\d+))?(?::(\d+))?\s*$/i,i=/(\S+) line (\d+)(?: > eval line \d+)* > eval/i,s=/^\s*([^@]*)(?:\((.*?)\))?@(\S.*?):(\d+)(?::(\d+))?\s*$/i,l=/^\s*at (?:((?:\[object object\])?[^\\/]+(?: \[as \S+\])?) )?\(?(.*?):(\d+)(?::(\d+))?\)?\s*$/i,c.parse=function(e){return e.split("\n").reduce(function(e,c){var u,d,f,p,h,m,g=function(e){var a=r.exec(e);if(!a)return null;var o=a[2]&&0===a[2].indexOf("native"),i=a[2]&&0===a[2].indexOf("eval"),s=n.exec(a[2]);return i&&null!=s&&(a[2]=s[1],a[3]=s[2],a[4]=s[3]),{file:o?null:a[2],methodName:a[1]||t,arguments:o?[a[2]]:[],lineNumber:a[3]?+a[3]:null,column:a[4]?+a[4]:null}}(c)||(u=c,(d=a.exec(u))?{file:d[2],methodName:d[1]||t,arguments:[],lineNumber:+d[3],column:d[4]?+d[4]:null}:null)||function(e){var r=o.exec(e);if(!r)return null;var n=r[3]&&r[3].indexOf(" > eval")>-1,a=i.exec(r[3]);return n&&null!=a&&(r[3]=a[1],r[4]=a[2],r[5]=null),{file:r[3],methodName:r[1]||t,arguments:r[2]?r[2].split(","):[],lineNumber:r[4]?+r[4]:null,column:r[5]?+r[5]:null}}(c)||(f=c,(p=l.exec(f))?{file:p[2],methodName:p[1]||t,arguments:[],lineNumber:+p[3],column:p[4]?+p[4]:null}:null)||(h=c,(m=s.exec(h))?{file:m[3],methodName:m[1]||t,arguments:[],lineNumber:+m[4],column:m[5]?+m[5]:null}:null);return g&&e.push(g),e},[])},e.exports=c})()},"./dist/compiled/strip-ansi/index.js"(e){(()=>{"use strict";var t={371:e=>{e.exports=({onlyFirst:e=!1}={})=>RegExp("[\\u001B\\u009B][[\\]()#;?]*(?:(?:(?:(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]+)*|[a-zA-Z\\d]+(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]*)*)?\\u0007)|(?:(?:\\d{1,4}(?:;\\d{0,4})*)?[\\dA-PR-TZcf-ntqry=><~]))",e?void 0:"g")},173:(e,t,r)=>{let n=r(371);e.exports=e=>"string"==typeof e?e.replace(n(),""):e}},r={};function n(e){var a=r[e];if(void 0!==a)return a.exports;var o=r[e]={exports:{}},i=!0;try{t[e](o,o.exports,n),i=!1}finally{i&&delete r[e]}return o.exports}n.ab="//",e.exports=n(173)})()},"./src/build/webpack/loaders/devtool/devtool-style-inject.js"(e){function t(){let e=window._nextjsDevtoolsStyleCache;if(e.cachedShadowRoot)return e.cachedShadowRoot;let t=document.querySelector("nextjs-portal"),r=t?.shadowRoot||null;return r&&(e.cachedShadowRoot=r),r}function r(e,t){let r=window._nextjsDevtoolsStyleCache;r.lastInsertedElement?r.lastInsertedElement.nextSibling?t.insertBefore(e,r.lastInsertedElement.nextSibling):t.appendChild(e):t.insertBefore(e,t.firstChild),r.lastInsertedElement=e}function n(){let e=window._nextjsDevtoolsStyleCache,n=t();n&&(e.pendingElements.forEach(e=>{r(e,n)}),e.pendingElements=[])}"undefined"!=typeof window&&(window._nextjsDevtoolsStyleCache=window._nextjsDevtoolsStyleCache||{pendingElements:[],isObserving:!1,lastInsertedElement:null,cachedShadowRoot:null}),e.exports=function(e){e.setAttribute("data-nextjs-dev-tool-style","true");let a=t();a?r(e,a):(window._nextjsDevtoolsStyleCache.pendingElements.push(e),function(){let e=window._nextjsDevtoolsStyleCache;if(e.isObserving)return;if(e.isObserving=!0,t())return n();let r=new MutationObserver(a=>{if(0!==a.length){for(let o of a)if(0!==o.addedNodes.length)for(let a of o.addedNodes){if(a.nodeType!==Node.ELEMENT_NODE)continue;let o=null;if("SCRIPT"===a.tagName&&a.getAttribute("data-nextjs-dev-overlay")?o=a.firstChild:"NEXTJS-PORTAL"===a.tagName&&(o=a),o){let a=()=>{t()?(n(),r.disconnect(),e.isObserving=!1):setTimeout(a,20)};a();return}}}});r.observe(document.body,{childList:!0,subtree:!0})}())}},"./src/next-devtools/dev-overlay-ux.ts"(e,t,r){"use strict";r.r(t),r.d(t,{DevOverlay:()=>lK,FontStyles:()=>N});var n,a,o,i,s,l,c=r("../../node_modules/.pnpm/style-loader@4.0.0_webpack@5.98.0_@swc+core@1.11.24_@swc+helpers@0.5.24__esbuild@0.25.9_uglify-js@3.17.4_/node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"),u=r.n(c),d=r("../../node_modules/.pnpm/style-loader@4.0.0_webpack@5.98.0_@swc+core@1.11.24_@swc+helpers@0.5.24__esbuild@0.25.9_uglify-js@3.17.4_/node_modules/style-loader/dist/runtime/styleDomAPI.js"),f=r.n(d),p=r("./src/build/webpack/loaders/devtool/devtool-style-inject.js"),h=r.n(p),m=r("../../node_modules/.pnpm/style-loader@4.0.0_webpack@5.98.0_@swc+core@1.11.24_@swc+helpers@0.5.24__esbuild@0.25.9_uglify-js@3.17.4_/node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"),g=r.n(m),v=r("../../node_modules/.pnpm/style-loader@4.0.0_webpack@5.98.0_@swc+core@1.11.24_@swc+helpers@0.5.24__esbuild@0.25.9_uglify-js@3.17.4_/node_modules/style-loader/dist/runtime/insertStyleElement.js"),x=r.n(v),b=r("../../node_modules/.pnpm/style-loader@4.0.0_webpack@5.98.0_@swc+core@1.11.24_@swc+helpers@0.5.24__esbuild@0.25.9_uglify-js@3.17.4_/node_modules/style-loader/dist/runtime/styleTagTransform.js"),y=r.n(b),w=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/global.css"),k={};k.styleTagTransform=y(),k.setAttributes=g(),k.insert=h(),k.domAPI=f(),k.insertStyleElement=x(),u()(w.A,k),w.A&&w.A.locals&&w.A.locals;var _=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/components/toast/style.css"),j={};j.styleTagTransform=y(),j.setAttributes=g(),j.insert=h(),j.domAPI=f(),j.insertStyleElement=x(),u()(_.A,j),_.A&&_.A.locals&&_.A.locals;var S=r("./dist/compiled/react/compiler-runtime.js"),C=r("./src/next-devtools/dev-overlay/utils/css.ts"),E=r("./dist/compiled/react/index.js"),T=r.t(E,2);let N=()=>{let e,t=(0,S.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=[],t[0]=e):e=t[0],(0,E.useInsertionEffect)(I,e),null};function I(){let e=document.createElement("style");return e.textContent=(0,C.A)`
      /* latin-ext */
      @font-face {
        font-family: '__nextjs-Geist';
        font-style: normal;
        font-weight: 400 600;
        font-display: swap;
        src: url(/__nextjs_font/geist-latin-ext.woff2) format('woff2');
        unicode-range:
          U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF,
          U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020,
          U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF;
      }
      /* latin-ext */
      @font-face {
        font-family: '__nextjs-Geist Mono';
        font-style: normal;
        font-weight: 400 600;
        font-display: swap;
        src: url(/__nextjs_font/geist-mono-latin-ext.woff2) format('woff2');
        unicode-range:
          U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF,
          U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020,
          U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF;
      }
      /* latin */
      @font-face {
        font-family: '__nextjs-Geist';
        font-style: normal;
        font-weight: 400 600;
        font-display: swap;
        src: url(/__nextjs_font/geist-latin.woff2) format('woff2');
        unicode-range:
          U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC,
          U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193,
          U+2212, U+2215, U+FEFF, U+FFFD;
      }
      /* latin */
      @font-face {
        font-family: '__nextjs-Geist Mono';
        font-style: normal;
        font-weight: 400 600;
        font-display: swap;
        src: url(/__nextjs_font/geist-mono-latin.woff2) format('woff2');
        unicode-range:
          U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC,
          U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193,
          U+2212, U+2215, U+FEFF, U+FFFD;
      }
    `,document.head.appendChild(e),()=>{document.head.removeChild(e)}}var z=r("./dist/compiled/react/jsx-runtime.js"),P=r("./dist/compiled/react-dom/index.js"),R=r("./src/next-devtools/dev-overlay.browser.tsx");function L(e){let t,r=(0,S.c)(3),{children:n}=e,{shadowRoot:a}=(0,R.OS)();return r[0]!==n||r[1]!==a?(t=(0,P.createPortal)(n,a),r[0]=n,r[1]=a,r[2]=t):t=r[2],t}var O=r("./src/next-devtools/dev-overlay/components/open-in-editor-button.tsx"),M=r("./src/next-devtools/dev-overlay/components/code-frame/code-frame.tsx"),A=r("./src/next-devtools/dev-overlay/components/dialog/index.ts"),D=r("./src/next-devtools/dev-overlay/components/errors/error-overlay-layout/error-overlay-layout.tsx"),q=r("./src/next-devtools/dev-overlay/components/errors/error-overlay-pagination/error-overlay-pagination.tsx");let $=(0,C.A)`
  [data-nextjs-dialog-overlay] {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    /* secondary z-index, -1 than toast z-index */
    z-index: 2147483646;

    display: flex;
    align-content: center;
    align-items: center;
    flex-direction: column;
    padding: 10vh 15px 0;
    /* color schemes we handle. Every other scheme the UA would need to overwrite */
    color-scheme: dark light;
  }

  @media (max-height: 812px) {
    [data-nextjs-dialog-overlay] {
      padding: 15px 15px 0;
    }
  }

  [data-nextjs-dialog-backdrop] {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    background-color: var(--color-backdrop);
    backdrop-filter: blur(10px);
    pointer-events: all;
    z-index: -1;
  }

  [data-nextjs-dialog-backdrop-fixed] {
    cursor: not-allowed;
    -webkit-backdrop-filter: blur(8px);
    backdrop-filter: blur(8px);
  }
`;var F=r("./dist/compiled/anser/index.js"),U=r.n(F),Z=r("./src/next-devtools/dev-overlay/components/hot-linked-text/index.tsx"),V=r("./src/next-devtools/dev-overlay/utils/use-open-in-editor.ts");function B(e){let t,r,n,a,o=(0,S.c)(13),{file:i,location:s}=e,l=s?.line??1,c=s?.column??1;o[0]!==i||o[1]!==l||o[2]!==c?(t={file:i,line1:l,column1:c},o[0]=i,o[1]=l,o[2]=c,o[3]=t):t=o[3];let u=(0,V.Y)(t),d=s?`:${s.line}:${s.column}`:null;o[4]!==i||o[5]!==d?(r=(0,z.jsxs)("span",{children:[i,d]}),o[4]=i,o[5]=d,o[6]=r):r=o[6];let f=`Open ${i} in editor`;return o[7]!==u||o[8]!==f?(n=(0,z.jsx)(O.D,{onClick:u,"aria-label":f}),o[7]=u,o[8]=f,o[9]=n):n=o[9],o[10]!==r||o[11]!==n?(a=(0,z.jsxs)("div",{"data-with-open-in-editor-link":!0,"data-with-open-in-editor-link-import-trace":!0,children:[r,n]}),o[10]=r,o[11]=n,o[12]=a):a=o[12],a}let H=`
  [data-with-open-in-editor-link] {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 8px;
    white-space: normal;
    overflow-wrap: anywhere;
  }
  [data-with-open-in-editor-link-import-trace] {
    margin-left: 16px;
  }
`;var W=r("./src/next-devtools/shared/stack-frame.ts"),K=r("./src/next-devtools/dev-overlay/icons/file.tsx");let G=function(e){let t,r,n,a,o,i,s,l,c,u,d,f,p,h,m,g,v,x=(0,S.c)(41),{content:b}=e;if(x[0]!==b){let e,r,n;r=function(e){let t=e.shift();if(!t)return null;let[r,n,a]=t.split(":",3),o=Number(n),i=Number(a),s=!Number.isNaN(o)&&!Number.isNaN(i);return{fileName:s?r:t,location:s?{line1:o,column1:i}:void 0}}(e=b.split("\n")),n=function(e){if(e.some(e=>/ReactServerComponentsError:/.test(e))||e.some(e=>/Import trace for requested module:/.test(e))){let t=[];for(;/.+\..+/.test(e[e.length-1])&&!e[e.length-1].includes(":");){let r=e.pop().trim();t.unshift(r)}return t}return[]}(e),t={file:r,source:e.join("\n"),importTraceFiles:n},x[0]=b,x[1]=t}else t=x[1];let{file:y,source:w,importTraceFiles:k}=t;x[2]!==w?(r=U().ansiToJson(w,{json:!0,use_classes:!0,remove_empty:!0}),x[2]=w,x[3]=r):r=x[3];let _=r,j=y?.fileName,C=y?.location?.line1??1,E=y?.location?.column1??1;x[4]!==j||x[5]!==C||x[6]!==E?(n={file:j,line1:C,column1:E},x[4]=j,x[5]=C,x[6]=E,x[7]=n):n=x[7];let T=(0,V.Y)(n),N=y?.fileName??null;if(x[8]!==y?.location?.column1||x[9]!==y?.location?.line1||x[10]!==N){let e={file:N,methodName:"",arguments:[],line1:y?.location?.line1??null,column1:y?.location?.column1??null},t=e?.file?.split(".").pop();s=!0,i="code-frame-header",a="code-frame-link",o=(0,z.jsx)("span",{className:"code-frame-icon",children:(0,z.jsx)(K.o,{lang:t})}),l=!0,c=(0,W.Q)(e),x[8]=y?.location?.column1,x[9]=y?.location?.line1,x[10]=N,x[11]=a,x[12]=o,x[13]=i,x[14]=s,x[15]=l,x[16]=c}else a=x[11],o=x[12],i=x[13],s=x[14],l=x[15],c=x[16];return x[17]!==l||x[18]!==c?(u=(0,z.jsx)("span",{"data-text":l,children:c}),x[17]=l,x[18]=c,x[19]=u):u=x[19],x[20]!==T?(d=(0,z.jsx)(O.D,{"data-with-open-in-editor-link-source-file":!0,onClick:T}),x[20]=T,x[21]=d):d=x[21],x[22]!==a||x[23]!==o||x[24]!==u||x[25]!==d?(f=(0,z.jsxs)("div",{className:a,children:[o,u,d]}),x[22]=a,x[23]=o,x[24]=u,x[25]=d,x[26]=f):f=x[26],x[27]!==i||x[28]!==f?(p=(0,z.jsx)("div",{className:i,children:f}),x[27]=i,x[28]=f,x[29]=p):p=x[29],x[30]!==_?(h=_.map(X),x[30]=_,x[31]=h):h=x[31],x[32]!==k?(m=k.map(Q),x[32]=k,x[33]=m):m=x[33],x[34]!==h||x[35]!==m?(g=(0,z.jsx)("pre",{className:"code-frame-pre",children:(0,z.jsxs)("div",{className:"code-frame-lines",children:[h,m]})}),x[34]=h,x[35]=m,x[36]=g):g=x[36],x[37]!==s||x[38]!==p||x[39]!==g?(v=(0,z.jsxs)("div",{"data-nextjs-codeframe":s,children:[p,g]}),x[37]=s,x[38]=p,x[39]=g,x[40]=v):v=x[40],v},Y=`
  [data-nextjs-terminal]::selection,
  [data-nextjs-terminal] *::selection {
    background-color: var(--color-ansi-selection);
  }

  [data-nextjs-terminal] * {
    color: inherit;
    background-color: transparent;
    font-family: var(--font-stack-monospace);
  }

  [data-nextjs-terminal] > div > p {
    display: flex;
    align-items: center;
    justify-content: space-between;
    cursor: pointer;
    margin: 0;
  }
  [data-nextjs-terminal] > div > p:hover {
    text-decoration: underline dotted;
  }
  [data-nextjs-terminal] div > pre {
    overflow: hidden;
    display: inline-block;
  }
`;function X(e,t){return(0,z.jsx)("span",{style:{color:e.fg?`var(--color-${e.fg})`:void 0,..."bold"===e.decoration?{fontWeight:500}:"italic"===e.decoration?{fontStyle:"italic"}:void 0},children:(0,z.jsx)(Z.E,{text:e.content})},`terminal-entry-${t}`)}function Q(e){return(0,z.jsx)(B,{isSourceFile:!1,file:e},e)}var J=r("./src/next-devtools/dev-overlay/components/version-staleness-info/version-staleness-info.tsx"),ee=r("./dist/compiled/strip-ansi/index.js"),et=r.n(ee);let er=function(e){let t,r,n,a,o,i,s,l=(0,S.c)(19);l[0]!==e?({message:t,...r}=e,l[0]=e,l[1]=t,l[2]=r):(t=l[1],r=l[2]),l[3]!==t?(n=Error(t),l[3]=t,l[4]=n):n=l[4];let c=n;if(l[5]!==t){let e;e=t.split("\n"),a=et()(e[1]||"").replace(/^Error: /,"")||"Failed to compile",l[5]=t,l[6]=a}else a=l[6];let u=a;l[7]!==u||l[8]!==t||l[9]!==r.versionInfo.installed?(o=async()=>{let e=[];if(e.push("## Error Type\nBuild Error"),u&&e.push(`## Error Message
${u}`),t){let r=et()(t);e.push(`## Build Output
${r}`)}return`${e.join("\n\n")}

Next.js version: ${r.versionInfo.installed} (${process.env.__NEXT_BUNDLER})
`},l[7]=u,l[8]=t,l[9]=r.versionInfo.installed,l[10]=o):o=l[10];let d=o;return l[11]!==t?(i=(0,z.jsx)(G,{content:t}),l[11]=t,l[12]=i):i=l[12],l[13]!==c||l[14]!==u||l[15]!==d||l[16]!==r||l[17]!==i?(s=(0,z.jsx)(D.V,{errorType:"Build Error",errorMessage:u,onClose:en,error:c,generateErrorInfo:d,...r,children:i}),l[13]=c,l[14]=u,l[15]=d,l[16]=r,l[17]=i,l[18]=s):s=l[18],s};function en(){}var ea=r("./src/next-devtools/dev-overlay/container/errors.tsx"),eo=r("./src/next-devtools/dev-overlay/container/runtime-error/index.tsx"),ei=r("./src/next-devtools/dev-overlay/components/copy-button/index.tsx"),es=r("./src/next-devtools/dev-overlay/components/call-stack-frame/call-stack-frame.tsx"),el=r("./src/next-devtools/dev-overlay/components/errors/environment-name-label/environment-name-label.tsx"),ec=r("./src/next-devtools/dev-overlay/shared.ts");let eu=["Meta","Control","Ctrl","Alt","Option","Shift"];function ed(e){let t,r,n,a,o,i,s,l,c,u,d=(0,S.c)(32),{value:f,onChange:p}=e,[h,m]=(0,E.useState)(!1);d[0]!==f?(t=f??[],d[0]=f,d[1]=t):t=d[1];let[g,v]=(0,E.useState)(t),[x,b]=(0,E.useState)(!1),y=(0,E.useRef)(null),w=(0,E.useRef)(null),k=!!f||g.length>0;d[2]!==p||d[3]!==h?(r=function(e){if(!h||e.target!==w.current||"Tab"===e.key)return;e.preventDefault(),e.stopPropagation();let t=[];(e.metaKey&&t.push("Meta"),e.ctrlKey&&t.push("Control"),e.altKey&&t.push("Alt"),e.shiftKey&&t.push("Shift"),eu.includes(e.key))?v(t):(t.push(e.code),v(t),p(t.join("+")),m(!1),b(!0),y.current=window.setTimeout(()=>{b(!1)},1e3))},d[2]=p,d[3]=h,d[4]=r):r=d[4];let _=r;d[5]!==p?(n=function(){w.current?.focus(),v([]),b(!1),m(!0),p(null)},d[5]=p,d[6]=n):n=d[6];let j=n;d[7]!==x||d[8]!==f?(a=function(){m(!1),x||v(f??[])},d[7]=x,d[8]=f,d[9]=a):a=d[9];let C=a;d[10]===Symbol.for("react.memo_cache_sentinel")?(o=function(){y.current&&clearTimeout(y.current),v([]),b(!1),m(!0),w.current?.focus()},d[10]=o):o=d[10];let T=o,N=h?"true":void 0;d[11]!==k||d[12]!==g||d[13]!==h?(i=h&&0===g.length?(0,z.jsx)("span",{className:"shortcut-recorder-hint",children:"Press shortcut…"}):k?(0,z.jsx)("div",{className:"shortcut-recorder-keys",children:g.map(ep)}):"Record shortcut",d[11]=k,d[12]=g,d[13]=h,d[14]=i):i=d[14],d[15]!==j||d[16]!==k||d[17]!==h||d[18]!==x?(s=x&&!h?(0,z.jsx)("span",{className:"shortcut-recorder-saved","aria-hidden":!0,children:"Saved"}):k&&!h&&(0,z.jsx)("div",{className:"shortcut-recorder-clear-button",role:"button",onClick:j,onFocus:ef,onKeyDown:e=>{("Enter"===e.key||" "===e.key)&&(j(),e.stopPropagation())},"aria-label":"Clear shortcut",tabIndex:0,children:(0,z.jsx)(eg,{})}),d[15]=j,d[16]=k,d[17]=h,d[18]=x,d[19]=s):s=d[19],d[20]!==_||d[21]!==k||d[22]!==C||d[23]!==N||d[24]!==i||d[25]!==s?(l=(0,z.jsxs)("button",{className:"shortcut-recorder-button",id:"indicator-shortcut","aria-labelledby":"indicator-shortcut-label",ref:w,onClick:T,onFocus:T,onBlur:C,onKeyDown:_,"data-has-shortcut":k,"data-shortcut-recorder":N,children:[i,s]}),d[20]=_,d[21]=k,d[22]=C,d[23]=N,d[24]=i,d[25]=s,d[26]=l):l=d[26];let I=h?"Recording…":x?"Shortcut saved":null;return d[27]!==I?(c=(0,z.jsx)("span",{className:"shortcut-recorder-status-message",role:"status",children:I}),d[27]=I,d[28]=c):c=d[28],d[29]!==c||d[30]!==l?(u=(0,z.jsxs)("div",{className:"shortcut-recorder",children:[l,c]}),d[29]=c,d[30]=l,d[31]=u):u=d[31],u}function ef(e){return e.stopPropagation()}function ep(e){return(0,z.jsx)(eh,{children:e},e)}function eh(e){let t,r,n,a,o=(0,S.c)(9),{children:i}=e;o[0]!==i?(t=function(e){switch(e){case"Meta":return(0,z.jsx)(em,{});case"Alt":case"Option":return"⌥";case"Control":case"Ctrl":return"Ctrl";case"Shift":return"⇧";case"Enter":return"⏎";case"Escape":case"Esc":return"Esc";case" ":case"Space":case"Spacebar":return"Space";case"ArrowUp":return"↑";case"ArrowDown":return"↓";case"ArrowLeft":return"←";case"ArrowRight":return"→";case"Tab":return"Tab";case"Backspace":return"⌫";case"Delete":return"⌦";default:if(1===i.length)return i.toUpperCase();return i}},o[0]=i,o[1]=t):t=o[1];let s=t;if(o[2]!==i||o[3]!==s){let e=s(i);r="string"==typeof e&&1===e.length,n=function(e){if("string"!=typeof e)return e;let t={Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Semicolon:";",Quote:"'",Comma:",",Period:".",Backquote:"`",Space:" ",Slash:"/",IntlBackslash:"\\"};return Object.prototype.hasOwnProperty.call(t,e)?t[e]:/^Key([A-Z])$/.test(e)?e.replace(/^Key/,""):/^Digit([0-9])$/.test(e)?e.replace(/^Digit/,""):/^Numpad([0-9])$/.test(e)?e.replace(/^Numpad/,""):"NumpadAdd"===e?"+":"NumpadSubtract"===e?"-":"NumpadMultiply"===e?"*":"NumpadDivide"===e?"/":"NumpadDecimal"===e?".":"NumpadEnter"===e?"Enter":e}(e),o[2]=i,o[3]=s,o[4]=r,o[5]=n}else r=o[4],n=o[5];return o[6]!==r||o[7]!==n?(a=(0,z.jsx)("kbd",{"data-symbol":r,children:n}),o[6]=r,o[7]=n,o[8]=a):a=o[8],a}function em(){let e,t=(0,S.c)(1),r=ex(/^Mac/)||ex(/^iPhone/)||ex(/^iPad/)||ex(/^Mac/)&&navigator.maxTouchPoints>1?"⌘":"Ctrl";return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,z.jsx)("span",{style:{minWidth:"1em",display:"inline-block"},children:r}),t[0]=e):e=t[0],e}function eg(){let e,t=(0,S.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,z.jsx)("svg",{height:"16",strokeLinejoin:"round",viewBox:"0 0 16 16",width:"16",children:(0,z.jsx)("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M12.4697 13.5303L13 14.0607L14.0607 13L13.5303 12.4697L9.06065 7.99999L13.5303 3.53032L14.0607 2.99999L13 1.93933L12.4697 2.46966L7.99999 6.93933L3.53032 2.46966L2.99999 1.93933L1.93933 2.99999L2.46966 3.53032L6.93933 7.99999L2.46966 12.4697L1.93933 13L2.99999 14.0607L3.53032 13.5303L7.99999 9.06065L12.4697 13.5303Z",fill:"currentColor"})}),t[0]=e):e=t[0],e}let ev=(0,C.A)`
  .shortcut-recorder {
    display: flex;
    justify-content: center;
    flex-direction: column;
    align-items: flex-end;
    position: relative;
    font-family: var(--font-stack-sans);

    .shortcut-recorder-button {
      display: flex;
      align-items: center;
      gap: 4px;
      background: transparent;
      border: 1px dashed var(--color-gray-500);
      border-radius: var(--rounded-lg);
      padding: 6px 8px;
      font-weight: 400;
      font-size: var(--size-14);
      color: var(--color-gray-1000);
      transition: border-color 150ms var(--timing-swift);

      &[data-has-shortcut='true'] {
        border: 1px solid var(--color-gray-alpha-400);

        &:hover {
          border-color: var(--color-gray-500);
        }
      }

      &:hover {
        border-color: var(--color-gray-600);
      }

      &::placeholder {
        color: var(--color-gray-900);
      }

      &[data-pristine='false']::placeholder {
        color: transparent;
      }

      &:focus-visible {
        outline: var(--focus-ring);
        outline-offset: -1px;
      }
    }

    kbd {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-family: var(--font-stack-sans);
      background: var(--color-gray-200);
      min-width: 20px;
      height: 20px;
      font-size: 14px;
      border-radius: 4px;
      color: var(--color-gray-1000);

      &[data-symbol='false'] {
        padding: 0 4px;
      }
    }

    .shortcut-recorder-clear-button {
      cursor: pointer;
      color: var(--color-gray-1000);
      width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 4px;
      transition: background 150ms var(--timing-swift);

      &:hover {
        background: var(--color-gray-300);
      }

      &:focus-visible {
        outline: var(--focus-ring);
      }

      svg {
        width: 14px;
        height: 14px;
      }
    }
  }

  /* Announced to screen readers; the visible state is inside the button. */
  .shortcut-recorder-status-message {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  .shortcut-recorder-hint {
    color: var(--color-gray-900);
  }

  .shortcut-recorder-saved {
    font-size: var(--size-13);
    color: var(--color-gray-900);
  }

  .shortcut-recorder-keys {
    pointer-events: none;
    user-select: none;
    display: flex;
    align-items: center;
    gap: 2px;
  }
`;function ex(e){return null!=window.navigator?e.test(window.navigator.platform):void 0}var eb=r("./dist/compiled/zod/index.cjs");let ey=eb.z.object({theme:eb.z.enum(["light","dark","system"]).optional(),disableDevIndicator:eb.z.boolean().optional(),devToolsPosition:eb.z.enum(["top-left","top-right","bottom-left","bottom-right"]).optional(),devToolsPanelPosition:eb.z.record(eb.z.string(),eb.z.enum(["top-left","top-right","bottom-left","bottom-right"])).optional(),devToolsPanelSize:eb.z.record(eb.z.string(),eb.z.object({width:eb.z.number(),height:eb.z.number()})).optional(),scale:eb.z.number().optional(),requestInsights:eb.z.object({showInternal:eb.z.boolean().optional(),verbose:eb.z.boolean().optional()}).optional()}),ew={},ek=null;function e_(){if(0===Object.keys(ew).length)return;let e=JSON.stringify(ew);ew={},fetch("/__nextjs_devtools_config",{method:"POST",headers:{"Content-Type":"application/json"},body:e,keepalive:!0}).catch(t=>{console.warn("[Next.js DevTools] Failed to save config:",{data:e,error:t})})}function ej(e){let t=ey.safeParse(e);t.success?(ew=function e(t,r){if(!r||"object"!=typeof r||Array.isArray(r)||!t||"object"!=typeof t||Array.isArray(t))return r;let n={...t};for(let a in r){let o=r[a],i=t[a];void 0!==o&&(o&&"object"==typeof o&&!Array.isArray(o)&&i&&"object"==typeof i&&!Array.isArray(i)?n[a]=e(i,o):n[a]=o)}return n}(ew,e),ek&&clearTimeout(ek),ek=setTimeout(e_,120)):console.warn("[Next.js DevTools] Invalid config patch:",t.error.message)}function eS(e){let t,r,n,a,o,i,s,l,c,u,d,f,p,h,m,g,v,x,b,y,w,k,_,j,C,T,N,I,P=(0,S.c)(57),{theme:L,toggleVisibility:O,hideShortcut:M,setHideShortcut:A,scale:D,setPosition:q,setScale:$,position:F}=e,{restartServer:U,isPending:Z}=function(){let[e,t]=(0,E.useState)(!1);return{restartServer:async({invalidateFileSystemCache:e})=>{t(!0);let r=!1;try{let t=await fetch("/__nextjs_server_status").then(e=>e.json()).then(e=>e.executionId).catch(e=>(console.log("[Next.js DevTools] Failed to fetch server status while restarting dev server.",e),null));if(!t)return void console.log("[Next.js DevTools] Failed to get the current server execution ID while restarting dev server.");let n=await fetch(e?"/__nextjs_restart_dev?invalidateFileSystemCache=1":"/__nextjs_restart_dev",{method:"POST"});if(!n.ok)return void console.log("[Next.js DevTools] Failed to fetch restart server endpoint. Status:",n.status);for(let e=0;e<10;e++){await new Promise(e=>setTimeout(e,1e3));try{let e=await fetch("/__nextjs_server_status").then(e=>e.json()).then(e=>e.executionId);if(t!==e){r=!0,window.location.reload();return}}catch(e){continue}}console.log("[Next.js DevTools] Failed to restart server. Exhausted all polling attempts.");return}catch(e){console.log("[Next.js DevTools] Failed to restart server.",e);return}finally{r||t(!1)}},isPending:e}}(),{shadowRoot:V,state:B}=(0,R.OS)();P[0]!==V.host?(t=e=>{let t=V.host;if("system"===e.target.value){t.classList.remove("dark"),t.classList.remove("light"),ej({theme:"system"});return}"dark"===e.target.value?(t.classList.add("dark"),t.classList.remove("light"),ej({theme:"dark"})):(t.classList.remove("dark"),t.classList.add("light"),ej({theme:"light"}))},P[0]=V.host,P[1]=t):t=P[1];let H=t;P[2]!==q?(r=function(e){q(e.target.value),ej({devToolsPosition:e.target.value})},P[2]=q,P[3]=r):r=P[3];let W=r;P[4]!==$?(n=function(e){let{target:t}=e,r=Number(t.value);$(r),ej({scale:r})},P[4]=$,P[5]=n):n=P[5];let K=n,G=!B.disableDevIndicator;return P[6]===Symbol.for("react.memo_cache_sentinel")?(a=(0,z.jsx)("h3",{id:"prefs-appearance",className:"preference-group-title",children:"Appearance"}),P[6]=a):a=P[6],P[7]===Symbol.for("react.memo_cache_sentinel")?(o=(0,z.jsx)("option",{value:"system",children:"System"}),i=(0,z.jsx)("option",{value:"light",children:"Light"}),s=(0,z.jsx)("option",{value:"dark",children:"Dark"}),P[7]=o,P[8]=i,P[9]=s):(o=P[7],i=P[8],s=P[9]),P[10]!==H||P[11]!==L?(l=(0,z.jsx)(eE,{id:"theme",label:"Theme",description:"Light, dark, or match your system.",docs:"theme",children:(0,z.jsxs)(eN,{id:"theme",name:"theme",value:L,onChange:H,children:[o,i,s]})}),P[10]=H,P[11]=L,P[12]=l):l=P[12],P[13]===Symbol.for("react.memo_cache_sentinel")?(f=(0,z.jsx)("option",{value:"bottom-left",children:"Bottom left"}),c=(0,z.jsx)("option",{value:"bottom-right",children:"Bottom right"}),u=(0,z.jsx)("option",{value:"top-left",children:"Top left"}),d=(0,z.jsx)("option",{value:"top-right",children:"Top right"}),P[13]=c,P[14]=u,P[15]=d,P[16]=f):(c=P[13],u=P[14],d=P[15],f=P[16]),P[17]!==W||P[18]!==F?(p=(0,z.jsx)(eE,{id:"position",label:"Position",description:"Corner for the badge. You can also drag it.",docs:"position",children:(0,z.jsxs)(eN,{id:"position",name:"position",value:F,onChange:W,children:[f,c,u,d]})}),P[17]=W,P[18]=F,P[19]=p):p=P[19],P[20]===Symbol.for("react.memo_cache_sentinel")?(h=Object.entries(ec.Lf).map(eC),P[20]=h):h=P[20],P[21]!==K||P[22]!==D?(m=(0,z.jsx)(eE,{id:"size",label:"Size",description:"Scale of the badge and panels.",docs:"size",children:(0,z.jsx)(eN,{id:"size",name:"size",value:D,onChange:K,children:h})}),P[21]=K,P[22]=D,P[23]=m):m=P[23],P[24]!==p||P[25]!==m||P[26]!==l?(g=(0,z.jsxs)("section",{className:"preference-group","aria-labelledby":"prefs-appearance",children:[a,l,p,m]}),P[24]=p,P[25]=m,P[26]=l,P[27]=g):g=P[27],P[28]===Symbol.for("react.memo_cache_sentinel")?(v=(0,z.jsx)("h3",{id:"prefs-indicator",className:"preference-group-title",children:"Indicator"}),P[28]=v):v=P[28],P[29]===Symbol.for("react.memo_cache_sentinel")?(x=(0,z.jsx)("span",{className:"preference-switch-thumb"}),P[29]=x):x=P[29],P[30]!==G||P[31]!==O?(b=(0,z.jsx)(eE,{id:"indicator-visibility",label:"Show indicator",description:"Diagnostics still appear when it's off.",docs:"show-indicator",children:(0,z.jsx)("button",{type:"button",id:"indicator-visibility",role:"switch","aria-checked":G,"aria-labelledby":"indicator-visibility-label",name:"toggle-dev-tools","data-hide-dev-tools":!0,className:"preference-switch",onClick:O,children:x})}),P[30]=G,P[31]=O,P[32]=b):b=P[32],P[33]!==M?(y=M?.split("+")??null,P[33]=M,P[34]=y):y=P[34],P[35]!==A||P[36]!==y?(w=(0,z.jsx)(eE,{id:"indicator-shortcut",label:"Shortcut",description:"Toggle the indicator from the keyboard.",docs:"keyboard-shortcut",children:(0,z.jsx)(ed,{value:y,onChange:A})}),P[35]=A,P[36]=y,P[37]=w):w=P[37],P[38]!==b||P[39]!==w?(k=(0,z.jsxs)("section",{className:"preference-group indicator-preference","aria-labelledby":"prefs-indicator",children:[v,b,w]}),P[38]=b,P[39]=w,P[40]=k):k=P[40],P[41]===Symbol.for("react.memo_cache_sentinel")?(_=(0,z.jsx)("h3",{id:"prefs-dev-server",className:"preference-group-title",children:"Dev server"}),P[41]=_):_=P[41],P[42]!==U?(j=()=>U({invalidateFileSystemCache:!1}),P[42]=U,P[43]=j):j=P[43],P[44]!==Z||P[45]!==j?(C=(0,z.jsx)(eE,{id:"restart-dev-server",label:"Restart dev server",description:"Restart without leaving the browser.",docs:"restart-dev-server",children:(0,z.jsx)("button",{type:"button",id:"restart-dev-server","aria-labelledby":"restart-dev-server-label",title:"Restarts the development server without needing to leave the browser.",name:"restart-dev-server","data-restart-dev-server":!0,className:"action-button",onClick:j,disabled:Z,children:"Restart"})}),P[44]=Z,P[45]=j,P[46]=C):C=P[46],P[47]!==Z||P[48]!==U?(T=process.env.__NEXT_BUNDLER_HAS_PERSISTENT_CACHE?(0,z.jsx)(eE,{id:"reset-bundler-cache",label:"Reset bundler cache",description:"Fixes stale errors or changes not showing.",docs:"reset-bundler-cache",children:(0,z.jsx)("button",{type:"button",id:"reset-bundler-cache","aria-labelledby":"reset-bundler-cache-label",title:"Clears the bundler cache and restarts the dev server. Helpful if you are seeing stale errors or changes are not appearing.",name:"reset-bundler-cache","data-reset-bundler-cache":!0,className:"action-button",onClick:()=>U({invalidateFileSystemCache:!0}),disabled:Z,children:"Reset"})}):null,P[47]=Z,P[48]=U,P[49]=T):T=P[49],P[50]!==C||P[51]!==T?(N=(0,z.jsxs)("section",{className:"preference-group","aria-labelledby":"prefs-dev-server",children:[_,C,T]}),P[50]=C,P[51]=T,P[52]=N):N=P[52],P[53]!==g||P[54]!==k||P[55]!==N?(I=(0,z.jsxs)("div",{className:"preferences-container",children:[g,k,N]}),P[53]=g,P[54]=k,P[55]=N,P[56]=I):I=P[56],I}function eC(e){let[t,r]=e;return(0,z.jsx)("option",{value:r,children:t},t)}function eE(e){let t,r,n,a,o,i,s,l,c=(0,S.c)(23),{id:u,label:d,description:f,docs:p,children:h}=e,m=`${u}-label`;c[0]!==u||c[1]!==d||c[2]!==m?(t=(0,z.jsx)("label",{id:m,htmlFor:u,children:d}),c[0]=u,c[1]=d,c[2]=m,c[3]=t):t=c[3];let g=`https://nextjs.org/docs/app/guides/devtools#${p}`,v=`Learn more about ${d}`,x=`Learn more about ${d}`;c[4]===Symbol.for("react.memo_cache_sentinel")?(r=(0,z.jsx)(eT,{}),c[4]=r):r=c[4],c[5]!==g||c[6]!==v||c[7]!==x?(n=(0,z.jsx)("a",{className:"preference-docs-link",href:g,target:"_blank",rel:"noreferrer noopener","aria-label":v,title:x,children:r}),c[5]=g,c[6]=v,c[7]=x,c[8]=n):n=c[8],c[9]!==t||c[10]!==n?(a=(0,z.jsxs)("div",{className:"preference-label",children:[t,n]}),c[9]=t,c[10]=n,c[11]=a):a=c[11];let b=`${u}-description`;return c[12]!==f||c[13]!==b?(o=(0,z.jsx)("p",{id:b,className:"preference-description",children:f}),c[12]=f,c[13]=b,c[14]=o):o=c[14],c[15]!==o||c[16]!==a?(i=(0,z.jsxs)("div",{className:"preference-text",children:[a,o]}),c[15]=o,c[16]=a,c[17]=i):i=c[17],c[18]!==h?(s=(0,z.jsx)("div",{className:"preference-control",children:h}),c[18]=h,c[19]=s):s=c[19],c[20]!==i||c[21]!==s?(l=(0,z.jsxs)("div",{className:"preference-row",children:[i,s]}),c[20]=i,c[21]=s,c[22]=l):l=c[22],l}function eT(){let e,t=(0,S.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,z.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none","aria-hidden":!0,children:[(0,z.jsx)("circle",{cx:"8",cy:"8",r:"6.25",stroke:"currentColor",strokeWidth:"1.5"}),(0,z.jsx)("path",{d:"M6.4 6.3a1.7 1.7 0 0 1 3.3.5c0 1.1-1.7 1.4-1.7 2.4M8 11.2v.05",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]}),t[0]=e):e=t[0],e}function eN(e){let t,r,n,a,o,i,s=(0,S.c)(11);return s[0]!==e?({children:t,prefix:r,...n}=e,s[0]=e,s[1]=t,s[2]=r,s[3]=n):(t=s[1],r=s[2],n=s[3]),s[4]!==t||s[5]!==n?(a=(0,z.jsx)("select",{...n,children:t}),s[4]=t,s[5]=n,s[6]=a):a=s[6],s[7]===Symbol.for("react.memo_cache_sentinel")?(o=(0,z.jsx)(ez,{}),s[7]=o):o=s[7],s[8]!==r||s[9]!==a?(i=(0,z.jsxs)("div",{className:"select-button",children:[r,a,o]}),s[8]=r,s[9]=a,s[10]=i):i=s[10],i}let eI=(0,C.A)`
  /* One grid: every row has the same height, every control is the same width and height
     in the same right-hand column, and every section uses the same spacing. */
  .preferences-container {
    --preference-control-width: 144px;
    --preference-control-height: 32px;
    width: 100%;
  }

  .preference-group {
    padding: 4px 0 12px;
    border-bottom: 1px solid var(--color-gray-400);

    &:first-child {
      padding-top: 0;
    }

    &:last-child {
      padding-bottom: 0;
      border-bottom: none;
    }

    & + & {
      padding-top: 12px;
    }
  }

  .preference-group-title {
    margin: 0;
    height: 28px;
    display: flex;
    align-items: flex-end;
    padding-bottom: 4px;
    box-sizing: border-box;
    font-size: var(--size-13);
    font-weight: 500;
    color: var(--color-gray-900);
  }

  .preference-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    min-height: 52px;
    padding: 4px 0;
    box-sizing: border-box;
  }

  .preference-text {
    min-width: 0;
  }

  .preference-description {
    margin: 0;
    font-size: var(--size-13);
    line-height: var(--size-18);
    color: var(--color-gray-900);
  }

  .preference-label {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;

    label {
      font-size: var(--size-14);
      font-weight: 400;
      color: var(--color-gray-1000);
      margin: 0;
    }
  }

  .preference-docs-link {
    display: inline-flex;
    color: var(--color-gray-700);
    border-radius: 50%;

    &:hover {
      color: var(--color-gray-1000);
    }

    &:focus-visible {
      outline: var(--focus-ring);
    }
  }

  .preference-control {
    flex: none;
    width: var(--preference-control-width);
    display: flex;
    justify-content: flex-end;
  }

  .select-button,
  .action-button,
  .preference-control .shortcut-recorder-button {
    width: var(--preference-control-width);
    height: var(--preference-control-height);
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: 8px;
    background: var(--color-background-100);
    border: 1px solid var(--color-gray-400);
    border-radius: var(--rounded-lg);
    font-weight: 400;
    font-size: var(--size-14);
    color: var(--color-gray-1000);
    padding: 0 10px;
    white-space: nowrap;
    transition: border-color 150ms var(--timing-swift);

    &:hover {
      border-color: var(--color-gray-500);
    }

    svg {
      width: 14px;
      height: 14px;
      overflow: visible;
    }
  }

  .action-button {
    justify-content: center;
  }

  .preference-control .shortcut-recorder {
    width: 100%;
  }

  .preference-control .shortcut-recorder-button {
    justify-content: space-between;

    &[data-has-shortcut='false'] {
      justify-content: center;
    }
  }

  .select-button {
    justify-content: space-between;

    &:focus-within {
      outline: var(--focus-ring);
      outline-offset: -1px;
    }

    select {
      all: unset;
      flex: 1;
      min-width: 0;
    }

    option {
      color: var(--color-gray-1000);
      background: var(--color-background-100);
    }
  }

  .preference-switch {
    position: relative;
    width: 32px;
    height: 18px;
    padding: 2px;
    border: 0;
    border-radius: var(--rounded-full);
    background: var(--color-gray-400);
    cursor: pointer;
    transition: background 150ms var(--timing-swift);

    &[aria-checked='true'] {
      background: var(--color-gray-1000);
    }

    &:focus-visible {
      outline: var(--focus-ring);
      outline-offset: 2px;
    }
  }

  .preference-switch-thumb {
    display: block;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: var(--color-background-100);
    transition: translate 150ms var(--timing-swift);

    [aria-checked='true'] > & {
      translate: 14px 0;
    }
  }

  .preferences-container button:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;function ez(){let e,t=(0,S.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,z.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 16 16","aria-hidden":!0,children:(0,z.jsx)("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M14.0607 5.49999L13.5303 6.03032L8.7071 10.8535C8.31658 11.2441 7.68341 11.2441 7.29289 10.8535L2.46966 6.03032L1.93933 5.49999L2.99999 4.43933L3.53032 4.96966L7.99999 9.43933L12.4697 4.96966L13 4.43933L14.0607 5.49999Z",fill:"currentColor"})}),t[0]=e):e=t[0],e}var eP=r("./src/next-devtools/dev-overlay/components/call-stack/call-stack.tsx"),eR=r("./src/next-devtools/dev-overlay/components/instant/instant-guidance.tsx"),eL=r("./src/next-devtools/dev-overlay/components/instant/unrendered-segment-info.tsx");function eO(){return(0,z.jsx)("style",{children:(0,C.A)`
        ${ei.KY}
        ${es.l}
        ${eP.b}
        ${el.o}
        ${$}
        ${A.R7}
        ${D.R}
        ${q.i}
        ${M.V}
        ${Y}
        ${H}
        ${O.B}
        ${""}
        ${ea.R7}
        ${eo.R}
        ${J.R}
        ${eI}
        ${ev}
        ${eR.Qz}
        ${eL.r}
      `})}function eM(e,t){let r,n,a,o,i=(0,S.c)(10),s=void 0!==e&&e;i[0]!==t?(r=void 0===t?{}:t,i[0]=t,i[1]=r):r=i[1];let l=r,[c,u]=(0,E.useState)(s),[d,f]=(0,E.useState)(!1),{enterDelay:p,exitDelay:h}=l,m=void 0===p?1:p,g=void 0===h?0:h;return i[2]!==s||i[3]!==m||i[4]!==g?(n=()=>{let e,t;return s?(u(!0),m<=0?f(!0):e=setTimeout(()=>{f(!0)},m)):(f(!1),g<=0?u(!1):t=setTimeout(()=>{u(!1)},g)),()=>{clearTimeout(e),clearTimeout(t)}},a=[s,m,g],i[2]=s,i[3]=m,i[4]=g,i[5]=n,i[6]=a):(n=i[5],a=i[6]),(0,E.useEffect)(n,a),i[7]!==c||i[8]!==d?(o={mounted:c,rendered:d},i[7]=c,i[8]=d,i[9]=o):o=i[9],o}function eA(e){let t,r,n,a,o,i,s=(0,S.c)(24),{state:l,dispatch:c,getSquashedHydrationErrorDetails:u,runtimeErrors:d,errorCount:f}=e,p=!!process.env.TURBOPACK;s[0]===Symbol.for("react.memo_cache_sentinel")?(t={enterDelay:0,exitDelay:200},s[0]=t):t=s[0];let{mounted:h,rendered:m}=eM(l.isErrorOverlayOpen,t);s[1]!==f||s[2]!==m||s[3]!==l.versionInfo?(r={rendered:m,transitionDurationMs:200,isTurbopack:p,versionInfo:l.versionInfo,errorCount:f},s[1]=f,s[2]=m,s[3]=l.versionInfo,s[4]=r):r=s[4];let g=r;if(null!==l.buildError){let e;return s[5]!==g||s[6]!==l.buildError?(e=(0,z.jsx)(er,{...g,message:l.buildError,rendered:!0}),s[5]=g,s[6]=l.buildError,s[7]=e):e=s[7],e}if(!d.length&&!l.hasVulnerabilityInsight)return null;let v=h?"visible":"hidden";return s[8]!==c?(n=e=>{c({type:ec.Wv,tab:e})},s[8]=c,s[9]=n):n=s[9],s[10]!==c?(a=()=>{c({type:ec.kO})},s[10]=c,s[11]=a):a=s[11],s[12]!==g||s[13]!==u||s[14]!==d||s[15]!==l.debugInfo||s[16]!==l.errorOverlayTab||s[17]!==l.hasVulnerabilityInsight||s[18]!==n||s[19]!==a?(o=(0,z.jsx)(ea.I,{activeTab:l.errorOverlayTab,onTabChange:n,...g,debugInfo:l.debugInfo,getSquashedHydrationErrorDetails:u,runtimeErrors:d,hasVulnerabilityInsight:l.hasVulnerabilityInsight,onClose:a}),s[12]=g,s[13]=u,s[14]=d,s[15]=l.debugInfo,s[16]=l.errorOverlayTab,s[17]=l.hasVulnerabilityInsight,s[18]=n,s[19]=a,s[20]=o):o=s[20],s[21]!==v||s[22]!==o?(i=(0,z.jsx)(E.Activity,{mode:v,children:o}),s[21]=v,s[22]=o,s[23]=i):i=s[23],i}var eD=r("./src/next-devtools/dev-overlay/utils/get-error-by-type.ts");let eq=e=>{let t=(0,S.c)(4),{state:r}=e;if(r.buildError){let r;return t[0]!==e?(r=(0,z.jsx)(eF,{...e}),t[0]=e,t[1]=r):r=t[1],r}{let r;return t[2]!==e?(r=(0,z.jsx)(e$,{...e}),t[2]=e,t[3]=r):r=t[3],r}},e$=e=>{let t,r,n,a,o,i,s=(0,S.c)(16),{children:l,state:c,isAppDir:u}=e,{errors:d}=c;s[0]===Symbol.for("react.memo_cache_sentinel")?(t={},s[0]=t):t=s[0];let[f,p]=(0,E.useState)(t);if(s[1]!==d||s[2]!==f){let e=[],t=null;for(let r=0;r<d.length;++r){let n=d[r],{id:a}=n;if(a in f){let r=f[a];if(!("event"in r)){e.push(r);continue}let o=r.resolved;if(r.event!==n){null===t&&(t=n),e.push(o.type===n.type?o:{...o,type:n.type});continue}e.push(o);continue}null===t&&(t=n);break}r=[e,t],s[1]=d,s[2]=f,s[3]=r}else r=s[3];let[h,m]=r;s[4]!==u||s[5]!==m?(n=()=>{if(null==m)return;let e=(0,eD.W)(m,u);p(t=>({...t,[e.id]:"isFatal"in m?{event:m,resolved:e}:e}))},a=[m,u],s[4]=u,s[5]=m,s[6]=n,s[7]=a):(n=s[6],a=s[7]),(0,E.useEffect)(n,a);let g=d.length;s[8]!==h?(o=h.filter(eU),s[8]=h,s[9]=o):o=s[9];let v=o.length,x=h.length-v;return s[10]!==l||s[11]!==v||s[12]!==x||s[13]!==h||s[14]!==g?(i=l({runtimeErrors:h,totalErrorCount:g,normalErrorCount:x,instantErrorCount:v}),s[10]=l,s[11]=v,s[12]=x,s[13]=h,s[14]=g,s[15]=i):i=s[15],i},eF=({children:e})=>e({runtimeErrors:[],totalErrorCount:1,normalErrorCount:1,instantErrorCount:0});function eU(e){return(0,ea.go)(e.error)}function eZ(){let e,t,r=(0,S.c)(4),{shadowRoot:n,state:a}=(0,R.OS)();return r[0]!==n||r[1]!==a.scale?(e=()=>{n?.host&&n.host.style.setProperty("--nextjs-dev-tools-scale",String(a.scale||1))},t=[n,a.scale],r[0]=n,r[1]=a.scale,r[2]=e,r[3]=t):(e=r[2],t=r[3]),(0,E.useLayoutEffect)(e,t),null}var eV=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/components/devtools-indicator/devtools-indicator.css"),eB={};function eH(e,t){let r,n,a=(0,S.c)(4),o=void 0===t?0:t,i=(0,E.useRef)(null),[s,l]=(0,E.useState)(!1);return a[0]!==o||a[1]!==e?(r=()=>{if(e>0){let e=i.current?Date.now()-i.current:-1;if(i.current=Date.now(),e<=o)return;l(!0);let t=window.setTimeout(()=>{l(!1)},o);return()=>{clearTimeout(t)}}},n=[e,o],a[0]=o,a[1]=e,a[2]=r,a[3]=n):(r=a[2],n=a[3]),(0,E.useEffect)(r,n),s}function eW(e){let t,r,n=(0,S.c)(3);return n[0]===Symbol.for("react.memo_cache_sentinel")?(t=(0,z.jsx)("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M3.08889 11.8384L2.62486 12.3024L1.69678 11.3744L2.16082 10.9103L6.07178 6.99937L2.16082 3.08841L1.69678 2.62437L2.62486 1.69629L3.08889 2.16033L6.99986 6.07129L10.9108 2.16033L11.3749 1.69629L12.3029 2.62437L11.8389 3.08841L7.92793 6.99937L11.8389 10.9103L12.3029 11.3744L11.3749 12.3024L10.9108 11.8384L6.99986 7.92744L3.08889 11.8384Z",fill:"currentColor"}),n[0]=t):t=n[0],n[1]!==e?(r=(0,z.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 14 14",fill:"none",xmlns:"http://www.w3.org/2000/svg",...e,children:t}),n[1]=e,n[2]=r):r=n[2],r}eB.styleTagTransform=y(),eB.setAttributes=g(),eB.insert=h(),eB.domAPI=f(),eB.insertStyleElement=x(),u()(eV.A,eB),eV.A&&eV.A.locals&&eV.A.locals;var eK=((n={}).None="none",n.Rendering="rendering",n.RenderingColdCache="rendering-cold-cache",n.RenderingCacheDisabled="rendering-cache-disabled",n.Compiling="compiling",n);function eG(e){let t,r,n,a,o,i,s=(0,S.c)(11),{status:l}=e;s[0]===Symbol.for("react.memo_cache_sentinel")?(t={none:"",compiling:"Compiling",rendering:"Rendering","rendering-cold-cache":"Rendering","rendering-cache-disabled":"Rendering"},s[0]=t):t=s[0];let c=t;s[1]===Symbol.for("react.memo_cache_sentinel")?(r={none:"",compiling:"#f5a623",rendering:"#50e3c2","rendering-cold-cache":"#50e3c2","rendering-cache-disabled":"#50e3c2"},s[1]=r):r=s[1];let u=r;if("none"===l)return null;s[2]===Symbol.for("react.memo_cache_sentinel")?(n=(0,z.jsx)("style",{children:(0,C.A)`
          [data-indicator-status] {
            display: flex;
            gap: 6px;
            align-items: center;
            /* The tray's inset plus half the mark keeps the status inside
               the straight part of the pill, including its animated dots. */
            padding-inline: var(--size-6) calc(var(--mark-size) / 2);
            height: var(--size-28);
            color: white;
            font-size: var(--size-13);
            font-weight: 500;
            white-space: nowrap;
          }

          [data-next-badge-root][data-right-edge] [data-indicator-status] {
            padding-inline: calc(var(--mark-size) / 2) var(--size-6);
          }

          [data-status-dot] {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            flex-shrink: 0;
          }

          [data-status-text-animation] {
            display: inline-flex;
            align-items: center;
            position: relative;
            overflow: hidden;
            height: 100%;

            > * {
              white-space: nowrap;
              line-height: 1;
            }

            [data-status-text-enter] {
              animation: slotMachineEnter 150ms cubic-bezier(0, 0, 0.2, 1)
                forwards;
            }
          }

          [data-status-ellipsis] {
            display: inline-flex;
            margin-left: 2px;
          }

          [data-status-ellipsis] span {
            animation: ellipsisFade 1.2s infinite;
            margin: 0 1px;
          }

          [data-status-ellipsis] span:nth-child(2) {
            animation-delay: 0.2s;
          }

          [data-status-ellipsis] span:nth-child(3) {
            animation-delay: 0.4s;
          }

          @keyframes ellipsisFade {
            0%,
            60%,
            100% {
              opacity: 0.2;
            }
            30% {
              opacity: 1;
            }
          }

          @keyframes slotMachineEnter {
            0% {
              transform: translateY(0.8em);
              opacity: 0;
            }
            50% {
              opacity: 0.8;
            }
            100% {
              transform: translateY(0);
              opacity: 1;
            }
          }
        `}),s[2]=n):n=s[2],s[3]!==l?(a=u[l]&&(0,z.jsx)("span",{"aria-hidden":!0,"data-status-dot":!0,style:{backgroundColor:u[l]}}),s[3]=l,s[4]=a):a=s[4];let d=c[l];return s[5]!==l||s[6]!==d?(o=(0,z.jsx)(eY,{statusKey:l,showEllipsis:!0,children:d},l),s[5]=l,s[6]=d,s[7]=o):o=s[7],s[8]!==a||s[9]!==o?(i=(0,z.jsxs)(z.Fragment,{children:[n,(0,z.jsxs)("span",{"data-indicator-status":!0,role:"status",children:[a,o]})]}),s[8]=a,s[9]=o,s[10]=i):i=s[10],i}function eY(e){let t,r,n=(0,S.c)(5),{children:a,showEllipsis:o}=e,i=void 0===o||o;return n[0]!==i?(t=i&&(0,z.jsxs)("span",{"data-status-ellipsis":!0,children:[(0,z.jsx)("span",{children:"."}),(0,z.jsx)("span",{children:"."}),(0,z.jsx)("span",{children:"."})]}),n[0]=i,n[1]=t):t=n[1],n[2]!==t||n[3]!==a?(r=(0,z.jsx)("div",{"data-status-text-animation":!0,children:(0,z.jsxs)("div",{"data-status-text-enter":!0,children:[a,t]})}),n[2]=t,n[3]=a,n[4]=r):r=n[4],r}let eX=!!process.env.__NEXT_EXPERIMENTAL_COLD_CACHE_BADGE;function eQ(e,t){if("timer"===t.type)return"entering"===e.phase?{phase:"pill",status:e.status}:"exiting"===e.phase?{phase:"idle"}:e;let{intent:r}=t;switch(e.phase){case"idle":if("pill"===r.kind)return{phase:"entering",status:r.status,under:null};if("badge"===r.kind)return{phase:"badge",badge:r.cache};return e;case"entering":if("pill"===r.kind)return{phase:"entering",status:r.status,under:e.under};if("badge"===r.kind)return{phase:"badge",badge:r.cache};return{phase:"idle"};case"pill":if("pill"===r.kind)return e.status===r.status?e:{phase:"pill",status:r.status};if("badge"===r.kind)return{phase:"badge",badge:r.cache};return{phase:"exiting",status:e.status};case"exiting":if("pill"===r.kind)return{phase:"pill",status:r.status};if("badge"===r.kind)return{phase:"badge",badge:r.cache};return e;case"badge":if("pill"===r.kind)return{phase:"entering",status:r.status,under:e.badge};if("badge"===r.kind)return e.badge===r.cache?e:{phase:"badge",badge:r.cache};return{phase:"idle"}}}function eJ(e){switch(e.kind){case"pill":return{phase:"pill",status:e.status};case"badge":return{phase:"badge",badge:e.cache};case"idle":return{phase:"idle"}}}let e0=(0,E.createContext)(null),e1=()=>(0,E.useContext)(e0);function e2(e,t){let r=e>0,n=t>0,a=!r&&n;return{hasNormal:r,hasInstant:n,hasAny:r||n,insightsOnly:a,variant:a?"insight":"issue"}}function e3(e){return od+36/e.scale+9}let e4=E.createContext(void 0);function e5(){let e=E.useContext(e4);if(void 0===e)throw Error("Base UI: TooltipRootContext is missing. Tooltip parts must be placed within <Tooltip.Root>.");return e}let e6=((a={}).startingStyle="data-starting-style",a.endingStyle="data-ending-style",a),e7={[e6.startingStyle]:""},e8={[e6.endingStyle]:""},e9={transitionStatus:e=>"starting"===e?e7:"ending"===e?e8:null},te=((o={}).open="data-open",o.closed="data-closed",o[o.startingStyle=e6.startingStyle]="startingStyle",o[o.endingStyle=e6.endingStyle]="endingStyle",o.anchorHidden="data-anchor-hidden",o),tt=((i={}).popupOpen="data-popup-open",i.pressed="data-pressed",i),tr={[tt.popupOpen]:""},tn={[tt.popupOpen]:"",[tt.pressed]:""},ta={[te.open]:""},to={[te.closed]:""},ti={[te.anchorHidden]:""},ts={open:e=>e?tr:null},tl={open:e=>e?tn:null},tc={open:e=>e?ta:to,anchorHidden:e=>e?ti:null},tu={};function td(e,t){let r=E.useRef(tu);return r.current===tu&&(r.current=e(t)),r}function tf(e,t,r,n){var a,o,i,s,l;let c=td(tp).current;return a=c,o=e,i=t,s=r,l=n,(a.refs[0]!==o||a.refs[1]!==i||a.refs[2]!==s||a.refs[3]!==l)&&th(c,[e,t,r,n]),c.callback}function tp(){return{callback:null,cleanup:null,refs:[]}}function th(e,t){if(e.refs=t,t.every(e=>null==e)){e.callback=null;return}e.callback=r=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),null!=r){let n=Array(t.length).fill(null);for(let e=0;e<t.length;e+=1){let a=t[e];if(null!=a)switch(typeof a){case"function":{let t=a(r);"function"==typeof t&&(n[e]=t);break}case"object":a.current=r}}e.cleanup=()=>{for(let e=0;e<t.length;e+=1){let r=t[e];if(null!=r)switch(typeof r){case"function":{let t=n[e];"function"==typeof t?t():r(null);break}case"object":r.current=null}}}}}}let tm=parseInt(E.version,10);function tg(e,t){return e&&!t?e:!e&&t?t:e||t?{...e,...t}:void 0}let tv={};function tx(e,t,r,n,a){let o={...tw(e,tv)};return t&&(o=tb(o,t)),r&&(o=tb(o,r)),n&&(o=tb(o,n)),a&&(o=tb(o,a)),o}function tb(e,t){return ty(t)?t(e):function(e,t){if(!t)return e;for(let r in t){let n=t[r];switch(r){case"style":e[r]=tg(e.style,n);break;case"className":e[r]=t_(e.className,n);break;default:!function(e,t){let r=e.charCodeAt(0),n=e.charCodeAt(1),a=e.charCodeAt(2);return 111===r&&110===n&&a>=65&&a<=90&&("function"==typeof t||void 0===t)}(r,n)?e[r]=n:e[r]=function(e,t){return t?e?r=>{var n;if(null!=(n=r)&&"object"==typeof n&&"nativeEvent"in n){tk(r);let n=t(r);return r.baseUIHandlerPrevented||e?.(r),n}let a=t(r);return e?.(r),a}:t:e}(e[r],n)}}return e}(e,t)}function ty(e){return"function"==typeof e}function tw(e,t){return ty(e)?e(t):e??tv}function tk(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function t_(e,t){return t?e?t+" "+e:t:e}let tj={style:{transition:"none"}},tS={},tC=[],tE={fallbackAxisSide:"none"},tT={fallbackAxisSide:"end"};function tN(e,t,r={}){let n=t.render,a=function(e,t={}){var r,n,a;let o,{className:i,render:s}=e,{state:l=tS,ref:c,props:u,disableStyleHooks:d,customStyleHookMapping:f,enabled:p=!0}=t,h=p?"function"==typeof i?i(l):i:void 0;!0!==d&&(o=E.useMemo(()=>p?function(e,t){let r={};for(let n in e){let a=e[n];if(t?.hasOwnProperty(n)){let e=t[n](a);null!=e&&Object.assign(r,e);continue}!0===a?r[`data-${n.toLowerCase()}`]="":a&&(r[`data-${n.toLowerCase()}`]=a.toString())}return r}(l,f):tS,[l,f,p]));let m=p?tg(o,Array.isArray(u)?function(e){if(0===e.length)return tv;if(1===e.length)return tw(e[0],tv);let t={...tw(e[0],tv)};for(let r=1;r<e.length;r+=1)t=tb(t,e[r]);return t}(u):u)??tS:tS;if("undefined"!=typeof document)if(p)if(Array.isArray(c)){let e;r=[m.ref,tI(s),...c],n=e=td(tp).current,a=r,(n.refs.length!==a.length||n.refs.some((e,t)=>e!==a[t]))&&th(e,r),m.ref=e.callback}else m.ref=tf(m.ref,tI(s),c);else tf(null,null);return p?(void 0!==h&&(m.className=t_(m.className,h)),m):tS}(t,r);return!1===r.enabled?null:function(e,t,r,n){if(t){if("function"==typeof t)return t(r,n);let e=tx(r,t.props);return e.ref=r.ref,E.cloneElement(t,e)}if(e&&"string"==typeof e){var a,o;return a=e,o=r,"button"===a?(0,z.jsx)("button",{type:"button",...o}):"img"===a?(0,z.jsx)("img",{alt:"",...o}):E.createElement(a,o)}throw Error("Base UI: Render element or function are not defined.")}(e,n,a,r.state??tS)}function tI(e){return e&&"function"!=typeof e?tm>=19?e.props.ref:e.ref:null}let tz=E.forwardRef(function(e,t){let{className:r,render:n,...a}=e,{open:o,setTriggerElement:i,triggerProps:s}=e5();return tN("button",e,{state:E.useMemo(()=>({open:o}),[o]),ref:[t,i],props:[s,a],customStyleHookMapping:ts})}),tP=E.createContext(void 0);function tR(){let e=E.useContext(tP);if(void 0===e)throw Error("Base UI: TooltipPositionerContext is missing. TooltipPositioner parts must be placed within <Tooltip.Positioner>.");return e}let tL=E.forwardRef(function(e,t){let{className:r,render:n,...a}=e,{open:o,arrowRef:i,side:s,align:l,arrowUncentered:c,arrowStyles:u}=tR();return tN("div",e,{state:E.useMemo(()=>({open:o,side:s,align:l,uncentered:c}),[o,s,l,c]),ref:[t,i],props:[{style:u,"aria-hidden":!0},a],customStyleHookMapping:tc})}),tO=T[`useInsertionEffect${Math.random().toFixed(1)}`.slice(0,-3)],tM=tO&&tO!==E.useLayoutEffect?tO:e=>e();function tA(e){let t=td(tD).current;return t.next=e,tM(t.effect),t.trampoline}function tD(){let e={next:void 0,callback:tq,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function tq(){}let t$="undefined"!=typeof document?E.useLayoutEffect:()=>{};function tF(e){let t=td(tU,e).current;return t.next=e,t$(t.effect),t}function tU(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}let tZ=[];function tV(e){E.useEffect(e,tZ)}let tB=new class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=e=>{this.isScheduled=!1;let t=this.callbacks,r=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,r>0)for(let r=0;r<t.length;r+=1)t[r]?.(e)};request(e){let t=this.nextId;return this.nextId+=1,this.callbacks.push(e),this.callbacksCount+=1,this.isScheduled||(requestAnimationFrame(this.tick),this.isScheduled=!0),t}cancel(e){let t=e-this.startId;t<0||t>=this.callbacks.length||(this.callbacks[t]=null,this.callbacksCount-=1)}};class tH{static create(){return new tH}static request(e){return tB.request(e)}static cancel(e){return tB.cancel(e)}currentId=null;request(e){this.cancel(),this.currentId=tB.request(()=>{this.currentId=null,e()})}cancel=()=>{null!==this.currentId&&(tB.cancel(this.currentId),this.currentId=null)};disposeEffect=()=>this.cancel}function tW(){let e=td(tH.create).current;return tV(e.disposeEffect),e}function tK(e){let{enabled:t=!0,open:r,ref:n,onComplete:a}=e,o=tF(r),i=tA(a),s=function(e,t=!1){let r=tW();return tA((n,a=null)=>{let o;if(r.cancel(),null!=e){if("current"in e){if(null==e.current)return;o=e.current}else o=e;"function"!=typeof o.getAnimations||globalThis.BASE_UI_ANIMATIONS_DISABLED?n():r.request(()=>{function e(){o&&Promise.allSettled(o.getAnimations().map(e=>e.finished)).then(()=>{null!=a&&a.aborted||P.flushSync(n)})}t?r.request(e):e()})}})}(n,r);E.useEffect(()=>{t&&s(()=>{r===o.current&&i()})},[t,r,i,s,o])}let tG={...tc,...e9},tY=E.forwardRef(function(e,t){let{className:r,render:n,...a}=e,{open:o,instantType:i,transitionStatus:s,popupProps:l,popupRef:c,onOpenChangeComplete:u}=e5(),{side:d,align:f}=tR();return tK({open:o,ref:c,onComplete(){o&&u?.(!0)}}),tN("div",e,{state:E.useMemo(()=>({open:o,side:d,align:f,instant:i,transitionStatus:s}),[o,d,f,i,s]),ref:[t,c],props:[l,"starting"===s?tj:tS,a],customStyleHookMapping:tG})}),tX=["top","right","bottom","left"],tQ=Math.min,tJ=Math.max,t0=Math.round,t1=Math.floor,t2=e=>({x:e,y:e}),t3={left:"right",right:"left",bottom:"top",top:"bottom"},t4={start:"end",end:"start"};function t5(e,t){return"function"==typeof e?e(t):e}function t6(e){return e.split("-")[0]}function t7(e){return e.split("-")[1]}function t8(e){return"x"===e?"y":"x"}function t9(e){return"y"===e?"height":"width"}let re=new Set(["top","bottom"]);function rt(e){return re.has(t6(e))?"y":"x"}function rr(e){return e.replace(/start|end/g,e=>t4[e])}let rn=["left","right"],ra=["right","left"],ro=["top","bottom"],ri=["bottom","top"];function rs(e){return e.replace(/left|right|bottom|top/g,e=>t3[e])}function rl(e){return"number"!=typeof e?{top:0,right:0,bottom:0,left:0,...e}:{top:e,right:e,bottom:e,left:e}}function rc(e){let{x:t,y:r,width:n,height:a}=e;return{width:n,height:a,top:r,left:t,right:t+n,bottom:r+a,x:t,y:r}}function ru(e){return e?.ownerDocument||document}function rd(e,t,r){let n,{reference:a,floating:o}=e,i=rt(t),s=t8(rt(t)),l=t9(s),c=t6(t),u="y"===i,d=a.x+a.width/2-o.width/2,f=a.y+a.height/2-o.height/2,p=a[l]/2-o[l]/2;switch(c){case"top":n={x:d,y:a.y-o.height};break;case"bottom":n={x:d,y:a.y+a.height};break;case"right":n={x:a.x+a.width,y:f};break;case"left":n={x:a.x-o.width,y:f};break;default:n={x:a.x,y:a.y}}switch(t7(t)){case"start":n[s]-=p*(r&&u?-1:1);break;case"end":n[s]+=p*(r&&u?-1:1)}return n}let rf=async(e,t,r)=>{let{placement:n="bottom",strategy:a="absolute",middleware:o=[],platform:i}=r,s=o.filter(Boolean),l=await (null==i.isRTL?void 0:i.isRTL(t)),c=await i.getElementRects({reference:e,floating:t,strategy:a}),{x:u,y:d}=rd(c,n,l),f=n,p={},h=0;for(let r=0;r<s.length;r++){let{name:o,fn:m}=s[r],{x:g,y:v,data:x,reset:b}=await m({x:u,y:d,initialPlacement:n,placement:f,strategy:a,middlewareData:p,rects:c,platform:i,elements:{reference:e,floating:t}});u=null!=g?g:u,d=null!=v?v:d,p={...p,[o]:{...p[o],...x}},b&&h<=50&&(h++,"object"==typeof b&&(b.placement&&(f=b.placement),b.rects&&(c=!0===b.rects?await i.getElementRects({reference:e,floating:t,strategy:a}):b.rects),{x:u,y:d}=rd(c,f,l)),r=-1)}return{x:u,y:d,placement:f,strategy:a,middlewareData:p}};async function rp(e,t){var r;void 0===t&&(t={});let{x:n,y:a,platform:o,rects:i,elements:s,strategy:l}=e,{boundary:c="clippingAncestors",rootBoundary:u="viewport",elementContext:d="floating",altBoundary:f=!1,padding:p=0}=t5(t,e),h=rl(p),m=s[f?"floating"===d?"reference":"floating":d],g=rc(await o.getClippingRect({element:null==(r=await (null==o.isElement?void 0:o.isElement(m)))||r?m:m.contextElement||await (null==o.getDocumentElement?void 0:o.getDocumentElement(s.floating)),boundary:c,rootBoundary:u,strategy:l})),v="floating"===d?{x:n,y:a,width:i.floating.width,height:i.floating.height}:i.reference,x=await (null==o.getOffsetParent?void 0:o.getOffsetParent(s.floating)),b=await (null==o.isElement?void 0:o.isElement(x))&&await (null==o.getScale?void 0:o.getScale(x))||{x:1,y:1},y=rc(o.convertOffsetParentRelativeRectToViewportRelativeRect?await o.convertOffsetParentRelativeRectToViewportRelativeRect({elements:s,rect:v,offsetParent:x,strategy:l}):v);return{top:(g.top-y.top+h.top)/b.y,bottom:(y.bottom-g.bottom+h.bottom)/b.y,left:(g.left-y.left+h.left)/b.x,right:(y.right-g.right+h.right)/b.x}}function rh(e,t){return{top:e.top-t.height,right:e.right-t.width,bottom:e.bottom-t.height,left:e.left-t.width}}function rm(e){return tX.some(t=>e[t]>=0)}let rg=new Set(["left","top"]);async function rv(e,t){let{placement:r,platform:n,elements:a}=e,o=await (null==n.isRTL?void 0:n.isRTL(a.floating)),i=t6(r),s=t7(r),l="y"===rt(r),c=rg.has(i)?-1:1,u=o&&l?-1:1,d=t5(t,e),{mainAxis:f,crossAxis:p,alignmentAxis:h}="number"==typeof d?{mainAxis:d,crossAxis:0,alignmentAxis:null}:{mainAxis:d.mainAxis||0,crossAxis:d.crossAxis||0,alignmentAxis:d.alignmentAxis};return s&&"number"==typeof h&&(p="end"===s?-1*h:h),l?{x:p*u,y:f*c}:{x:f*c,y:p*u}}function rx(){return"undefined"!=typeof window}function rb(e){return rk(e)?(e.nodeName||"").toLowerCase():"#document"}function ry(e){var t;return(null==e||null==(t=e.ownerDocument)?void 0:t.defaultView)||window}function rw(e){var t;return null==(t=(rk(e)?e.ownerDocument:e.document)||window.document)?void 0:t.documentElement}function rk(e){return!!rx()&&(e instanceof Node||e instanceof ry(e).Node)}function r_(e){return!!rx()&&(e instanceof Element||e instanceof ry(e).Element)}function rj(e){return!!rx()&&(e instanceof HTMLElement||e instanceof ry(e).HTMLElement)}function rS(e){return!!rx()&&"undefined"!=typeof ShadowRoot&&(e instanceof ShadowRoot||e instanceof ry(e).ShadowRoot)}let rC=new Set(["inline","contents"]);function rE(e){let{overflow:t,overflowX:r,overflowY:n,display:a}=rD(e);return/auto|scroll|overlay|hidden|clip/.test(t+n+r)&&!rC.has(a)}let rT=new Set(["table","td","th"]),rN=[":popover-open",":modal"];function rI(e){return rN.some(t=>{try{return e.matches(t)}catch(e){return!1}})}let rz=["transform","translate","scale","rotate","perspective"],rP=["transform","translate","scale","rotate","perspective","filter"],rR=["paint","layout","strict","content"];function rL(e){let t=rO(),r=r_(e)?rD(e):e;return rz.some(e=>!!r[e]&&"none"!==r[e])||!!r.containerType&&"normal"!==r.containerType||!t&&!!r.backdropFilter&&"none"!==r.backdropFilter||!t&&!!r.filter&&"none"!==r.filter||rP.some(e=>(r.willChange||"").includes(e))||rR.some(e=>(r.contain||"").includes(e))}function rO(){return"undefined"!=typeof CSS&&!!CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")}let rM=new Set(["html","body","#document"]);function rA(e){return rM.has(rb(e))}function rD(e){return ry(e).getComputedStyle(e)}function rq(e){return r_(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function r$(e){if("html"===rb(e))return e;let t=e.assignedSlot||e.parentNode||rS(e)&&e.host||rw(e);return rS(t)?t.host:t}function rF(e,t,r){var n;void 0===t&&(t=[]),void 0===r&&(r=!0);let a=function e(t){let r=r$(t);return rA(r)?t.ownerDocument?t.ownerDocument.body:t.body:rj(r)&&rE(r)?r:e(r)}(e),o=a===(null==(n=e.ownerDocument)?void 0:n.body),i=ry(a);if(o){let e=rU(i);return t.concat(i,i.visualViewport||[],rE(a)?a:[],e&&r?rF(e):[])}return t.concat(a,rF(a,[],r))}function rU(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function rZ(e){let t=rD(e),r=parseFloat(t.width)||0,n=parseFloat(t.height)||0,a=rj(e),o=a?e.offsetWidth:r,i=a?e.offsetHeight:n,s=t0(r)!==o||t0(n)!==i;return s&&(r=o,n=i),{width:r,height:n,$:s}}function rV(e){return r_(e)?e:e.contextElement}function rB(e){let t=rV(e);if(!rj(t))return t2(1);let r=t.getBoundingClientRect(),{width:n,height:a,$:o}=rZ(t),i=(o?t0(r.width):r.width)/n,s=(o?t0(r.height):r.height)/a;return i&&Number.isFinite(i)||(i=1),s&&Number.isFinite(s)||(s=1),{x:i,y:s}}let rH=t2(0);function rW(e){let t=ry(e);return rO()&&t.visualViewport?{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}:rH}function rK(e,t,r,n){var a;void 0===t&&(t=!1),void 0===r&&(r=!1);let o=e.getBoundingClientRect(),i=rV(e),s=t2(1);t&&(n?r_(n)&&(s=rB(n)):s=rB(e));let l=(void 0===(a=r)&&(a=!1),n&&(!a||n===ry(i))&&a)?rW(i):t2(0),c=(o.left+l.x)/s.x,u=(o.top+l.y)/s.y,d=o.width/s.x,f=o.height/s.y;if(i){let e=ry(i),t=n&&r_(n)?ry(n):n,r=e,a=rU(r);for(;a&&n&&t!==r;){let e=rB(a),t=a.getBoundingClientRect(),n=rD(a),o=t.left+(a.clientLeft+parseFloat(n.paddingLeft))*e.x,i=t.top+(a.clientTop+parseFloat(n.paddingTop))*e.y;c*=e.x,u*=e.y,d*=e.x,f*=e.y,c+=o,u+=i,a=rU(r=ry(a))}}return rc({width:d,height:f,x:c,y:u})}function rG(e,t){let r=rq(e).scrollLeft;return t?t.left+r:rK(rw(e)).left+r}function rY(e,t,r){void 0===r&&(r=!1);let n=e.getBoundingClientRect();return{x:n.left+t.scrollLeft-(r?0:rG(e,n)),y:n.top+t.scrollTop}}let rX=new Set(["absolute","fixed"]);function rQ(e,t,r){var n;let a;if("viewport"===t)a=function(e,t){let r=ry(e),n=rw(e),a=r.visualViewport,o=n.clientWidth,i=n.clientHeight,s=0,l=0;if(a){o=a.width,i=a.height;let e=rO();(!e||e&&"fixed"===t)&&(s=a.offsetLeft,l=a.offsetTop)}return{width:o,height:i,x:s,y:l}}(e,r);else if("document"===t){let t,r,o,i,s,l,c;n=rw(e),t=rw(n),r=rq(n),o=n.ownerDocument.body,i=tJ(t.scrollWidth,t.clientWidth,o.scrollWidth,o.clientWidth),s=tJ(t.scrollHeight,t.clientHeight,o.scrollHeight,o.clientHeight),l=-r.scrollLeft+rG(n),c=-r.scrollTop,"rtl"===rD(o).direction&&(l+=tJ(t.clientWidth,o.clientWidth)-i),a={width:i,height:s,x:l,y:c}}else if(r_(t)){let e,n,o,i,s,l;n=(e=rK(t,!0,"fixed"===r)).top+t.clientTop,o=e.left+t.clientLeft,i=rj(t)?rB(t):t2(1),s=t.clientWidth*i.x,l=t.clientHeight*i.y,a={width:s,height:l,x:o*i.x,y:n*i.y}}else{let r=rW(e);a={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return rc(a)}function rJ(e){return"static"===rD(e).position}function r0(e,t){if(!rj(e)||"fixed"===rD(e).position)return null;if(t)return t(e);let r=e.offsetParent;return rw(e)===r&&(r=r.ownerDocument.body),r}function r1(e,t){var r;let n=ry(e);if(rI(e))return n;if(!rj(e)){let t=r$(e);for(;t&&!rA(t);){if(r_(t)&&!rJ(t))return t;t=r$(t)}return n}let a=r0(e,t);for(;a&&(r=a,rT.has(rb(r)))&&rJ(a);)a=r0(a,t);return a&&rA(a)&&rJ(a)&&!rL(a)?n:a||function(e){let t=r$(e);for(;rj(t)&&!rA(t);){if(rL(t))return t;if(rI(t))break;t=r$(t)}return null}(e)||n}let r2=async function(e){let t=this.getOffsetParent||r1,r=this.getDimensions,n=await r(e.floating);return{reference:function(e,t,r){let n=rj(t),a=rw(t),o="fixed"===r,i=rK(e,!0,o,t),s={scrollLeft:0,scrollTop:0},l=t2(0);if(n||!n&&!o)if(("body"!==rb(t)||rE(a))&&(s=rq(t)),n){let e=rK(t,!0,o,t);l.x=e.x+t.clientLeft,l.y=e.y+t.clientTop}else a&&(l.x=rG(a));o&&!n&&a&&(l.x=rG(a));let c=!a||n||o?t2(0):rY(a,s);return{x:i.left+s.scrollLeft-l.x-c.x,y:i.top+s.scrollTop-l.y-c.y,width:i.width,height:i.height}}(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}},r3={convertOffsetParentRelativeRectToViewportRelativeRect:function(e){let{elements:t,rect:r,offsetParent:n,strategy:a}=e,o="fixed"===a,i=rw(n),s=!!t&&rI(t.floating);if(n===i||s&&o)return r;let l={scrollLeft:0,scrollTop:0},c=t2(1),u=t2(0),d=rj(n);if((d||!d&&!o)&&(("body"!==rb(n)||rE(i))&&(l=rq(n)),rj(n))){let e=rK(n);c=rB(n),u.x=e.x+n.clientLeft,u.y=e.y+n.clientTop}let f=!i||d||o?t2(0):rY(i,l,!0);return{width:r.width*c.x,height:r.height*c.y,x:r.x*c.x-l.scrollLeft*c.x+u.x+f.x,y:r.y*c.y-l.scrollTop*c.y+u.y+f.y}},getDocumentElement:rw,getClippingRect:function(e){let{element:t,boundary:r,rootBoundary:n,strategy:a}=e,o=[..."clippingAncestors"===r?rI(t)?[]:function(e,t){let r=t.get(e);if(r)return r;let n=rF(e,[],!1).filter(e=>r_(e)&&"body"!==rb(e)),a=null,o="fixed"===rD(e).position,i=o?r$(e):e;for(;r_(i)&&!rA(i);){let t=rD(i),r=rL(i);r||"fixed"!==t.position||(a=null),(o?!r&&!a:!r&&"static"===t.position&&!!a&&rX.has(a.position)||rE(i)&&!r&&function e(t,r){let n=r$(t);return!(n===r||!r_(n)||rA(n))&&("fixed"===rD(n).position||e(n,r))}(e,i))?n=n.filter(e=>e!==i):a=t,i=r$(i)}return t.set(e,n),n}(t,this._c):[].concat(r),n],i=o[0],s=o.reduce((e,r)=>{let n=rQ(t,r,a);return e.top=tJ(n.top,e.top),e.right=tQ(n.right,e.right),e.bottom=tQ(n.bottom,e.bottom),e.left=tJ(n.left,e.left),e},rQ(t,i,a));return{width:s.right-s.left,height:s.bottom-s.top,x:s.left,y:s.top}},getOffsetParent:r1,getElementRects:r2,getClientRects:function(e){return Array.from(e.getClientRects())},getDimensions:function(e){let{width:t,height:r}=rZ(e);return{width:t,height:r}},getScale:rB,isElement:r_,isRTL:function(e){return"rtl"===rD(e).direction}};function r4(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function r5(e,t,r,n){let a;void 0===n&&(n={});let{ancestorScroll:o=!0,ancestorResize:i=!0,elementResize:s="function"==typeof ResizeObserver,layoutShift:l="function"==typeof IntersectionObserver,animationFrame:c=!1}=n,u=rV(e),d=o||i?[...u?rF(u):[],...rF(t)]:[];d.forEach(e=>{o&&e.addEventListener("scroll",r,{passive:!0}),i&&e.addEventListener("resize",r)});let f=u&&l?function(e,t){let r,n=null,a=rw(e);function o(){var e;clearTimeout(r),null==(e=n)||e.disconnect(),n=null}return!function i(s,l){void 0===s&&(s=!1),void 0===l&&(l=1),o();let c=e.getBoundingClientRect(),{left:u,top:d,width:f,height:p}=c;if(s||t(),!f||!p)return;let h={rootMargin:-t1(d)+"px "+-t1(a.clientWidth-(u+f))+"px "+-t1(a.clientHeight-(d+p))+"px "+-t1(u)+"px",threshold:tJ(0,tQ(1,l))||1},m=!0;function g(t){let n=t[0].intersectionRatio;if(n!==l){if(!m)return i();n?i(!1,n):r=setTimeout(()=>{i(!1,1e-7)},1e3)}1!==n||r4(c,e.getBoundingClientRect())||i(),m=!1}try{n=new IntersectionObserver(g,{...h,root:a.ownerDocument})}catch(e){n=new IntersectionObserver(g,h)}n.observe(e)}(!0),o}(u,r):null,p=-1,h=null;s&&(h=new ResizeObserver(e=>{let[n]=e;n&&n.target===u&&h&&(h.unobserve(t),cancelAnimationFrame(p),p=requestAnimationFrame(()=>{var e;null==(e=h)||e.observe(t)})),r()}),u&&!c&&h.observe(u),h.observe(t));let m=c?rK(e):null;return c&&function t(){let n=rK(e);m&&!r4(m,n)&&r(),m=n,a=requestAnimationFrame(t)}(),r(),()=>{var e;d.forEach(e=>{o&&e.removeEventListener("scroll",r),i&&e.removeEventListener("resize",r)}),null==f||f(),null==(e=h)||e.disconnect(),h=null,c&&cancelAnimationFrame(a)}}var r6="undefined"!=typeof document?E.useLayoutEffect:function(){};function r7(e,t){let r,n,a;if(e===t)return!0;if(typeof e!=typeof t)return!1;if("function"==typeof e&&e.toString()===t.toString())return!0;if(e&&t&&"object"==typeof e){if(Array.isArray(e)){if((r=e.length)!==t.length)return!1;for(n=r;0!=n--;)if(!r7(e[n],t[n]))return!1;return!0}if((r=(a=Object.keys(e)).length)!==Object.keys(t).length)return!1;for(n=r;0!=n--;)if(!({}).hasOwnProperty.call(t,a[n]))return!1;for(n=r;0!=n--;){let r=a[n];if(("_owner"!==r||!e.$$typeof)&&!r7(e[r],t[r]))return!1}return!0}return e!=e&&t!=t}function r8(e){return"undefined"==typeof window?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function r9(e,t){let r=r8(e);return Math.round(t*r)/r}function ne(e){let t=E.useRef(e);return r6(()=>{t.current=e}),t}let nt={...T},nr=0,nn=nt.useId;function na(e,t){if(void 0!==nn){let r=nn();return e??(t?`${t}-${r}`:r)}return function(e,t="mui"){let[r,n]=E.useState(e),a=e||r;return E.useEffect(()=>{null==r&&(nr+=1,n(`${t}-${nr}`))},[r,t]),a}(e,t)}function no(){let e=new Map;return{emit(t,r){e.get(t)?.forEach(e=>e(r))},on(t,r){e.has(t)||e.set(t,new Set),e.get(t).add(r)},off(t,r){e.get(t)?.delete(r)}}}let ni=E.createContext(null),ns=E.createContext(null),nl=()=>T.useContext(ni)?.id||null;function nc(e){let{children:t,id:r}=e,n=nl();return(0,z.jsx)(ni.Provider,{value:E.useMemo(()=>({id:r,parentId:n}),[r,n]),children:t})}function nu(e){let{children:t}=e,r=E.useRef([]),n=E.useCallback(e=>{r.current=[...r.current,e]},[]),a=E.useCallback(e=>{r.current=r.current.filter(t=>t!==e)},[]),[o]=E.useState(()=>no());return(0,z.jsx)(ns.Provider,{value:E.useMemo(()=>({nodesRef:r,addNode:n,removeNode:a,events:o}),[n,a,o]),children:t})}function nd(e){let{open:t=!1,onOpenChange:r,elements:n}=e,a=na(),o=E.useRef({}),[i]=E.useState(()=>no()),s=null!=nl(),[l,c]=E.useState(n.reference),u=tA((e,t,n)=>{o.current.openEvent=e?t:void 0,i.emit("openchange",{open:e,event:t,reason:n,nested:s}),r?.(e,t,n)}),d=E.useMemo(()=>({setPositionReference:c}),[]),f=E.useMemo(()=>({reference:l||n.reference||null,floating:n.floating||null,domReference:n.reference}),[l,n.reference,n.floating]);return E.useMemo(()=>({dataRef:o,open:t,onOpenChange:u,elements:f,events:i,floatingId:a,refs:d}),[t,u,f,i,a,d])}let nf=E.createContext(void 0);function np(e=!0){let t=E.useContext(nf);if(void 0===t&&!e)throw Error("Base UI: DirectionContext is missing.");return t?.direction??"ltr"}function nh(e,t,r){let n="inline-start"===e||"inline-end"===e;return({top:"top",right:n?r?"inline-start":"inline-end":"right",bottom:"bottom",left:n?r?"inline-end":"inline-start":"left"})[t]}function nm(e,t,r){let{rects:n,placement:a}=e;return{side:nh(t,t6(a),r),align:t7(a)||"center",anchor:{width:n.reference.width,height:n.reference.height},positioner:{width:n.floating.width,height:n.floating.height}}}function ng(e){var t,r,n,a,o,i,s,l,c,u,d,f,p,h,m,g,v;let{anchor:x,positionMethod:b="absolute",side:y="bottom",sideOffset:w=0,align:k="center",alignOffset:_=0,collisionBoundary:j,collisionPadding:S=5,sticky:C=!1,arrowPadding:T=5,trackAnchor:N=!0,keepMounted:I=!1,floatingRootContext:z,mounted:R,collisionAvoidance:L,shiftCrossAxis:O=!1,nodeId:M,adaptiveOrigin:A}=e,D=L.side||"flip",q=L.align||"flip",$=L.fallbackAxisSide||"end",F="function"==typeof x?x:void 0,U=tA(F),Z=F?U:x,V=tF(x),B="rtl"===np(),H={top:"top",right:"right",bottom:"bottom",left:"left","inline-end":B?"left":"right","inline-start":B?"right":"left"}[y],W="center"===k?H:`${H}-${k}`,K={boundary:"clipping-ancestors"===j?"clippingAncestors":j,padding:S},G=E.useRef(null),Y=tF(w),X=tF(_),Q="function"!=typeof w?w:0,J=[(t=e=>{let t=nm(e,y,B),r="function"==typeof Y.current?Y.current(t):Y.current,n="function"==typeof X.current?X.current(t):X.current;return{mainAxis:r,crossAxis:n,alignmentAxis:n}},r=[Q,"function"!=typeof _?_:0,B,y],{...(void 0===(n=t)&&(n=0),{name:"offset",options:n,async fn(e){var t,r;let{x:a,y:o,placement:i,middlewareData:s}=e,l=await rv(e,n);return i===(null==(t=s.offset)?void 0:t.placement)&&null!=(r=s.arrow)&&r.alignmentOffset?{}:{x:a+l.x,y:o+l.y,data:{...l,placement:i}}}}),options:[t,r]})],ee="none"===q&&"shift"!==D,et=!ee&&(C||O||"shift"===D),er="none"===D?null:{...{name:"flip",options:i=a={...K,mainAxis:!O&&"flip"===D,crossAxis:"flip"===q&&"alignment",fallbackAxisSideDirection:$},async fn(e){var t,r,n,a,o,s,l,c;let u,d,f,{placement:p,middlewareData:h,rects:m,initialPlacement:g,platform:v,elements:x}=e,{mainAxis:b=!0,crossAxis:y=!0,fallbackPlacements:w,fallbackStrategy:k="bestFit",fallbackAxisSideDirection:_="none",flipAlignment:j=!0,...S}=t5(i,e);if(null!=(t=h.arrow)&&t.alignmentOffset)return{};let C=t6(p),E=rt(g),T=t6(g)===g,N=await (null==v.isRTL?void 0:v.isRTL(x.floating)),I=w||(T||!j?[rs(g)]:(u=rs(g),[rr(g),u,rr(u)])),z="none"!==_;!w&&z&&I.push(...(d=t7(g),f=function(e,t,r){switch(e){case"top":case"bottom":if(r)return t?ra:rn;return t?rn:ra;case"left":case"right":return t?ro:ri;default:return[]}}(t6(g),"start"===_,N),d&&(f=f.map(e=>e+"-"+d),j&&(f=f.concat(f.map(rr)))),f));let P=[g,...I],R=await rp(e,S),L=[],O=(null==(r=h.flip)?void 0:r.overflows)||[];if(b&&L.push(R[C]),y){let e,t,r,n,a=(s=p,l=m,void 0===(c=N)&&(c=!1),e=t7(s),r=t9(t=t8(rt(s))),n="x"===t?e===(c?"end":"start")?"right":"left":"start"===e?"bottom":"top",l.reference[r]>l.floating[r]&&(n=rs(n)),[n,rs(n)]);L.push(R[a[0]],R[a[1]])}if(O=[...O,{placement:p,overflows:L}],!L.every(e=>e<=0)){let e=((null==(n=h.flip)?void 0:n.index)||0)+1,t=P[e];if(t&&("alignment"!==y||E===rt(t)||O.every(e=>rt(e.placement)!==E||e.overflows[0]>0)))return{data:{index:e,overflows:O},reset:{placement:t}};let r=null==(a=O.filter(e=>e.overflows[0]<=0).sort((e,t)=>e.overflows[1]-t.overflows[1])[0])?void 0:a.placement;if(!r)switch(k){case"bestFit":{let e=null==(o=O.filter(e=>{if(z){let t=rt(e.placement);return t===E||"y"===t}return!0}).map(e=>[e.placement,e.overflows.filter(e=>e>0).reduce((e,t)=>e+t,0)]).sort((e,t)=>e[1]-t[1])[0])?void 0:o[0];e&&(r=e);break}case"initialPlacement":r=g}if(p!==r)return{reset:{placement:r}}}return{}}},options:[a,o]},en=ee?null:(s=e=>{var t,r,n;let a=ru(e.elements.floating).documentElement;return{...K,rootBoundary:O?{x:0,y:0,width:a.clientWidth,height:a.clientHeight}:void 0,mainAxis:"none"!==q,crossAxis:et,limiter:C||O?void 0:{...(void 0===(n=t=()=>{if(!G.current)return{};let{height:e}=G.current.getBoundingClientRect();return{offset:e/2+("number"==typeof S?S:0)}})&&(n={}),{options:n,fn(e){let{x:t,y:r,placement:a,rects:o,middlewareData:i}=e,{offset:s=0,mainAxis:l=!0,crossAxis:c=!0}=t5(n,e),u={x:t,y:r},d=rt(a),f=t8(d),p=u[f],h=u[d],m=t5(s,e),g="number"==typeof m?{mainAxis:m,crossAxis:0}:{mainAxis:0,crossAxis:0,...m};if(l){let e="y"===f?"height":"width",t=o.reference[f]-o.floating[e]+g.mainAxis,r=o.reference[f]+o.reference[e]-g.mainAxis;p<t?p=t:p>r&&(p=r)}if(c){var v,x;let e="y"===f?"width":"height",t=rg.has(t6(a)),r=o.reference[d]-o.floating[e]+(t&&(null==(v=i.offset)?void 0:v[d])||0)+(t?0:g.crossAxis),n=o.reference[d]+o.reference[e]+(t?0:(null==(x=i.offset)?void 0:x[d])||0)-(t?g.crossAxis:0);h<r?h=r:h>n&&(h=n)}return{[f]:p,[d]:h}}}),options:[t,r]}}},l=[K,C,O,S,q],{...(void 0===(c=s)&&(c={}),{name:"shift",options:c,async fn(e){let{x:t,y:r,placement:n}=e,{mainAxis:a=!0,crossAxis:o=!1,limiter:i={fn:e=>{let{x:t,y:r}=e;return{x:t,y:r}}},...s}=t5(c,e),l={x:t,y:r},u=await rp(e,s),d=rt(t6(n)),f=t8(d),p=l[f],h=l[d];if(a){let e="y"===f?"top":"left",t="y"===f?"bottom":"right",r=p+u[e],n=p-u[t];p=tJ(r,tQ(p,n))}if(o){let e="y"===d?"top":"left",t="y"===d?"bottom":"right",r=h+u[e],n=h-u[t];h=tJ(r,tQ(h,n))}let m=i.fn({...e,[f]:p,[d]:h});return{...m,data:{x:m.x-t,y:m.y-r,enabled:{[f]:a,[d]:o}}}}}),options:[s,l]});"shift"===D||"shift"===q||"center"===k?J.push(en,er):J.push(er,en),J.push({...{name:"size",options:f=u={...K,apply({elements:{floating:e},rects:{reference:t},availableWidth:r,availableHeight:n}){Object.entries({"--available-width":`${r}px`,"--available-height":`${n}px`,"--anchor-width":`${t.width}px`,"--anchor-height":`${t.height}px`}).forEach(([t,r])=>{e.style.setProperty(t,r)})}},async fn(e){var t,r;let n,a,{placement:o,rects:i,platform:s,elements:l}=e,{apply:c=()=>{},...u}=t5(f,e),d=await rp(e,u),p=t6(o),h=t7(o),m="y"===rt(o),{width:g,height:v}=i.floating;"top"===p||"bottom"===p?(n=p,a=h===(await (null==s.isRTL?void 0:s.isRTL(l.floating))?"start":"end")?"left":"right"):(a=p,n="end"===h?"top":"bottom");let x=v-d.top-d.bottom,b=g-d.left-d.right,y=tQ(v-d[n],x),w=tQ(g-d[a],b),k=!e.middlewareData.shift,_=y,j=w;if(null!=(t=e.middlewareData.shift)&&t.enabled.x&&(j=b),null!=(r=e.middlewareData.shift)&&r.enabled.y&&(_=x),k&&!h){let e=tJ(d.left,0),t=tJ(d.right,0),r=tJ(d.top,0),n=tJ(d.bottom,0);m?j=g-2*(0!==e||0!==t?e+t:tJ(d.left,d.right)):_=v-2*(0!==r||0!==n?r+n:tJ(d.top,d.bottom))}await c({...e,availableWidth:j,availableHeight:_});let S=await s.getDimensions(l.floating);return g!==S.width||v!==S.height?{reset:{rects:!0}}:{}}},options:[u,d]},(p=()=>({element:G.current||document.createElement("div"),padding:T,offsetParent:"floating"}),h=[T],{name:"arrow",options:p,async fn(e){let{x:t,y:r,placement:n,rects:a,platform:o,elements:i,middlewareData:s}=e,{element:l,padding:c=0,offsetParent:u="real"}=t5(p,e)||{};if(null==l)return{};let d=rl(c),f={x:t,y:r},h=t8(rt(n)),m=t9(h),g=await o.getDimensions(l),v="y"===h,x=v?"clientHeight":"clientWidth",b=a.reference[m]+a.reference[h]-f[h]-a.floating[m],y=f[h]-a.reference[h],w="real"===u?await o.getOffsetParent?.(l):i.floating,k=i.floating[x]||a.floating[m];k&&await o.isElement?.(w)||(k=i.floating[x]||a.floating[m]);let _=k/2-g[m]/2-1,j=Math.min(d[v?"top":"left"],_),S=Math.min(d[v?"bottom":"right"],_),C=k-g[m]-S,E=k/2-g[m]/2+(b/2-y/2),T=tJ(j,tQ(E,C)),N=!s.arrow&&null!=t7(n)&&E!==T&&a.reference[m]/2-(E<j?j:S)-g[m]/2<0,I=N?E<j?E-j:E-C:0;return{[h]:f[h]+I,data:{[h]:T,centerOffset:E-T-I,...N&&{alignmentOffset:I}},reset:N}},options:[p,h]}),{...(void 0===(v=m)&&(v={}),{name:"hide",options:v,async fn(e){let{rects:t}=e,{strategy:r="referenceHidden",...n}=t5(v,e);switch(r){case"referenceHidden":{let r=rh(await rp(e,{...n,elementContext:"reference"}),t.reference);return{data:{referenceHiddenOffsets:r,referenceHidden:rm(r)}}}case"escaped":{let r=rh(await rp(e,{...n,altBoundary:!0}),t.floating);return{data:{escapedOffsets:r,escaped:rm(r)}}}default:return{}}}}),options:[m,g]},{name:"transformOrigin",fn(e){let{elements:t,middlewareData:r,placement:n,rects:a,y:o}=e,i=t6(n),s=rt(i),l=G.current,c=r.arrow?.x||0,u=r.arrow?.y||0,d=l?.clientWidth||0,f=l?.clientHeight||0,p=c+d/2,h=u+f/2,m=Math.abs(r.shift?.y||0),g=a.reference.height/2,v=m>("function"==typeof w?w(nm(e,y,B)):w),x={top:`${p}px calc(100% + ${w}px)`,bottom:`${p}px ${-w}px`,left:`calc(100% + ${w}px) ${h}px`,right:`${-w}px ${h}px`}[i],b=`${p}px ${a.reference.y+g-o}px`;return t.floating.style.setProperty("--transform-origin",et&&"y"===s&&v?b:x),{}}},A);let ea=z;!R&&z&&(ea={...z,elements:{reference:null,floating:null,domReference:null}});let eo=E.useMemo(()=>({elementResize:N&&"undefined"!=typeof ResizeObserver,layoutShift:N&&"undefined"!=typeof IntersectionObserver}),[N]),{refs:ei,elements:es,x:el,y:ec,middlewareData:eu,update:ed,placement:ef,context:ep,isPositioned:eh,floatingStyles:em}=function(e={}){let{nodeId:t}=e,r=nd({...e,elements:{reference:null,floating:null,...e.elements}}),n=e.rootContext||r,a=n.elements,[o,i]=E.useState(null),[s,l]=E.useState(null),c=a?.domReference||o,u=E.useRef(null),d=E.useContext(ns);t$(()=>{c&&(u.current=c)},[c]);let f=function(e){void 0===e&&(e={});let{placement:t="bottom",strategy:r="absolute",middleware:n=[],platform:a,elements:{reference:o,floating:i}={},transform:s=!0,whileElementsMounted:l,open:c}=e,[u,d]=E.useState({x:0,y:0,strategy:r,placement:t,middlewareData:{},isPositioned:!1}),[f,p]=E.useState(n);r7(f,n)||p(n);let[h,m]=E.useState(null),[g,v]=E.useState(null),x=E.useCallback(e=>{e!==k.current&&(k.current=e,m(e))},[]),b=E.useCallback(e=>{e!==_.current&&(_.current=e,v(e))},[]),y=o||h,w=i||g,k=E.useRef(null),_=E.useRef(null),j=E.useRef(u),S=null!=l,C=ne(l),T=ne(a),N=ne(c),I=E.useCallback(()=>{var e,n;let a,o,i;if(!k.current||!_.current)return;let s={placement:t,strategy:r,middleware:f};T.current&&(s.platform=T.current),(e=k.current,n=_.current,a=new Map,i={...(o={platform:r3,...s}).platform,_c:a},rf(e,n,{...o,platform:i})).then(e=>{let t={...e,isPositioned:!1!==N.current};z.current&&!r7(j.current,t)&&(j.current=t,P.flushSync(()=>{d(t)}))})},[f,t,r,T,N]);r6(()=>{!1===c&&j.current.isPositioned&&(j.current.isPositioned=!1,d(e=>({...e,isPositioned:!1})))},[c]);let z=E.useRef(!1);r6(()=>(z.current=!0,()=>{z.current=!1}),[]),r6(()=>{if(y&&(k.current=y),w&&(_.current=w),y&&w){if(C.current)return C.current(y,w,I);I()}},[y,w,I,C,S]);let R=E.useMemo(()=>({reference:k,floating:_,setReference:x,setFloating:b}),[x,b]),L=E.useMemo(()=>({reference:y,floating:w}),[y,w]),O=E.useMemo(()=>{let e={position:r,left:0,top:0};if(!L.floating)return e;let t=r9(L.floating,u.x),n=r9(L.floating,u.y);return s?{...e,transform:"translate("+t+"px, "+n+"px)",...r8(L.floating)>=1.5&&{willChange:"transform"}}:{position:r,left:t,top:n}},[r,s,L.floating,u.x,u.y]);return E.useMemo(()=>({...u,update:I,refs:R,elements:L,floatingStyles:O}),[u,I,R,L,O])}({...e,elements:{...a,...s&&{reference:s}}}),p=E.useCallback(e=>{let t=r_(e)?{getBoundingClientRect:()=>e.getBoundingClientRect(),getClientRects:()=>e.getClientRects(),contextElement:e}:e;l(t),f.refs.setReference(t)},[f.refs]),h=E.useCallback(e=>{(r_(e)||null===e)&&(u.current=e,i(e)),(r_(f.refs.reference.current)||null===f.refs.reference.current||null!==e&&!r_(e))&&f.refs.setReference(e)},[f.refs]),m=E.useMemo(()=>({...f.refs,setReference:h,setPositionReference:p,domReference:u}),[f.refs,h,p]),g=E.useMemo(()=>({...f.elements,domReference:c}),[f.elements,c]),v=E.useMemo(()=>({...f,...n,refs:m,elements:g,nodeId:t}),[f,m,g,t,n]);return t$(()=>{n.dataRef.current.floatingContext=v;let e=d?.nodesRef.current.find(e=>e.id===t);e&&(e.context=v)}),E.useMemo(()=>({...f,context:v,refs:m,elements:g}),[f,m,g,v])}({rootContext:ea,placement:W,middleware:J,strategy:b,whileElementsMounted:I?void 0:(...e)=>r5(...e,eo),nodeId:M}),{sideX:eg,sideY:ev}=eu.adaptiveOrigin||{},ex=E.useMemo(()=>A?{position:b,[eg]:`${el}px`,[ev]:`${ec}px`}:em,[A,eg,ev,b,el,ec,em]),eb=E.useRef(null);t$(()=>{if(!R)return;let e=V.current,t="function"==typeof e?e():e,r=(nv(t)?t.current:t)||null;r!==eb.current&&(ei.setPositionReference(r),eb.current=r)},[R,ei,Z,V]),E.useEffect(()=>{if(!R)return;let e=V.current;"function"!=typeof e&&nv(e)&&e.current!==eb.current&&(ei.setPositionReference(e.current),eb.current=e.current)},[R,ei,Z,V]),E.useEffect(()=>{if(I&&R&&es.domReference&&es.floating)return r5(es.domReference,es.floating,ed,eo)},[I,R,es,ed,eo]);let ey=nh(y,t6(ef),B),ew=t7(ef)||"center",ek=!!eu.hide?.referenceHidden,e_=E.useMemo(()=>({position:"absolute",top:eu.arrow?.y,left:eu.arrow?.x}),[eu.arrow]),ej=eu.arrow?.centerOffset!==0;return E.useMemo(()=>({positionerStyles:ex,arrowStyles:e_,arrowRef:G,arrowUncentered:ej,side:ey,align:ew,anchorHidden:ek,refs:ei,context:ep,isPositioned:eh,update:ed}),[ex,e_,G,ej,ey,ew,ek,ei,ep,eh,ed])}function nv(e){return null!=e&&"current"in e}let nx=E.createContext(void 0),nb=E.forwardRef(function(e,t){let{render:r,className:n,anchor:a,positionMethod:o="absolute",side:i="top",align:s="center",sideOffset:l=0,alignOffset:c=0,collisionBoundary:u="clipping-ancestors",collisionPadding:d=5,arrowPadding:f=5,sticky:p=!1,trackAnchor:h=!0,collisionAvoidance:m=tT,...g}=e,{open:v,setPositionerElement:x,mounted:b,floatingRootContext:y,trackCursorAxis:w,hoverable:k}=e5(),_=ng({anchor:a,positionMethod:o,floatingRootContext:y,mounted:b,side:i,sideOffset:l,align:s,alignOffset:c,collisionBoundary:u,collisionPadding:d,sticky:p,arrowPadding:f,trackAnchor:h,keepMounted:function(){let e=E.useContext(nx);if(void 0===e)throw Error("Base UI: <Tooltip.Portal> is missing.");return e}(),collisionAvoidance:m}),j=E.useMemo(()=>{let e={};return v&&"both"!==w&&k||(e.pointerEvents="none"),{role:"presentation",hidden:!b,style:{..._.positionerStyles,...e}}},[v,w,k,b,_.positionerStyles]),S=E.useMemo(()=>({props:j,..._}),[j,_]),C=E.useMemo(()=>({open:v,side:S.side,align:S.align,anchorHidden:S.anchorHidden}),[v,S.side,S.align,S.anchorHidden]),T=E.useMemo(()=>({...C,arrowRef:S.arrowRef,arrowStyles:S.arrowStyles,arrowUncentered:S.arrowUncentered}),[C,S.arrowRef,S.arrowStyles,S.arrowUncentered]),N=tN("div",e,{state:C,props:[S.props,g],ref:[t,x],customStyleHookMapping:tc});return(0,z.jsx)(tP.Provider,{value:T,children:N})}),ny={clip:"rect(0 0 0 0)",overflow:"hidden",whiteSpace:"nowrap",position:"fixed",top:0,left:0,border:0,padding:0,width:1,height:1,margin:-1},nw="undefined"!=typeof navigator,nk=function(){if(!nw)return{platform:"",maxTouchPoints:-1};let e=navigator.userAgentData;return e?.platform?{platform:e.platform,maxTouchPoints:navigator.maxTouchPoints}:{platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??-1}}(),n_=function(){if(!nw)return"";let e=navigator.userAgentData;return e?.platform?e.platform:navigator.platform??""}(),nj=function(){if(!nw)return"";let e=navigator.userAgentData;return e&&Array.isArray(e.brands)?e.brands.map(({brand:e,version:t})=>`${e}/${t}`).join(" "):navigator.userAgent}(),nS="undefined"!=typeof CSS&&!!CSS.supports&&CSS.supports("-webkit-backdrop-filter:none"),nC="MacIntel"===nk.platform&&nk.maxTouchPoints>1||/iP(hone|ad|od)|iOS/.test(nk.platform);nw&&/firefox/i.test(nj);let nE=nw&&/apple/i.test(navigator.vendor),nT=nw&&/android/i.test(n_)||/android/i.test(nj),nN=nw&&n_.toLowerCase().startsWith("mac")&&!navigator.maxTouchPoints,nI=nj.includes("jsdom/"),nz=E.forwardRef(function(e,t){let[r,n]=E.useState();return t$(()=>{nE&&n("button")},[]),(0,z.jsx)("span",{...e,ref:t,tabIndex:0,role:r,"aria-hidden":!r||void 0,style:ny,"data-base-ui-focus-guard":""})});var nP='input:not([inert]),select:not([inert]),textarea:not([inert]),a[href]:not([inert]),button:not([inert]),[tabindex]:not(slot):not([inert]),audio[controls]:not([inert]),video[controls]:not([inert]),[contenteditable]:not([contenteditable="false"]):not([inert]),details>summary:first-of-type:not([inert]),details:not([inert])',nR="undefined"==typeof Element,nL=nR?function(){}:Element.prototype.matches||Element.prototype.msMatchesSelector||Element.prototype.webkitMatchesSelector,nO=!nR&&Element.prototype.getRootNode?function(e){var t;return null==e||null==(t=e.getRootNode)?void 0:t.call(e)}:function(e){return null==e?void 0:e.ownerDocument},nM=function e(t,r){void 0===r&&(r=!0);var n,a=null==t||null==(n=t.getAttribute)?void 0:n.call(t,"inert");return""===a||"true"===a||r&&t&&e(t.parentNode)},nA=function(e){var t,r=null==e||null==(t=e.getAttribute)?void 0:t.call(e,"contenteditable");return""===r||"true"===r},nD=function(e,t,r){if(nM(e))return[];var n=Array.prototype.slice.apply(e.querySelectorAll(nP));return t&&nL.call(e,nP)&&n.unshift(e),n=n.filter(r)},nq=function e(t,r,n){for(var a=[],o=Array.from(t);o.length;){var i=o.shift();if(!nM(i,!1))if("SLOT"===i.tagName){var s=i.assignedElements(),l=e(s.length?s:i.children,!0,n);n.flatten?a.push.apply(a,l):a.push({scopeParent:i,candidates:l})}else{nL.call(i,nP)&&n.filter(i)&&(r||!t.includes(i))&&a.push(i);var c=i.shadowRoot||"function"==typeof n.getShadowRoot&&n.getShadowRoot(i),u=!nM(c,!1)&&(!n.shadowRootFilter||n.shadowRootFilter(i));if(c&&u){var d=e(!0===c?i.children:c.children,!0,n);n.flatten?a.push.apply(a,d):a.push({scopeParent:i,candidates:d})}else o.unshift.apply(o,i.children)}}return a},n$=function(e){return!isNaN(parseInt(e.getAttribute("tabindex"),10))},nF=function(e){if(!e)throw Error("No node provided");return e.tabIndex<0&&(/^(AUDIO|VIDEO|DETAILS)$/.test(e.tagName)||nA(e))&&!n$(e)?0:e.tabIndex},nU=function(e,t){var r=nF(e);return r<0&&t&&!n$(e)?0:r},nZ=function(e,t){return e.tabIndex===t.tabIndex?e.documentOrder-t.documentOrder:e.tabIndex-t.tabIndex},nV=function(e){return"INPUT"===e.tagName},nB=function(e,t){for(var r=0;r<e.length;r++)if(e[r].checked&&e[r].form===t)return e[r]},nH=function(e){if(!e.name)return!0;var t,r=e.form||nO(e),n=function(e){return r.querySelectorAll('input[type="radio"][name="'+e+'"]')};if("undefined"!=typeof window&&void 0!==window.CSS&&"function"==typeof window.CSS.escape)t=n(window.CSS.escape(e.name));else try{t=n(e.name)}catch(e){return console.error("Looks like you have a radio button with a name attribute containing invalid CSS selector characters and need the CSS.escape polyfill: %s",e.message),!1}var a=nB(t,e.form);return!a||a===e},nW=function(e){return nV(e)&&"radio"===e.type&&!nH(e)},nK=function(e){var t,r,n,a,o,i,s,l=e&&nO(e),c=null==(t=l)?void 0:t.host,u=!1;if(l&&l!==e)for(u=!!(null!=(r=c)&&null!=(n=r.ownerDocument)&&n.contains(c)||null!=e&&null!=(a=e.ownerDocument)&&a.contains(e));!u&&c;)u=!!(null!=(i=c=null==(o=l=nO(c))?void 0:o.host)&&null!=(s=i.ownerDocument)&&s.contains(c));return u},nG=function(e){var t=e.getBoundingClientRect(),r=t.width,n=t.height;return 0===r&&0===n},nY=function(e,t){var r=t.displayCheck,n=t.getShadowRoot;if("hidden"===getComputedStyle(e).visibility)return!0;var a=nL.call(e,"details>summary:first-of-type")?e.parentElement:e;if(nL.call(a,"details:not([open]) *"))return!0;if(r&&"full"!==r&&"legacy-full"!==r){if("non-zero-area"===r)return nG(e)}else{if("function"==typeof n){for(var o=e;e;){var i=e.parentElement,s=nO(e);if(i&&!i.shadowRoot&&!0===n(i))return nG(e);e=e.assignedSlot?e.assignedSlot:i||s===e.ownerDocument?i:s.host}e=o}if(nK(e))return!e.getClientRects().length;if("legacy-full"!==r)return!0}return!1},nX=function(e){if(/^(INPUT|BUTTON|SELECT|TEXTAREA)$/.test(e.tagName))for(var t=e.parentElement;t;){if("FIELDSET"===t.tagName&&t.disabled){for(var r=0;r<t.children.length;r++){var n=t.children.item(r);if("LEGEND"===n.tagName)return!!nL.call(t,"fieldset[disabled] *")||!n.contains(e)}return!0}t=t.parentElement}return!1},nQ=function(e,t){return!(t.disabled||nM(t)||nV(t)&&"hidden"===t.type||nY(t,e)||"DETAILS"===t.tagName&&Array.prototype.slice.apply(t.children).some(function(e){return"SUMMARY"===e.tagName})||nX(t))},nJ=function(e,t){return!(nW(t)||0>nF(t))&&!!nQ(e,t)},n0=function(e){var t=parseInt(e.getAttribute("tabindex"),10);return!!isNaN(t)||!!(t>=0)},n1=function e(t){var r=[],n=[];return t.forEach(function(t,a){var o=!!t.scopeParent,i=o?t.scopeParent:t,s=nU(i,o),l=o?e(t.candidates):i;0===s?o?r.push.apply(r,l):r.push(i):n.push({documentOrder:a,tabIndex:s,item:t,isScope:o,content:l})}),n.sort(nZ).reduce(function(e,t){return t.isScope?e.push.apply(e,t.content):e.push(t.content),e},[]).concat(r)},n2=function(e,t){return n1((t=t||{}).getShadowRoot?nq([e],t.includeContainer,{filter:nJ.bind(null,t),flatten:!1,getShadowRoot:t.getShadowRoot,shadowRootFilter:n0}):nD(e,t.includeContainer,nJ.bind(null,t)))},n3=function(e,t){return(t=t||{}).getShadowRoot?nq([e],t.includeContainer,{filter:nQ.bind(null,t),flatten:!0,getShadowRoot:t.getShadowRoot}):nD(e,t.includeContainer,nQ.bind(null,t))},n4=function(e,t){if(t=t||{},!e)throw Error("No node provided");return!1!==nL.call(e,nP)&&nJ(t,e)};let n5="data-base-ui-focusable",n6="active",n7="selected",n8="ArrowLeft",n9="ArrowRight",ae="ArrowUp",at="ArrowDown";function ar(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function an(e,t){if(!e||!t)return!1;let r=t.getRootNode?.();if(e.contains(t))return!0;if(r&&rS(r)){let r=t;for(;r;){if(e===r)return!0;r=r.parentNode||r.host}}return!1}function aa(e){return"composedPath"in e?e.composedPath()[0]:e.target}function ao(e,t){return null!=t&&("composedPath"in e?e.composedPath().includes(t):null!=e.target&&t.contains(e.target))}function ai(e){return e?.ownerDocument||document}function as(e){return rj(e)&&e.matches("input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])")}function al(e){return!!e&&"combobox"===e.getAttribute("role")&&as(e)}function ac(e){return e?e.hasAttribute(n5)?e:e.querySelector(`[${n5}]`)||e:null}let au=()=>({getShadowRoot:!0,displayCheck:"function"==typeof ResizeObserver&&ResizeObserver.toString().includes("[native code]")?"full":"none"});function ad(e,t){let r=n2(e,au()),n=r.length;if(0===n)return;let a=ar(ai(e)),o=r.indexOf(a);return r[-1===o?1===t?0:n-1:o+t]}function af(e){return ad(ai(e).body,1)||e}function ap(e){return ad(ai(e).body,-1)||e}function ah(e,t){let r=t||e.currentTarget,n=e.relatedTarget;return!n||!an(r,n)}function am(e){e.querySelectorAll("[data-tabindex]").forEach(e=>{let t=e.dataset.tabindex;delete e.dataset.tabindex,t?e.setAttribute("tabindex",t):e.removeAttribute("tabindex")})}function ag(e){return`data-base-ui-${e}`}let av=E.createContext(null),ax=ag("portal");function ab(e={}){let{id:t,root:r}=e,n=na(),a=E.useContext(av),[o,i]=E.useState(null),s=E.useRef(null);return t$(()=>()=>{o?.remove(),queueMicrotask(()=>{s.current=null})},[o]),t$(()=>{if(!n||s.current)return;let e=t?document.getElementById(t):null;if(!e)return;let r=document.createElement("div");r.id=n,r.setAttribute(ax,""),e.appendChild(r),s.current=r,i(r)},[t,n]),t$(()=>{if(null===r||!n||s.current)return;let e=r||a?.portalNode;e&&!rk(e)&&(e=e.current),e=e||document.body;let o=null;t&&((o=document.createElement("div")).id=t,e.appendChild(o));let l=document.createElement("div");l.id=n,l.setAttribute(ax,""),(e=o||e).appendChild(l),s.current=l,i(l)},[t,r,n,a]),o}function ay(e){let{children:t,id:r,root:n,preserveTabOrder:a=!0}=e,o=ab({id:r,root:n}),[i,s]=E.useState(null),l=E.useRef(null),c=E.useRef(null),u=E.useRef(null),d=E.useRef(null),f=i?.modal,p=i?.open,h=!!i&&!i.modal&&i.open&&a&&!!(n||o);return E.useEffect(()=>{if(o&&a&&!f)return o.addEventListener("focusin",e,!0),o.addEventListener("focusout",e,!0),()=>{o.removeEventListener("focusin",e,!0),o.removeEventListener("focusout",e,!0)};function e(e){o&&ah(e)&&("focusin"===e.type?am:function(e){n2(e,au()).forEach(e=>{e.dataset.tabindex=e.getAttribute("tabindex")||"",e.setAttribute("tabindex","-1")})})(o)}},[o,a,f]),E.useEffect(()=>{!o||p||am(o)},[p,o]),(0,z.jsxs)(av.Provider,{value:E.useMemo(()=>({preserveTabOrder:a,beforeOutsideRef:l,afterOutsideRef:c,beforeInsideRef:u,afterInsideRef:d,portalNode:o,setFocusManagerState:s}),[a,o]),children:[h&&o&&(0,z.jsx)(nz,{"data-type":"outside",ref:l,onFocus:e=>{if(ah(e,o))u.current?.focus();else{let e=ap(i?i.domReference:null);e?.focus()}}}),h&&o&&(0,z.jsx)("span",{"aria-owns":o.id,style:ny}),o&&P.createPortal(t,o),h&&o&&(0,z.jsx)(nz,{"data-type":"outside",ref:c,onFocus:e=>{if(ah(e,o))d.current?.focus();else{let t=af(i?i.domReference:null);t?.focus(),i?.closeOnFocusOut&&i?.onOpenChange(!1,e.nativeEvent,"focus-out")}}})]})}function aw(e){let t=ab({root:e.root});return t&&P.createPortal(e.children,t)}function ak(e){let{children:t,keepMounted:r=!1,container:n}=e,{mounted:a}=e5();return a||r?(0,z.jsx)(nx.Provider,{value:r,children:(0,z.jsx)(aw,{root:n,children:t})}):null}class a_{static create(){return new a_}currentId=0;start(e,t){this.clear(),this.currentId=setTimeout(()=>{this.currentId=0,t()},e)}isStarted(){return 0!==this.currentId}clear=()=>{0!==this.currentId&&(clearTimeout(this.currentId),this.currentId=0)};disposeEffect=()=>this.clear}function aj(){let e=td(a_.create).current;return tV(e.disposeEffect),e}function aS(e){e.preventDefault(),e.stopPropagation()}function aC(e){return 0===e.mozInputSource&&!!e.isTrusted||(nT&&e.pointerType?"click"===e.type&&1===e.buttons:0===e.detail&&!e.pointerType)}function aE(e){return!nI&&(!nT&&0===e.width&&0===e.height||nT&&1===e.width&&1===e.height&&0===e.pressure&&0===e.detail&&"mouse"===e.pointerType||e.width<1&&e.height<1&&0===e.pressure&&0===e.detail&&"touch"===e.pointerType)}function aT(e,t){let r=["mouse","pen"];return t||r.push("",void 0),r.includes(e)}let aN=ag("safe-polygon");function aI(e,t,r){if(r&&!aT(r))return 0;if("number"==typeof e)return e;if("function"==typeof e){let r=e();return"number"==typeof r?r:r?.[t]}return e?.[t]}function az(e){return"function"==typeof e?e():e}function aP(e,t={}){let{open:r,onOpenChange:n,dataRef:a,events:o,elements:i}=e,{enabled:s=!0,delay:l=0,handleClose:c=null,mouseOnly:u=!1,restMs:d=0,move:f=!0}=t,p=E.useContext(ns),h=nl(),m=tF(c),g=tF(l),v=tF(r),x=tF(d),b=E.useRef(void 0),y=aj(),w=E.useRef(void 0),k=aj(),_=E.useRef(!0),j=E.useRef(!1),S=E.useRef(()=>{}),C=E.useRef(!1),T=tA(()=>{let e=a.current.openEvent?.type;return e?.includes("mouse")&&"mousedown"!==e});E.useEffect(()=>{if(s)return o.on("openchange",e),()=>{o.off("openchange",e)};function e({open:e}){e||(y.clear(),k.clear(),_.current=!0,C.current=!1)}},[s,o,y,k]),E.useEffect(()=>{if(!s||!m.current||!r)return;function e(e){T()&&n(!1,e,"hover")}let t=ai(i.floating).documentElement;return t.addEventListener("mouseleave",e),()=>{t.removeEventListener("mouseleave",e)}},[i.floating,r,n,s,m,T]);let N=E.useCallback((e,t=!0,r="hover")=>{let a=aI(g.current,"close",b.current);a&&!w.current?y.start(a,()=>n(!1,e,r)):t&&(y.clear(),n(!1,e,r))},[g,n,y]),I=tA(()=>{S.current(),w.current=void 0}),z=tA(()=>{if(j.current){let e=ai(i.floating).body;e.style.pointerEvents="",e.removeAttribute(aN),j.current=!1}}),P=tA(()=>!!a.current.openEvent&&["click","mousedown"].includes(a.current.openEvent.type));E.useEffect(()=>{if(s&&r_(i.domReference)){let n=i.domReference,a=i.floating;return r&&n.addEventListener("mouseleave",o),f&&n.addEventListener("mousemove",e,{once:!0}),n.addEventListener("mouseenter",e),n.addEventListener("mouseleave",t),a&&(a.addEventListener("mouseleave",o),a.addEventListener("mouseenter",l),a.addEventListener("mouseleave",c)),()=>{r&&n.removeEventListener("mouseleave",o),f&&n.removeEventListener("mousemove",e),n.removeEventListener("mouseenter",e),n.removeEventListener("mouseleave",t),a&&(a.removeEventListener("mouseleave",o),a.removeEventListener("mouseenter",l),a.removeEventListener("mouseleave",c))}}function e(e){if(y.clear(),_.current=!1,u&&!aT(b.current)||az(x.current)>0&&!aI(g.current,"open"))return;let t=aI(g.current,"open",b.current);t?y.start(t,()=>{v.current||n(!0,e,"hover")}):r||n(!0,e,"hover")}function t(e){if(P())return void z();S.current();let t=ai(i.floating);if(k.clear(),C.current=!1,m.current&&a.current.floatingContext){r||y.clear(),w.current=m.current({...a.current.floatingContext,tree:p,x:e.clientX,y:e.clientY,onClose(){z(),I(),P()||N(e,!0,"safe-polygon")}});let n=w.current;t.addEventListener("mousemove",n),S.current=()=>{t.removeEventListener("mousemove",n)};return}"touch"===b.current&&an(i.floating,e.relatedTarget)||N(e)}function o(e){P()||a.current.floatingContext&&m.current?.({...a.current.floatingContext,tree:p,x:e.clientX,y:e.clientY,onClose(){z(),I(),P()||N(e)}})(e)}function l(){y.clear()}function c(e){P()||N(e,!1)}},[i,s,e,u,f,N,I,z,n,r,v,p,g,m,a,P,x,y,k]),t$(()=>{if(s&&r&&m.current?.__options?.blockPointerEvents&&T()){j.current=!0;let e=i.floating;if(r_(i.domReference)&&e){let t=ai(i.floating).body;t.setAttribute(aN,"");let r=i.domReference,n=p?.nodesRef.current.find(e=>e.id===h)?.context?.elements.floating;return n&&(n.style.pointerEvents=""),t.style.pointerEvents="none",r.style.pointerEvents="auto",e.style.pointerEvents="auto",()=>{t.style.pointerEvents="",r.style.pointerEvents="",e.style.pointerEvents=""}}}},[s,r,h,i,p,m,T]),t$(()=>{r||(b.current=void 0,C.current=!1,I(),z())},[r,I,z]),E.useEffect(()=>()=>{I(),y.clear(),k.clear(),z()},[s,i.domReference,I,z,y,k]);let R=E.useMemo(()=>{function e(e){b.current=e.pointerType}return{onPointerDown:e,onPointerEnter:e,onMouseMove(e){let{nativeEvent:t}=e;function a(){_.current||v.current||n(!0,t,"hover")}u&&!aT(b.current)||r||0===az(x.current)||C.current&&e.movementX**2+e.movementY**2<2||(k.clear(),"touch"===b.current?a():(C.current=!0,k.start(az(x.current),a)))}}},[u,n,r,v,x,k]);return E.useMemo(()=>s?{reference:R}:{},[s,R])}let aR=E.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new a_,currentIdRef:{current:null},currentContextRef:{current:null}});function aL(e){let{children:t,delay:r,timeoutMs:n=0}=e,a=E.useRef(r),o=E.useRef(r),i=E.useRef(null),s=E.useRef(null),l=aj();return(0,z.jsx)(aR.Provider,{value:E.useMemo(()=>({hasProvider:!0,delayRef:a,initialDelayRef:o,currentIdRef:i,timeoutMs:n,currentContextRef:s,timeout:l}),[n,l]),children:t})}let aO=E.createContext(void 0),aM=function(e){let{delay:t,closeDelay:r,timeout:n=400}=e,a=E.useMemo(()=>({delay:t,closeDelay:r}),[t,r]),o=E.useMemo(()=>({open:t,close:r}),[t,r]);return(0,z.jsx)(aO.Provider,{value:a,children:(0,z.jsx)(aL,{delay:o,timeoutMs:n,children:e.children})})};function aA({controlled:e,default:t,name:r,state:n="value"}){let{current:a}=E.useRef(void 0!==e),[o,i]=E.useState(t),s=E.useCallback(e=>{a||i(e)},[]);return[a?e:o,s]}function aD(e,t,r=!0){return e.filter(e=>e.parentId===t&&(!r||e.context?.open)).flatMap(t=>[t,...aD(e,t.id,r)])}function aq(e,t){let r=[],n=e.find(e=>e.id===t)?.parentId;for(;n;){let t=e.find(e=>e.id===n);n=t?.parentId,t&&(r=r.concat(t))}return r}function a$(e,t){let[r,n]=e,a=!1,o=t.length;for(let e=0,i=o-1;e<o;i=e++){let[o,s]=t[e]||[0,0],[l,c]=t[i]||[0,0];s>=n!=c>=n&&r<=(l-o)*(n-s)/(c-s)+o&&(a=!a)}return a}function aF(e={}){let{buffer:t=.5,blockPointerEvents:r=!1,requireIntent:n=!0}=e,a=new a_,o=!1,i=null,s=null,l="undefined"!=typeof performance?performance.now():0,c=({x:e,y:r,placement:c,elements:u,onClose:d,nodeId:f,tree:p})=>function(h){function m(){a.clear(),d()}if(a.clear(),!u.domReference||!u.floating||null==c||null==e||null==r)return;let{clientX:g,clientY:v}=h,x=[g,v],b=aa(h),y="mouseleave"===h.type,w=an(u.floating,b),k=an(u.domReference,b),_=u.domReference.getBoundingClientRect(),j=u.floating.getBoundingClientRect(),S=c.split("-")[0],C=e>j.right-j.width/2,E=r>j.bottom-j.height/2,T=x[0]>=_.x&&x[0]<=_.x+_.width&&x[1]>=_.y&&x[1]<=_.y+_.height,N=j.width>_.width,I=j.height>_.height,z=(N?_:j).left,P=(N?_:j).right,R=(I?_:j).top,L=(I?_:j).bottom;if(w&&(o=!0,!y))return;if(k&&(o=!1),k&&!y){o=!0;return}if(y&&r_(h.relatedTarget)&&an(u.floating,h.relatedTarget)||p&&aD(p.nodesRef.current,f).some(({context:e})=>e?.open))return;if("top"===S&&r>=_.bottom-1||"bottom"===S&&r<=_.top+1||"left"===S&&e>=_.right-1||"right"===S&&e<=_.left+1)return m();let O=[];switch(S){case"top":O=[[z,_.top+1],[z,j.bottom-1],[P,j.bottom-1],[P,_.top+1]];break;case"bottom":O=[[z,j.top+1],[z,_.bottom-1],[P,_.bottom-1],[P,j.top+1]];break;case"left":O=[[j.right-1,L],[j.right-1,R],[_.left+1,R],[_.left+1,L]];break;case"right":O=[[_.right-1,L],[_.right-1,R],[j.left+1,R],[j.left+1,L]]}if(!a$([g,v],O)){if(o&&!T)return m();if(!y&&n){let e=function(e,t){let r=performance.now(),n=r-l;if(null===i||null===s||0===n)return i=e,s=t,l=r,null;let a=e-i,o=t-s,c=Math.sqrt(a*a+o*o);return i=e,s=t,l=r,c/n}(h.clientX,h.clientY);if(null!==e&&e<.1)return m()}a$([g,v],function([e,r]){switch(S){case"top":{let n=[[j.left,C||N?j.bottom-t:j.top],[j.right,C?N?j.bottom-t:j.top:j.bottom-t]];return[[N?e+t/2:C?e+4*t:e-4*t,r+t+1],[N?e-t/2:C?e+4*t:e-4*t,r+t+1],...n]}case"bottom":{let n=[[j.left,C||N?j.top+t:j.bottom],[j.right,C?N?j.top+t:j.bottom:j.top+t]];return[[N?e+t/2:C?e+4*t:e-4*t,r-t],[N?e-t/2:C?e+4*t:e-4*t,r-t],...n]}case"left":return[[E||I?j.right-t:j.left,j.top],[E?I?j.right-t:j.left:j.right-t,j.bottom],[e+t+1,I?r+t/2:E?r+4*t:r-4*t],[e+t+1,I?r-t/2:E?r+4*t:r-4*t]];case"right":{let n=[[E||I?j.left+t:j.right,j.top],[E?I?j.left+t:j.right:j.left+t,j.bottom]];return[[e-t,I?r+t/2:E?r+4*t:r-4*t],[e-t,I?r-t/2:E?r+4*t:r-4*t],...n]}default:return[]}}([e,r]))?!o&&n&&a.start(40,m):m()}};return c.__options={blockPointerEvents:r},c}let aU=nN&&nE;function aZ(e,t={}){let{open:r,onOpenChange:n,events:a,dataRef:o,elements:i}=e,{enabled:s=!0,visibleOnly:l=!0}=t,c=E.useRef(!1),u=aj(),d=E.useRef(!0);E.useEffect(()=>{if(!s)return;let e=ry(i.domReference);function t(){!r&&rj(i.domReference)&&i.domReference===ar(ai(i.domReference))&&(c.current=!0)}function n(){d.current=!0}function a(){d.current=!1}return e.addEventListener("blur",t),aU&&(e.addEventListener("keydown",n,!0),e.addEventListener("pointerdown",a,!0)),()=>{e.removeEventListener("blur",t),aU&&(e.removeEventListener("keydown",n,!0),e.removeEventListener("pointerdown",a,!0))}},[i.domReference,r,s]),E.useEffect(()=>{if(s)return a.on("openchange",e),()=>{a.off("openchange",e)};function e({reason:e}){("reference-press"===e||"escape-key"===e)&&(c.current=!0)}},[a,s]);let f=E.useMemo(()=>({onMouseLeave(){c.current=!1},onFocus(e){if(c.current)return;let t=aa(e.nativeEvent);if(l&&r_(t)){if(aU&&!e.relatedTarget){if(!d.current&&!as(t))return}else if(!function(e){if(!e||nI)return!0;try{return e.matches(":focus-visible")}catch(e){return!0}}(t))return}n(!0,e.nativeEvent,"focus")},onBlur(e){c.current=!1;let t=e.relatedTarget,r=e.nativeEvent,a=r_(t)&&t.hasAttribute(ag("focus-guard"))&&"outside"===t.getAttribute("data-type");u.start(0,()=>{let e=ar(i.domReference?i.domReference.ownerDocument:document);!t&&e===i.domReference||an(o.current.floatingContext?.refs.floating.current,e)||an(i.domReference,e)||a||n(!1,r,"focus")})}}),[o,i.domReference,n,l,u]);return E.useMemo(()=>s?{reference:f}:{},[s,f])}let aV={intentional:"onClick",sloppy:"onPointerDown"};function aB(e){return{escapeKey:"boolean"==typeof e?e:e?.escapeKey??!1,outsidePress:"boolean"==typeof e?e:e?.outsidePress??!0}}function aH(e,t={}){let{open:r,onOpenChange:n,elements:a,dataRef:o}=e,{enabled:i=!0,escapeKey:s=!0,outsidePress:l=!0,outsidePressEvent:c="sloppy",referencePress:u=!1,referencePressEvent:d="sloppy",ancestorScroll:f=!1,bubbles:p,capture:h}=t,m=E.useContext(ns),g=tA("function"==typeof l?l:()=>!1),v="function"==typeof l?g:l,x=E.useRef(!1),{escapeKey:b,outsidePress:y}=aB(p),{escapeKey:w,outsidePress:k}=aB(h),_=E.useRef(null),j=aj(),S=aj(),C=E.useRef(!1),T=E.useRef(""),N=tA(e=>{T.current=e.pointerType}),I=tA(()=>{let e=T.current;return"string"==typeof c?c:c["pen"!==e&&e?e:"mouse"]}),z=tA(e=>{if(!r||!i||!s||"Escape"!==e.key||C.current)return;let t=o.current.floatingContext?.nodeId,a=m?aD(m.nodesRef.current,t):[];if(!b&&(e.stopPropagation(),a.length>0)){let e=!0;if(a.forEach(t=>{t.context?.open&&!t.context.dataRef.current.__escapeKeyBubbles&&(e=!1)}),!e)return}n(!1,"nativeEvent"in e?e.nativeEvent:e,"escape-key")}),P=tA(e=>{let t=I();return"intentional"===t&&"click"!==e.type||"sloppy"===t&&"click"===e.type}),R=tA(e=>{let t=()=>{z(e),aa(e)?.removeEventListener("keydown",t)};aa(e)?.addEventListener("keydown",t)}),L=tA(e=>{if(P(e))return;let t=o.current.insideReactTree;o.current.insideReactTree=!1;let r=x.current;if(x.current=!1,"intentional"===I()&&r||t||"function"==typeof v&&!v(e))return;let i=aa(e),s=`[${ag("inert")}]`,l=ai(a.floating).querySelectorAll(s),c=r_(i)?i:null;for(;c&&!rA(c);){let e=r$(c);if(rA(e)||!r_(e))break;c=e}if(l.length&&r_(i)&&!i.matches("html,body")&&!an(i,a.floating)&&Array.from(l).every(e=>!an(c,e)))return;if(rj(i)){let t=rA(i),r=rD(i),n=/auto|scroll/,a=t||n.test(r.overflowX),o=t||n.test(r.overflowY),s=a&&i.clientWidth>0&&i.scrollWidth>i.clientWidth,l=o&&i.clientHeight>0&&i.scrollHeight>i.clientHeight,c="rtl"===r.direction,u=l&&(c?e.offsetX<=i.offsetWidth-i.clientWidth:e.offsetX>i.clientWidth),d=s&&e.offsetY>i.clientHeight;if(u||d)return}let u=o.current.floatingContext?.nodeId,d=m&&aD(m.nodesRef.current,u).some(t=>ao(e,t.context?.elements.floating));if(ao(e,a.floating)||ao(e,a.domReference)||d)return;let f=m?aD(m.nodesRef.current,u):[];if(f.length>0){let e=!0;if(f.forEach(t=>{t.context?.open&&!t.context.dataRef.current.__outsidePressBubbles&&(e=!1)}),!e)return}n(!1,e,"outside-press")}),O=tA(e=>{if(!("sloppy"!==I()||!r||!i||ao(e,a.floating)||ao(e,a.domReference))){if("touch"===e.pointerType){_.current={startTime:Date.now(),startX:e.clientX,startY:e.clientY,dismissOnPointerUp:!1,dismissOnMouseDown:!0},j.start(1e3,()=>{_.current&&(_.current.dismissOnPointerUp=!1,_.current.dismissOnMouseDown=!1)});return}L(e)}}),M=tA(e=>{if(P(e)||(j.clear(),"mousedown"===e.type&&_.current&&!_.current.dismissOnMouseDown))return;let t=()=>{"pointerdown"===e.type?O(e):L(e),aa(e)?.removeEventListener(e.type,t)};aa(e)?.addEventListener(e.type,t)}),A=tA(e=>{if("sloppy"!==I()||"touch"!==e.pointerType||!_.current||ao(e,a.floating)||ao(e,a.domReference))return;let t=Math.abs(e.clientX-_.current.startX),r=Math.abs(e.clientY-_.current.startY),n=Math.sqrt(t*t+r*r);n>5&&(_.current.dismissOnPointerUp=!0),n>10&&(L(e),j.clear(),_.current=null)}),D=tA(e=>{"sloppy"!==I()||"touch"!==e.pointerType||!_.current||ao(e,a.floating)||ao(e,a.domReference)||(_.current.dismissOnPointerUp&&L(e),j.clear(),_.current=null)});E.useEffect(()=>{if(!r||!i)return;o.current.__escapeKeyBubbles=b,o.current.__outsidePressBubbles=y;let e=new a_;function t(e){n(!1,e,"ancestor-scroll")}function l(){e.clear(),C.current=!0}function c(){e.start(5*!!rO(),()=>{C.current=!1})}let u=ai(a.floating);u.addEventListener("pointerdown",N,!0),s&&(u.addEventListener("keydown",w?R:z,w),u.addEventListener("compositionstart",l),u.addEventListener("compositionend",c)),v&&(u.addEventListener("click",k?M:L,k),u.addEventListener("pointerdown",k?M:L,k),u.addEventListener("pointermove",A,k),u.addEventListener("pointerup",D,k),u.addEventListener("mousedown",M,k));let d=[];return f&&(r_(a.domReference)&&(d=rF(a.domReference)),r_(a.floating)&&(d=d.concat(rF(a.floating))),!r_(a.reference)&&a.reference&&a.reference.contextElement&&(d=d.concat(rF(a.reference.contextElement)))),(d=d.filter(e=>e!==u.defaultView?.visualViewport)).forEach(e=>{e.addEventListener("scroll",t,{passive:!0})}),()=>{u.removeEventListener("pointerdown",N,!0),s&&(u.removeEventListener("keydown",w?R:z,w),u.removeEventListener("compositionstart",l),u.removeEventListener("compositionend",c)),v&&(u.removeEventListener("click",k?M:L,k),u.removeEventListener("pointerdown",k?M:L,k),u.removeEventListener("pointermove",A,k),u.removeEventListener("pointerup",D,k),u.removeEventListener("mousedown",M,k)),d.forEach(e=>{e.removeEventListener("scroll",t)}),e.clear()}},[o,a,s,v,c,r,n,f,i,b,y,z,w,R,L,k,M,O,A,D,N]),E.useEffect(()=>{o.current.insideReactTree=!1},[o,v]);let q=E.useMemo(()=>({onKeyDown:z,...u&&{[aV[d]]:e=>{n(!1,e.nativeEvent,"reference-press")},..."intentional"!==d&&{onClick(e){n(!1,e.nativeEvent,"reference-press")}}}}),[z,n,u,d]),$=tA(e=>{let t=aa(e.nativeEvent);an(a.floating,t)&&(x.current=!0)}),F=tA(()=>{o.current.insideReactTree=!0,S.start(0,()=>{o.current.insideReactTree=!1})}),U=E.useMemo(()=>({onKeyDown:z,onMouseDown:$,onMouseUp:$,onPointerDownCapture:F,onMouseDownCapture:F,onClickCapture:F}),[z,$,F]);return E.useMemo(()=>i?{reference:q,floating:U}:{},[i,q,U])}function aW(e){return null!=e&&null!=e.clientX}function aK(e=[]){let t=e.map(e=>e?.reference),r=e.map(e=>e?.floating),n=e.map(e=>e?.item),a=E.useCallback(t=>aG(t,e,"reference"),t),o=E.useCallback(t=>aG(t,e,"floating"),r),i=E.useCallback(t=>aG(t,e,"item"),n);return E.useMemo(()=>({getReferenceProps:a,getFloatingProps:o,getItemProps:i}),[a,o,i])}function aG(e,t,r){let n=new Map,a="item"===r,o={};for(let t in"floating"===r&&(o.tabIndex=-1,o[n5]=""),e)a&&e&&(t===n6||t===n7)||(o[t]=e[t]);for(let i=0;i<t.length;i+=1){let s,l=t[i]?.[r];(s="function"==typeof l?e?l(e):null:l)&&aY(o,s,a,n)}return aY(o,e,a,n),o}function aY(e,t,r,n){for(let a in t){let o=t[a];r&&(a===n6||a===n7)||(a.startsWith("on")?(n.has(a)||n.set(a,[]),"function"==typeof o&&(n.get(a)?.push(o),e[a]=(...e)=>n.get(a)?.map(t=>t(...e)).find(e=>void 0!==e))):e[a]=o)}}function aX(e,t=!1,r=!1){let[n,a]=E.useState(e&&t?"idle":void 0),[o,i]=E.useState(e);return e&&!o&&(i(!0),a("starting")),e||!o||"ending"===n||r||a("ending"),e||o||"ending"!==n||a(void 0),t$(()=>{if(!e&&o&&"ending"!==n&&r){let e=tH.request(()=>{a("ending")});return()=>{tH.cancel(e)}}},[e,o,n,r]),t$(()=>{if(!e||t)return;let r=tH.request(()=>{P.flushSync(()=>{a(void 0)})});return()=>{tH.cancel(r)}},[t,e]),t$(()=>{if(!e||!t)return;e&&o&&"idle"!==n&&a("starting");let r=tH.request(()=>{a("idle")});return()=>{tH.cancel(r)}},[t,e,o,a,n]),E.useMemo(()=>({mounted:o,setMounted:i,transitionStatus:n}),[o,n])}function aQ(e){if(e)return({"focus-out":"focus-out","escape-key":"escape-key","outside-press":"outside-press","list-navigation":"list-navigation",click:"trigger-press",hover:"trigger-hover",focus:"trigger-focus","reference-press":"trigger-press","safe-polygon":"trigger-hover","ancestor-scroll":void 0})[e]}function aJ(e){let{disabled:t=!1,defaultOpen:r=!1,onOpenChange:n,open:a,delay:o,closeDelay:i,hoverable:s=!0,trackCursorAxis:l="none",actionsRef:c,onOpenChangeComplete:u}=e,d=o??600,f=i??0,[p,h]=E.useState(null),[m,g]=E.useState(null),[v,x]=E.useState(),b=E.useRef(null),[y,w]=aA({controlled:a,default:r,name:"Tooltip",state:"open"}),k=!t&&y;function _(e,t,r){let a="trigger-hover"===r,o=e&&"trigger-focus"===r,i=!e&&("trigger-press"===r||"escape-key"===r);function s(){n?.(e,t,r),w(e)}a?P.flushSync(s):s(),o||i?x(o?"focus":"dismiss"):"trigger-hover"===r&&x(void 0)}let j=tA(_);y&&t&&_(!1,void 0,"disabled");let{mounted:S,setMounted:C,transitionStatus:T}=aX(k),N=tA(()=>{C(!1),u?.(!1)});tK({enabled:!c,open:k,ref:b,onComplete(){k||N()}}),E.useImperativeHandle(c,()=>({unmount:N}),[N]);let I=nd({elements:{reference:p,floating:m},open:k,onOpenChange(e,t,r){j(e,t,aQ(r))}}),R=E.useContext(aO),{delayRef:L,isInstantPhase:O,hasProvider:M}=function(e,t={}){let{open:r,onOpenChange:n,floatingId:a}=e,{enabled:o=!0}=t,{currentIdRef:i,delayRef:s,timeoutMs:l,initialDelayRef:c,currentContextRef:u,hasProvider:d,timeout:f}=E.useContext(aR),[p,h]=E.useState(!1);return t$(()=>{function e(){h(!1),u.current?.setIsInstantPhase(!1),i.current=null,u.current=null,s.current=c.current}if(o&&i.current&&!r&&i.current===a){if(h(!1),l)return f.start(l,e),()=>{f.clear()};e()}},[o,r,a,i,s,l,c,u,f]),t$(()=>{if(!o||!r)return;let e=u.current,t=i.current;u.current={onOpenChange:n,setIsInstantPhase:h},i.current=a,s.current={open:0,close:aI(c.current,"close")},null!==t&&t!==a?(f.clear(),h(!0),e?.setIsInstantPhase(!0),e?.onOpenChange(!1)):(h(!1),e?.setIsInstantPhase(!1))},[o,r,a,n,i,s,l,c,u,f]),t$(()=>()=>{u.current=null},[u]),E.useMemo(()=>({hasProvider:d,delayRef:s,isInstantPhase:p}),[d,s,p])}(I),A=O?"delay":v,{getReferenceProps:D,getFloatingProps:q}=aK([aP(I,{enabled:!t,mouseOnly:!0,move:!1,handleClose:s&&"both"!==l?aF():null,restMs(){let e=R?.delay,t="object"==typeof L.current?L.current.open:void 0,r=d;return M&&(r=0!==t?o??e??d:0),r},delay(){let e="object"==typeof L.current?L.current.close:void 0,t=f;return null==i&&M&&(t=e),{close:t}}}),aZ(I,{enabled:!t}),aH(I,{enabled:!t,referencePress:!0}),function(e,t={}){let{open:r,dataRef:n,elements:{floating:a,domReference:o},refs:i}=e,{enabled:s=!0,axis:l="both",x:c=null,y:u=null}=t,d=E.useRef(!1),f=E.useRef(null),[p,h]=E.useState(),[m,g]=E.useState([]),v=tA((e,t)=>{if(!d.current&&(!n.current.openEvent||aW(n.current.openEvent))){var r;let a,s,c;i.setPositionReference((r={x:e,y:t,axis:l,dataRef:n,pointerType:p},a=null,s=null,c=!1,{contextElement:o||void 0,getBoundingClientRect(){let e=o?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},t="x"===r.axis||"both"===r.axis,n="y"===r.axis||"both"===r.axis,i=["mouseenter","mousemove"].includes(r.dataRef.current.openEvent?.type||"")&&"touch"!==r.pointerType,l=e.width,u=e.height,d=e.x,f=e.y;return null==a&&r.x&&t&&(a=e.x-r.x),null==s&&r.y&&n&&(s=e.y-r.y),d-=a||0,f-=s||0,l=0,u=0,!c||i?(l="y"===r.axis?e.width:0,u="x"===r.axis?e.height:0,d=t&&null!=r.x?r.x:d,f=n&&null!=r.y?r.y:f):c&&!i&&(u="x"===r.axis?e.height:u,l="y"===r.axis?e.width:l),c=!0,{width:l,height:u,x:d,y:f,top:f,right:d+l,bottom:f+u,left:d}}}))}}),x=tA(e=>{null==c&&null==u&&(r?f.current||g([]):v(e.clientX,e.clientY))}),b=aT(p)?a:r,y=E.useCallback(()=>{if(!b||!s||null!=c||null!=u)return;let e=ry(a);function t(r){an(a,aa(r))?(e.removeEventListener("mousemove",t),f.current=null):v(r.clientX,r.clientY)}if(!n.current.openEvent||aW(n.current.openEvent)){e.addEventListener("mousemove",t);let r=()=>{e.removeEventListener("mousemove",t),f.current=null};return f.current=r,r}i.setPositionReference(o)},[b,s,c,u,a,n,i,o,v]);E.useEffect(()=>y(),[y,m]),E.useEffect(()=>{s&&!a&&(d.current=!1)},[s,a]),E.useEffect(()=>{!s&&r&&(d.current=!0)},[s,r]),t$(()=>{s&&(null!=c||null!=u)&&(d.current=!1,v(c,u))},[s,c,u,v]);let w=E.useMemo(()=>{function e(e){h(e.pointerType)}return{onPointerDown:e,onPointerEnter:e,onMouseMove:x,onMouseEnter:x}},[x]);return E.useMemo(()=>s?{reference:w}:{},[s,w])}(I,{enabled:!t&&"none"!==l,axis:"none"===l?void 0:l})]),$=E.useMemo(()=>({open:k,setOpen:j,mounted:S,setMounted:C,setTriggerElement:h,positionerElement:m,setPositionerElement:g,popupRef:b,triggerProps:D(),popupProps:q(),floatingRootContext:I,instantType:A,transitionStatus:T,onOpenChangeComplete:u}),[k,j,S,C,h,m,g,b,D,q,I,A,T,u]),F=E.useMemo(()=>({...$,delay:d,closeDelay:f,trackCursorAxis:l,hoverable:s}),[$,d,f,l,s]);return(0,z.jsx)(e4.Provider,{value:F,children:e.children})}var a0=r("./src/next-devtools/dev-overlay/utils/cx.ts"),a1=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/components/tooltip/tooltip.css"),a2={};a2.styleTagTransform=y(),a2.setAttributes=g(),a2.insert=h(),a2.domAPI=f(),a2.insertStyleElement=x(),u()(a1.A,a2),a1.A&&a1.A.locals&&a1.A.locals;let a3=(0,E.forwardRef)(function(e,t){let r,n,a,o,i,s,l,c,u,d,f,p,h=(0,S.c)(41),{className:m,children:g,title:v,open:x,onOpenChange:b,anchor:y,asChild:w,direction:k,arrowSize:_,offset:j,disabled:C}=e,T=void 0!==w&&w,N=void 0===k?"top":k,I=void 0===_?6:_,P=void 0!==C&&C,{shadowRoot:L}=(0,R.OS)();if(!v)return g;h[0]!==T||h[1]!==g?(r=T&&(0,E.isValidElement)(g)?g:e=>(0,z.jsx)("span",{...e,children:g}),h[0]=T,h[1]=g,h[2]=r):r=h[2],h[3]!==t||h[4]!==r?(n=(0,z.jsx)(tz,{ref:t,render:r}),h[3]=t,h[4]=r,h[5]=n):n=h[5];let O=y?"fixed":void 0,M=(void 0===j?8:j)+I,A=`${I}px`,D=`${I}px`;h[6]!==A||h[7]!==D?(a={"--anchor-width":A,"--anchor-height":D},h[6]=A,h[7]=D,h[8]=a):a=h[8];let q=a;h[9]!==m?(o=(0,a0.cx)("tooltip",m),h[9]=m,h[10]=o):o=h[10];let $=`${I}px`;h[11]!==$?(i={"--arrow-size":$},h[11]=$,h[12]=i):i=h[12];let F=i,U=`tooltip-arrow--${N}`;h[13]!==U?(s=(0,a0.cx)("tooltip-arrow",U),h[13]=U,h[14]=s):s=h[14];let Z=`${I}px`;h[15]!==Z?(l={"--arrow-size":Z},h[15]=Z,h[16]=l):l=h[16];let V=l;return h[17]!==s||h[18]!==V?(c=(0,z.jsx)(tL,{className:s,style:V}),h[17]=s,h[18]=V,h[19]=c):c=h[19],h[20]!==o||h[21]!==F||h[22]!==c||h[23]!==v?(u=(0,z.jsxs)(tY,{className:o,style:F,children:[v,c]}),h[20]=o,h[21]=F,h[22]=c,h[23]=v,h[24]=u):u=h[24],h[25]!==y||h[26]!==N||h[27]!==q||h[28]!==u||h[29]!==O||h[30]!==M?(d=(0,z.jsx)(nb,{anchor:y,positionMethod:O,side:N,sideOffset:M,className:"tooltip-positioner",style:q,children:u}),h[25]=y,h[26]=N,h[27]=q,h[28]=u,h[29]=O,h[30]=M,h[31]=d):d=h[31],h[32]!==L||h[33]!==d?(f=(0,z.jsx)(ak,{container:L,children:d}),h[32]=L,h[33]=d,h[34]=f):f=h[34],h[35]!==P||h[36]!==b||h[37]!==x||h[38]!==f||h[39]!==n?(p=(0,z.jsx)(aM,{children:(0,z.jsxs)(aJ,{delay:400,disabled:P,onOpenChange:b,open:x,children:[n,f]})}),h[35]=P,h[36]=b,h[37]=x,h[38]=f,h[39]=n,h[40]=p):p=h[40],p});function a4(e,t){return 1===e?t:`${t}s`}function a5(e){let t,r,n,a,o,i,s,l,c,u,d,f,p,h,m,g,v,x,b,y,w,k,_,j,T=(0,S.c)(103);T[0]!==e?({onTriggerClick:r,...t}=e,T[0]=e,T[1]=t,T[2]=r):(t=T[1],r=T[2]);let{state:N,dispatch:I}=(0,R.OS)(),{totalErrorCount:P,normalErrorCount:L,instantErrorCount:O}=lW(),M=36/N.scale,{panel:A,triggerRef:D,setPanel:q}=e1(),$="panel-selector"===A,F=null===A,U=!F||N.isErrorOverlayOpen,Z=(0,E.useId)(),V=N.devToolsPosition.startsWith("top")?"bottom":"top",B=N.disableDevIndicator?"Dismiss badge":"Collapse badge",H=P>0;T[3]!==O||T[4]!==L?(n=e2(L,O),T[3]=O,T[4]=L,T[5]=n):n=T[5];let{insightsOnly:W,hasNormal:K,hasInstant:G}=n,[Y,X]=(0,E.useState)(H),Q=N.errors[N.errors.length-1]?.id;T[6]!==Q||T[7]!==N.hasVulnerabilityInsight||T[8]!==P?(a={count:P,lastErrorId:Q,hasVulnerabilityInsight:N.hasVulnerabilityInsight},T[6]=Q,T[7]=N.hasVulnerabilityInsight,T[8]=P,T[9]=a):a=T[9];let[J,ee]=(0,E.useState)(a),[et,er]=(0,E.useState)(N.devIndicatorHideVersion),[en,ea]=(0,E.useState)(!1),[eo,ei]=(0,E.useState)(N.isErrorOverlayOpen);eo!==N.isErrorOverlayOpen&&(ei(N.isErrorOverlayOpen),N.isErrorOverlayOpen&&X(!0)),(J.count!==P||J.lastErrorId!==Q||J.hasVulnerabilityInsight!==N.hasVulnerabilityInsight)&&(ee({count:P,lastErrorId:Q,hasVulnerabilityInsight:N.hasVulnerabilityInsight}),(!H||P>J.count||(Q??0)>(J.lastErrorId??0)||N.hasVulnerabilityInsight&&!J.hasVulnerabilityInsight)&&(X(H),ea(!1))),et!==N.devIndicatorHideVersion&&(er(N.devIndicatorHideVersion),ea(!0)),en&&!N.disableDevIndicator&&ea(!1);let es=eH(L,150),el=eH(O,150),eu=es||el,ed=a7(L),ef=a7(O),{status:ep,cacheBadge:eh}=function(e,t,r){let n,a,o,i,s,l=(0,S.c)(11);if(l[0]!==e||l[1]!==r||l[2]!==t){var c,u,d;let a;c=e,u=t,d=r,n=(a=c?"compiling":u?"cold"===d?"rendering-cold-cache":"bypass"===d?"rendering-cache-disabled":"rendering":"none")!==eK.None?{kind:"pill",status:a}:"bypass"===r||"cold"===r&&eX?{kind:"badge",cache:r}:{kind:"idle"},l[0]=e,l[1]=r,l[2]=t,l[3]=n}else n=l[3];let f=n,[p,h]=(0,E.useReducer)(eQ,f,eJ);l[4]!==f?(a=function(e){switch(e.kind){case"pill":return`pill:${e.status}`;case"badge":return`badge:${e.cache}`;case"idle":return"idle"}}(f),l[4]=f,l[5]=a):a=l[5];let m=a,[g,v]=(0,E.useState)(m);g!==m&&(v(m),h({type:"intent",intent:f}));let{phase:x}=p;return l[6]!==x?(o=()=>{if("entering"!==x&&"exiting"!==x)return;let e=setTimeout(()=>h({type:"timer"}),200);return()=>clearTimeout(e)},i=[x],l[6]=x,l[7]=o,l[8]=i):(o=l[7],i=l[8]),(0,E.useEffect)(o,i),l[9]!==p?(s=function(e){switch(e.phase){case"idle":return{status:eK.None,cacheBadge:null};case"entering":return null===e.under?{status:eK.None,cacheBadge:null}:{status:eK.None,cacheBadge:e.under};case"pill":case"exiting":return{status:e.status,cacheBadge:null};case"badge":return{status:eK.None,cacheBadge:e.badge}}}(p),l[9]=p,l[10]=s):s=l[10],s}(N.buildingIndicator,N.renderingIndicator,N.cacheIndicator),[em,eg]=(0,E.useState)(!1),[ev,ex]=(0,E.useState)(eh);ev!==eh&&(ex(eh),eg(!1));let eb=ep!==eK.None&&!N.disableDevIndicator,ey=H&&(Y||N.disableDevIndicator),ew=H&&!ey,ek=null!==eh&&!em&&!H&&!N.disableDevIndicator,e_=ey&&!(N.buildError&&N.disableDevIndicator),ej=!eb&&(e_||ek),eS=ew?W?"insight":"issue":void 0,eC=L+O,eE=K&&G?"diagnostic":K?"issue":"Insight";T[10]!==eC||T[11]!==eE?(o=a4(eC,eE),T[10]=eC,T[11]=eE,T[12]=o):o=T[12];let eT=`Show ${eC} ${o}`,eN=(0,E.useRef)(null),eI=function(e){let t,r,n=(0,S.c)(3),[a,o]=(0,E.useState)(0);return n[0]!==e?(t=()=>{let t=e.current;if(!t)return;let r=new ResizeObserver(e=>{let[t]=e,{contentRect:r}=t;o(r.width)});return r.observe(t),()=>r.disconnect()},r=[e],n[0]=e,n[1]=t,n[2]=r):(t=n[1],r=n[2]),(0,E.useEffect)(t,r),a}(eN),ez=ey||ek||eb,eP=0===eI?"auto":eI;T[13]!==I||T[14]!==A||T[15]!==q||T[16]!==N.errorOverlayTab||T[17]!==N.isErrorOverlayOpen?(i=function(e){N.isErrorOverlayOpen&&N.errorOverlayTab===e?I({type:ec.kO}):(I({type:ec.Wv,tab:e}),"instant-navs"!==A&&q(null))},T[13]=I,T[14]=A,T[15]=q,T[16]=N.errorOverlayTab,T[17]=N.isErrorOverlayOpen,T[18]=i):i=T[18];let eR=i;T[19]===Symbol.for("react.memo_cache_sentinel")?(s=function(e){return`View ${e}`},T[19]=s):s=T[19];let eL=s;T[20]!==N.devToolsPosition?(l=N.devToolsPosition.endsWith("right")||void 0,T[20]=N.devToolsPosition,T[21]=l):l=T[21];let eO=`${M}px`,eM=N.disableDevIndicator&&(!H||en&&!N.buildError)?"none":"block";T[22]!==eO||T[23]!==eM?(c={"--size":eO,"--duration-short":"150ms",display:eM},T[22]=eO,T[23]=eM,T[24]=c):c=T[24];let eA=c;T[25]===Symbol.for("react.memo_cache_sentinel")?(u=(0,z.jsx)("style",{children:(0,C.A)`
          [data-next-badge-root] {
            --timing: cubic-bezier(0.23, 0.88, 0.26, 0.92);
            --duration-long: 250ms;
            --color-outer-border: #171717;
            --color-inner-border: hsla(0, 0%, 100%, 0.14);
            --color-hover-alpha-subtle: hsla(0, 0%, 100%, 0.13);
            --color-issue: #ca2a30;
            --color-issue-border: #e5484d;
            --color-insight: rgba(217, 119, 6, 0.95);
            --color-insight-border: rgba(245, 158, 11, 0.9);
            --color-cache: #47a8ff;
            --chip-height: var(--mark-size);
            --mark-size: calc(var(--size) - var(--size-2) * 2);

            --focus-color: var(--color-blue-800);
            --focus-ring: 2px solid var(--focus-color);
          }

          [data-next-badge-description] {
            position: absolute;
            width: 1px;
            height: 1px;
            padding: 0;
            overflow: hidden;
            clip-path: inset(50%);
            white-space: nowrap;
          }

          .devtools-indicator-tooltip {
            width: max-content;
            max-width: min(320px, calc(100vw - 32px));
          }

          /* The tray. Always dark; the chips inside carry the color. */
          [data-next-badge] {
            /* Measure the contents; the tray adds the same inset on both ends. */
            box-sizing: content-box;
            width: var(--mark-size);
            padding: 0 var(--size-2);
            height: var(--size);
            display: flex;
            align-items: center;
            position: relative;
            background: rgba(0, 0, 0, 0.8);
            box-shadow:
              0 0 0 1px var(--color-outer-border),
              inset 0 0 0 1px var(--color-inner-border),
              0px 16px 32px -8px rgba(0, 0, 0, 0.24);
            backdrop-filter: blur(48px);
            border-radius: var(--rounded-full);
            user-select: none;
            overflow: hidden;
            will-change: width;
            /* No scale bump on new diagnostics: the count rolling in is the
               signal, and the badge keeps a steady size. */
            transition: width var(--duration-long) var(--timing);

            &[data-draggable],
            &[data-draggable] button {
              cursor: grab;
            }

            &:has([data-next-mark]:focus-visible) {
              outline: var(--focus-ring);
              outline-offset: 3px;
            }

            > div {
              display: flex;
              flex: none;
              flex-direction: inherit;
              align-items: center;
              gap: var(--size-4);
            }

            &[data-error-expanded='true'] [data-next-mark] {
              background: hsla(0, 0%, 100%, 0.08);

              &:hover {
                background: var(--color-hover-alpha-subtle);
              }
            }

            /* Collapsed diagnostics: the whole circle takes the color. */
            &[data-collapsed='issue'] {
              background: var(--color-issue);
              --color-inner-border: var(--color-issue-border);
            }

            &[data-collapsed='insight'] {
              background: var(--color-insight);
              --color-inner-border: var(--color-insight-border);
            }

            &[data-collapsed] [data-next-mark]:hover {
              background: hsla(0, 0%, 100%, 0.18);
            }
          }

          [data-next-mark] {
            flex: none;
            width: var(--mark-size);
            height: var(--mark-size);
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: var(--rounded-full);
            /* Explicit so the browser's default button background never shows
               while the badge first renders. */
            background: transparent;
            transition: background var(--duration-short) ease;

            &:focus-visible {
              outline: 0;
            }

            &:hover {
              background: var(--color-hover-alpha-subtle);
            }

            svg {
              flex-shrink: 0;
              width: var(--size-40);
              height: var(--size-40);
            }
          }

          /* Issues and Insights: separate colored buttons. */
          [data-issues-group] {
            display: flex;
            align-items: center;
            gap: var(--size-4);
          }

          [data-issues-open] {
            cursor: pointer;
            height: var(--chip-height);
            padding: 0 var(--size-12);
            display: flex;
            gap: var(--size-4);
            align-items: center;
            border-radius: var(--rounded-full);
            color: white;
            font-size: var(--size-13);
            font-weight: 500;
            line-height: var(--size-20);
            white-space: nowrap;
            box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.2);
            transition:
              filter var(--duration-short) ease,
              box-shadow var(--duration-short) ease;

            &[data-issues-tab='errors'] {
              background: var(--color-issue);
            }

            &[data-issues-tab='instant'] {
              background: var(--color-insight);
            }

            &:hover {
              filter: brightness(1.15);
              box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.5);
            }

            &:focus-visible {
              outline: 2px solid #fff;
              outline-offset: -2px;
            }
          }

          /* Cache state after a load: plain text, not a button. */
          [data-cache-label] {
            display: flex;
            align-items: center;
            gap: var(--size-6);
            padding: 0 var(--size-6);
            color: white;
            font-size: var(--size-13);
            font-weight: 500;
            white-space: nowrap;
          }

          [data-cache-dot] {
            flex: none;
            width: var(--size-8);
            height: var(--size-8);
            border-radius: 50%;
            background: var(--color-cache);
          }

          [data-issues-collapse] {
            flex: none;
            width: var(--mark-size);
            height: var(--mark-size);
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: var(--rounded-full);
            background: transparent;
            color: rgba(255, 255, 255, 0.8);
            transition:
              background var(--duration-short) ease,
              color var(--duration-short) ease;

            &:hover {
              background: var(--color-hover-alpha-subtle);
              color: #fff;
            }

            &:focus-visible {
              outline: var(--focus-ring);
            }
          }

          [data-collapse-chevron] {
            width: var(--size-6);
            height: var(--size-10);
          }

          [data-cross] {
            width: var(--size-10);
            height: var(--size-10);
          }

          /* Collapsed count on the N's corner. Decorative only: the whole
             colored N is the button that expands the badge. */
          [data-collapsed-count] {
            position: absolute;
            top: calc(var(--size-6) * -1);
            left: calc(var(--size) - var(--size-12));
            min-width: var(--size-16);
            height: var(--size-16);
            padding: 0 var(--size-4);
            box-sizing: border-box;
            border-radius: var(--rounded-full);
            background: #171717;
            color: #fff;
            font-size: var(--size-10);
            font-weight: 600;
            line-height: var(--size-16);
            text-align: center;
            font-variant-numeric: tabular-nums;
            box-shadow: 0 0 0 1.5px #fff;
            pointer-events: none;
            z-index: 1;
          }

          [data-next-badge-root][data-right-edge] {
            /* Anchor the measured row to the same edge as the animated tray. */
            [data-next-badge] {
              flex-direction: row-reverse;
            }

            [data-collapse-chevron] {
              rotate: 180deg;
            }

            [data-collapsed-count] {
              left: auto;
              right: calc(var(--size) - var(--size-12));
            }
          }

          [data-issues-count-animation] {
            display: grid;
            place-items: center center;
            font-variant-numeric: tabular-nums;

            &[data-animate='false'] {
              [data-issues-count-exit],
              [data-issues-count-enter] {
                animation-duration: 0ms;
              }
            }

            > * {
              grid-area: 1 / 1;
            }

            [data-issues-count-exit] {
              animation: fadeOut 300ms var(--timing) forwards;
            }

            [data-issues-count-enter] {
              animation: fadeIn 300ms var(--timing) forwards;
            }
          }

          .paused {
            stroke-dashoffset: 0;
          }

          @keyframes fadeIn {
            0% {
              opacity: 0;
              filter: blur(2px);
              transform: translateY(8px);
            }
            100% {
              opacity: 1;
              filter: blur(0px);
              transform: translateY(0);
            }
          }

          @keyframes fadeOut {
            0% {
              opacity: 1;
              filter: blur(0px);
              transform: translateY(0);
            }
            100% {
              opacity: 0;
              transform: translateY(-12px);
              filter: blur(2px);
            }
          }

          @media (prefers-reduced-motion) {
            [data-issues-count-exit],
            [data-issues-count-enter] {
              animation-duration: 0ms !important;
            }
          }
        `}),T[25]=u):u=T[25],T[26]!==Z?(d=(0,z.jsxs)("span",{id:Z,"data-next-badge-description":!0,children:["Drag to move the badge to another corner."," To move it with a keyboard, open Preferences and choose Position."]}),T[26]=Z,T[27]=d):d=T[27];let eD=F||void 0,eq=H&&!W,e$=eh??void 0;T[28]!==eP?(f={width:eP},T[28]=eP,T[29]=f):f=T[29];let eF=ew?"Expand badge. Drag to move.":"Open DevTools menu. Drag to move.";T[30]!==ew||T[31]!==r?(p=ew?()=>X(!0):r,T[30]=ew,T[31]=r,T[32]=p):p=T[32];let eU=ew?void 0:"menu",eZ=ew?void 0:$,eV=ew?void 0:"nextjs-dev-tools-menu",eB=ew?eT:`${$?"Close":"Open"} Next.js Dev Tools`,eW=F?Z:void 0;return T[33]===Symbol.for("react.memo_cache_sentinel")?(h=(0,z.jsx)(ot,{}),T[33]=h):h=T[33],T[34]!==t||T[35]!==p||T[36]!==eU||T[37]!==eZ||T[38]!==eV||T[39]!==eB||T[40]!==eW||T[41]!==D?(m=(0,z.jsx)("button",{id:"next-logo",ref:D,"data-next-mark":!0,onClick:p,"aria-haspopup":eU,"aria-expanded":eZ,"aria-controls":eV,"aria-label":eB,"aria-describedby":eW,"data-nextjs-dev-tools-button":!0,...t,children:h}),T[34]=t,T[35]=p,T[36]=eU,T[37]=eZ,T[38]=eV,T[39]=eB,T[40]=eW,T[41]=D,T[42]=m):m=T[42],T[43]!==U||T[44]!==eF||T[45]!==m||T[46]!==V?(g=(0,z.jsx)(a3,{asChild:!0,disabled:U,className:"devtools-indicator-tooltip",direction:V,title:eF,children:m}),T[43]=U,T[44]=eF,T[45]=m,T[46]=V,T[47]=g):g=T[47],T[48]!==U||T[49]!==G||T[50]!==K||T[51]!==ef||T[52]!==O||T[53]!==ed||T[54]!==L||T[55]!==eR||T[56]!==ey||T[57]!==V?(v=ey&&(0,z.jsxs)("div",{"data-issues-group":!0,children:[K&&(0,z.jsx)(a3,{asChild:!0,disabled:U,className:"devtools-indicator-tooltip",direction:V,title:eL(a4(L,"issue")),children:(0,z.jsxs)("button",{"data-issues":!0,"data-issues-open":!0,"data-issues-tab":"errors","aria-label":`Open ${L} ${a4(L,"issue")}`,onClick:()=>eR("errors"),children:[(0,z.jsx)(a9,{change:ed,countAttribute:!0,children:L},L),a4(L,"Issue")]})}),G&&(0,z.jsx)(a3,{asChild:!0,disabled:U,className:"devtools-indicator-tooltip",direction:V,title:eL(a4(O,"Insight")),children:(0,z.jsxs)("button",{"data-issues":!K||void 0,"data-issues-open":!0,"data-issues-tab":"instant","aria-label":`Open ${O} ${a4(O,"Insight")}`,onClick:()=>eR("instant"),children:[(0,z.jsx)(a9,{change:ef,countAttribute:!K,children:O},O),a4(O,"Insight")]})})]}),T[48]=U,T[49]=G,T[50]=K,T[51]=ef,T[52]=O,T[53]=ed,T[54]=L,T[55]=eR,T[56]=ey,T[57]=V,T[58]=v):v=T[58],T[59]!==eh||T[60]!==U||T[61]!==ek||T[62]!==ej||T[63]!==V||T[64]!==D?(x=ek&&eh&&(0,z.jsxs)("div",{"data-cache-badge-group":!0,"data-cache-bypass-badge":"bypass"===eh||void 0,"data-cold-cache-badge":"cold"===eh||void 0,style:{display:"contents"},children:[(0,z.jsxs)("span",{"data-cache-label":!0,children:[(0,z.jsx)("span",{"aria-hidden":!0,"data-cache-dot":!0}),"bypass"===eh?"Cache disabled":"Cold cache"]}),ej&&(0,z.jsx)(a6,{label:"Collapse badge",icon:"collapse",disableTooltips:U,tooltipDirection:V,onClick:()=>{eg(!0),D.current?.focus()}})]}),T[59]=eh,T[60]=U,T[61]=ek,T[62]=ej,T[63]=V,T[64]=D,T[65]=x):x=T[65],T[66]!==ep||T[67]!==eb?(b=eb&&(0,z.jsx)(eG,{status:ep}),T[66]=ep,T[67]=eb,T[68]=b):b=T[68],T[69]!==B||T[70]!==U||T[71]!==ej||T[72]!==ey||T[73]!==N.disableDevIndicator||T[74]!==V||T[75]!==D?(y=ey&&ej&&(0,z.jsx)(a6,{label:B,icon:N.disableDevIndicator?"dismiss":"collapse",disableTooltips:U,tooltipDirection:V,onClick:()=>{N.disableDevIndicator?ea(!0):(X(!1),D.current?.focus())}}),T[69]=B,T[70]=U,T[71]=ej,T[72]=ey,T[73]=N.disableDevIndicator,T[74]=V,T[75]=D,T[76]=y):y=T[76],T[77]!==g||T[78]!==v||T[79]!==x||T[80]!==b||T[81]!==y?(w=(0,z.jsxs)("div",{ref:eN,children:[g,v,x,b,y]}),T[77]=g,T[78]=v,T[79]=x,T[80]=b,T[81]=y,T[82]=w):w=T[82],T[83]!==eS||T[84]!==ep||T[85]!==W||T[86]!==ez||T[87]!==eu||T[88]!==eD||T[89]!==eq||T[90]!==e$||T[91]!==f||T[92]!==w?(k=(0,z.jsx)("div",{"data-next-badge":!0,"data-draggable":eD,"data-error":eq,"data-insights-only":W,"data-error-expanded":ez,"data-collapsed":eS,"data-status":ep,"data-cache-badge":e$,"data-animate":eu,style:f,children:w}),T[83]=eS,T[84]=ep,T[85]=W,T[86]=ez,T[87]=eu,T[88]=eD,T[89]=eq,T[90]=e$,T[91]=f,T[92]=w,T[93]=k):k=T[93],T[94]!==eC||T[95]!==ew?(_=ew&&(0,z.jsx)("span",{"aria-hidden":!0,"data-collapsed-count":!0,children:eC}),T[94]=eC,T[95]=ew,T[96]=_):_=T[96],T[97]!==eA||T[98]!==d||T[99]!==k||T[100]!==_||T[101]!==l?(j=(0,z.jsxs)("div",{"data-next-badge-root":!0,"data-right-edge":l,style:eA,children:[u,d,k,_]}),T[97]=eA,T[98]=d,T[99]=k,T[100]=_,T[101]=l,T[102]=j):j=T[102],j}function a6(e){let t,r,n,a=(0,S.c)(11),{label:o,icon:i,onClick:s,disableTooltips:l,tooltipDirection:c}=e;return a[0]!==i?(t="dismiss"===i?(0,z.jsx)(eW,{"data-cross":!0,viewBox:"1.5 1.5 11 11"}):(0,z.jsx)(oe,{}),a[0]=i,a[1]=t):t=a[1],a[2]!==o||a[3]!==s||a[4]!==t?(r=(0,z.jsx)("button",{"data-issues-collapse":!0,"aria-label":o,onClick:s,children:t}),a[2]=o,a[3]=s,a[4]=t,a[5]=r):r=a[5],a[6]!==l||a[7]!==o||a[8]!==r||a[9]!==c?(n=(0,z.jsx)(z.Fragment,{children:(0,z.jsx)(a3,{asChild:!0,disabled:l,className:"devtools-indicator-tooltip",direction:c,title:o,children:r})}),a[6]=l,a[7]=o,a[8]=r,a[9]=c,a[10]=n):n=a[10],n}function a7(e){let t,r,n,a=(0,S.c)(5);a[0]!==e?(t={count:e,change:null},a[0]=e,a[1]=t):t=a[1];let[o,i]=(0,E.useState)(t);return o.count!==e&&i({count:e,change:{from:o.count}}),a[2]!==o.change?(r=()=>{if(null===o.change)return;let e=setTimeout(()=>{i(a8)});return()=>clearTimeout(e)},n=[o.change],a[2]=o.change,a[3]=r,a[4]=n):(r=a[3],n=a[4]),(0,E.useEffect)(r,n),o.change}function a8(e){return null===e.change?e:{...e,change:null}}function a9(e){let t,r,n,a,o=(0,S.c)(13),{children:i,change:s,countAttribute:l}=e;o[0]!==s||o[1]!==i?(t=()=>null!==s&&i>s.from?s.from:null,o[0]=s,o[1]=i,o[2]=t):t=o[2];let[c]=(0,E.useState)(t),u=null!==c;o[3]!==u||o[4]!==c?(r=u&&(0,z.jsx)("div",{"aria-hidden":!0,"data-issues-count-exit":!0,children:c}),o[3]=u,o[4]=c,o[5]=r):r=o[5];let d=!!l||void 0;return o[6]!==i||o[7]!==d?(n=(0,z.jsx)("div",{"data-issues-count":d,"data-issues-count-enter":!0,children:i}),o[6]=i,o[7]=d,o[8]=n):n=o[8],o[9]!==u||o[10]!==r||o[11]!==n?(a=(0,z.jsxs)("div",{"data-issues-count-animation":!0,"data-animate":u,children:[r,n]}),o[9]=u,o[10]=r,o[11]=n,o[12]=a):a=o[12],a}function oe(){let e,t=(0,S.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,z.jsx)("svg",{"data-collapse-chevron":!0,viewBox:"5 3 6 10",fill:"none","aria-hidden":"true",children:(0,z.jsx)("path",{d:"m10 4-4 4 4 4",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})}),t[0]=e):e=t[0],e}function ot(){let e,t,r,n,a=(0,S.c)(4);return a[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,z.jsxs)("g",{transform:"translate(12.2, 11.9)",children:[(0,z.jsx)("path",{className:"paused",d:"M13.3 15.2 L2.34 1 V12.6",fill:"none",stroke:"url(#next_logo_paint0_linear_1357_10853)",strokeWidth:"1.86",mask:"url(#next_logo_mask0)",strokeDasharray:"29.6",strokeDashoffset:"29.6"}),(0,z.jsx)("path",{className:"paused",d:"M11.825 1.5 V13.1",strokeWidth:"1.86",stroke:"url(#next_logo_paint1_linear_1357_10853)",strokeDasharray:"11.6",strokeDashoffset:"11.6"})]}),a[0]=e):e=a[0],a[1]===Symbol.for("react.memo_cache_sentinel")?(t=(0,z.jsxs)("linearGradient",{id:"next_logo_paint0_linear_1357_10853",x1:"9.95555",y1:"11.1226",x2:"15.4778",y2:"17.9671",gradientUnits:"userSpaceOnUse",children:[(0,z.jsx)("stop",{stopColor:"white"}),(0,z.jsx)("stop",{offset:"0.604072",stopColor:"white",stopOpacity:"0"}),(0,z.jsx)("stop",{offset:"1",stopColor:"white",stopOpacity:"0"})]}),a[1]=t):t=a[1],a[2]===Symbol.for("react.memo_cache_sentinel")?(r=(0,z.jsxs)("linearGradient",{id:"next_logo_paint1_linear_1357_10853",x1:"11.8222",y1:"1.40039",x2:"11.791",y2:"9.62542",gradientUnits:"userSpaceOnUse",children:[(0,z.jsx)("stop",{stopColor:"white"}),(0,z.jsx)("stop",{offset:"1",stopColor:"white",stopOpacity:"0"})]}),a[2]=r):r=a[2],a[3]===Symbol.for("react.memo_cache_sentinel")?(n=(0,z.jsxs)("svg",{width:"40",height:"40",viewBox:"0 0 40 40",fill:"none",children:[e,(0,z.jsxs)("defs",{children:[t,r,(0,z.jsxs)("mask",{id:"next_logo_mask0",children:[(0,z.jsx)("rect",{width:"100%",height:"100%",fill:"white"}),(0,z.jsx)("rect",{width:"5",height:"1.5",fill:"black"})]})]})]}),a[3]=n):n=a[3],n}let or=E.forwardRef(function(e,t){let r,n,a,o,i,s,l,c=(0,S.c)(15);return c[0]!==e?({onClick:a,children:r,className:n,...o}=e,c[0]=e,c[1]=r,c[2]=n,c[3]=a,c[4]=o):(r=c[1],n=c[2],a=c[3],o=c[4]),c[5]!==a?(i=e=>(e.target.closest("a")||e.preventDefault(),a?.()),c[5]=a,c[6]=i):i=c[6],c[7]!==n?(s=(0,a0.cx)("nextjs-toast",n),c[7]=n,c[8]=s):s=c[8],c[9]!==r||c[10]!==o||c[11]!==t||c[12]!==i||c[13]!==s?(l=(0,z.jsx)("div",{...o,ref:t,onClick:i,className:s,children:r}),c[9]=r,c[10]=o,c[11]=t,c[12]=i,c[13]=s,c[14]=l):l=c[14],l});var on=r("./src/next-devtools/dev-overlay/components/errors/dev-tools-indicator/utils.ts");let oa=(0,E.createContext)(null);function oo({children:e,disabled:t=!1}){let r=(0,E.useRef)(new Set),n=(0,E.useCallback)(e=>{r.current.add(e)},[]),a=(0,E.useCallback)(e=>{r.current.delete(e)},[]),o=(0,E.useMemo)(()=>({register:n,unregister:a,handles:r.current,disabled:t}),[n,a,t]);return(0,z.jsx)(oa.Provider,{value:o,children:e})}function oi(){return(0,E.useContext)(oa)}function os(e){let t,r,n,a,o,i,s,l,c,u=(0,S.c)(19);u[0]!==e?({children:t,ref:n,...r}=e,u[0]=e,u[1]=t,u[2]=r,u[3]=n):(t=u[1],r=u[2],n=u[3]);let d=(0,E.useRef)(null),f=oi();u[4]!==n?(a=e=>{d.current=e??null,"function"==typeof n?n(e):n&&"object"==typeof n&&(n.current=e)},u[4]=n,u[5]=a):a=u[5];let p=a;u[6]!==f?(o=()=>{if(!f||!d.current||f.disabled)return;let e=d.current;return f.register(e),()=>f.unregister(e)},i=[f],u[6]=f,u[7]=o,u[8]=i):(o=u[7],i=u[8]),(0,E.useEffect)(o,i);let h=f?.disabled?"default":"grab";return u[9]!==r.style?(s=r.style||{},u[9]=r.style,u[10]=s):s=u[10],u[11]!==h||u[12]!==s?(l={cursor:h,...s},u[11]=h,u[12]=s,u[13]=l):l=u[13],u[14]!==t||u[15]!==r||u[16]!==p||u[17]!==l?(c=(0,z.jsx)("div",{ref:p,...r,style:l,children:t}),u[14]=t,u[15]=r,u[16]=p,u[17]=l,u[18]=c):c=u[18],c}function ol(e){let t,r,n,a,o,i,s,l,c,u,d,f=(0,S.c)(18);f[0]!==e?({children:r,padding:i,position:n,setPosition:l,onDragStart:o,dragHandleSelector:a,disableDrag:c,avoidZone:t,...s}=e,f[0]=e,f[1]=t,f[2]=r,f[3]=n,f[4]=a,f[5]=o,f[6]=i,f[7]=s,f[8]=l,f[9]=c):(t=f[1],r=f[2],n=f[3],a=f[4],o=f[5],i=f[6],s=f[7],l=f[8],c=f[9]);let{ref:p,animate:h,...m}=function(e){let t=(0,E.useRef)(null),r=(0,E.useRef)({state:"idle"}),n=(0,E.useRef)(null),a=(0,E.useRef)({x:0,y:0}),o=(0,E.useRef)({x:0,y:0}),i=(0,E.useRef)(0),s=(0,E.useRef)([]),l=(0,E.useCallback)(()=>{if("drag"===r.current.state){let{pointerId:e}=r.current;t.current?.hasPointerCapture(e)&&t.current.releasePointerCapture(e)}r.current="drag"===r.current.state?{state:"drag-end"}:{state:"idle"},null!==n.current&&(n.current(),n.current=null),s.current=[],t.current?.classList.remove("dev-tools-grabbing"),t.current?.style.removeProperty("-webkit-user-select"),document.body.style.removeProperty("user-select"),document.body.style.removeProperty("-webkit-user-select")},[]);function c(e){t.current&&(o.current=e,t.current.style.translate=`${e.x}px ${e.y}px`)}function u(r){let n=t.current;null!==n&&(n.style.transition="translate 491.22ms var(--timing-bounce)",n.addEventListener("transitionend",function t(a){"translate"===a.propertyName&&(e.onAnimationEnd?.(r),o.current={x:0,y:0},n.style.transition="",n.removeEventListener("transitionend",t))}),c(r.translation))}function d(e){"drag-end"===r.current.state&&(e.preventDefault(),e.stopPropagation(),r.current={state:"idle"},t.current?.removeEventListener("click",d))}function f(n){if("press"===r.current.state){let o=n.clientX-a.current.x,i=n.clientY-a.current.y;Math.sqrt(o*o+i*i)>=e.threshold&&(r.current={state:"drag",pointerId:n.pointerId},t.current?.setPointerCapture(n.pointerId),t.current?.classList.add("dev-tools-grabbing"),t.current?.style.setProperty("-webkit-user-select","none"),document.body.style.userSelect="none",document.body.style.webkitUserSelect="none",e.onDragStart?.())}if("drag"!==r.current.state)return;let l={x:n.clientX,y:n.clientY},u=l.x-a.current.x,d=l.y-a.current.y;a.current=l,c({x:o.current.x+u,y:o.current.y+d});let f=Date.now();f-i.current>=10&&(s.current=[...s.current.slice(-5),{position:l,timestamp:f}]),i.current=f,e.onDrag?.(o.current)}function p(){let t=function(e){if(e.length<2)return{x:0,y:0};let t=e[0],r=e[e.length-1],n=r.timestamp-t.timestamp;return 0===n?{x:0,y:0}:{x:1e3*((r.position.x-t.position.x)/n),y:1e3*((r.position.y-t.position.y)/n)}}(s.current);l(),e.onDragEnd?.(o.current,t)}return(0,E.useLayoutEffect)(()=>{e.disabled&&l()},[l,e.disabled]),e.disabled?{ref:t,animate:u}:{ref:t,onPointerDown:function(o){0!==o.button||function(r){if(!r||!t.current)return!0;if(e.handles&&e.handles.size>0){let n=r;for(;n&&n!==t.current;){if(e.handles.has(n))return!0;n=n.parentElement}return!1}return!e.dragHandleSelector||null!==r.closest(e.dragHandleSelector)}(o.target)&&(a.current={x:o.clientX,y:o.clientY},r.current={state:"press"},window.addEventListener("pointermove",f),window.addEventListener("pointerup",p),window.addEventListener("pointercancel",p),null!==n.current&&(n.current(),n.current=null),n.current=()=>{window.removeEventListener("pointermove",f),window.removeEventListener("pointerup",p),window.removeEventListener("pointercancel",p)},t.current?.addEventListener("click",d))},animate:u}}({disabled:void 0!==c&&c,handles:oi()?.handles,threshold:5,onDragStart:o,onDragEnd:function(e,r){0===Math.sqrt(e.x*e.x+e.y*e.y)?p.current?.style.removeProperty("translate"):h(function(e){let r,a,o,s,l,c,u,{x:d,y:f}=e,h=(r=2*i,a=p.current?.offsetWidth||0,o=p.current?.offsetHeight||0,s=window.innerWidth-document.documentElement.clientWidth,c=(l=function(e){let n=e.includes("right"),i=e.includes("bottom"),l=n?window.innerWidth-s-r-a:0,c=i?window.innerHeight-r-o:0;if(t&&t.corner===e){let e=t.square+t.padding;i?c-=e:c+=e}return{x:l,y:c}})(n),{"top-left":(u=function(e){return{x:e.x-c.x,y:e.y-c.y}})(l("top-left")),"top-right":u(l("top-right")),"bottom-left":u(l("bottom-left")),"bottom-right":u(l("bottom-right"))}),m=Object.entries(h).map(e=>{let[t,r]=e;return{key:t,distance:Math.sqrt((d-r.x)**2+(f-r.y)**2)}}),g=Math.min(...m.map(oc)),v=m.find(e=>e.distance===g);return v?{translation:h[v.key],corner:v.key}:{corner:n,translation:h[n]}}({x:e.x+ou(r.x),y:e.y+ou(r.y)}))},onAnimationEnd:function(e){let{corner:t}=e;setTimeout(()=>{p.current?.style.removeProperty("translate"),l(t)})},dragHandleSelector:a});return f[10]!==s.style?(u={touchAction:"none",...s.style},f[10]=s.style,f[11]=u):u=f[11],f[12]!==r||f[13]!==m||f[14]!==s||f[15]!==p||f[16]!==u?(d=(0,z.jsx)("div",{...s,...m,ref:p,style:u,children:r}),f[12]=r,f[13]=m,f[14]=s,f[15]=p,f[16]=u,f[17]=d):d=f[17],d}function oc(e){return e.distance}function ou(e,t=.999){return e/1e3*t/(1-t)}let od=20;function of(){let e,t,r,n,a,o,i=(0,S.c)(20),{state:s,dispatch:l}=(0,R.OS)(),{panel:c,setPanel:u,setSelectedIndex:d}=e1(),f=op();i[0]!==s.devToolsPosition?(e=s.devToolsPosition.split("-",2),i[0]=s.devToolsPosition,i[1]=e):e=i[1];let[p,h]=e;i[2]!==h||i[3]!==p?(t={"--animate-out-duration-ms":`${on.ay}ms`,"--animate-out-timing-function":on.OB,boxShadow:"none",[p]:`${od}px`,[h]:`${od}px`},i[2]=h,i[3]=p,i[4]=t):t=i[4];let m=t,g=null!==c;return i[5]!==l||i[6]!==f?(r=e=>{l({type:ec.Gu,devToolsPosition:e}),ej({devToolsPosition:e}),f(e)},i[5]=l,i[6]=f,i[7]=r):r=i[7],i[8]!==c||i[9]!==u||i[10]!==d?(n=(0,z.jsx)(a5,{onTriggerClick:()=>{let e="panel-selector"===c?null:"panel-selector";if(u(e),!e)return void d(-1)}}),i[8]=c,i[9]=u,i[10]=d,i[11]=n):n=i[11],i[12]!==s.devToolsPosition||i[13]!==g||i[14]!==r||i[15]!==n?(a=(0,z.jsx)(ol,{disableDrag:g,dragHandleSelector:"[data-next-badge]",padding:od,position:s.devToolsPosition,setPosition:r,children:n}),i[12]=s.devToolsPosition,i[13]=g,i[14]=r,i[15]=n,i[16]=a):a=i[16],i[17]!==m||i[18]!==a?(o=(0,z.jsx)(or,{id:"devtools-indicator","data-nextjs-toast":!0,style:m,children:a}),i[17]=m,i[18]=a,i[19]=o):o=i[19],o}let op=()=>{let e,t=(0,S.c)(3),{state:r,dispatch:n}=(0,R.OS)();return t[0]!==n||t[1]!==r.devToolsPanelPosition?(e=e=>{n({type:ec.Zl,devToolsPanelPosition:e,key:ec.TA});let t=Object.keys(r.devToolsPanelPosition).filter(oh),a={[ec.TA]:e};t.forEach(t=>{n({type:ec.Zl,devToolsPanelPosition:e,key:t}),a[t]=e}),ej({devToolsPanelPosition:a})},t[0]=n,t[1]=r.devToolsPanelPosition,t[2]=e):e=t[2],e};function oh(e){return e.startsWith(ec.Ou)}let om=(0,E.createContext)({});function og(e){let t,r,n,a,o,i,s,l,c,u,d,f,p,h=(0,S.c)(38);h[0]!==e?({index:r,label:n,value:i,onClick:a,href:t,...o}=e,h[0]=e,h[1]=t,h[2]=r,h[3]=n,h[4]=a,h[5]=o,h[6]=i):(t=h[1],r=h[2],n=h[3],a=h[4],o=h[5],i=h[6]);let m="function"==typeof a||"string"==typeof t,{closeMenu:g,selectedIndex:v,setSelectedIndex:x}=(0,E.useContext)(om),b=v===r;h[7]!==g||h[8]!==t||h[9]!==m||h[10]!==a?(s=function(){m&&(a?.(),g?.(),t&&window.open(t,"_blank","noopener, noreferrer"))},h[7]=g,h[8]=t,h[9]=m,h[10]=a,h[11]=s):s=h[11];let y=s;h[12]!==r||h[13]!==m||h[14]!==v||h[15]!==x?(l=()=>{m&&void 0!==r&&v!==r&&x(r)},h[12]=r,h[13]=m,h[14]=v,h[15]=x,h[16]=l):l=h[16],h[17]!==x?(c=()=>x(-1),h[17]=x,h[18]=c):c=h[18],h[19]!==y?(u=e=>{("Enter"===e.key||" "===e.key)&&y()},h[19]=y,h[20]=u):u=h[20];let w=m?"menuitem":void 0,k=b?0:-1;return h[21]!==n?(d=(0,z.jsx)("span",{className:"dev-tools-indicator-label",children:n}),h[21]=n,h[22]=d):d=h[22],h[23]!==i?(f=(0,z.jsx)("span",{className:"dev-tools-indicator-value",children:i}),h[23]=i,h[24]=f):f=h[24],h[25]!==y||h[26]!==r||h[27]!==m||h[28]!==o||h[29]!==b||h[30]!==l||h[31]!==c||h[32]!==u||h[33]!==w||h[34]!==k||h[35]!==d||h[36]!==f?(p=(0,z.jsxs)("div",{className:"dev-tools-indicator-item","data-index":r,"data-selected":b,"data-interactive":m,onClick:y,onMouseMove:l,onMouseLeave:c,onKeyDown:u,role:w,tabIndex:k,...o,children:[d,f]}),h[25]=y,h[26]=r,h[27]=m,h[28]=o,h[29]=b,h[30]=l,h[31]=c,h[32]=u,h[33]=w,h[34]=k,h[35]=d,h[36]=f,h[37]=p):p=h[37],p}let ov=e=>{let t,r,n,a,o,i,s,l,c,u,d,f,p,h,m,g,v,x,b,y,w,k,_,j,C=(0,S.c)(63),{closeOnClickOutside:T,items:N}=e,I=void 0===T||T,{state:P}=(0,R.OS)(),{setPanel:L,triggerRef:O,setSelectedIndex:M,selectedIndex:A}=e1(),{mounted:D}=lU();C[0]!==P.devToolsPosition?(t=P.devToolsPosition.split("-",2),C[0]=P.devToolsPosition,C[1]=t):t=C[1];let[q,$]=t,F=(0,E.useRef)(null);C[2]!==I||C[3]!==L||C[4]!==M?(r=e=>{switch(e){case"escape":L(null),M(-1);return;case"outside":if(!I)return;L(null),M(-1);return;default:return null}},C[2]=I,C[3]=L,C[4]=M,C[5]=r):r=C[5],(0,on.xj)(F,O,I&&D,r),C[6]!==A||C[7]!==M?(n=()=>{ow({index:-1===A?"first":A,menuRef:F,setSelectedIndex:M})},C[6]=A,C[7]=M,C[8]=n):n=C[8];let U=(0,E.useEffectEvent)(n);C[9]!==U?(a=()=>{F.current?.focus(),U()},C[9]=U,C[10]=a):a=C[10],C[11]===Symbol.for("react.memo_cache_sentinel")?(o=[],C[11]=o):o=C[11],(0,E.useLayoutEffect)(a,o),C[12]!==P?(i=e3(P),C[12]=P,C[13]=i):i=C[13];let Z=i,[V,B]=P.devToolsPosition.split("-",2),H=q===V&&$===B?Z:od,W=`${H}px`,K="top"===q?"bottom":"top",G="left"===$?"right":"left";C[14]!==$||C[15]!==G||C[16]!==W||C[17]!==K||C[18]!==q?(s={[q]:W,[$]:`${od}px`,[K]:"auto",[G]:"auto"},C[14]=$,C[15]=G,C[16]=W,C[17]=K,C[18]=q,C[19]=s):s=C[19];let Y=s;if(C[20]!==N||C[21]!==Y||C[22]!==A||C[23]!==M){let e,t=N.filter(ok),r=t.filter(o_),n=t.filter(oj);p=F,h=function(e){e.preventDefault();let r=t.filter(oS).length;switch(e.key){case"ArrowDown":ow({index:A>=r-1?0:A+1,menuRef:F,setSelectedIndex:M});break;case"ArrowUp":ow({index:A<=0?r-1:A-1,menuRef:F,setSelectedIndex:M});break;case"Home":ow({index:"first",menuRef:F,setSelectedIndex:M});break;case"End":ow({index:"last",menuRef:F,setSelectedIndex:M});break;case"n":e.ctrlKey&&ow({index:A>=r-1?0:A+1,menuRef:F,setSelectedIndex:M});break;case"p":e.ctrlKey&&ow({index:A<=0?r-1:A-1,menuRef:F,setSelectedIndex:M})}},m="nextjs-dev-tools-menu",g="menu",v="ltr",x="vertical",b="Next.js Dev Tools Items",y=-1,C[38]!==Y?(w={outline:0,WebkitFontSmoothing:"antialiased",display:"flex",flexDirection:"column",alignItems:"flex-start",background:"var(--color-background-100)",backgroundClip:"padding-box",boxShadow:"var(--shadow-menu)",borderRadius:"var(--rounded-xl)",position:"fixed",fontFamily:"var(--font-stack-sans)",zIndex:"var(--top-z-index)",overflow:"hidden",opacity:1,minWidth:"248px",transition:"opacity var(--animate-out-duration-ms) var(--animate-out-timing-function)",border:"1px solid var(--color-gray-alpha-400)",...Y},C[38]=Y,C[39]=w):w=C[39],l=om,C[40]!==A||C[41]!==M?(d={selectedIndex:A,setSelectedIndex:M},C[40]=A,C[41]=M,C[42]=d):d=C[42],C[43]===Symbol.for("react.memo_cache_sentinel")?(e={padding:"6px",width:"100%"},C[43]=e):e=C[43],f=(0,z.jsx)("div",{style:e,children:r.map((e,t)=>(0,z.jsx)(og,{title:e.title,label:e.label,value:e.value,onClick:e.onClick,index:e.onClick?ox(r,t):void 0,...e.attributes},e.label))}),c="dev-tools-indicator-footer",u=n.map((e,t)=>(0,z.jsx)(og,{title:e.title,label:e.label,value:e.value,onClick:e.onClick,...e.attributes,index:e.onClick?ox(n,t)+r.filter(e=>e.onClick).length:void 0},e.label)),C[20]=N,C[21]=Y,C[22]=A,C[23]=M,C[24]=l,C[25]=c,C[26]=u,C[27]=d,C[28]=f,C[29]=p,C[30]=h,C[31]=m,C[32]=g,C[33]=v,C[34]=x,C[35]=b,C[36]=y,C[37]=w}else l=C[24],c=C[25],u=C[26],d=C[27],f=C[28],p=C[29],h=C[30],m=C[31],g=C[32],v=C[33],x=C[34],b=C[35],y=C[36],w=C[37];return C[44]!==c||C[45]!==u?(k=(0,z.jsx)("div",{className:c,children:u}),C[44]=c,C[45]=u,C[46]=k):k=C[46],C[47]!==l||C[48]!==d||C[49]!==f||C[50]!==k?(_=(0,z.jsxs)(l,{value:d,children:[f,k]}),C[47]=l,C[48]=d,C[49]=f,C[50]=k,C[51]=_):_=C[51],C[52]!==p||C[53]!==h||C[54]!==m||C[55]!==g||C[56]!==v||C[57]!==x||C[58]!==b||C[59]!==y||C[60]!==w||C[61]!==_?(j=(0,z.jsx)("div",{ref:p,onKeyDown:h,id:m,role:g,dir:v,"aria-orientation":x,"aria-label":b,tabIndex:y,style:w,children:_}),C[52]=p,C[53]=h,C[54]=m,C[55]=g,C[56]=v,C[57]=x,C[58]=b,C[59]=y,C[60]=w,C[61]=_,C[62]=j):j=C[62],j};function ox(e,t){let r=0;for(let n=0;n<=t&&n<e.length;n++)if(e[n].onClick){if(n===t)return r;r++}return r}function ob(e){let t,r,n=(0,S.c)(5),{children:a,variant:o}=e,i=void 0===o?"issue":o,s=a>0;return n[0]===Symbol.for("react.memo_cache_sentinel")?(t=(0,z.jsx)("span",{className:"dev-tools-indicator-issue-count-indicator"}),n[0]=t):t=n[0],n[1]!==a||n[2]!==s||n[3]!==i?(r=(0,z.jsxs)("span",{className:"dev-tools-indicator-issue-count","data-has-issues":s,"data-variant":i,children:[t,a]}),n[1]=a,n[2]=s,n[3]=i,n[4]=r):r=n[4],r}function oy(){let e,t=(0,S.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,z.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",children:(0,z.jsx)("path",{fill:"#666",fillRule:"evenodd",clipRule:"evenodd",d:"M5.50011 1.93945L6.03044 2.46978L10.8537 7.293C11.2442 7.68353 11.2442 8.31669 10.8537 8.70722L6.03044 13.5304L5.50011 14.0608L4.43945 13.0001L4.96978 12.4698L9.43945 8.00011L4.96978 3.53044L4.43945 3.00011L5.50011 1.93945Z"})}),t[0]=e):e=t[0],e}function ow({index:e,menuRef:t,setSelectedIndex:r}){if("first"===e)return void setTimeout(()=>{let e=t.current?.querySelectorAll('[role="menuitem"]');e&&ow({index:Number(e[0].getAttribute("data-index")),menuRef:t,setSelectedIndex:r})});if("last"===e)return void setTimeout(()=>{let e=t.current?.querySelectorAll('[role="menuitem"]');e&&ow({index:e.length-1,menuRef:t,setSelectedIndex:r})});let n=t.current?.querySelector(`[data-index="${e}"]`);n&&(r(e),n?.focus())}function ok(e){return!!e}function o_(e){return!e.footer}function oj(e){return e.footer}function oS(e){return e.onClick}let oC=(0,E.createContext)(null),oE=e=>{let t=.95*window.innerWidth,r=.95*window.innerHeight;return{width:Math.min(t,Math.max(e.minWidth,e.width)),height:Math.min(r,Math.max(e.minHeight,e.height))}},oT=e=>{let t,r,n,a,o,i,s,l,c=(0,S.c)(34),{value:u,children:d}=e,f=u.minWidth??100,p=u.minHeight??80,h=u.maxWidth,m=u.maxHeight,[g,v]=(0,E.useState)(null),x=u.storageKey??ec.BI,{resizeRef:b}=u;c[0]!==g||c[1]!==p||c[2]!==f||c[3]!==b||c[4]!==x||c[5]!==u.devToolsPanelSize?(t=()=>{if(!b.current||null!==g)return;let e=u.devToolsPanelSize[x];if(!e)return;let{height:t,width:r}=oE({...e,minWidth:f??100,minHeight:p??80});return b.current.style.width=`${r}px`,b.current.style.height=`${t}px`,!0},c[0]=g,c[1]=p,c[2]=f,c[3]=b,c[4]=x,c[5]=u.devToolsPanelSize,c[6]=t):t=c[6];let y=t;c[7]!==y||c[8]!==p||c[9]!==f||c[10]!==b||c[11]!==u.initialSize?(r=()=>{if(!y()&&b.current&&u.initialSize?.height&&u.initialSize.width){let{height:e,width:t}=oE({height:u.initialSize.height,width:u.initialSize.width,minWidth:f??100,minHeight:p??80});b.current.style.width=`${t}px`,b.current.style.height=`${e}px`}},c[7]=y,c[8]=p,c[9]=f,c[10]=b,c[11]=u.initialSize,c[12]=r):r=c[12];let w=(0,E.useEffectEvent)(r);c[13]!==w?(n=()=>{w()},c[13]=w,c[14]=n):n=c[14],c[15]===Symbol.for("react.memo_cache_sentinel")?(a=[],c[15]=a):a=c[15],(0,E.useLayoutEffect)(n,a),c[16]!==y?(o=()=>(window.addEventListener("resize",y),()=>window.removeEventListener("resize",y)),c[16]=y,c[17]=o):o=c[17];let k=u.initialSize?.height,_=u.initialSize?.width;return c[18]!==y||c[19]!==k||c[20]!==_||c[21]!==u.resizeRef?(i=[y,k,_,u.resizeRef],c[18]=y,c[19]=k,c[20]=_,c[21]=u.resizeRef,c[22]=i):i=c[22],(0,E.useLayoutEffect)(o,i),c[23]!==g||c[24]!==m||c[25]!==h||c[26]!==p||c[27]!==f||c[28]!==x||c[29]!==u.resizeRef?(s={resizeRef:u.resizeRef,minWidth:f,minHeight:p,maxWidth:h,maxHeight:m,draggingDirection:g,setDraggingDirection:v,storageKey:x},c[23]=g,c[24]=m,c[25]=h,c[26]=p,c[27]=f,c[28]=x,c[29]=u.resizeRef,c[30]=s):s=c[30],c[31]!==d||c[32]!==s?(l=(0,z.jsx)(oC.Provider,{value:s,children:d}),c[31]=d,c[32]=s,c[33]=l):l=c[33],l};var oN=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/components/devtools-panel/resize/resize-handle.css"),oI={};oI.styleTagTransform=y(),oI.setAttributes=g(),oI.insert=h(),oI.domAPI=f(),oI.insertStyleElement=x(),u()(oN.A,oI),oN.A&&oN.A.locals&&oN.A.locals;let oz=e=>{let t,r,n,a,o,i,s,l,c=(0,S.c)(31),{direction:u,position:d}=e,{resizeRef:f,minWidth:p,minHeight:h,maxWidth:m,maxHeight:g,storageKey:v,draggingDirection:x,setDraggingDirection:b}=(()=>{let e=(0,E.useContext)(oC);if(!e)throw Error("useResize must be used within a Resize provider");return e})();c[0]===Symbol.for("react.memo_cache_sentinel")?(t={top:0,right:0,bottom:0,left:0},c[0]=t):t=c[0];let[y,w]=(0,E.useState)(t);c[1]!==f?(r=()=>{if(!f.current)return;let e=f.current,t=window.getComputedStyle(e);w({top:parseFloat(t.borderTopWidth)||0,right:parseFloat(t.borderRightWidth)||0,bottom:parseFloat(t.borderBottomWidth)||0,left:parseFloat(t.borderLeftWidth)||0})},n=[f],c[1]=f,c[2]=r,c[3]=n):(r=c[2],n=c[3]),(0,E.useLayoutEffect)(r,n),c[4]!==u||c[5]!==g||c[6]!==m||c[7]!==h||c[8]!==p||c[9]!==f||c[10]!==b||c[11]!==v?(a=e=>{if(e.preventDefault(),!f.current)return;b(u);let t=f.current,r=t.getBoundingClientRect(),n=e.clientX,a=e.clientY,o=e=>{let{newWidth:o,newHeight:i}=oP(u,e.clientX-n,e.clientY-a,r,p,h,m,g);void 0!==o&&(t.style.width=`${o}px`),void 0!==i&&(t.style.height=`${i}px`)},i=()=>{if(b(null),document.removeEventListener("mousemove",o),document.removeEventListener("mouseup",i),!f.current)return;let{width:e,height:t}=f.current.getBoundingClientRect();ej({devToolsPanelSize:{[v]:{width:e,height:t}}})};document.addEventListener("mousemove",o),document.addEventListener("mouseup",i)},c[4]=u,c[5]=g,c[6]=m,c[7]=h,c[8]=p,c[9]=f,c[10]=b,c[11]=v,c[12]=a):a=c[12];let k=a;if(!(!d.split("-").includes(u)&&(!u.includes("-")||u===function(e){switch(e){case"top-left":return"bottom-right";case"top-right":return"bottom-left";case"bottom-left":return"top-right";case"bottom-right":return"top-left";default:return null}}(d))))return null;let _=y.left+y.right,j=y.top+y.bottom;c[13]!==u?(o=u.includes("-"),c[13]=u,c[14]=o):o=c[14];let C=o,T=`resize-container ${u} ${x&&x!==u?"no-hover":""}`;return c[15]!==k||c[16]!==T?(i=(0,z.jsx)("div",{className:T,onMouseDown:k}),c[15]=k,c[16]=T,c[17]=i):i=c[17],c[18]!==y.bottom||c[19]!==y.left||c[20]!==y.right||c[21]!==y.top||c[22]!==u||c[23]!==x||c[24]!==C||c[25]!==_||c[26]!==j?(s=!C&&(0,z.jsx)("div",{className:`resize-line ${u} ${x===u?"dragging":""}`,style:{"--border-horizontal":`${_}px`,"--border-vertical":`${j}px`,"--border-top":`${y.top}px`,"--border-right":`${y.right}px`,"--border-bottom":`${y.bottom}px`,"--border-left":`${y.left}px`}}),c[18]=y.bottom,c[19]=y.left,c[20]=y.right,c[21]=y.top,c[22]=u,c[23]=x,c[24]=C,c[25]=_,c[26]=j,c[27]=s):s=c[27],c[28]!==i||c[29]!==s?(l=(0,z.jsxs)(z.Fragment,{children:[i,s]}),c[28]=i,c[29]=s,c[30]=l):l=c[30],l},oP=(e,t,r,n,a,o,i,s)=>{let l=i??.95*window.innerWidth,c=s??.95*window.innerHeight;switch(e){case"right":return{newWidth:Math.min(l,Math.max(a,n.width+t)),newHeight:n.height};case"left":return{newWidth:Math.min(l,Math.max(a,n.width-t)),newHeight:n.height};case"bottom":return{newWidth:n.width,newHeight:Math.min(c,Math.max(o,n.height+r))};case"top":return{newWidth:n.width,newHeight:Math.min(c,Math.max(o,n.height-r))};case"top-left":return{newWidth:Math.min(l,Math.max(a,n.width-t)),newHeight:Math.min(c,Math.max(o,n.height-r))};case"top-right":return{newWidth:Math.min(l,Math.max(a,n.width+t)),newHeight:Math.min(c,Math.max(o,n.height-r))};case"bottom-left":return{newWidth:Math.min(l,Math.max(a,n.width-t)),newHeight:Math.min(c,Math.max(o,n.height+r))};case"bottom-right":return{newWidth:Math.min(l,Math.max(a,n.width+t)),newHeight:Math.min(c,Math.max(o,n.height+r))};default:return null}};var oR=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/panel/dynamic-panel.css"),oL={};function oO(e,t="width"){if("number"==typeof e)return e;let r=document.createElement("div");r.style.position="absolute",r.style.visibility="hidden","width"===t?r.style.width=e:r.style.height=e,document.body.appendChild(r);let n="width"===t?r.offsetWidth:r.offsetHeight;return document.body.removeChild(r),n}function oM(e){let t,r,n,a,o,i,s,l,c,u,d,f,p,h,m,g,v,x,b,y,w,k,_,j,C=(0,S.c)(93),{header:T,children:N,draggable:I,sizeConfig:P,closeOnClickOutside:L,sharePanelSizeGlobally:O,sharePanelPositionGlobally:M,containerProps:A,onClose:D,keepBehindErrorOverlay:q}=e,$=void 0!==I&&I;C[0]!==P?(t=void 0===P?{kind:"resizable",minWidth:400,minHeight:350,maxWidth:1e3,maxHeight:1e3,initialSize:{height:400,width:500}}:P,C[0]=P,C[1]=t):t=C[1];let F=t,U=void 0!==L&&L,{setPanel:Z}=e1(),{name:V,mounted:B}=lU(),H=void 0===O||O?ec.BI:`${ec.ef}_${V}`,W=void 0===M||M?ec.TA:`${ec.Ou}_${V}`,{dispatch:K,state:G}=(0,R.OS)(),Y=G.devToolsPanelPosition[W]??G.devToolsPosition;C[2]!==Y?(r=Y.split("-",2),C[2]=Y,C[3]=r):r=C[3];let[X,Q]=r,J=(0,E.useRef)(null),{triggerRef:ee}=e1();C[4]!==U||C[5]!==D||C[6]!==Z?(n=e=>{if(D)return void D(e);switch(e){case"escape":return void Z("panel-selector");case"outside":U&&Z("panel-selector");return;default:return null}},C[4]=U,C[5]=D,C[6]=Z,C[7]=n):n=C[7],(0,on.xj)(J,ee,B,n),C[8]!==B?(a=()=>{B&&J.current?.focus()},o=[B],C[8]=B,C[9]=a,C[10]=o):(a=C[9],o=C[10]),(0,E.useEffect)(a,o),C[11]!==G?(i=e3(G),C[11]=G,C[12]=i):i=C[12];let et=i,[er,en]=G.devToolsPosition.split("-",2),ea=X===er&&Q===en?et:od,eo=`${ea}px`,ei="top"===X?"bottom":"top",es="left"===Q?"right":"left";C[13]!==Q||C[14]!==X||C[15]!==eo||C[16]!==ei||C[17]!==es?(s={[X]:eo,[Q]:`${od}px`,[ei]:"auto",[es]:"auto"},C[13]=Q,C[14]=X,C[15]=eo,C[16]=ei,C[17]=es,C[18]=s):s=C[18];let el=s,eu="resizable"===F.kind,ed=void 0!==q&&q&&G.isErrorOverlayOpen,ef=function(e,t,r,n){let a,o,i,s=(0,S.c)(11);s[0]!==n||s[1]!==r||s[2]!==t||s[3]!==e?(a=()=>({minWidth:e?oO(e,"width"):void 0,minHeight:t?oO(t,"height"):void 0,maxWidth:r?oO(r,"width"):void 0,maxHeight:n?oO(n,"height"):void 0}),s[0]=n,s[1]=r,s[2]=t,s[3]=e,s[4]=a):a=s[4];let[l,c]=(0,E.useState)(a);return s[5]!==n||s[6]!==r||s[7]!==t||s[8]!==e?(o=()=>{let a=()=>{c({minWidth:e?oO(e,"width"):void 0,minHeight:t?oO(t,"height"):void 0,maxWidth:r?oO(r,"width"):void 0,maxHeight:n?oO(n,"height"):void 0})};return window.addEventListener("resize",a),()=>window.removeEventListener("resize",a)},i=[e,t,r,n],s[5]=n,s[6]=r,s[7]=t,s[8]=e,s[9]=o,s[10]=i):(o=s[9],i=s[10]),(0,E.useEffect)(o,i),l}(eu?F.minWidth:void 0,eu?F.minHeight:void 0,eu?F.maxWidth:void 0,eu?F.maxHeight:void 0),ep=ef.minWidth,eh=ef.minHeight,em=ef.maxWidth,eg=ef.maxHeight,ev=V?`${ec.ef}_${V}`:ec.BI,ex=G.devToolsPanelSize[ev];C[19]!==F.height||C[20]!==F.initialSize||C[21]!==F.kind||C[22]!==F.width?(l="resizable"===F.kind?F.initialSize:"fixed"===F.kind?{height:F.height,width:F.width}:void 0,C[19]=F.height,C[20]=F.initialSize,C[21]=F.kind,C[22]=F.width,C[23]=l):l=C[23],C[24]!==eg||C[25]!==em||C[26]!==eh||C[27]!==ep||C[28]!==H||C[29]!==G.devToolsPanelSize||C[30]!==G.devToolsPosition||C[31]!==l?(c={resizeRef:J,initialSize:l,minWidth:ep,minHeight:eh,maxWidth:em,maxHeight:eg,devToolsPosition:G.devToolsPosition,devToolsPanelSize:G.devToolsPanelSize,storageKey:H},C[24]=eg,C[25]=em,C[26]=eh,C[27]=ep,C[28]=H,C[29]=G.devToolsPanelSize,C[30]=G.devToolsPosition,C[31]=l,C[32]=c):c=C[32];let eb=ed||void 0,ey=ed?0x7ffffffd:void 0;C[33]!==eu||C[34]!==eg||C[35]!==em||C[36]!==eh||C[37]!==ep||C[38]!==ex||C[39]!==F.height||C[40]!==F.kind||C[41]!==F.width?(u=eu?{"--panel-min-width":ep?`${ep}px`:void 0,"--panel-min-height":eh?`${eh}px`:void 0,"--panel-max-width":em?`${em}px`:void 0,"--panel-max-height":eg?`${eg}px`:void 0}:"auto"===F.kind?{"--panel-height":"auto","--panel-width":`${ex?ex.width:F.width}px`}:{"--panel-height":`${ex?ex.height:F.height}px`,"--panel-width":`${ex?ex.width:F.width}px`},C[33]=eu,C[34]=eg,C[35]=em,C[36]=eh,C[37]=ep,C[38]=ex,C[39]=F.height,C[40]=F.kind,C[41]=F.width,C[42]=u):u=C[42],C[43]!==el.bottom||C[44]!==el.left||C[45]!==el.right||C[46]!==el.top||C[47]!==ey||C[48]!==u?(d={zIndex:ey,"--panel-top":el.top,"--panel-bottom":el.bottom,"--panel-left":el.left,"--panel-right":el.right,...u},C[43]=el.bottom,C[44]=el.left,C[45]=el.right,C[46]=el.top,C[47]=ey,C[48]=u,C[49]=d):d=C[49];let ew=d,ek=!$,e_=25/G.scale;C[50]!==G.devToolsPosition||C[51]!==e_?(f={corner:G.devToolsPosition,square:e_,padding:od},C[50]=G.devToolsPosition,C[51]=e_,C[52]=f):f=C[52],C[53]!==K||C[54]!==W||C[55]!==F.kind?(p=e=>{K({type:ec.Zl,devToolsPanelPosition:e,key:W}),"resizable"===F.kind&&ej({devToolsPanelPosition:{[W]:e}})},C[53]=K,C[54]=W,C[55]=F.kind,C[56]=p):p=C[56],C[57]===Symbol.for("react.memo_cache_sentinel")?(h={overflow:"auto",width:"100%",height:"100%"},C[57]=h):h=C[57];let eS=!$,eC=`panel-content-container ${A?.className||""}`,eE=A?.style;return C[58]!==eE?(m={...eE},C[58]=eE,C[59]=m):m=C[59],C[60]!==T?(g=(0,z.jsx)(os,{children:T}),C[60]=T,C[61]=g):g=C[61],C[62]!==N?(v=(0,z.jsx)("div",{"data-nextjs-scrollable-content":!0,className:"draggable-content",children:N}),C[62]=N,C[63]=v):v=C[63],C[64]!==A||C[65]!==eC||C[66]!==m||C[67]!==g||C[68]!==v?(x=(0,z.jsxs)("div",{...A,className:eC,style:m,children:[g,v]}),C[64]=A,C[65]=eC,C[66]=m,C[67]=g,C[68]=v,C[69]=x):x=C[69],C[70]!==Y||C[71]!==eu||C[72]!==F.sides?(b=eu&&(0,z.jsxs)(z.Fragment,{children:[(!F.sides||F.sides.includes("vertical"))&&(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(oz,{position:Y,direction:"top"}),(0,z.jsx)(oz,{position:Y,direction:"bottom"})]}),(!F.sides||F.sides.includes("horizontal"))&&(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(oz,{position:Y,direction:"right"}),(0,z.jsx)(oz,{position:Y,direction:"left"})]}),(!F.sides||F.sides.includes("diagonal"))&&(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(oz,{position:Y,direction:"top-left"}),(0,z.jsx)(oz,{position:Y,direction:"top-right"}),(0,z.jsx)(oz,{position:Y,direction:"bottom-left"}),(0,z.jsx)(oz,{position:Y,direction:"bottom-right"})]})]}),C[70]=Y,C[71]=eu,C[72]=F.sides,C[73]=b):b=C[73],C[74]!==x||C[75]!==b?(y=(0,z.jsxs)(z.Fragment,{children:[x,b]}),C[74]=x,C[75]=b,C[76]=y):y=C[76],C[77]!==Y||C[78]!==f||C[79]!==p||C[80]!==eS||C[81]!==y?(w=(0,z.jsx)(ol,{dragHandleSelector:".resize-container",avoidZone:f,padding:od,position:Y,setPosition:p,style:h,disableDrag:eS,children:y}),C[77]=Y,C[78]=f,C[79]=p,C[80]=eS,C[81]=y,C[82]=w):w=C[82],C[83]!==ek||C[84]!==w?(k=(0,z.jsx)(oo,{disabled:ek,children:w}),C[83]=ek,C[84]=w,C[85]=k):k=C[85],C[86]!==eb||C[87]!==ew||C[88]!==k?(_=(0,z.jsx)("div",{tabIndex:-1,ref:J,className:"dynamic-panel-container",inert:eb,style:ew,children:k}),C[86]=eb,C[87]=ew,C[88]=k,C[89]=_):_=C[89],C[90]!==c||C[91]!==_?(j=(0,z.jsx)(oT,{value:c,children:_}),C[90]=c,C[91]=_,C[92]=j):j=C[92],j}function oA(e){let t,r,n,a,o,i,s=(0,S.c)(10);s[0]!==e?({routerType:r,...t}=e,s[0]=e,s[1]=t,s[2]=r):(t=s[1],r=s[2]),s[3]===Symbol.for("react.memo_cache_sentinel")?(n=(0,z.jsxs)("p",{className:"dev-tools-info-paragraph",children:["The path"," ",(0,z.jsx)("code",{className:"dev-tools-info-code",children:window.location.pathname})," ",'is marked as "static" since it will be prerendered during the build time.']}),s[3]=n):n=s[3];let l="pages"===r?"https://nextjs.org/docs/pages/building-your-application/data-fetching/incremental-static-regeneration":"https://nextjs.org/docs/app/building-your-application/data-fetching/incremental-static-regeneration";return s[4]!==l?(a=(0,z.jsxs)("p",{className:"dev-tools-info-paragraph",children:["With Static Rendering, routes are rendered at build time, or in the background after"," ",(0,z.jsx)("a",{className:"dev-tools-info-link",href:l,target:"_blank",rel:"noopener noreferrer",children:"data revalidation"}),"."]}),s[4]=l,s[5]=a):a=s[5],s[6]===Symbol.for("react.memo_cache_sentinel")?(o=(0,z.jsx)("p",{className:"dev-tools-info-paragraph",children:"Static rendering is useful when a route has data that is not personalized to the user and can be known at build time, such as a static blog post or a product page."}),s[6]=o):o=s[6],s[7]!==t||s[8]!==a?(i=(0,z.jsxs)("article",{className:"dev-tools-info-article",...t,children:[n,a,o]}),s[7]=t,s[8]=a,s[9]=i):i=s[9],i}function oD(e){let t,r,n,a,o,i,s,l=(0,S.c)(11);return l[0]!==e?({routerType:r,...t}=e,l[0]=e,l[1]=t,l[2]=r):(t=l[1],r=l[2]),l[3]===Symbol.for("react.memo_cache_sentinel")?(n=(0,z.jsx)("code",{className:"dev-tools-info-code",children:window.location.pathname}),l[3]=n):n=l[3],l[4]===Symbol.for("react.memo_cache_sentinel")?(a=(0,z.jsxs)("p",{className:"dev-tools-info-paragraph",children:["The path"," ",n," ",'is marked as "dynamic" since it will be rendered for each user at'," ",(0,z.jsx)("strong",{children:"request time"}),"."]}),o=(0,z.jsx)("p",{className:"dev-tools-info-paragraph",children:"Dynamic rendering is useful when a route has data that is personalized to the user or has information that can only be known at request time, such as cookies or the URL's search params."}),l[4]=a,l[5]=o):(a=l[4],o=l[5]),l[6]!==r?(i="pages"===r?(0,z.jsxs)("p",{className:"dev-tools-info-pagraph",children:["Exporting the"," ",(0,z.jsx)("a",{className:"dev-tools-info-link",href:"https://nextjs.org/docs/pages/building-your-application/data-fetching/get-server-side-props",target:"_blank",rel:"noopener noreferrer",children:"getServerSideProps"})," ","function will opt the route into dynamic rendering. This function will be called by the server on every request."]}):(0,z.jsxs)("p",{className:"dev-tools-info-paragraph",children:["During rendering, if a"," ",(0,z.jsx)("a",{className:"dev-tools-info-link",href:"https://nextjs.org/docs/app/building-your-application/rendering/server-components#dynamic-apis",target:"_blank",rel:"noopener noreferrer",children:"Dynamic API"})," ","or a"," ",(0,z.jsx)("a",{className:"dev-tools-info-link",href:"https://nextjs.org/docs/app/api-reference/functions/fetch",target:"_blank",rel:"noopener noreferrer",children:"fetch"})," ","option of"," ",(0,z.jsx)("code",{className:"dev-tools-info-code",children:"{ cache: 'no-store' }"})," ","is discovered, Next.js will switch to dynamically rendering the whole route."]}),l[6]=r,l[7]=i):i=l[7],l[8]!==t||l[9]!==i?(s=(0,z.jsxs)("article",{className:"dev-tools-info-article",...t,children:[a,o,i]}),l[8]=t,l[9]=i,l[10]=s):s=l[10],s}oL.styleTagTransform=y(),oL.setAttributes=g(),oL.insert=h(),oL.domAPI=f(),oL.insertStyleElement=x(),u()(oR.A,oL),oR.A&&oR.A.locals&&oR.A.locals;let oq={pages:{static:"https://nextjs.org/docs/pages/building-your-application/rendering/static-site-generation",dynamic:"https://nextjs.org/docs/pages/building-your-application/rendering/server-side-rendering"},app:{static:"https://nextjs.org/docs/app/building-your-application/rendering/server-components#static-rendering-default",dynamic:"https://nextjs.org/docs/app/building-your-application/rendering/server-components#dynamic-rendering"}};function o$(e){let t,r,n,a,o=(0,S.c)(8);return o[0]!==e?({routerType:n,isStaticRoute:t,...r}=e,o[0]=e,o[1]=t,o[2]=r,o[3]=n):(t=o[1],r=o[2],n=o[3]),o[4]!==t||o[5]!==r||o[6]!==n?(a=t?(0,z.jsx)(oA,{routerType:n,...r}):(0,z.jsx)(oD,{routerType:n,...r}),o[4]=t,o[5]=r,o[6]=n,o[7]=a):a=o[7],a}var oF=r("./src/next-devtools/dev-overlay/icons/code.tsx"),oU=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/components/overview/segment-explorer.css"),oZ={};oZ.styleTagTransform=y(),oZ.setAttributes=g(),oZ.insert=h(),oZ.domAPI=f(),oZ.insertStyleElement=x(),u()(oU.A,oZ),oU.A&&oU.A.locals&&oU.A.locals;var oV=r("./src/next-devtools/dev-overlay/segment-explorer-trie.ts"),oB=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/components/overview/segment-boundary-trigger.css"),oH={};oH.styleTagTransform=y(),oH.setAttributes=g(),oH.insert=h(),oH.domAPI=f(),oH.insertStyleElement=x(),u()(oB.A,oH),oB.A&&oB.A.locals&&oB.A.locals;let oW=new Map([["select","listbox"],["combobox","listbox"],["label",!1]]);function oK(e,t,r){return Math.floor(e/t)!==r}function oG(e,t){return t<0||t>=e.current.length}function oY(e,t){return oQ(e,{disabledIndices:t})}function oX(e,t){return oQ(e,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function oQ(e,{startingIndex:t=-1,decrement:r=!1,disabledIndices:n,amount:a=1}={}){let o=t;do o+=r?-a:a;while(o>=0&&o<=e.current.length-1&&oJ(e,o,n));return o}function oJ(e,t,r){if("function"==typeof r)return r(t);if(r)return r.includes(t);let n=e.current[t];return null==n||n.hasAttribute("disabled")||"true"===n.getAttribute("aria-disabled")}let o0=0;function o1(e,t={}){let{preventScroll:r=!1,cancelPrevious:n=!0,sync:a=!1}=t;n&&cancelAnimationFrame(o0);let o=()=>e?.focus({preventScroll:r});a?o():o0=requestAnimationFrame(o)}function o2(e,t,r){switch(e){case"vertical":return t;case"horizontal":return r;default:return t||r}}function o3(e,t){return o2(t,e===ae||e===at,e===n8||e===n9)}function o4(e,t,r){return o2(t,e===at,r?e===n8:e===n9)||"Enter"===e||" "===e||""===e}let o5=E.createContext(void 0);function o6(e){let t=E.useContext(o5);if(void 0===t&&!e)throw Error("Base UI: MenuRootContext is missing. Menu parts must be placed within <Menu.Root>.");return t}let o7=E.createContext(null),o8=()=>{},o9={},ie={},it="";class ir{lockCount=0;restore=null;timeoutLock=a_.create();timeoutUnlock=a_.create();acquire(e){return this.lockCount+=1,1===this.lockCount&&null===this.restore&&this.timeoutLock.start(0,()=>this.lock(e)),this.release}release=()=>{this.lockCount-=1,0===this.lockCount&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{0===this.lockCount&&this.restore&&(this.restore?.(),this.restore=null)};lock(e){let t,r;if(0===this.lockCount||null!==this.restore)return;let n=ru(e).documentElement,a=ry(n).getComputedStyle(n).overflowY;if("hidden"===a||"clip"===a){this.restore=o8;return}let o=nC||!function(e){if("undefined"==typeof document)return!1;let t=ru(e);return ry(t).innerWidth-t.documentElement.clientWidth>0}(e);this.restore=o?(r=(t=ru(e).documentElement).style.overflow,t.style.overflow="hidden",()=>{t.style.overflow=r}):function(e){let t=ru(e),r=t.documentElement,n=t.body,a=ry(r),o=0,i=0,s=tH.create();if(nS&&(a.visualViewport?.scale??1)!==1)return()=>{};function l(){let e=a.getComputedStyle(r),t=a.getComputedStyle(n);o=r.scrollTop,i=r.scrollLeft,o9={scrollbarGutter:r.style.scrollbarGutter,overflowY:r.style.overflowY,overflowX:r.style.overflowX},it=r.style.scrollBehavior,ie={position:n.style.position,height:n.style.height,width:n.style.width,boxSizing:n.style.boxSizing,overflowY:n.style.overflowY,overflowX:n.style.overflowX,scrollBehavior:n.style.scrollBehavior};let s="undefined"!=typeof CSS&&CSS.supports?.("scrollbar-gutter","stable"),l=r.scrollHeight>r.clientHeight,c=r.scrollWidth>r.clientWidth,u="scroll"===e.overflowY||"scroll"===t.overflowY,d="scroll"===e.overflowX||"scroll"===t.overflowX,f=Math.max(0,a.innerWidth-r.clientWidth),p=Math.max(0,a.innerHeight-r.clientHeight),h=parseFloat(t.marginTop)+parseFloat(t.marginBottom),m=parseFloat(t.marginLeft)+parseFloat(t.marginRight);Object.assign(r.style,{scrollbarGutter:"stable",overflowY:!s&&(l||u)?"scroll":"hidden",overflowX:!s&&(c||d)?"scroll":"hidden"}),Object.assign(n.style,{position:"relative",height:h||p?`calc(100dvh - ${h+p}px)`:"100dvh",width:m||f?`calc(100vw - ${m+f}px)`:"100vw",boxSizing:"border-box",overflow:"hidden",scrollBehavior:"unset"}),n.scrollTop=o,n.scrollLeft=i,r.setAttribute("data-base-ui-scroll-locked",""),r.style.scrollBehavior="unset"}function c(){Object.assign(r.style,o9),Object.assign(n.style,ie),r.scrollTop=o,r.scrollLeft=i,r.removeAttribute("data-base-ui-scroll-locked"),r.style.scrollBehavior=it}function u(){c(),s.request(l)}return l(),a.addEventListener("resize",u),()=>{s.cancel(),c(),a.removeEventListener("resize",u)}}(e)}}let ia=new ir,io=E.createContext(void 0);function ii(e=!0){let t=E.useContext(io);if(void 0===t&&!e)throw Error("Base UI: ContextMenuRootContext is missing. ContextMenu parts must be placed within <ContextMenu.Root>.");return t}let is=E.createContext(!1),il=[],ic={current:!1},iu=function(e){let t,r,{children:n,open:a,onOpenChange:o,onOpenChangeComplete:i,defaultOpen:s=!1,disabled:l=!1,modal:c,loop:u=!0,orientation:d="vertical",actionsRef:f,openOnHover:p,delay:h=100,closeDelay:m=0,closeParentOnEsc:g=!0}=e,[v,x]=E.useState(null),[b,y]=E.useState(null),[w,k]=E.useState(),[_,j]=E.useState(!0),[S,C]=E.useState(null),[T,N]=E.useState(null),[I,R]=E.useState(!0),[L,O]=E.useState(!1),M=E.useRef(null),A=E.useRef(null),D=E.useRef(null),q=E.useRef([]),$=E.useRef([]),F=aj(),U=ii(!0),Z=E.useContext(is);{let e=o6(!0),r=function(e){let t=E.useContext(o7);if(null===t&&!e)throw Error("Base UI: MenubarContext is missing. Menubar parts must be placed within <Menubar>.");return t}(!0);t=Z&&e?{type:"menu",context:e}:r?{type:"menubar",context:r}:U?{type:"context-menu",context:U}:{type:void 0}}let V=na();void 0!==t.type&&(V=t.context.rootId);let B=(void 0===t.type||"context-menu"===t.type)&&(c??!0),H="menu"===t.type?t.context.allowMouseEnter:L,W="menu"===t.type?t.context.setAllowMouseEnter:O,K=p??("menu"===t.type||"menubar"===t.type&&t.context.hasSubmenuOpen),[G,Y]=aA({controlled:a,default:s,name:"MenuRoot",state:"open"}),X=E.useRef("context-menu"!==t.type),Q=aj();E.useEffect(()=>{if(G||(M.current=null),"context-menu"===t.type){if(!G){Q.clear(),X.current=!1;return}Q.start(500,()=>{X.current=!0})}},[Q,G,t.type]);let J=E.useCallback(e=>{D.current=e,y(e)},[]),{mounted:ee,setMounted:et,transitionStatus:er}=aX(G),{openMethod:en,triggerProps:ea,reset:eo}=function(e){let t,r,[n,a]=E.useState(null),o=tA((t,r)=>{e||a(r)}),i=tA(()=>{a(null)}),{onClick:s,onPointerDown:l}=(t=E.useRef(""),r=E.useCallback(e=>{e.defaultPrevented||(t.current=e.pointerType,o(e,e.pointerType))},[o]),{onClick:E.useCallback(e=>{0===e.detail?o(e,"keyboard"):("pointerType"in e&&o(e,e.pointerType),o(e,t.current),t.current="")},[o]),onPointerDown:r});return E.useMemo(()=>({openMethod:n,reset:i,triggerProps:{onClick:s,onPointerDown:l}}),[n,i,s,l])}(G);!function(e){let{enabled:t=!0,mounted:r,open:n,referenceElement:a=null}=e;t$(()=>{if(t&&nS&&r&&!n){let e=ru(a),t=e.body.style.userSelect,r=e.body.style.webkitUserSelect;return e.body.style.userSelect="none",e.body.style.webkitUserSelect="none",()=>{e.body.style.userSelect=t,e.body.style.webkitUserSelect=r}}},[t,r,n,a]),t$(()=>{if(t)return ia.acquire(a)},[t,a])}({enabled:G&&B&&"trigger-hover"!==T&&"touch"!==en,mounted:ee,open:G,referenceElement:b}),G||_||j(!0);let ei=tA(()=>{et(!1),R(!0),W(!1),i?.(!1),eo()});tK({enabled:!f,open:G,ref:A,onComplete(){G||ei()}});let es=E.useRef(!0),el=aj(),ec=tA((e,r,n)=>{if(G===e||!1===e&&r?.type==="click"&&"touch"===r.pointerType&&!es.current)return;if(!e&&null!==S){let e=q.current[S];queueMicrotask(()=>{e?.setAttribute("tabindex","-1")})}e&&"trigger-focus"===n?(es.current=!1,el.start(300,()=>{es.current=!0})):(es.current=!0,el.clear());let a=("trigger-press"===n||"item-press"===n)&&0===r.detail&&r?.isTrusted,i=!e&&("escape-key"===n||null==n);function s(){o?.(e,r,n),Y(e),N(n??null),M.current=r??null}"trigger-hover"===n?(R(!0),F.start(500,()=>{R(!1)}),P.flushSync(s)):s(),"menubar"===t.type&&("trigger-focus"===n||"focus-out"===n||"trigger-hover"===n||"list-navigation"===n||"sibling-open"===n)?k("group"):a||i?k(a?"click":"dismiss"):k(void 0)});E.useImperativeHandle(f,()=>({unmount:ei}),[ei]),"context-menu"===t.type&&(r=t.context),E.useImperativeHandle(r?.positionerRef,()=>b,[b]),E.useImperativeHandle(r?.actionsRef,()=>({setOpen:ec}),[ec]),E.useEffect(()=>{G||F.clear()},[F,G]);let eu=nd({elements:{reference:v,floating:b},open:G,onOpenChange(e,t,r){ec(e,t,aQ(r))}}),ed=aP(eu,{enabled:_&&K&&!l&&"context-menu"!==t.type&&("menubar"!==t.type||t.context.hasSubmenuOpen&&!G),handleClose:aF({blockPointerEvents:!0}),mouseOnly:!0,move:"menu"===t.type,restMs:void 0===t.type||"menu"===t.type&&H?h:void 0,delay:"menu"===t.type?{open:H?h:1e10,close:m}:{close:m}}),ef=aZ(eu,{enabled:!l&&!G&&"menubar"===t.type&&t.context.hasSubmenuOpen&&!U}),ep=function(e,t={}){let{open:r,onOpenChange:n,dataRef:a}=e,{enabled:o=!0,event:i="click",toggle:s=!0,ignoreMouse:l=!1,stickIfOpen:c=!0}=t,u=E.useRef(void 0),d=tW(),f=E.useMemo(()=>({onPointerDown(e){u.current=e.pointerType},onMouseDown(e){let t=u.current,o=e.nativeEvent;if(0!==e.button||"click"===i||aT(t,!0)&&l)return;let f=a.current.openEvent,p=f?.type,h=!(r&&s&&(!f||!c||"click"===p||"mousedown"===p));d.request(()=>{n(h,o,"click")})},onClick(e){let t=u.current;if("mousedown"===i&&t){u.current=void 0;return}if(aT(t,!0)&&l)return;let o=a.current.openEvent,d=o?.type;n(!(r&&s&&(!o||!c||"click"===d||"mousedown"===d||"keydown"===d||"keyup"===d)),e.nativeEvent,"click")},onKeyDown(){u.current=void 0}}),[a,i,l,n,r,c,s,d]);return E.useMemo(()=>o?{reference:f}:tS,[o,f])}(eu,{enabled:!l&&"context-menu"!==t.type,event:G&&"menubar"===t.type?"click":"mousedown",toggle:!K||"menu"!==t.type,ignoreMouse:K&&"menu"===t.type,stickIfOpen:void 0===t.type&&I}),eh=aH(eu,{enabled:!l,bubbles:g&&"menu"===t.type,outsidePress:()=>"context-menu"!==t.type||M.current?.type==="contextmenu"||X.current}),em=function(e,t={}){let{open:r,elements:n,floatingId:a}=e,{enabled:o=!0,role:i="dialog"}=t,s=na(),l=n.domReference?.id||s,c=E.useMemo(()=>ac(n.floating)?.id||a,[n.floating,a]),u=oW.get(i)??i,d=null!=nl(),f=E.useMemo(()=>"tooltip"===u||"label"===i?{[`aria-${"label"===i?"labelledby":"describedby"}`]:r?c:void 0}:{"aria-expanded":r?"true":"false","aria-haspopup":"alertdialog"===u?"dialog":u,"aria-controls":r?c:void 0,..."listbox"===u&&{role:"combobox"},..."menu"===u&&{id:l},..."menu"===u&&d&&{role:"menuitem"},..."select"===i&&{"aria-autocomplete":"none"},..."combobox"===i&&{"aria-autocomplete":"list"}},[u,c,d,r,l,i]),p=E.useMemo(()=>{let e={id:c,...u&&{role:u}};return"tooltip"===u||"label"===i?e:{...e,..."menu"===u&&{"aria-labelledby":l}}},[u,c,l,i]),h=E.useCallback(({active:e,selected:t})=>{let r={role:"option",...e&&{id:`${c}-fui-option`}};switch(i){case"select":case"combobox":return{...r,"aria-selected":t}}return{}},[c,i]);return E.useMemo(()=>o?{reference:f,floating:p,item:h}:{},[o,f,p,h])}(eu,{role:"menu"}),eg=np(),ev=function(e,t){let{open:r,onOpenChange:n,elements:a,floatingId:o}=e,{listRef:i,activeIndex:s,onNavigate:l=()=>{},enabled:c=!0,selectedIndex:u=null,allowEscape:d=!1,loop:f=!1,nested:p=!1,rtl:h=!1,virtual:m=!1,focusItemOnOpen:g="auto",focusItemOnHover:v=!0,openOnArrowKeyDown:x=!0,disabledIndices:b,orientation:y="vertical",parentOrientation:w,cols:k=1,scrollItemIntoView:_=!0,virtualItemRef:j,itemSizes:S,dense:C=!1}=t,T=tF(ac(a.floating)),N=nl(),I=E.useContext(ns);t$(()=>{e.dataRef.current.orientation=y},[e,y]);let z=al(a.domReference),P=E.useRef(g),R=E.useRef(u??-1),L=E.useRef(null),O=E.useRef(!0),M=tA(()=>{l(-1===R.current?null:R.current)}),A=E.useRef(M),D=E.useRef(!!a.floating),q=E.useRef(r),$=E.useRef(!1),F=E.useRef(!1),U=tF(b),Z=tF(r),V=tF(_),B=tF(u),[H,W]=E.useState(),K=tA(()=>{function e(e){m?(e.id?.endsWith("-fui-option")&&(e.id=`${o}-${Math.random().toString(16).slice(2,10)}`),W(e.id),I?.events.emit("virtualfocus",e),j&&(j.current=e)):o1(e,{sync:$.current,preventScroll:!0})}let t=i.current[R.current],r=F.current;t&&e(t),($.current?e=>e():requestAnimationFrame)(()=>{let n=i.current[R.current]||t;if(!n)return;t||e(n);let a=V.current;a&&Y&&(r||!O.current)&&n.scrollIntoView?.("boolean"==typeof a?{block:"nearest",inline:"nearest"}:a)})});t$(()=>{c&&(r&&a.floating?P.current&&null!=u&&(F.current=!0,R.current=u,M()):D.current&&(R.current=-1,A.current()))},[c,r,a.floating,u,M]),t$(()=>{if(c&&r&&a.floating)if(null==s){if($.current=!1,null!=B.current)return;if(D.current&&(R.current=-1,K()),(!q.current||!D.current)&&P.current&&(null!=L.current||!0===P.current&&null==L.current)){let e=0,t=()=>{null==i.current[0]?(e<2&&(e?requestAnimationFrame:queueMicrotask)(t),e+=1):(R.current=null==L.current||o4(L.current,y,h)||p?oY(i,U.current):oX(i,U.current),L.current=null,M())};t()}}else oG(i,s)||(R.current=s,K(),F.current=!1)},[c,r,a.floating,s,B,p,i,y,h,M,K,U]),t$(()=>{if(!c||a.floating||!I||m||!D.current)return;let e=I.nodesRef.current,t=e.find(e=>e.id===N)?.context?.elements.floating,r=ar(ai(a.floating)),n=e.some(e=>e.context&&an(e.context.elements.floating,r));t&&!n&&O.current&&t.focus({preventScroll:!0})},[c,a.floating,I,N,m]),t$(()=>{A.current=M,q.current=r,D.current=!!a.floating}),t$(()=>{r||(L.current=null,P.current=g)},[r,g]);let G=null!=s,Y=E.useMemo(()=>{function e(e){if(!Z.current)return;let t=i.current.indexOf(e);-1!==t&&R.current!==t&&(R.current=t,M())}return{onFocus({currentTarget:t}){$.current=!0,e(t)},onClick:({currentTarget:e})=>e.focus({preventScroll:!0}),onMouseMove({currentTarget:t}){$.current=!0,F.current=!1,v&&e(t)},onPointerLeave({pointerType:e}){!O.current||"touch"===e||($.current=!0,v&&(R.current=-1,M(),m||T.current?.focus({preventScroll:!0})))}}},[Z,T,v,i,M,m]),X=E.useCallback(()=>w??I?.nodesRef.current.find(e=>e.id===N)?.context?.dataRef?.current.orientation,[N,I,w]),Q=tA(e=>{var t,o;if(O.current=!1,$.current=!0,229===e.which||!Z.current&&e.currentTarget===T.current)return;if(p&&(t=e.key,"both"===y||"horizontal"===y&&k&&k>1?"Escape"===t:o2(y,h?t===n9:t===n8,t===ae))){o3(e.key,X())||aS(e),n(!1,e.nativeEvent,"list-navigation"),rj(a.domReference)&&(m?I?.events.emit("virtualfocus",a.domReference):a.domReference.focus());return}let s=R.current,l=oY(i,b),c=oX(i,b);if(z||("Home"===e.key&&(aS(e),R.current=l,M()),"End"===e.key&&(aS(e),R.current=c,M())),k>1){let t,r,n=S||Array.from({length:i.current.length},()=>({width:1,height:1})),a=(t=[],r=0,n.forEach(({width:e,height:n},a)=>{let o=!1;for(C&&(r=0);!o;){let i=[];for(let t=0;t<e;t+=1)for(let e=0;e<n;e+=1)i.push(r+t+e*k);r%k+e<=k&&i.every(e=>null==t[e])?(i.forEach(e=>{t[e]=a}),o=!0):r+=1}}),[...t]),s=a.findIndex(e=>null!=e&&!oJ(i,e,b)),u=a.reduce((e,t,r)=>null==t||oJ(i,t,b)?e:r,-1),d=a[function(e,{event:t,orientation:r,loop:n,rtl:a,cols:o,disabledIndices:i,minIndex:s,maxIndex:l,prevIndex:c,stopEvent:u=!1}){let d=c;if(t.key===ae){if(u&&aS(t),-1===c)d=l;else if(d=oQ(e,{startingIndex:d,amount:o,decrement:!0,disabledIndices:i}),n&&(c-o<s||d<0)){let e=c%o,t=l%o,r=l-(t-e);d=t===e?l:t>e?r:r-o}oG(e,d)&&(d=c)}if(t.key===at&&(u&&aS(t),-1===c?d=s:(d=oQ(e,{startingIndex:c,amount:o,disabledIndices:i}),n&&c+o>l&&(d=oQ(e,{startingIndex:c%o-o,amount:o,disabledIndices:i}))),oG(e,d)&&(d=c)),"both"===r){let r=t1(c/o);t.key===(a?n8:n9)&&(u&&aS(t),c%o!=o-1?(d=oQ(e,{startingIndex:c,disabledIndices:i}),n&&oK(d,o,r)&&(d=oQ(e,{startingIndex:c-c%o-1,disabledIndices:i}))):n&&(d=oQ(e,{startingIndex:c-c%o-1,disabledIndices:i})),oK(d,o,r)&&(d=c)),t.key===(a?n9:n8)&&(u&&aS(t),c%o!=0?(d=oQ(e,{startingIndex:c,decrement:!0,disabledIndices:i}),n&&oK(d,o,r)&&(d=oQ(e,{startingIndex:c+(o-c%o),decrement:!0,disabledIndices:i}))):n&&(d=oQ(e,{startingIndex:c+(o-c%o),decrement:!0,disabledIndices:i})),oK(d,o,r)&&(d=c));let s=t1(l/o)===r;oG(e,d)&&(d=n&&s?t.key===(a?n9:n8)?l:oQ(e,{startingIndex:c-c%o-1,disabledIndices:i}):c)}return d}({current:a.map(e=>null!=e?i.current[e]:null)},{event:e,orientation:y,loop:f,rtl:h,cols:k,disabledIndices:(o=[...("function"!=typeof b?b:null)||i.current.map((e,t)=>oJ(i,t,b)?t:void 0),void 0],a.flatMap((e,t)=>o.includes(e)?[t]:[])),minIndex:s,maxIndex:u,prevIndex:function(e,t,r,n,a){if(-1===e)return -1;let o=r.indexOf(e),i=t[e];switch(a){case"tl":return o;case"tr":if(!i)return o;return o+i.width-1;case"bl":if(!i)return o;return o+(i.height-1)*n;case"br":return r.lastIndexOf(e);default:return -1}}(R.current>c?l:R.current,n,a,k,e.key===at?"bl":e.key===(h?n8:n9)?"tr":"tl"),stopEvent:!0})];if(null!=d&&(R.current=d,M()),"both"===y)return}if(o3(e.key,y)){if(aS(e),r&&!m&&ar(e.currentTarget.ownerDocument)===e.currentTarget){R.current=o4(e.key,y,h)?l:c,M();return}o4(e.key,y,h)?f?R.current=s>=c?d&&s!==i.current.length?-1:l:oQ(i,{startingIndex:s,disabledIndices:b}):R.current=Math.min(c,oQ(i,{startingIndex:s,disabledIndices:b})):f?R.current=s<=l?d&&-1!==s?i.current.length:c:oQ(i,{startingIndex:s,decrement:!0,disabledIndices:b}):R.current=Math.max(l,oQ(i,{startingIndex:s,decrement:!0,disabledIndices:b})),oG(i,R.current)&&(R.current=-1),M()}}),J=E.useMemo(()=>m&&r&&G&&{"aria-activedescendant":H},[m,r,G,H]),ee=E.useMemo(()=>({"aria-orientation":"both"===y?void 0:y,...!z?J:{},onKeyDown(e){if("Tab"===e.key&&e.shiftKey&&r&&!m){aS(e),n(!1,e.nativeEvent,"list-navigation"),rj(a.domReference)&&a.domReference.focus();return}Q(e)},onPointerMove(){O.current=!0}}),[J,Q,y,z,n,r,m,a.domReference]),et=E.useMemo(()=>{function e(e){"auto"===g&&aC(e.nativeEvent)&&(P.current=!0)}function t(e){P.current=g,"auto"===g&&aE(e.nativeEvent)&&(P.current=!0)}return{...J,onKeyDown(e){var t;O.current=!1;let a=e.key.startsWith("Arrow"),o=(t=e.key,o2(X(),h?t===n8:t===n9,t===at)),s=o3(e.key,y),l=(p?o:s)||"Enter"===e.key||""===e.key.trim();if(m&&r)return Q(e);if(r||x||!a){if(l){let t=o3(e.key,X());L.current=p&&t?null:e.key}if(p){o&&(aS(e),r?(R.current=oY(i,U.current),M()):n(!0,e.nativeEvent,"list-navigation"));return}s&&(null!=u&&(R.current=u),aS(e),!r&&x?n(!0,e.nativeEvent,"list-navigation"):Q(e),r&&M())}},onFocus(){r&&!m&&(R.current=-1,M())},onPointerDown:t,onPointerEnter:t,onMouseDown:e,onClick:e}},[J,Q,U,g,i,p,M,n,r,x,y,X,h,u,m]);return E.useMemo(()=>c?{reference:et,floating:ee,item:Y}:{},[c,et,ee,Y])}(eu,{enabled:!l,listRef:q,activeIndex:S,nested:void 0!==t.type,loop:u,orientation:d,parentOrientation:"menubar"===t.type?t.context.orientation:void 0,rtl:"rtl"===eg,disabledIndices:il,onNavigate:C,openOnArrowKeyDown:"context-menu"!==t.type}),ex=E.useRef(!1),eb=function(e,t){let{open:r,dataRef:n}=e,{listRef:a,activeIndex:o,onMatch:i,onTypingChange:s,enabled:l=!0,findMatch:c=null,resetMs:u=750,ignoreKeys:d=[],selectedIndex:f=null}=t,p=aj(),h=E.useRef(""),m=E.useRef(f??o??-1),g=E.useRef(null),v=tA(i),x=tA(s),b=tF(c),y=tF(d);t$(()=>{r&&(p.clear(),g.current=null,h.current="")},[r,p]),t$(()=>{r&&""===h.current&&(m.current=f??o??-1)},[r,f,o]);let w=tA(e=>{e?n.current.typing||(n.current.typing=e,x(e)):n.current.typing&&(n.current.typing=e,x(e))}),k=tA(e=>{function t(e,t,r){let n=b.current?b.current(t,r):t.find(e=>e?.toLocaleLowerCase().indexOf(r.toLocaleLowerCase())===0);return n?e.indexOf(n):-1}let n=a.current;if(h.current.length>0&&" "!==h.current[0]&&(-1===t(n,n,h.current)?w(!1):" "===e.key&&aS(e)),null==n||y.current.includes(e.key)||1!==e.key.length||e.ctrlKey||e.metaKey||e.altKey)return;r&&" "!==e.key&&(aS(e),w(!0)),n.every(e=>!e||e[0]?.toLocaleLowerCase()!==e[1]?.toLocaleLowerCase())&&h.current===e.key&&(h.current="",m.current=g.current),h.current+=e.key,p.start(u,()=>{h.current="",m.current=g.current,w(!1)});let o=m.current,i=t(n,[...n.slice((o||0)+1),...n.slice(0,(o||0)+1)],h.current);-1!==i?(v(i),g.current=i):" "!==e.key&&(h.current="",w(!1))}),_=E.useMemo(()=>({onKeyDown:k}),[k]),j=E.useMemo(()=>({onKeyDown:k,onKeyUp(e){" "===e.key&&w(!1)}}),[k,w]);return E.useMemo(()=>l?{reference:_,floating:j}:{},[l,_,j])}(eu,{listRef:$,activeIndex:S,resetMs:500,onMatch:e=>{G&&e!==S&&C(e)},onTypingChange:E.useCallback(e=>{ex.current=e},[])}),{getReferenceProps:ey,getFloatingProps:ew,getItemProps:ek}=aK([ed,ep,eh,ef,em,ev,eb]),e_=function(e){let{enabled:t=!0,mouseDownAction:r,open:n}=e,a=E.useRef(!1);return E.useMemo(()=>t?{onMouseDown:e=>{("open"===r&&!n||"close"===r&&n)&&(a.current=!0,ru(e.currentTarget).addEventListener("click",()=>{a.current=!1},{once:!0}))},onClick:e=>{a.current&&(a.current=!1,e.preventBaseUIHandler())}}:tS,[t,r,n])}({open:G,enabled:"menubar"===t.type,mouseDownAction:"open"}),ej=E.useMemo(()=>{let e=tx(ey(),{onMouseEnter(){j(!0)},onMouseMove(){W(!0)}},ea,e_);return delete e.role,e},[ey,e_,W,ea]),eS=E.useMemo(()=>ew({onMouseEnter(){K&&"menu"!==t.type||j(!1)},onMouseMove(){W(!0)},onClick(){K&&j(!1)}}),[ew,K,t.type,W]),eC=E.useMemo(()=>ek(),[ek]),eE=E.useMemo(()=>({activeIndex:S,setActiveIndex:C,allowMouseUpTriggerRef:t.type?t.context.allowMouseUpTriggerRef:ic,floatingRootContext:eu,itemProps:eC,popupProps:eS,triggerProps:ej,itemDomElements:q,itemLabels:$,mounted:ee,open:G,popupRef:A,positionerRef:D,setOpen:ec,setPositionerElement:J,triggerElement:v,setTriggerElement:x,transitionStatus:er,lastOpenChangeReason:T,instantType:w,onOpenChangeComplete:i,setHoverEnabled:j,typingRef:ex,modal:B,disabled:l,parent:t,rootId:V,allowMouseEnter:H,setAllowMouseEnter:W}),[S,eu,eC,eS,ej,q,$,ee,G,D,ec,er,v,J,T,w,i,B,l,t,V,H,W]),eT=(0,z.jsx)(o5.Provider,{value:eE,children:n});return void 0===t.type||"context-menu"===t.type?(0,z.jsx)(nu,{children:eT}):eT},id=E.createContext(void 0);function ip(e=!1){let t=E.useContext(id);if(void 0===t&&!e)throw Error("Base UI: CompositeRootContext is missing. Composite parts must be placed within <Composite.Root>.");return t}function ih(e={}){let{disabled:t=!1,focusableWhenDisabled:r,tabIndex:n=0,native:a=!0}=e,o=E.useRef(null),i=void 0!==ip(!0),s=tA(()=>{let e=o.current;return!!(e?.tagName==="A"&&e?.href)}),{props:l}=function(e){let{focusableWhenDisabled:t,disabled:r,composite:n=!1,tabIndex:a=0,isNativeButton:o}=e,i=n&&!1!==t,s=n&&!1===t;return{props:E.useMemo(()=>{let e={onKeyDown(e){r&&t&&"Tab"!==e.key&&e.preventDefault()}};return n||(e.tabIndex=a,!o&&r&&(e.tabIndex=t?a:-1)),(o&&(t||i)||!o&&r)&&(e["aria-disabled"]=r),o&&(!t||s)&&(e.disabled=r),e},[n,r,t,i,s,o,a])}}({focusableWhenDisabled:r,disabled:t,composite:i,tabIndex:n,isNativeButton:a});return t$(()=>{let e=o.current;e instanceof HTMLButtonElement&&i&&t&&void 0===l.disabled&&e.disabled&&(e.disabled=!1)},[t,l.disabled,i]),{getButtonProps:E.useCallback((e={})=>{let{onClick:r,onMouseDown:n,onKeyUp:o,onKeyDown:i,onPointerDown:c,...u}=e;return tx({type:a?"button":void 0,onClick(e){t?e.preventDefault():r?.(e)},onMouseDown(e){t||n?.(e)},onKeyDown(e){if(t||(tk(e),i?.(e)),e.baseUIHandlerPrevented)return;let n=e.target===e.currentTarget&&!a&&!s()&&!t,o="Enter"===e.key,l=" "===e.key;n&&((l||o)&&e.preventDefault(),o&&r?.(e))},onKeyUp(e){t||(tk(e),o?.(e)),!e.baseUIHandlerPrevented&&(e.target!==e.currentTarget||a||t||" "!==e.key||r?.(e))},onPointerDown(e){t?e.preventDefault():c?.(e)}},a?void 0:{role:"button"},l,u)},[t,l,a,s]),buttonRef:o}}let im=E.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},elementsRef:{current:[]},nextIndexRef:{current:0}}),ig=((s={})[s.None=0]="None",s[s.GuessFromOrder=1]="GuessFromOrder",s);function iv(e={}){let{label:t,metadata:r,textRef:n,indexGuessBehavior:a}=e,{register:o,unregister:i,subscribeMapChange:s,elementsRef:l,labelsRef:c,nextIndexRef:u}=E.useContext(im),d=E.useRef(-1),[f,p]=E.useState(a===ig.GuessFromOrder?()=>{if(-1===d.current){let e=u.current;u.current+=1,d.current=e}return d.current}:-1),h=E.useRef(null),m=E.useCallback(e=>{if(h.current=e,-1!==f&&null!==e&&(l.current[f]=e,c)){let r=void 0!==t;c.current[f]=r?t:n?.current?.textContent??e.textContent}},[f,l,c,t,n]);return t$(()=>{let e=h.current;if(e)return o(e,r),()=>{i(e)}},[o,i,r]),t$(()=>s(e=>{let t=h.current?e.get(h.current)?.index:null;null!=t&&p(t)}),[s,p]),E.useMemo(()=>({ref:m,index:f}),[f,m])}function ix(e){let{render:t,className:r,state:n=tS,props:a=tC,refs:o=tC,metadata:i,customStyleHookMapping:s,tag:l="div",...c}=e,{compositeProps:u,compositeRef:d}=function(e={}){let{highlightItemOnHover:t,highlightedIndex:r,onHighlightedIndexChange:n}=ip(),{ref:a,index:o}=iv(e),i=r===o,s=E.useRef(null),l=tf(a,s);return{compositeProps:E.useMemo(()=>({tabIndex:i?0:-1,onFocus(){n(o)},onMouseMove(){let e=s.current;if(!t||!e)return;let r=e.hasAttribute("disabled")||"true"===e.ariaDisabled;i||r||e.focus()}}),[i,n,o,t]),compositeRef:l,index:o}}({metadata:i});return tN(l,e,{state:n,ref:[...o,d],props:[u,...a,c],customStyleHookMapping:s})}let ib=E.forwardRef(function(e,t){let{render:r,className:n,disabled:a=!1,nativeButton:o=!0,...i}=e,{triggerProps:s,disabled:l,setTriggerElement:c,open:u,allowMouseUpTriggerRef:d,positionerRef:f,parent:p,lastOpenChangeReason:h,rootId:m}=o6(),g=a||l,v=E.useRef(null),x=aj(),{getButtonProps:b,buttonRef:y}=ih({disabled:g,native:o}),w=tf(y,c),{events:k}=E.useContext(ns);E.useEffect(()=>{u||void 0!==p.type||(d.current=!1)},[d,u,p.type]);let _=tA(e=>{if(!v.current)return;x.clear(),d.current=!1;let t=e.target;if(an(v.current,t)||an(f.current,t)||t===v.current||null!=t&&function e(t){return rj(t)&&t.hasAttribute("data-rootownerid")?t.getAttribute("data-rootownerid")??void 0:rA(t)?void 0:e(r$(t))}(t)===m)return;let r=function(e){let t=e.getBoundingClientRect(),r=window.getComputedStyle(e,"::before"),n=window.getComputedStyle(e,"::after");if("none"===r.content&&"none"===n.content)return t;let a=parseFloat(r.width)||0,o=parseFloat(r.height)||0,i=parseFloat(n.width)||0,s=parseFloat(n.height)||0,l=Math.max(t.width,a,i),c=Math.max(t.height,o,s),u=l-t.width,d=c-t.height;return{left:t.left-u/2,right:t.right+u/2,top:t.top-d/2,bottom:t.bottom+d/2}}(v.current);e.clientX>=r.left-2&&e.clientX<=r.right+2&&e.clientY>=r.top-2&&e.clientY<=r.bottom+2||k.emit("close",{domEvent:e,reason:"cancel-open"})});E.useEffect(()=>{u&&"trigger-hover"===h&&ru(v.current).addEventListener("mouseup",_,{once:!0})},[u,_,h]);let j="menubar"===p.type,S=E.useCallback(e=>tx(j?{role:"menuitem"}:{},{"aria-haspopup":"menu",ref:w,onMouseDown:e=>{u||(x.start(200,()=>{d.current=!0}),ru(e.currentTarget).addEventListener("mouseup",_,{once:!0}))}},e,b),[b,w,u,d,x,_,j]),C=E.useMemo(()=>({disabled:g,open:u}),[g,u]),T=[v,t,y],N=[s,i,S],I=tN("button",e,{enabled:!j,customStyleHookMapping:tl,state:C,ref:T,props:N});return j?(0,z.jsx)(ix,{tag:"button",render:r,className:n,state:C,refs:T,props:N,customStyleHookMapping:tl}):I}),iy=E.createContext(void 0);function iw(e){let{children:t,keepMounted:r=!1,container:n}=e,{mounted:a}=o6();return a||r?(0,z.jsx)(iy.Provider,{value:r,children:(0,z.jsx)(ay,{root:n,children:t})}):null}let ik=E.createContext(void 0);function i_(e){let{children:t,elementsRef:r,labelsRef:n,onMapChange:a}=e,o=E.useRef(0),i=td(iS).current,s=td(ij).current,[l,c]=E.useState(0),u=E.useRef(l),d=tA((e,t)=>{s.set(e,t??null),u.current+=1,c(u.current)}),f=tA(e=>{s.delete(e),u.current+=1,c(u.current)}),p=E.useMemo(()=>{let e=new Map;return Array.from(s.keys()).sort(iC).forEach((t,r)=>{let n=s.get(t)??{};e.set(t,{...n,index:r})}),e},[s,l]);t$(()=>{u.current===l&&(r.current.length!==p.size&&(r.current.length=p.size),n&&n.current.length!==p.size&&(n.current.length=p.size)),a?.(p)},[a,p,r,n,l,u]);let h=tA(e=>(i.add(e),()=>{i.delete(e)}));t$(()=>{i.forEach(e=>e(p))},[i,p]);let m=E.useMemo(()=>({register:d,unregister:f,subscribeMapChange:h,elementsRef:r,labelsRef:n,nextIndexRef:o}),[d,f,h,r,n,o]);return(0,z.jsx)(im.Provider,{value:m,children:t})}function ij(){return new Map}function iS(){return new Set}function iC(e,t){let r=e.compareDocumentPosition(t);return r&Node.DOCUMENT_POSITION_FOLLOWING||r&Node.DOCUMENT_POSITION_CONTAINED_BY?-1:r&Node.DOCUMENT_POSITION_PRECEDING||r&Node.DOCUMENT_POSITION_CONTAINS?1:0}let iE=E.forwardRef(function(e,t){let r,{cutout:n,...a}=e;if(n){let e=n?.getBoundingClientRect();r=`polygon(
      0% 0%,
      100% 0%,
      100% 100%,
      0% 100%,
      0% 0%,
      ${e.left}px ${e.top}px,
      ${e.left}px ${e.bottom}px,
      ${e.right}px ${e.bottom}px,
      ${e.right}px ${e.top}px,
      ${e.left}px ${e.top}px
    )`}return(0,z.jsx)("div",{ref:t,role:"presentation","data-base-ui-inert":"",...a,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:r}})}),iT=E.forwardRef(function(e,t){var r;let n,a,o,{anchor:i,positionMethod:s="absolute",className:l,render:c,side:u,align:d,sideOffset:f=0,alignOffset:p=0,collisionBoundary:h="clipping-ancestors",collisionPadding:m=5,arrowPadding:g=5,sticky:v=!1,trackAnchor:x=!0,collisionAvoidance:b=tE,...y}=e,{open:w,setOpen:k,floatingRootContext:_,setPositionerElement:j,itemDomElements:S,itemLabels:C,mounted:T,modal:N,lastOpenChangeReason:I,parent:P,setHoverEnabled:R,triggerElement:L}=o6(),O=function(){let e=E.useContext(iy);if(void 0===e)throw Error("Base UI: <Menu.Portal> is missing.");return e}(),M=(n=na(),a=E.useContext(ns),t$(()=>{if(!n)return;let e={id:n,parentId:o};return a?.addNode(e),()=>{a?.removeNode(e)}},[a,n,o=nl()]),n),A=nl(),D=ii(!0),q=i,$=f,F=p,U=d;"context-menu"===P.type&&(q=P.context?.anchor??i,U=e.align??"start",F=e.alignOffset??2,$=e.sideOffset??-5);let Z=u,V=U;"menu"===P.type?(Z=Z??"inline-end",V=V??"start"):"menubar"===P.type&&(Z=Z??"bottom",V=V??"start");let B="context-menu"===P.type,H=ng({anchor:q,floatingRootContext:_,positionMethod:D?"fixed":s,mounted:T,side:Z,sideOffset:$,align:V,alignOffset:F,arrowPadding:B?0:g,collisionBoundary:h,collisionPadding:m,sticky:v,nodeId:M,keepMounted:O,trackAnchor:x,collisionAvoidance:b,shiftCrossAxis:B}),{events:W}=E.useContext(ns),K=E.useMemo(()=>{let e={};return w||(e.pointerEvents="none"),{role:"presentation",hidden:!T,style:{...H.positionerStyles,...e}}},[w,T,H.positionerStyles]);E.useEffect(()=>{function e(e){e.open?(e.parentNodeId===M&&R(!1),e.nodeId!==M&&e.parentNodeId===A&&k(!1,void 0,"sibling-open")):e.parentNodeId===M&&R(!0)}return W.on("openchange",e),()=>{W.off("openchange",e)}},[W,M,A,k,R]),E.useEffect(()=>{W.emit("openchange",{open:w,nodeId:M,parentNodeId:A})},[W,w,M,A]);let G=E.useMemo(()=>({open:w,side:H.side,align:H.align,anchorHidden:H.anchorHidden,nested:"menu"===P.type}),[w,H.side,H.align,H.anchorHidden,P.type]),Y=E.useMemo(()=>({side:H.side,align:H.align,arrowRef:H.arrowRef,arrowUncentered:H.arrowUncentered,arrowStyles:H.arrowStyles,floatingContext:H.context}),[H.side,H.align,H.arrowRef,H.arrowUncentered,H.arrowStyles,H.context]),X=tN("div",e,{state:G,customStyleHookMapping:tc,ref:[t,j],props:{...K,...y}}),Q=T&&"menu"!==P.type&&("menubar"!==P.type&&N&&"trigger-hover"!==I||"menubar"===P.type&&P.context.modal),J=null;return"menubar"===P.type?J=P.context.contentElement:void 0===P.type&&(J=L),(0,z.jsxs)(ik.Provider,{value:Y,children:[Q&&(0,z.jsx)(iE,{ref:"context-menu"===P.type||"nested-context-menu"===P.type?P.context.internalBackdropRef:null,inert:(r=!w,tm>=19?r:r?"true":void 0),cutout:J}),(0,z.jsx)(nc,{id:M,children:(0,z.jsx)(i_,{elementsRef:S,labelsRef:C,children:X})})]})}),iN={inert:new WeakMap,"aria-hidden":new WeakMap,none:new WeakMap};function iI(e){return"inert"===e?iN.inert:"aria-hidden"===e?iN["aria-hidden"]:iN.none}let iz=new WeakSet,iP={},iR=0,iL=e=>e&&(e.host||iL(e.parentNode)),iO=[];function iM(){iO=iO.filter(e=>e.isConnected)}function iA(){return iM(),iO[iO.length-1]}function iD(e,t){if(!t.current.includes("floating")&&!e.getAttribute("role")?.includes("dialog"))return;let r=au(),n=n3(e,r).filter(e=>{let t=e.getAttribute("data-tabindex")||"";return n4(e,r)||e.hasAttribute("data-tabindex")&&!t.startsWith("-")}),a=e.getAttribute("tabindex");t.current.includes("floating")||0===n.length?"0"!==a&&e.setAttribute("tabindex","0"):("-1"!==a||e.hasAttribute("data-tabindex")&&"-1"!==e.getAttribute("data-tabindex"))&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function iq(e){let{context:t,children:r,disabled:n=!1,order:a=["content"],initialFocus:o=0,returnFocus:i=!0,restoreFocus:s=!1,modal:l=!0,closeOnFocusOut:c=!0,getInsideElements:u=()=>[]}=e,{open:d,onOpenChange:f,events:p,dataRef:h,elements:{domReference:m,floating:g}}=t,v=tA(()=>h.current.floatingContext?.nodeId),x=tA(u),b="number"==typeof o&&o<0,y=al(m)&&b,w=tF(a),k=tF(o),_=tF(i),j=E.useContext(ns),S=E.useContext(av),C=E.useRef(null),T=E.useRef(null),N=E.useRef(!1),I=E.useRef(!1),P=E.useRef(-1),R=aj(),L=null!=S,O=ac(g),M=tA((e=O)=>e?n2(e,au()):[]),A=tA(e=>{let t=M(e);return w.current.map(()=>t).filter(Boolean).flat()});E.useEffect(()=>{if(n||!l)return;function e(e){"Tab"===e.key&&an(O,ar(ai(O)))&&0===M().length&&!y&&aS(e)}let t=ai(O);return t.addEventListener("keydown",e),()=>{t.removeEventListener("keydown",e)}},[n,m,O,l,w,y,M,A]),E.useEffect(()=>{if(!n&&g)return g.addEventListener("focusin",e),()=>{g.removeEventListener("focusin",e)};function e(e){let t=aa(e),r=M().indexOf(t);-1!==r&&(P.current=r)}},[n,g,M]),E.useEffect(()=>{if(n||!c)return;function e(){I.current=!0}function t(e){let t=e.relatedTarget,r=e.currentTarget,n=aa(e);queueMicrotask(()=>{let a=v(),o=!(an(m,t)||an(g,t)||an(t,g)||an(S?.portalNode,t)||t?.hasAttribute(ag("focus-guard"))||j&&(aD(j.nodesRef.current,a).find(e=>an(e.context?.elements.floating,t)||an(e.context?.elements.domReference,t))||aq(j.nodesRef.current,a).find(e=>[e.context?.elements.floating,ac(e.context?.elements.floating)].includes(t)||e.context?.elements.domReference===t)));if(r===m&&O&&iD(O,w),s&&r!==m&&!n?.isConnected&&ar(ai(O))===ai(O).body){rj(O)&&O.focus();let e=P.current,t=M(),r=t[e]||t[t.length-1]||O;rj(r)&&r.focus()}if(h.current.insideReactTree){h.current.insideReactTree=!1;return}if(I.current){I.current=!1;return}(y||!l)&&t&&o&&t!==iA()&&(N.current=!0,f(!1,e,"focus-out"))})}let r=!!(!j&&S);function a(){h.current.insideReactTree=!0,R.start(0,()=>{h.current.insideReactTree=!1})}if(g&&rj(m))return m.addEventListener("focusout",t),m.addEventListener("pointerdown",e),g.addEventListener("focusout",t),r&&g.addEventListener("focusout",a,!0),()=>{m.removeEventListener("focusout",t),m.removeEventListener("pointerdown",e),g.removeEventListener("focusout",t),r&&g.removeEventListener("focusout",a,!0)}},[n,m,g,O,l,j,S,f,c,s,M,y,v,w,h,R]);let D=E.useRef(null),q=E.useRef(null),$=tf(D,S?.beforeInsideRef),F=tf(q,S?.afterInsideRef);E.useEffect(()=>{if(n||!g)return;let e=Array.from(S?.portalNode?.querySelectorAll(`[${ag("portal")}]`)||[]),t=j?aq(j.nodesRef.current,v()):[],r=function(e,t=!1,r=!1){var n;let a,o,i,s,l,c,u,d=ai(e[0]).body;return n=e.concat(Array.from(d.querySelectorAll("[aria-live]"))),a="data-base-ui-inert",o=r?"inert":t?"aria-hidden":null,i=n.map(e=>{if(d.contains(e))return e;let t=iL(e);return d.contains(t)?t:null}).filter(e=>null!=e),s=new Set,l=new Set(i),c=[],iP[a]||(iP[a]=new WeakMap),u=iP[a],i.forEach(function e(t){!(!t||s.has(t))&&(s.add(t),t.parentNode&&e(t.parentNode))}),function e(t){!t||l.has(t)||[].forEach.call(t.children,t=>{if("script"!==rb(t))if(s.has(t))e(t);else{let e=o?t.getAttribute(o):null,r=null!==e&&"false"!==e,n=iI(o),i=(n.get(t)||0)+1,s=(u.get(t)||0)+1;n.set(t,i),u.set(t,s),c.push(t),1===i&&r&&iz.add(t),1===s&&t.setAttribute(a,""),!r&&o&&t.setAttribute(o,"inert"===o?"":"true")}})}(d),s.clear(),iR+=1,()=>{c.forEach(e=>{let t=iI(o),r=(t.get(e)||0)-1,n=(u.get(e)||0)-1;t.set(e,r),u.set(e,n),r||(!iz.has(e)&&o&&e.removeAttribute(o),iz.delete(e)),n||e.removeAttribute(a)}),(iR-=1)||(iN.inert=new WeakMap,iN["aria-hidden"]=new WeakMap,iN.none=new WeakMap,iz=new WeakSet,iP={})}}([g,t.find(e=>al(e.context?.elements.domReference||null))?.context?.elements.domReference,...e,...x(),C.current,T.current,D.current,q.current,S?.beforeOutsideRef.current,S?.afterOutsideRef.current,y?m:null].filter(e=>null!=e),l||y);return()=>{r()}},[n,m,g,l,w,S,y,j,v,x]),t$(()=>{if(n||!rj(O))return;let e=ar(ai(O));queueMicrotask(()=>{let t=A(O),r=k.current,n=("number"==typeof r?t[r]:r.current)||O,a=an(O,e);b||a||!d||o1(n,{preventScroll:n===O})})},[n,d,O,b,A,k]),t$(()=>{var e;if(n||!O)return;let t=ai(O);function r({reason:e,event:t,nested:r}){if(["hover","safe-polygon"].includes(e)&&"mouseleave"===t.type&&(N.current=!0),"outside-press"===e)if(r)N.current=!1;else if(aC(t)||aE(t))N.current=!1;else{let e=!1;document.createElement("div").focus({get preventScroll(){return e=!0,!1}}),e?N.current=!1:N.current=!0}}e=ar(t),iM(),e&&"body"!==rb(e)&&(iO.push(e),iO.length>20&&(iO=iO.slice(-20))),p.on("openchange",r);let a=t.createElement("span");return a.setAttribute("tabindex","-1"),a.setAttribute("aria-hidden","true"),Object.assign(a.style,ny),L&&m&&m.insertAdjacentElement("afterend",a),()=>{p.off("openchange",r);let e=ar(t),n=an(g,e)||j&&aD(j.nodesRef.current,v(),!1).some(t=>an(t.context?.elements.floating,e)),o=function(){if("boolean"==typeof _.current){let e=m||iA();return e&&e.isConnected?e:a}return _.current.current||a}();queueMicrotask(()=>{let r,i=n4(o,r=au())?o:n2(o,r)[0]||o;_.current&&!N.current&&rj(i)&&(i===e||e===t.body||n)&&i.focus({preventScroll:!0}),a.remove()})}},[n,g,O,_,h,p,j,L,m,v]),E.useEffect(()=>{queueMicrotask(()=>{N.current=!1})},[n]),E.useEffect(()=>{if(n||!d)return;function e(e){let t=aa(e);t?.closest("[data-base-ui-click-trigger]")&&(I.current=!0)}let t=ai(O);return t.addEventListener("pointerdown",e,!0),()=>{t.removeEventListener("pointerdown",e,!0)}},[n,d,O]),t$(()=>{if(!n&&S)return S.setFocusManagerState({modal:l,closeOnFocusOut:c,open:d,onOpenChange:f,domReference:m}),()=>{S.setFocusManagerState(null)}},[n,S,l,d,f,c,m]),t$(()=>{if(!n&&O)return iD(O,w),()=>{queueMicrotask(iM)}},[n,O,w]);let U=!n&&(!l||!y)&&(L||l);return(0,z.jsxs)(E.Fragment,{children:[U&&(0,z.jsx)(nz,{"data-type":"inside",ref:$,onFocus:e=>{if(l){let e=A();o1(e[e.length-1])}else if(S?.preserveTabOrder&&S.portalNode)if(N.current=!1,ah(e,S.portalNode)){let e=af(m);e?.focus()}else S.beforeOutsideRef.current?.focus()}}),r,U&&(0,z.jsx)(nz,{"data-type":"inside",ref:F,onFocus:e=>{if(l)o1(A()[0]);else if(S?.preserveTabOrder&&S.portalNode)if(c&&(N.current=!0),ah(e,S.portalNode)){let e=ap(m);e?.focus()}else S.afterOutsideRef.current?.focus()}})]})}let i$={...tc,...e9},iF=E.forwardRef(function(e,t){let{render:r,className:n,finalFocus:a,...o}=e,{open:i,setOpen:s,popupRef:l,transitionStatus:c,popupProps:u,mounted:d,instantType:f,onOpenChangeComplete:p,parent:h,lastOpenChangeReason:m,rootId:g}=o6(),{side:v,align:x,floatingContext:b}=function(){let e=E.useContext(ik);if(void 0===e)throw Error("Base UI: MenuPositionerContext is missing. MenuPositioner parts must be placed within <Menu.Positioner>.");return e}();tK({open:i,ref:l,onComplete(){i&&p?.(!0)}});let{events:y}=E.useContext(ns);E.useEffect(()=>{function e(e){s(!1,e.domEvent,e.reason)}return y.on("close",e),()=>{y.off("close",e)}},[y,s]);let w=tN("div",e,{state:E.useMemo(()=>({transitionStatus:c,side:v,align:x,open:i,nested:"menu"===h.type,instant:f}),[c,v,x,i,h.type,f]),ref:[t,l],customStyleHookMapping:i$,props:[u,"starting"===c?tj:tS,o,{"data-rootownerid":g}]}),k=void 0===h.type||"context-menu"===h.type;return"menubar"===h.type&&"outside-press"!==m&&(k=!0),(0,z.jsx)(iq,{context:b,modal:!1,disabled:!d,returnFocus:a||k,initialFocus:"menu"===h.type?-1:0,restoreFocus:!0,children:w})}),iU=E.createContext(void 0),iZ=E.forwardRef(function(e,t){let{render:r,className:n,...a}=e,[o,i]=E.useState(void 0),s=E.useMemo(()=>({setLabelId:i}),[i]),l=tN("div",e,{ref:t,props:{role:"group","aria-labelledby":o,...a}});return(0,z.jsx)(iU.Provider,{value:s,children:l})});function iV(e){return na(e,"base-ui")}let iB=E.forwardRef(function(e,t){let{className:r,render:n,id:a,...o}=e,i=iV(a),{setLabelId:s}=function(){let e=E.useContext(iU);if(void 0===e)throw Error("Base UI: MenuGroupRootContext is missing. Menu group parts must be used within <Menu.Group>.");return e}();return t$(()=>(s(i),()=>{s(void 0)}),[s,i]),tN("div",e,{ref:t,props:{id:i,role:"presentation",...o}})}),iH={type:"regular-item"};function iW(e){let{closeOnClick:t,disabled:r=!1,highlighted:n,id:a,menuEvents:o,allowMouseUpTriggerRef:i,typingRef:s,nativeButton:l,itemMetadata:c}=e,u=E.useRef(null),{getButtonProps:d,buttonRef:f}=ih({disabled:r,focusableWhenDisabled:!0,native:l}),p=E.useCallback(e=>tx({id:a,role:"menuitem",tabIndex:n?0:-1,onMouseEnter(){"submenu-trigger"===c.type&&c.setActive()},onKeyUp:e=>{" "===e.key&&s.current&&e.preventBaseUIHandler()},onClick:e=>{t&&o.emit("close",{domEvent:e,reason:"item-press"})},onMouseUp:()=>{u.current&&i.current&&"regular-item"===c.type&&u.current.click()}},e,d),[a,n,d,s,t,o,i,c]),h=tf(u,f);return E.useMemo(()=>({getItemProps:p,itemRef:h}),[p,h])}let iK=E.memo(E.forwardRef(function(e,t){let{className:r,closeOnClick:n=!0,disabled:a=!1,highlighted:o,id:i,menuEvents:s,itemProps:l,render:c,allowMouseUpTriggerRef:u,typingRef:d,nativeButton:f,...p}=e,{getItemProps:h,itemRef:m}=iW({closeOnClick:n,disabled:a,highlighted:o,id:i,menuEvents:s,allowMouseUpTriggerRef:u,typingRef:d,nativeButton:f,itemMetadata:iH});return tN("div",e,{state:E.useMemo(()=>({disabled:a,highlighted:o}),[a,o]),ref:[m,t],props:[l,p,h]})})),iG=E.forwardRef(function(e,t){let{id:r,label:n,nativeButton:a=!1,...o}=e,i=E.useRef(null),s=iv({label:n}),l=tf(t,s.ref,i),{itemProps:c,activeIndex:u,allowMouseUpTriggerRef:d,typingRef:f}=o6(),p=iV(r),h=s.index===u,{events:m}=E.useContext(ns);return(0,z.jsx)(iK,{...o,id:p,ref:l,highlighted:h,menuEvents:m,itemProps:c,allowMouseUpTriggerRef:d,typingRef:f,nativeButton:a})}),iY="__next_builtin__";function iX(e){return e.replace(RegExp(`^${iY}`),"").replace(RegExp("@boundary$"),"")}let iQ="boundary:";function iJ(e){return e.startsWith(iQ)}function i0(e){return e.replace(iQ,"")}function i1({nodeState:e,boundaries:t}){let{pagePath:r,boundaryType:n,setBoundaryType:a}=e,[o,i]=(0,E.useState)(!1),{shadowRoot:s}=(0,R.OS)(),l=(0,E.useRef)(null),c=(0,E.useRef)(null);(0,on.xj)(c,l,o,()=>{i(!1)},l.current?.ownerDocument);let u=(Object.values(t).find(e=>null!==e)||"").split(".").pop()||"js",d=(0,E.useMemo)(()=>Object.fromEntries(Object.entries(t).map(([e,t])=>{let r=iX((t||"").split("/").pop()||`${e}.${u}`);return[e,r]})),[t,u]),f=(r||"").split("/").pop()||"",p=iX(n?`page.${u}`:f||`page.${u}`),h=[{label:d.loading,value:"loading",icon:(0,z.jsx)(i2,{}),disabled:!t.loading},{label:d.error,value:"error",icon:(0,z.jsx)(i3,{}),disabled:!t.error},{label:d["not-found"],value:"not-found",icon:(0,z.jsx)(i4,{}),disabled:!t["not-found"]}],m={label:n?"Reset":p,value:"reset",icon:(0,z.jsx)(i5,{}),disabled:null===n},g=(0,E.useCallback)(({filePath:e})=>{let t=new URLSearchParams({file:e,isAppRelativePath:"1"});fetch(`${process.env.__NEXT_ROUTER_BASEPATH||""}/__nextjs_launch-editor?${t.toString()}`).catch(console.warn)},[]),v=(0,E.useCallback)(e=>{switch(e){case"not-found":case"loading":case"error":a(e);break;case"reset":a(null);break;case"open-editor":r&&g({filePath:r})}},[a,r,g]),x=(0,E.useMemo)(()=>"layout"!==e.type&&"template"!==e.type&&Object.values(t).some(e=>null!==e),[e.type,t]);return(0,z.jsxs)(iu,{delay:0,modal:!1,open:o,onOpenChange:i,children:[(0,z.jsx)(ib,{className:"segment-boundary-trigger","data-nextjs-dev-overlay-segment-boundary-trigger-button":!0,render:e=>{let t=((...e)=>t=>{e.forEach(e=>{"function"==typeof e?e(t):e&&(e.current=t)})})(e.ref,l);return(0,z.jsx)(i7,{...e,ref:t})},disabled:!x}),(0,z.jsx)(iw,{container:s,children:(0,z.jsx)(iT,{className:"segment-boundary-dropdown-positioner",side:"bottom",align:"center",sideOffset:6,arrowPadding:8,ref:c,children:(0,z.jsxs)(iF,{className:"segment-boundary-dropdown",children:[(0,z.jsxs)(iZ,{children:[(0,z.jsx)(iB,{className:"segment-boundary-group-label",children:"Toggle Overrides"}),h.map(e=>(0,z.jsxs)(iG,{className:"segment-boundary-dropdown-item",onClick:()=>v(e.value),disabled:e.disabled,children:[e.icon,e.label]},e.value))]}),(0,z.jsx)(iZ,{children:(0,z.jsxs)(iG,{className:"segment-boundary-dropdown-item",onClick:()=>v(m.value),disabled:m.disabled,children:[m.icon,m.label]},m.value)})]})})})]})}function i2(){let e,t,r=(0,S.c)(2);return r[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,z.jsx)("g",{clipPath:"url(#clip0_2759_1866)",children:(0,z.jsx)("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M10 3.5C13.5899 3.5 16.5 6.41015 16.5 10C16.5 13.5899 13.5899 16.5 10 16.5C6.41015 16.5 3.5 13.5899 3.5 10C3.5 6.41015 6.41015 3.5 10 3.5ZM2 10C2 14.4183 5.58172 18 10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2C5.58172 2 2 5.58172 2 10ZM10.75 9.62402V6H9.25V9.875C9.25 10.1898 9.39858 10.486 9.65039 10.6748L11.5498 12.0996L12.1504 12.5498L13.0498 11.3496L12.4502 10.9004L10.75 9.62402Z",fill:"currentColor"})}),r[0]=e):e=r[0],r[1]===Symbol.for("react.memo_cache_sentinel")?(t=(0,z.jsxs)("svg",{width:"20px",height:"20px",viewBox:"0 0 20 20",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[e,(0,z.jsx)("defs",{children:(0,z.jsx)("clipPath",{id:"clip0_2759_1866",children:(0,z.jsx)("rect",{width:"16",height:"16",fill:"white",transform:"translate(2 2)"})})})]}),r[1]=t):t=r[1],t}function i3(){let e,t,r=(0,S.c)(2);return r[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,z.jsx)("g",{clipPath:"url(#clip0_2759_1881)",children:(0,z.jsx)("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M3.5 7.30762V12.6924L7.30762 16.5H12.6924L16.5 12.6924V7.30762L12.6924 3.5H7.30762L3.5 7.30762ZM18 12.8994L17.9951 12.998C17.9724 13.2271 17.8712 13.4423 17.707 13.6064L13.6064 17.707L13.5332 17.7734C13.3806 17.8985 13.1944 17.9757 12.998 17.9951L12.8994 18H7.10059L7.00195 17.9951C6.80562 17.9757 6.6194 17.8985 6.4668 17.7734L6.39355 17.707L2.29297 13.6064C2.12883 13.4423 2.02756 13.2271 2.00488 12.998L2 12.8994V7.10059C2 6.83539 2.10546 6.58109 2.29297 6.39355L6.39355 2.29297C6.55771 2.12883 6.77294 2.02756 7.00195 2.00488L7.10059 2H12.8994L12.998 2.00488C13.2271 2.02756 13.4423 2.12883 13.6064 2.29297L17.707 6.39355C17.8945 6.58109 18 6.83539 18 7.10059V12.8994ZM9.25 5.75H10.75L10.75 10.75H9.25L9.25 5.75ZM10 14C10.5523 14 11 13.5523 11 13C11 12.4477 10.5523 12 10 12C9.44772 12 9 12.4477 9 13C9 13.5523 9.44772 14 10 14Z",fill:"currentColor"})}),r[0]=e):e=r[0],r[1]===Symbol.for("react.memo_cache_sentinel")?(t=(0,z.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 20 20",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[e,(0,z.jsx)("defs",{children:(0,z.jsx)("clipPath",{id:"clip0_2759_1881",children:(0,z.jsx)("rect",{width:"16",height:"16",fill:"white",transform:"translate(2 2)"})})})]}),r[1]=t):t=r[1],t}function i4(){let e,t=(0,S.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,z.jsx)("svg",{width:"20px",height:"20px",viewBox:"0 0 20 20",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,z.jsx)("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M10.5586 2.5C11.1341 2.50004 11.6588 2.8294 11.9091 3.34766L17.8076 15.5654C18.1278 16.2292 17.6442 16.9997 16.9072 17H3.09274C2.35574 16.9997 1.8721 16.2292 2.19235 15.5654L8.09079 3.34766C8.34109 2.8294 8.86583 2.50004 9.44137 2.5H10.5586ZM3.89059 15.5H16.1093L10.5586 4H9.44137L3.89059 15.5ZM9.24997 6.75H10.75L10.75 10.75H9.24997L9.24997 6.75ZM9.99997 14C10.5523 14 11 13.5523 11 13C11 12.4477 10.5523 12 9.99997 12C9.44768 12 8.99997 12.4477 8.99997 13C8.99997 13.5523 9.44768 14 9.99997 14Z",fill:"currentColor"})}),t[0]=e):e=t[0],e}function i5(){let e,t=(0,S.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,z.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 20 20",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,z.jsx)("path",{d:"M9.96484 3C13.8463 3.00018 17 6.13012 17 10C17 13.8699 13.8463 16.9998 9.96484 17C7.62404 17 5.54877 15.8617 4.27051 14.1123L3.82812 13.5068L5.03906 12.6221L5.48145 13.2275C6.48815 14.6053 8.12092 15.5 9.96484 15.5C13.0259 15.4998 15.5 13.0335 15.5 10C15.5 6.96654 13.0259 4.50018 9.96484 4.5C7.42905 4.5 5.29544 6.19429 4.63867 8.5H8V10H2.75C2.33579 10 2 9.66421 2 9.25V4H3.5V7.2373C4.57781 4.74376 7.06749 3 9.96484 3Z",fill:"currentColor"})}),t[0]=e):e=t[0],e}function i6(e){let t,r,n=(0,S.c)(3);return n[0]===Symbol.for("react.memo_cache_sentinel")?(t=(0,z.jsx)("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M8.7071 2.39644C8.31658 2.00592 7.68341 2.00592 7.29289 2.39644L4.46966 5.21966L3.93933 5.74999L4.99999 6.81065L5.53032 6.28032L7.99999 3.81065L10.4697 6.28032L11 6.81065L12.0607 5.74999L11.5303 5.21966L8.7071 2.39644ZM5.53032 9.71966L4.99999 9.18933L3.93933 10.25L4.46966 10.7803L7.29289 13.6035C7.68341 13.9941 8.31658 13.9941 8.7071 13.6035L11.5303 10.7803L12.0607 10.25L11 9.18933L10.4697 9.71966L7.99999 12.1893L5.53032 9.71966Z",fill:"currentColor"}),n[0]=t):t=n[0],n[1]!==e?(r=(0,z.jsx)("svg",{strokeLinejoin:"round",viewBox:"0 0 16 16",...e,children:t}),n[1]=e,n[2]=r):r=n[2],r}function i7(e){let t,r,n=(0,S.c)(3);return n[0]===Symbol.for("react.memo_cache_sentinel")?(t=(0,z.jsx)("span",{className:"segment-boundary-trigger-text",children:(0,z.jsx)(i6,{className:"plus-icon"})}),n[0]=t):t=n[0],n[1]!==e?(r=(0,z.jsx)("button",{...e,children:t}),n[1]=e,n[2]=r):r=n[2],r}function i8(e){let t,r,n=(0,S.c)(3),{possibleExtension:a,missingGlobalError:o}=e,i=o?`No global-error.${a} found: Add one to ensure users see a helpful message when an unexpected error occurs.`:null;return n[0]===Symbol.for("react.memo_cache_sentinel")?(t=(0,z.jsx)(ss,{}),n[0]=t):t=n[0],n[1]!==i?(r=(0,z.jsx)("span",{className:"segment-explorer-suggestions",children:(0,z.jsx)(a3,{className:"segment-explorer-suggestions-tooltip",title:i,children:t})}),n[1]=i,n[2]=r):r=n[2],r}let i9=e=>!!e.value?.type&&!!e.value?.pagePath;function se(e){let t,r,n=(0,S.c)(3),{page:a}=e;return n[0]===Symbol.for("react.memo_cache_sentinel")?(t=(0,z.jsx)(sl,{}),n[0]=t):t=n[0],n[1]!==a?(r=(0,z.jsxs)("div",{className:"segment-explorer-page-route-bar",children:[t,(0,z.jsx)("span",{className:"segment-explorer-page-route-bar-path",children:a})]}),n[1]=a,n[2]=r):r=n[2],r}function st(e){let t,r,n,a=(0,S.c)(9),{activeBoundariesCount:o,onGlobalReset:i}=e,s=o>0,l=`segment-explorer-footer-button ${!s?"segment-explorer-footer-button--disabled":""}`,c=s?i:void 0,u=!s;return a[0]===Symbol.for("react.memo_cache_sentinel")?(t=(0,z.jsx)("span",{className:"segment-explorer-footer-text",children:"Clear Segment Overrides"}),a[0]=t):t=a[0],a[1]!==o||a[2]!==s?(r=s&&(0,z.jsx)("span",{className:"segment-explorer-footer-badge",children:o}),a[1]=o,a[2]=s,a[3]=r):r=a[3],a[4]!==l||a[5]!==c||a[6]!==u||a[7]!==r?(n=(0,z.jsx)("div",{className:"segment-explorer-footer",children:(0,z.jsxs)("button",{className:l,onClick:c,disabled:u,type:"button",children:[t,r]})}),a[4]=l,a[5]=c,a[6]=u,a[7]=r,a[8]=n):n=a[8],n}function sr(e){let t,r,n,a,o,i=(0,S.c)(16),{type:s,isBuiltin:l,isOverridden:c,filePath:u,fileName:d}=e,f=`segment-explorer-file-label--${s}`,p=l&&"segment-explorer-file-label--builtin",h=c&&"segment-explorer-file-label--overridden";i[0]!==f||i[1]!==p||i[2]!==h?(t=(0,a0.cx)("segment-explorer-file-label",f,p,h),i[0]=f,i[1]=p,i[2]=h,i[3]=t):t=i[3];let m=`Open ${d} in editor`;return i[4]!==u?(r=()=>{!function({filePath:e}){let t=new URLSearchParams({file:e,isAppRelativePath:"1"});fetch(`${process.env.__NEXT_ROUTER_BASEPATH||""}/__nextjs_launch-editor?${t.toString()}`)}({filePath:u})},i[4]=u,i[5]=r):r=i[5],i[6]!==d?(n=(0,z.jsx)("span",{className:"segment-explorer-file-label-text",children:d}),i[6]=d,i[7]=n):n=i[7],i[8]!==l?(a=l?(0,z.jsx)(ss,{"aria-hidden":!0}):(0,z.jsx)(oF.l,{className:"code-icon","aria-hidden":!0}),i[8]=l,i[9]=a):a=i[9],i[10]!==t||i[11]!==m||i[12]!==r||i[13]!==n||i[14]!==a?(o=(0,z.jsxs)("button",{type:"button",className:t,"aria-label":m,onClick:r,children:[n,a]}),i[10]=t,i[11]=m,i[12]=r,i[13]=n,i[14]=a,i[15]=o):o=i[15],o}function sn(e){let t,r,n,a,o,i,s,l,c=(0,S.c)(17),{page:u}=e,d=(0,oV.j1)();c[0]!==d?(t=function e(t){let r=0;return t.value?.setBoundaryType&&null!==t.value.boundaryType&&!iJ(t.value.type)&&r++,Object.values(t.children).forEach(t=>{t&&(r+=e(t))}),r}(d),c[0]=d,c[1]=t):t=c[1];let f=t;c[2]!==d?(r=()=>{!function e(t){t.value?.setBoundaryType&&t.value.setBoundaryType(null),Object.values(t.children).forEach(t=>{t&&e(t)})}(d)},c[2]=d,c[3]=r):r=c[3];let p=r;return c[4]===Symbol.for("react.memo_cache_sentinel")?(n={display:"flex",flexDirection:"column",height:"100%"},c[4]=n):n=c[4],c[5]!==u?(a=(0,z.jsx)(se,{page:u}),c[5]=u,c[6]=a):a=c[6],c[7]===Symbol.for("react.memo_cache_sentinel")?(o={flex:"1 1 auto",overflow:"auto"},c[7]=o):o=c[7],c[8]!==d?(i=(0,z.jsx)("div",{className:"segment-explorer-content","data-nextjs-devtool-segment-explorer":!0,style:o,children:(0,z.jsx)(so,{node:d,level:0,segment:""})}),c[8]=d,c[9]=i):i=c[9],c[10]!==f||c[11]!==p?(s=(0,z.jsx)(st,{activeBoundariesCount:f,onGlobalReset:p}),c[10]=f,c[11]=p,c[12]=s):s=c[12],c[13]!==a||c[14]!==i||c[15]!==s?(l=(0,z.jsxs)("div",{"data-nextjs-devtools-panel-segments-explorer":!0,style:n,children:[a,i,s]}),c[13]=a,c[14]=i,c[15]=s,c[16]=l):l=c[16],l}let sa="global-error";function so(e){let t,r,n,a,o,i,s,l,c,u,d,f,p=(0,S.c)(38),{segment:h,node:m,level:g}=e;p[0]!==m.children?(t=Object.keys(m.children),p[0]=m.children,p[1]=t):t=p[1];let v=t;p[2]!==v||p[3]!==m.children?(r=[],v.forEach(e=>{let t=m.children[e];if(!t||!t.value)return;let n=i0(t.value.type),a=n===sa;(a&&!t.value.pagePath.startsWith(iY)||!a&&iJ(t.value.type))&&r.push(n)}),p[2]=v,p[3]=m.children,p[4]=r):r=p[4];let x=0===g&&!r.includes(sa);if(p[5]!==v||p[6]!==g||p[7]!==m.children||p[8]!==h){let e;p[16]!==m.children?(e=(e,t)=>{let r=e.includes("."),n=t.includes(".");if(r&&!n)return -1;if(!r&&n)return 1;if(r&&n){let r=m.children[e]?.value?.type,n=m.children[t]?.value?.type,a=si,o=a(r),i=a(n);if(o!==i)return o-i;let s=m.children[e]?.value?.pagePath||"",l=m.children[t]?.value?.pagePath||"";return s.localeCompare(l)}return e.localeCompare(t)},p[16]=m.children,p[17]=e):e=p[17];let t=v.sort(e);for(let e of(s=0!==g||h?h:"app",i=[],a=[],t)){let t=m.children[e];if(t){if(i9(t)){a.push(e);continue}i.push(e)}}c=iX(a[0]||"").split(".").pop()||"js",o=null;for(let e=t.length-1;e>=0;e--){let r=m.children[t[e]];if(r&&r.value&&!iJ(r.value.type)){o=r;break}}let r=null;for(let e of t){let t=m.children[e];if(t&&t.value&&iJ(t.value.type)){r=t;break}}o=o||r,l=a.length>0,n={"not-found":null,loading:null,error:null,"global-error":null},a.forEach(e=>{let t=m.children[e];if(t&&t.value&&iJ(t.value.type)){let e=i0(t.value.type);e in n&&(n[e]=t.value.pagePath||null)}}),p[5]=v,p[6]=g,p[7]=m.children,p[8]=h,p[9]=n,p[10]=a,p[11]=o,p[12]=i,p[13]=s,p[14]=l,p[15]=c}else n=p[9],a=p[10],o=p[11],i=p[12],s=p[13],l=p[14],c=p[15];return p[18]!==n||p[19]!==a||p[20]!==o||p[21]!==s||p[22]!==l||p[23]!==g||p[24]!==x||p[25]!==m||p[26]!==c||p[27]!==h?(u=l&&(0,z.jsx)("div",{className:"segment-explorer-item","data-nextjs-devtool-segment-explorer-segment":h+"-"+g,children:(0,z.jsx)("div",{className:"segment-explorer-item-row",style:{...{paddingLeft:`${(g+1)*8}px`}},children:(0,z.jsx)("div",{className:"segment-explorer-item-row-main",children:(0,z.jsxs)("div",{className:"segment-explorer-filename",children:[s&&(0,z.jsxs)("span",{className:"segment-explorer-filename--path",children:[s,(0,z.jsx)("small",{children:"/"})]}),x&&(0,z.jsx)(i8,{possibleExtension:c,missingGlobalError:x}),a.length>0&&(0,z.jsx)("span",{className:"segment-explorer-files",children:a.map(e=>{let t=m.children[e];if(!t||!t.value||iJ(t.value.type))return null;let r=t.value.pagePath,n=r.split("/").pop()||"",a=r.startsWith(iY),o=iX(n),i=a?`The default Next.js ${t.value.type} is being shown. You can customize this page by adding your own ${o} file to the app/ directory.`:null,s=null!==t.value.boundaryType;return(0,z.jsx)(a3,{className:"segment-explorer-file-label-tooltip--"+(a?"lg":"sm"),direction:a?"right":"top",title:i,offset:12,children:(0,z.jsx)(sr,{type:t.value.type,isBuiltin:a,isOverridden:s,filePath:r,fileName:o})},e)})}),o&&o.value&&(0,z.jsx)(i1,{nodeState:o.value,boundaries:n})]})})})}),p[18]=n,p[19]=a,p[20]=o,p[21]=s,p[22]=l,p[23]=g,p[24]=x,p[25]=m,p[26]=c,p[27]=h,p[28]=u):u=p[28],p[29]!==i||p[30]!==l||p[31]!==g||p[32]!==m||p[33]!==h?(d=i.map(e=>{let t=m.children[e];if(!t)return null;let r=l?e:h+" / "+e;return(0,z.jsx)(so,{segment:r,node:t,level:l?g+1:g},e)}),p[29]=i,p[30]=l,p[31]=g,p[32]=m,p[33]=h,p[34]=d):d=p[34],p[35]!==u||p[36]!==d?(f=(0,z.jsxs)(z.Fragment,{children:[u,d]}),p[35]=u,p[36]=d,p[37]=f):f=p[37],f}function si(e){return e?"layout"===e?1:"template"===e?2:"page"===e?3:iJ(e)?4:5:5}function ss(e){let t,r,n,a=(0,S.c)(4);return a[0]===Symbol.for("react.memo_cache_sentinel")?(t=(0,z.jsx)("path",{d:"M14 8C14 11.3137 11.3137 14 8 14C4.68629 14 2 11.3137 2 8C2 4.68629 4.68629 2 8 2C11.3137 2 14 4.68629 14 8Z",fill:"var(--color-gray-400)"}),r=(0,z.jsx)("path",{d:"M7.75 7C8.30228 7.00001 8.75 7.44772 8.75 8V11.25H7.25V8.5H6.25V7H7.75ZM8 4C8.55228 4 9 4.44772 9 5C9 5.55228 8.55228 6 8 6C7.44772 6 7 5.55228 7 5C7 4.44772 7.44772 4 8 4Z",fill:"var(--color-gray-900)"}),a[0]=t,a[1]=r):(t=a[0],r=a[1]),a[2]!==e?(n=(0,z.jsxs)("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",...e,children:[t,r]}),a[2]=e,a[3]=n):n=a[3],n}function sl(){let e,t=(0,S.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,z.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 20 20",fill:"var(--color-gray-600)",xmlns:"http://www.w3.org/2000/svg",children:(0,z.jsx)("path",{d:"M4.5 11.25C4.5 11.3881 4.61193 11.5 4.75 11.5H14.4395L11.9395 9L13 7.93945L16.7803 11.7197L16.832 11.7764C17.0723 12.0709 17.0549 12.5057 16.7803 12.7803L13 16.5605L11.9395 15.5L14.4395 13H4.75C3.7835 13 3 12.2165 3 11.25V4.25H4.5V11.25Z"})}),t[0]=e):e=t[0],e}function sc(e){let t,r,n,a,o,i,s,l,c,u=(0,S.c)(17),{title:d,children:f,onClose:p,ref:h}=e,{setPanel:m}=e1();return u[0]===Symbol.for("react.memo_cache_sentinel")?(t={width:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 20px",userSelect:"none",WebkitUserSelect:"none",borderBottom:"1px solid var(--color-gray-alpha-400)"},u[0]=t):t=u[0],u[1]===Symbol.for("react.memo_cache_sentinel")?(r={margin:0,fontSize:"14px",color:"var(--color-text-primary)",fontWeight:"normal"},u[1]=r):r=u[1],u[2]!==d?(n=(0,z.jsx)("h3",{style:r,children:d}),u[2]=d,u[3]=n):n=u[3],u[4]!==p||u[5]!==m?(a=()=>{p?p():m("panel-selector")},u[4]=p,u[5]=m,u[6]=a):a=u[6],u[7]===Symbol.for("react.memo_cache_sentinel")?(o={background:"none",border:"none",cursor:"pointer",padding:"4px",marginRight:"-8px",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"4px",color:"var(--color-gray-900)"},i=(0,z.jsx)(su,{}),u[7]=o,u[8]=i):(o=u[7],i=u[8]),u[9]!==a?(s=(0,z.jsx)("button",{id:"_next-devtools-panel-close",className:"dev-tools-info-close-button",onClick:a,"aria-label":"Close devtools panel",style:o,children:i}),u[9]=a,u[10]=s):s=u[10],u[11]===Symbol.for("react.memo_cache_sentinel")?(l=(0,z.jsx)("style",{children:(0,C.A)`
        .dev-tools-info-close-button:focus-visible {
          outline: var(--focus-ring);
        }
      `}),u[11]=l):l=u[11],u[12]!==f||u[13]!==h||u[14]!==n||u[15]!==s?(c=(0,z.jsxs)("div",{style:t,ref:h,children:[n,f,s,l]}),u[12]=f,u[13]=h,u[14]=n,u[15]=s,u[16]=c):c=u[16],c}function su(e){let t,r,n,a=(0,S.c)(4),{size:o}=e,i=void 0===o?22:o;return a[0]===Symbol.for("react.memo_cache_sentinel")?(t=(0,z.jsx)("path",{d:"M18 6 6 18"}),r=(0,z.jsx)("path",{d:"m6 6 12 12"}),a[0]=t,a[1]=r):(t=a[0],r=a[1]),a[2]!==i?(n=(0,z.jsxs)("svg",{xmlns:"http://www.w3.org/2000/svg",width:i,height:i,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[t,r]}),a[2]=i,a[3]=n):n=a[3],n}function sd(){let e,t=(0,S.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,z.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 20 20",fill:"none",children:(0,z.jsx)("path",{fill:"currentColor",fillRule:"evenodd",d:"m9.7 3.736.045-.236h.51l.044.236a2.024 2.024 0 0 0 1.334 1.536c.19.066.375.143.554.23.618.301 1.398.29 2.03-.143l.199-.136.36.361-.135.199a2.024 2.024 0 0 0-.143 2.03c.087.179.164.364.23.554.224.65.783 1.192 1.536 1.334l.236.044v.51l-.236.044a2.024 2.024 0 0 0-1.536 1.334 4.95 4.95 0 0 1-.23.554 2.024 2.024 0 0 0 .143 2.03l.136.199-.361.36-.199-.135a2.024 2.024 0 0 0-2.03-.143c-.179.087-.364.164-.554.23a2.024 2.024 0 0 0-1.334 1.536l-.044.236h-.51l-.044-.236a2.024 2.024 0 0 0-1.334-1.536 4.952 4.952 0 0 1-.554-.23 2.024 2.024 0 0 0-2.03.143l-.199.136-.36-.361.135-.199a2.024 2.024 0 0 0 .143-2.03 4.958 4.958 0 0 1-.23-.554 2.024 2.024 0 0 0-1.536-1.334l-.236-.044v-.51l.236-.044a2.024 2.024 0 0 0 1.536-1.334 4.96 4.96 0 0 1 .23-.554 2.024 2.024 0 0 0-.143-2.03l-.136-.199.361-.36.199.135a2.024 2.024 0 0 0 2.03.143c.179-.087.364-.164.554-.23a2.024 2.024 0 0 0 1.334-1.536ZM8.5 2h3l.274 1.46c.034.185.17.333.348.394.248.086.49.186.722.3.17.082.37.074.526-.033l1.226-.839 2.122 2.122-.84 1.226a.524.524 0 0 0-.032.526c.114.233.214.474.3.722.061.177.21.314.394.348L18 8.5v3l-1.46.274a.524.524 0 0 0-.394.348 6.47 6.47 0 0 1-.3.722.524.524 0 0 0 .033.526l.839 1.226-2.122 2.122-1.226-.84a.524.524 0 0 0-.526-.032 6.477 6.477 0 0 1-.722.3.524.524 0 0 0-.348.394L11.5 18h-3l-.274-1.46a.524.524 0 0 0-.348-.394 6.477 6.477 0 0 1-.722-.3.524.524 0 0 0-.526.033l-1.226.839-2.122-2.122.84-1.226a.524.524 0 0 0 .032-.526 6.453 6.453 0 0 1-.3-.722.524.524 0 0 0-.394-.348L2 11.5v-3l1.46-.274a.524.524 0 0 0 .394-.348c.086-.248.186-.49.3-.722a.524.524 0 0 0-.033-.526l-.839-1.226 2.122-2.122 1.226.84a.524.524 0 0 0 .526.032 6.46 6.46 0 0 1 .722-.3.524.524 0 0 0 .348-.394L8.5 2Zm3 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Zm1.5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",clipRule:"evenodd"})}),t[0]=e):e=t[0],e}function sf(){let e,t=(0,S.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,z.jsx)("svg",{width:"20px",height:"20px",viewBox:"0 0 20 20",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,z.jsx)("circle",{cx:"10",cy:"10",r:"7",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeDasharray:"32 12",opacity:"0.8",children:(0,z.jsx)("animateTransform",{attributeName:"transform",type:"rotate",from:"0 10 10",to:"360 10 10",dur:"1s",repeatCount:"indefinite"})})}),t[0]=e):e=t[0],e}var sp=r("./src/next-devtools/dev-overlay/components/instant-navs/instant-nav-cookie.ts"),sh=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/components/instant-navs/instant-navs-panel.css"),sm={};sm.styleTagTransform=y(),sm.setAttributes=g(),sm.insert=h(),sm.domAPI=f(),sm.insertStyleElement=x(),u()(sh.A,sm),sh.A&&sh.A.locals&&sh.A.locals;let sg="next-instant-navigation-testing",sv="idle",sx=new Set;function sb(e){if(sv!==e)for(let t of(sv=e,sx))t()}function sy(e){return sx.add(e),()=>sx.delete(e)}function sw(){return sv}function sk(e){return"restarting"===e}function s_(){return[0,`p${Math.random()}`]}function sj(e){"undefined"!=typeof document&&(document.cookie=`${sg}=${JSON.stringify(e)}; Path=/`)}function sS(){"undefined"!=typeof document&&(document.cookie=`${sg}=; Path=/; Max-Age=0`)}function sC(){sb("idle"),sS()}function sE(){let e,t,r,n,a,o,i,s,l,c,u,d,f,p,h,m,g,v=(0,S.c)(37),{dispatch:x}=(0,R.OS)(),{panel:b}=e1(),y=(0,sp.Vi)();v[0]!==x?(e=()=>()=>{sb("idle"),x({type:ec.u6})},t=[x],v[0]=x,v[1]=e,v[2]=t):(e=v[1],t=v[2]),(0,E.useEffect)(e,t),v[3]!==x||v[4]!==b?(r=()=>{"instant-navs"!==b&&(sC(),x({type:ec.u6}))},n=[b,x],v[3]=x,v[4]=b,v[5]=r,v[6]=n):(r=v[5],n=v[6]),(0,E.useEffect)(r,n),v[7]!==y?.state?(a=()=>{"restarting"===sv&&y?.state==="pending"&&sb("idle")},v[7]=y?.state,v[8]=a):a=v[8];let w=y?.state;v[9]!==w?(o=[w],v[9]=w,v[10]=o):o=v[10],(0,E.useEffect)(a,o);let k=function(e){let t,r=(0,S.c)(3),n=(0,E.useSyncExternalStore)(sy,sw,sw);if(r[0]!==e||r[1]!==n)t=sk(n)?n:e?.state==="spa"?"spa":e?.state==="mpa"?"mpa":null!==e?"pending":"idle",r[0]=e,r[1]=n,r[2]=t;else t=r[2];return t}(y);if(v[11]!==k)i=sk(k)?"pending":k,v[11]=k,v[12]=i;else i=v[12];let _=i,j="idle"!==k,C="instant-navs"!==b,[T,N]=(0,E.useState)(_);C||T===_||N(_),v[13]!==y?(s=y?.state==="spa"?(0,sp.pt)(y.fromTree):null,v[13]=y,v[14]=s):s=v[14];let I=s;v[15]!==y?(l=y?.state==="spa"&&null!==y.toTree?(0,sp.pt)(y.toTree):null,v[15]=y,v[16]=l):l=v[16];let P=l,[L,O]=(0,E.useState)(I),[M,A]=(0,E.useState)(P);null!==I&&I!==L&&O(I),null!==P&&P!==M&&A(P);let D=I??L,q=P??M;v[17]===Symbol.for("react.memo_cache_sentinel")?(c=async function(){sb("restarting");let e=s_(),t="undefined"!=typeof cookieStore?new Promise(e=>{cookieStore.addEventListener("change",function t(r){for(let n of r.deleted)if(n.name===sg)return void(cookieStore.removeEventListener("change",t),e())})}):Promise.resolve();sS(),await t,sj(e)},v[17]=c):c=v[17];let $=c;v[18]!==j?(u=function(){j?sC():sj(s_())},v[18]=j,v[19]=u):u=v[19];let F=u;v[20]===Symbol.for("react.memo_cache_sentinel")?(d={exitDelay:400},v[20]=d):d=v[20];let{mounted:U}=eM("idle"!==k,d),[Z,V]=(0,E.useState)(k);k!==Z&&["pending","mpa","spa"].includes(k)&&V(k);let B=225*("idle"!==k),[H,W]=(0,E.useState)(b),[K,G]=(0,E.useState)(null);H!==b&&(W(b),G("instant-navs"===b?null:B));let Y=null!==K?K:B;return v[21]!==Y?(f={transition:"height 400ms cubic-bezier(0.36, 0.66, 0.04, 1)",height:Y},v[21]=Y,v[22]=f):f=v[22],v[23]!==U||v[24]!==Z||v[25]!==D||v[26]!==q?(p=U&&(0,z.jsx)("div",{style:{height:225},children:"pending"===Z?(0,z.jsxs)("div",{className:" instant-nav-state--pending",children:[(0,z.jsxs)("div",{className:"instant-nav-waiting-status",children:[(0,z.jsx)("span",{className:"instant-nav-waiting-status-dot"}),(0,z.jsx)("h3",{className:"instant-nav-waiting-status-title",children:"Waiting for navigation..."})]}),(0,z.jsx)("p",{className:"instant-nav-waiting-description",children:"Click any link or refresh the page to inspect the shell."})]}):"mpa"===Z?(0,z.jsxs)("div",{className:"",children:[(0,z.jsx)(sT,{onClick:$}),(0,z.jsxs)("div",{className:"instant-nav-state-details",children:[(0,z.jsxs)("h3",{className:"instant-nav-state-title",children:["Loading shell",(0,z.jsx)("span",{className:"instant-nav-state-title-type",children:"Page load"})]}),(0,z.jsx)("p",{className:"instant-nav-state-description",children:"You're viewing the shell for this page's initial load."}),(0,z.jsx)(sI,{label:"Target",value:"undefined"==typeof window?"/":window.location.pathname+window.location.search})]})]}):"spa"===Z?(0,z.jsxs)("div",{className:"",children:[(0,z.jsx)(sT,{onClick:$}),(0,z.jsxs)("div",{className:"instant-nav-state-details",children:[(0,z.jsxs)("h3",{className:"instant-nav-state-title",children:["Loading shell",(0,z.jsx)("span",{className:"instant-nav-state-title-type",children:"Client nav"})]}),(0,z.jsx)("p",{className:"instant-nav-state-description",children:"You're viewing the shell for the current navigation."}),(0,z.jsxs)("div",{className:"instant-nav-state-url-list",children:[null!==D?(0,z.jsx)(sI,{label:"Source",value:D}):null,null!==q?(0,z.jsx)(sI,{label:"Target",value:q}):null]})]})]}):null}),v[23]=U,v[24]=Z,v[25]=D,v[26]=q,v[27]=p):p=v[27],v[28]!==f||v[29]!==p?(h=(0,z.jsx)("div",{className:"instant-nav-content",children:(0,z.jsx)("div",{className:"instant-nav-content-container",style:f,children:p})}),v[28]=f,v[29]=p,v[30]=h):h=v[30],v[31]!==j||v[32]!==F?(m=(0,z.jsx)(sN,{checked:j,onClick:F}),v[31]=j,v[32]=F,v[33]=m):m=v[33],v[34]!==h||v[35]!==m?(g=(0,z.jsxs)("div",{className:"instant-nav-panel",children:[h,m]}),v[34]=h,v[35]=m,v[36]=g):g=v[36],g}function sT(e){let t,r,n,a,o=(0,S.c)(5),{onClick:i}=e;return o[0]===Symbol.for("react.memo_cache_sentinel")?(t=(0,z.jsx)(sz,{}),r=(0,z.jsx)("span",{children:"Debugger paused"}),o[0]=t,o[1]=r):(t=o[0],r=o[1]),o[2]===Symbol.for("react.memo_cache_sentinel")?(n=(0,z.jsx)(sP,{}),o[2]=n):n=o[2],o[3]!==i?(a=(0,z.jsxs)("div",{className:"instant-nav-debugger-paused",children:[t,r,(0,z.jsxs)("button",{type:"button",className:"instant-nav-debugger-paused-button",onClick:i,"aria-label":"Resume",children:["Resume",n]})]}),o[3]=i,o[4]=a):a=o[4],a}function sN(e){let t,r,n,a=(0,S.c)(5),{checked:o,onClick:i}=e;return a[0]===Symbol.for("react.memo_cache_sentinel")?(t=(0,z.jsxs)("div",{className:"instant-nav-pause-copy",children:[(0,z.jsx)("label",{htmlFor:"instant-nav-pause-toggle",children:"Pause on navigations"}),(0,z.jsx)("p",{children:"When enabled, every navigation will pause so you can inspect the loading shell before resuming."})]}),a[0]=t):t=a[0],a[1]===Symbol.for("react.memo_cache_sentinel")?(r=(0,z.jsx)("span",{className:"instant-nav-pause-toggle-thumb"}),a[1]=r):r=a[1],a[2]!==o||a[3]!==i?(n=(0,z.jsxs)("div",{className:"instant-nav-pause-control",children:[t,(0,z.jsx)("button",{id:"instant-nav-pause-toggle",type:"button",role:"switch","aria-checked":o,"aria-label":"Pause on navigations",className:"instant-nav-pause-toggle",onClick:i,children:r})]}),a[2]=o,a[3]=i,a[4]=n):n=a[4],n}function sI(e){let t,r,n,a=(0,S.c)(7),{label:o,value:i}=e;return a[0]!==o?(t=(0,z.jsx)("span",{className:"instant-nav-url-label",children:o}),a[0]=o,a[1]=t):t=a[1],a[2]!==i?(r=(0,z.jsx)("span",{className:"instant-nav-url-value",title:i,children:i}),a[2]=i,a[3]=r):r=a[3],a[4]!==t||a[5]!==r?(n=(0,z.jsxs)("div",{className:"instant-nav-url-row",children:[t,r]}),a[4]=t,a[5]=r,a[6]=n):n=a[6],n}function sz(){let e,t=(0,S.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,z.jsx)("svg",{viewBox:"0 0 16 16",height:"16",width:"16","aria-hidden":"true",style:{color:"currentcolor"},children:(0,z.jsx)("path",{fill:"currentColor",fillRule:"evenodd",d:"M8 14.5a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16M6.25 7h1.5a1 1 0 0 1 1 1v4.25h-1.5V8.5h-1zM8 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2",clipRule:"evenodd"})}),t[0]=e):e=t[0],e}function sP(){let e,t=(0,S.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,z.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 20 20",fill:"currentColor",width:"12",height:"12","aria-hidden":"true",children:(0,z.jsx)("path",{d:"M6.3 2.84A1.5 1.5 0 0 0 4 4.11v11.78a1.5 1.5 0 0 0 2.3 1.27l9.344-5.891a1.5 1.5 0 0 0 0-2.538L6.3 2.841Z"})}),t[0]=e):e=t[0],e}let sR=E.forwardRef(function(e,t){let{render:r,className:n,...a}=e,{setAnchor:o,actionsRef:i,internalBackdropRef:s,backdropRef:l,positionerRef:c,allowMouseUpTriggerRef:u}=ii(!1),d=E.useRef(null),f=E.useRef(null),p=aj(),h=aj(),m=E.useRef(!1),g=tA((e,t,r)=>{let n=r.type.startsWith("touch");o({getBoundingClientRect:()=>DOMRect.fromRect({width:10*!!n,height:10*!!n,x:e,y:t})}),m.current=!1,i.current?.setOpen(!0,r),h.start(500,()=>{m.current=!0})}),v=tA(e=>{u.current=!0,aS(e),g(e.clientX,e.clientY,e.nativeEvent),ru(d.current).addEventListener("mouseup",e=>{u.current=!1,!m.current||(h.clear(),m.current=!1,an(c.current,aa(e))||i.current?.setOpen(!1,e,"cancel-open"))},{once:!0})}),x=tA(e=>{if(u.current=!1,1===e.touches.length){e.stopPropagation();let t=e.touches[0];f.current={x:t.clientX,y:t.clientY},p.start(500,()=>{f.current&&g(f.current.x,f.current.y,e.nativeEvent)})}}),b=tA(e=>{if(p.isStarted()&&f.current&&1===e.touches.length){let t=e.touches[0],r=Math.abs(t.clientX-f.current.x),n=Math.abs(t.clientY-f.current.y);(r>10||n>10)&&p.clear()}}),y=tA(()=>{p.clear(),f.current=null});return E.useEffect(()=>{function e(e){let t=aa(e);(an(d.current,t)||an(s.current,t)||an(l.current,t))&&e.preventDefault()}let t=ru(d.current);return t.addEventListener("contextmenu",e),()=>{t.removeEventListener("contextmenu",e)}},[l,s]),tN("div",e,{ref:[d,t],props:[{onContextMenu:v,onTouchStart:x,onTouchMove:b,onTouchEnd:y,onTouchCancel:y,style:{WebkitTouchCallout:"none"}},a]})}),sL=E.forwardRef(function(e,t){let{className:r,render:n,orientation:a="horizontal",...o}=e;return tN("div",e,{state:E.useMemo(()=>({orientation:a}),[a]),ref:t,props:[{role:"separator","aria-orientation":a},o]})});function sO(e){let[t,r]=E.useState({getBoundingClientRect:()=>DOMRect.fromRect({width:0,height:0,x:0,y:0})}),n=E.useRef(null),a=E.useRef(null),o=E.useRef(null),i=E.useRef(null),s=E.useRef(!0),l=na(),c=E.useMemo(()=>({anchor:t,setAnchor:r,actionsRef:o,backdropRef:n,internalBackdropRef:a,positionerRef:i,allowMouseUpTriggerRef:s,rootId:l}),[t,l]);return(0,z.jsx)(io.Provider,{value:c,children:(0,z.jsx)(o5.Provider,{value:void 0,children:(0,z.jsx)(iu,{...e})})})}let sM={...tc,...e9},sA=E.forwardRef(function(e,t){let{className:r,render:n,...a}=e,{open:o,mounted:i,transitionStatus:s,lastOpenChangeReason:l}=o6(),c=ii(),u=E.useMemo(()=>({open:o,transitionStatus:s}),[o,s]);return tN("div",e,{ref:c?.backdropRef?[t,c.backdropRef]:t,state:u,customStyleHookMapping:sM,props:[{role:"presentation",hidden:!i,style:{pointerEvents:"trigger-hover"===l?"none":void 0,userSelect:"none",WebkitUserSelect:"none"}},a]})}),sD=E.createContext(void 0),sq=((l={}).checked="data-checked",l.unchecked="data-unchecked",l.disabled="data-disabled",l.highlighted="data-highlighted",l),s$={checked:e=>e?{[sq.checked]:""}:{[sq.unchecked]:""},...e9},sF=E.memo(E.forwardRef(function(e,t){let{checked:r,defaultChecked:n,onCheckedChange:a,className:o,closeOnClick:i,disabled:s=!1,highlighted:l,id:c,menuEvents:u,itemProps:d,render:f,allowMouseUpTriggerRef:p,typingRef:h,nativeButton:m,...g}=e,[v,x]=aA({controlled:r,default:n??!1,name:"MenuCheckboxItem",state:"checked"}),{getItemProps:b,itemRef:y}=iW({closeOnClick:i,disabled:s,highlighted:l,id:c,menuEvents:u,allowMouseUpTriggerRef:p,typingRef:h,nativeButton:m,itemMetadata:iH}),w=E.useMemo(()=>({disabled:s,highlighted:l,checked:v}),[s,l,v]),k=tN("div",e,{state:w,customStyleHookMapping:s$,props:[d,{role:"menuitemcheckbox","aria-checked":v,onClick:e=>{x(e=>!e),a?.(!v,e.nativeEvent)}},g,b],ref:[y,t]});return(0,z.jsx)(sD.Provider,{value:w,children:k})})),sU=E.forwardRef(function(e,t){let{id:r,label:n,closeOnClick:a=!1,nativeButton:o=!1,...i}=e,s=E.useRef(null),l=iv({label:n}),c=tf(t,l.ref,s),{itemProps:u,activeIndex:d,allowMouseUpTriggerRef:f,typingRef:p}=o6(),h=iV(r),m=l.index===d,{events:g}=E.useContext(ns);return(0,z.jsx)(sF,{...i,id:h,ref:c,highlighted:m,menuEvents:g,itemProps:u,allowMouseUpTriggerRef:f,typingRef:p,closeOnClick:a,nativeButton:o})});var sZ=r("./src/shared/lib/request-insights.ts");function sV(e,t,r=48,n=36){if(!e)return{fullUrl:"Unknown URL",path:"Unknown URL",originKind:"unknown",originLabel:"Origin unavailable"};let a=function(e){if(e)try{let t=new URL(e);return sH(t)?t:void 0}catch{return}}(t);try{let t=a?new URL(e,a):new URL(e);if(!sH(t))return{fullUrl:e,path:sB(e,r),originKind:"unknown",originLabel:"Origin unavailable"};let o=a?.origin===t.origin,i=a?o?"same-origin":"external":"unknown",s=a?.protocol===t.protocol?t.host:t.origin;return{fullUrl:t.href,path:sB(`${t.pathname}${t.search}`,r),originKind:i,originLabel:"same-origin"===i?"Same origin":"external"===i?`External origin \xb7 ${sB(s,n)}`:sB(t.origin,n)}}catch{return{fullUrl:e,path:sB(e,r),originKind:"unknown",originLabel:"Origin unavailable"}}}function sB(e,t){if(t<=0)return"";let r=Array.from(e);if(r.length<=t)return e;if(1===t)return"…";let n=t-1,a=Math.floor(n/2),o=n-a;return`${r.slice(0,a).join("")}…${r.slice(-o).join("")}`}function sH(e){return"http:"===e.protocol||"https:"===e.protocol}function sW(e){return void 0===e?"-":0===e?"0 ms":e>0&&e<.1?"<0.1 ms":e<2?`${e.toFixed(1)} ms`:e<1e3?`${Math.round(e)} ms`:`${(e/1e3).toFixed(2)} s`}var sK=r("./src/shared/lib/request-insights-summary.ts");let sG=[{label:"Request type",options:[{value:"source:page",label:"Page or navigation"},{value:"source:api",label:"API"},{value:"source:image",label:"Image optimization"},{value:"source:asset",label:"Static asset"},{value:"source:unknown",label:"Unknown type"}]},{label:"Page response",options:[{value:"representation:html",label:"HTML"},{value:"representation:rsc",label:"RSC"},{value:"representation:unknown",label:"Unavailable"}]},{label:"Activity",options:[{value:"activity:proxy",label:"Matched proxy"},{value:"activity:instant-insights",label:"Instant Insights"}]},{label:"Status",options:[{value:"status:error",label:"Recorded error"},{value:"status:http-4xx",label:"HTTP 4xx"},{value:"status:http-5xx",label:"HTTP 5xx"}]},{label:"Fetches",options:[{value:"fetches:present",label:"Has fetches"},{value:"fetches:none",label:"No fetches"}]},{label:"Fetch cache",options:[{value:"cache:hit",label:"Hit"},{value:"cache:miss",label:"Miss"},{value:"cache:skip",label:"Skip"},{value:"cache:none",label:"No cache activity"}]}];function sY(e){return e.url??e.route??e.requestId}function sX(e){if(!e.startsWith("/"))return;let t=e.split("/").slice(1);""===t.at(-1)&&t.pop();let r=[];for(let e of t){let t=function(e){try{return decodeURIComponent(e)}catch{return}}(e);if(void 0===t)return;r.push(t)}return r}function sQ(e,t){if(null!==t&&e.some(e=>(0,sZ.v6)(e)===t))return t;let r=e[0];return r?(0,sZ.v6)(r):null}function sJ(e){return"request"!==(0,sZ.oc)(e)}let s0={page:{type:"page",label:"Page",accessibleLabel:"Page request"},"page-load":{type:"page-load",label:"Page load",accessibleLabel:"Page load"},rsc:{type:"rsc",label:"RSC",accessibleLabel:"React Server Component request"},api:{type:"api",label:"API",accessibleLabel:"API request"},image:{type:"image",label:"Image",accessibleLabel:"Image optimization request"},asset:{type:"asset",label:"Asset",accessibleLabel:"Static asset request"},proxy:{type:"proxy",label:"Proxy",accessibleLabel:"Proxy request"},"instant-insights":{type:"instant-insights",label:"Instant",accessibleLabel:"Instant Insights activity"},unknown:{type:"unknown",label:"Unknown",accessibleLabel:"Unclassified request"}};function s1(e,t=!1){switch((0,sZ.hg)(e)){case"page":if(!0===(0,sK.E7)(e))return s0.rsc;return s0[t?"page-load":"page"];case"app-route":case"pages-api":return s0.api;case"image":return s0.image;case"asset":return s0.asset;case"proxy":return s0.proxy;case"instant-insights":return s0["instant-insights"];case"unknown":return s0.unknown}}function s2(e){let t=s1(e);if("instant-insights"===t.type)return t.accessibleLabel;switch(function(e){switch((0,sZ.hg)(e)){case"page":{let t=(0,sK.E7)(e);return!0===t?"rsc":!1===t?"html":"unknown"}case"unknown":return"unknown";case"app-route":case"pages-api":case"image":case"asset":case"proxy":case"instant-insights":return"not-applicable"}}(e)){case"html":return"HTML request";case"rsc":return"RSC request";case"not-applicable":case"unknown":return t.accessibleLabel}}let s3="AppRender.fetch",s4="LoadComponents.loadComponents",s5="Middleware.execute",s6=new Set(["BaseServer.handleRequest",s5,"DevBundlerService.ensurePage","BaseServer.render",s4,"LoadComponents.loadRouteModule","RouteModule.prepare","AppRouteRouteModule.loadUserland","AppRender.prepareAppPageResponse","AppRender.initializeRender","AppRender.getBodyResult","NextNodeServer.createComponentTree","AppRender.startRSCStream","AppRender.renderRSCResponse","AppRender.waitForRSC","AppRender.renderToNodeFizzStream","AppRender.waitForHTMLCompletion","AppRender.instantInsights","AppRender.instantInsights.prepareValidation","AppRender.instantInsights.runValidation","AppRender.instantInsights.warmup","AppRender.instantInsights.staticShell","AppRender.instantInsights.validate",s3,"NextNodeServer.waitForFirstResponseChunk","NextNodeServer.startResponse","Render.getServerSideProps","Render.getStaticProps","Render.renderDocument","Node.runHandler","AppRouteRouteHandlers.runHandler","ResolveMetadata.generateMetadata","ResolveMetadata.generateViewport"]),s7=/\bFizz\b/gi,s8=/\bFlight\b/gi,s9={api:"API",fizz:"HTML",flight:"RSC",html:"HTML",http:"HTTP",https:"HTTPS",id:"ID",node:"Node",rsc:"RSC",url:"URL"};function le(e,t){let r=t.startTime+t.durationMs,n=Math.max(e.startTime,t.startTime),a=Math.min(e.startTime+(e.durationMs??0),r),o=Math.min(Math.max(n-t.startTime,0),t.durationMs),i=Math.min(o/t.durationMs*100,100),s=Math.min(Math.max((a-n)/t.durationMs*100,0),100-i);return{left:i,width:s,offsetMs:o}}function lt(e,t){return e.startTime-t.startTime||(t.durationMs??0)-(e.durationMs??0)||e.id.localeCompare(t.id)}function lr(e){return e.attributes?.["next.span_type"]===s3}function ln(e){let t=e.attributes?.["next.fetch.idx"];return"number"==typeof t?t:void 0}function la(e){let t=e.attributes?.["next.span_category"];return"nextjs"===t||"application"===t?t:e.attributes?.["next.span_type"]===s3?"application":"string"==typeof e.attributes?.["next.span_type"]?"nextjs":"application"}var lo=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/components/request-insights/request-insights-panel.css"),li={};li.styleTagTransform=y(),li.setAttributes=g(),li.insert=h(),li.domAPI=f(),li.insertStyleElement=x(),u()(lo.A,li),lo.A&&lo.A.locals&&lo.A.locals;let ls=(0,E.createContext)(()=>{});function ll(){let e,t,r,n,a,o,i,s,l,c,u,d,f,p,h,m,g,v,x,b,y,w,k,_,j,C,T,N,I,P,L,O,M,A,D,q,$,F,U=(0,S.c)(106),{dispatch:Z,state:V,shadowRoot:B}=(0,R.OS)(),[H,W]=(0,E.useState)(null);U[0]===Symbol.for("react.memo_cache_sentinel")?(e=[],U[0]=e):e=U[0];let[K,G]=(0,E.useState)(e),{showInternal:Y,verbose:X}=V.requestInsightsConfig;U[1]!==K||U[2]!==Y?(t=Y||K.includes("activity:instant-insights"),U[1]=K,U[2]=Y,U[3]=t):t=U[3];let Q=t;U[4]!==Z?(r=e=>{Z({type:ec.$P,devToolsConfig:{requestInsights:e}}),ej({requestInsights:e})},U[4]=Z,U[5]=r):r=U[5];let J=r;U[6]===Symbol.for("react.memo_cache_sentinel")?(n=e=>{G(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e])},U[6]=n):n=U[6];let ee=n,[et,er]=(0,E.useState)(null);U[7]!==V.requestInsights?(a=[...V.requestInsights].reverse(),U[7]=V.requestInsights,U[8]=a):a=U[8];let en=a,ea=et??en,eo=null!==et;U[9]!==K||U[10]!==ea||U[11]!==Y?(o=function(e,t,r=!1){let n=r||t.includes("activity:instant-insights"),a=e.filter(e=>"request"===(0,sZ.oc)(e)||n),o=Object.fromEntries(sK.vb.map(e=>[e,0]));for(let t of e){let e=(0,sK.$V)(t);if("request"===(0,sZ.oc)(t)||r)for(let t of e)o[t]+=1;else e.has("activity:instant-insights")&&(o["activity:instant-insights"]+=1)}let i=a.filter(e=>(0,sK.eE)(e,t));return{requests:i,matchingRequestCount:i.length,totalRequestCount:a.length,optionCounts:o}}(ea,K,Y),U[9]=K,U[10]=ea,U[11]=Y,U[12]=o):o=U[12];let ei=o;U[13]!==ei.requests||U[14]!==Q?(i=function(e,t){if(!t)return e.filter(e=>!sJ(e)).map(e=>({request:e,nested:!1}));let r=new Map,n=new Set;for(let t of e)if(sJ(t)){let e=r.get(t.requestId);e?e.push(t):r.set(t.requestId,[t])}else n.add(t.requestId);let a=[];for(let t of e){if(sJ(t)){n.has(t.requestId)||a.push({request:t,nested:!1});continue}a.push({request:t,nested:!1});let e=r.get(t.requestId);if(e)for(let t of e)a.push({request:t,nested:!0})}return a}(ei.requests,Q),U[13]=ei.requests,U[14]=Q,U[15]=i):i=U[15];let es=i;U[16]!==es?(s=es.map(ld),U[16]=es,U[17]=s):s=U[17];let el=s;U[18]!==el?(l=()=>sQ(el,null),U[18]=el,U[19]=l):l=U[19];let[eu,ed]=(0,E.useState)(l),[ef,ep]=(0,E.useState)(null);U[20]!==eu||U[21]!==el?(c=sQ(el,eu),U[20]=eu,U[21]=el,U[22]=c):c=U[22];let eh=c;U[23]!==eh||U[24]!==ea?(u=ea.find(e=>(0,sZ.v6)(e)===eh)??null,U[23]=eh,U[24]=ea,U[25]=u):u=U[25];let em=u,eg=self.__next_r;U[26]!==ea?(d=ea.filter(lu),U[26]=ea,U[27]=d):d=U[27];let ev=d;U[28]!==ev||U[29]!==Y?(f=Y?0:ev.filter(lc).length,U[28]=ev,U[29]=Y,U[30]=f):f=U[30];let ex=f,eb=ev.length>0;if(0===ea.length){let e;return U[31]===Symbol.for("react.memo_cache_sentinel")?(e=(0,z.jsx)("div",{className:"request-insights-empty",children:"Request insights will appear after the next App Router request."}),U[31]=e):e=U[31],e}U[32]===Symbol.for("react.memo_cache_sentinel")?(p=(0,z.jsx)("strong",{children:"Requests"}),U[32]=p):p=U[32],U[33]!==eo?(h=eo?(0,z.jsx)("div",{"aria-atomic":"true","aria-live":"polite",className:"request-insights-update-status",role:"status",children:(0,z.jsx)("span",{className:"request-insights-paused-state",children:"Paused"})}):null,U[33]=eo,U[34]=h):h=U[34],U[35]===Symbol.for("react.memo_cache_sentinel")?(m=()=>G([]),U[35]=m):m=U[35],U[36]!==K||U[37]!==ei.optionCounts||U[38]!==B?(g=(0,z.jsx)(lp,{activeFilters:K,onReset:m,onToggle:ee,optionCounts:ei.optionCounts,shadowRoot:B}),U[36]=K,U[37]=ei.optionCounts,U[38]=B,U[39]=g):g=U[39],U[40]!==ex?(v=ex>0?(0,z.jsx)("span",{"aria-label":`${ex} hidden internal error${1===ex?"":"s"}`,className:"request-insights-settings-dot",role:"img"}):null,U[40]=ex,U[41]=v):v=U[41],U[42]===Symbol.for("react.memo_cache_sentinel")?(x=(0,z.jsx)(ib,{"aria-label":"Request list settings",className:"request-insights-settings-trigger",children:(0,z.jsx)(sd,{})}),U[42]=x):x=U[42],U[43]!==en?(b=e=>er(e?en:null),U[43]=en,U[44]=b):b=U[44];let ey=eo||void 0;U[45]!==eo?(y=eo?(0,z.jsx)(lb,{}):null,U[45]=eo,U[46]=y):y=U[46],U[47]!==ey||U[48]!==y?(w=(0,z.jsx)("span",{className:"request-insights-settings-checkbox","data-checked":ey,children:y}),U[47]=ey,U[48]=y,U[49]=w):w=U[49],U[50]!==eo||U[51]!==b||U[52]!==w?(k=(0,z.jsxs)(sU,{checked:eo,className:"request-insights-settings-item",closeOnClick:!1,onCheckedChange:b,children:[w,"Pause updates"]}),U[50]=eo,U[51]=b,U[52]=w,U[53]=k):k=U[53],U[54]!==J||U[55]!==Y||U[56]!==eb?(_=eb?(0,z.jsxs)(sU,{checked:Y,className:"request-insights-settings-item",closeOnClick:!1,onCheckedChange:e=>J({showInternal:e}),children:[(0,z.jsx)("span",{className:"request-insights-settings-checkbox","data-checked":Y||void 0,children:Y?(0,z.jsx)(lb,{}):null}),"Internal activity"]}):null,U[54]=J,U[55]=Y,U[56]=eb,U[57]=_):_=U[57],U[58]!==J?(j=e=>J({verbose:e}),U[58]=J,U[59]=j):j=U[59];let ew=X||void 0;if(U[60]!==X?(C=X?(0,z.jsx)(lb,{}):null,U[60]=X,U[61]=C):C=U[61],U[62]!==ew||U[63]!==C?(T=(0,z.jsx)("span",{className:"request-insights-settings-checkbox","data-checked":ew,children:C}),U[62]=ew,U[63]=C,U[64]=T):T=U[64],U[65]!==j||U[66]!==T||U[67]!==X?(N=(0,z.jsxs)(sU,{checked:X,className:"request-insights-settings-item",closeOnClick:!1,onCheckedChange:j,children:[T,"Verbose traces"]}),U[65]=j,U[66]=T,U[67]=X,U[68]=N):N=U[68],U[69]!==k||U[70]!==_||U[71]!==N?(I=(0,z.jsx)(iT,{align:"end",className:"request-insights-settings-positioner",side:"bottom",sideOffset:4,children:(0,z.jsxs)(iF,{className:"request-insights-settings-menu",children:[k,_,N]})}),U[69]=k,U[70]=_,U[71]=N,U[72]=I):I=U[72],U[73]!==B||U[74]!==I?(P=(0,z.jsxs)(iu,{delay:0,modal:!1,children:[x,(0,z.jsx)(iw,{container:B,children:I})]}),U[73]=B,U[74]=I,U[75]=P):P=U[75],U[76]!==v||U[77]!==P?(L=(0,z.jsxs)("div",{className:"request-insights-settings",children:[v,P]}),U[76]=v,U[77]=P,U[78]=L):L=U[78],U[79]!==h||U[80]!==g||U[81]!==L?(O=(0,z.jsxs)("div",{className:"request-insights-list-toolbar",children:[p,(0,z.jsxs)("div",{className:"request-insights-list-controls",children:[h,g,L]})]}),U[79]=h,U[80]=g,U[81]=L,U[82]=O):O=U[82],U[83]!==H?(M=H?(0,z.jsx)("div",{className:"request-insights-copy-error",role:"alert",children:H}):null,U[83]=H,U[84]=M):M=U[84],U[85]!==K.length||U[86]!==ei.matchingRequestCount||U[87]!==ei.totalRequestCount?(A=K.length>0?(0,z.jsxs)("div",{className:"request-insights-filter-status",children:[(0,z.jsxs)("span",{children:[ei.matchingRequestCount," of"," ",ei.totalRequestCount," requests"]}),(0,z.jsx)("button",{onClick:()=>G([]),type:"button",children:"Reset"})]}):null,U[85]=K.length,U[86]=ei.matchingRequestCount,U[87]=ei.totalRequestCount,U[88]=A):A=U[88],U[89]!==K.length||U[90]!==eh||U[91]!==ef||U[92]!==es||U[93]!==B?(D=0===es.length?(0,z.jsx)("div",{className:"request-insights-list-empty",children:K.length>0?(0,z.jsxs)(z.Fragment,{children:["No requests match the active filters."," ",(0,z.jsx)("button",{onClick:()=>G([]),type:"button",children:"Reset filters"})]}):(0,z.jsx)(z.Fragment,{children:"Only internal activity has been captured. Enable “Internal activity” to view it."})}):(0,z.jsx)(lf,{activeRequestKey:eh,contextMenuRequestKey:ef,entries:es,initialRequestId:eg,onContextMenuOpenChange:(e,t)=>{ep(r=>t?e:r===e?null:r)},onSelect:ed,shadowRoot:B}),U[89]=K.length,U[90]=eh,U[91]=ef,U[92]=es,U[93]=B,U[94]=D):D=U[94],U[95]!==O||U[96]!==M||U[97]!==A||U[98]!==D?(q=(0,z.jsxs)("div",{className:"request-insights-list",children:[O,M,A,D]}),U[95]=O,U[96]=M,U[97]=A,U[98]=D,U[99]=q):q=U[99],U[100]!==em||U[101]!==X?($=em?(0,z.jsx)(ly,{request:em,verbose:X}):null,U[100]=em,U[101]=X,U[102]=$):$=U[102],U[103]!==q||U[104]!==$){let e=(0,z.jsxs)("div",{className:"request-insights-panel",children:[q,$]});F=(0,z.jsx)(ls,{value:W,children:e}),U[103]=q,U[104]=$,U[105]=F}else F=U[105];return F}function lc(e){return"error"===e.status}function lu(e){return sJ(e)}function ld(e){return e.request}function lf(e){let t,r,n,a,o,i,s,l,c,u=(0,S.c)(40),{activeRequestKey:d,contextMenuRequestKey:f,entries:p,initialRequestId:h,onContextMenuOpenChange:m,onSelect:g,shadowRoot:v}=e,x=(0,E.useRef)(null),b=(0,E.useRef)(null),[y,w]=(0,E.useState)(0),[k,_]=(0,E.useState)(0);u[0]===Symbol.for("react.memo_cache_sentinel")?(t=()=>{let e=x.current;if(!e)return;let t=new ResizeObserver(()=>{w(e.clientHeight)});return t.observe(e),w(e.clientHeight),()=>t.disconnect()},r=[],u[0]=t,u[1]=r):(t=u[0],r=u[1]),(0,E.useEffect)(t,r);let j=Math.max(0,Math.floor(k/52)-8),C=Math.min(p.length,Math.ceil((k+y)/52)+8),T=52*p.length,N=Math.max(0,T-y),I=Math.max(0,y-8),P=N>0?Math.max(24,y/T*I):0,R=Math.max(0,I-P),L=N>0?k/N*R:0;u[2]!==N||u[3]!==R?(n=(e,t)=>{let r=x.current;r&&0!==R&&(r.scrollTop=t+e/R*N)},u[2]=N,u[3]=R,u[4]=n):n=u[4];let O=n;if(u[5]===Symbol.for("react.memo_cache_sentinel")?(a=()=>{let e=x.current;e&&_(e.scrollTop)},u[5]=a):a=u[5],u[6]!==T?(o={height:T},u[6]=T,u[7]=o):o=u[7],u[8]!==d||u[9]!==f||u[10]!==C||u[11]!==p||u[12]!==h||u[13]!==m||u[14]!==g||u[15]!==v||u[16]!==j){let e;u[18]!==d||u[19]!==f||u[20]!==h||u[21]!==m||u[22]!==g||u[23]!==v||u[24]!==j?(e=(e,t)=>{let{request:r,nested:n}=e,a=(0,sZ.v6)(r),o=j+t;return(0,z.jsx)("div",{className:"request-insights-list-virtual-row",style:{transform:`translateY(${52*o}px)`},children:(0,z.jsx)(lh,{contextMenuOpen:a===f,nested:n,onContextMenuOpenChange:e=>m(a,e),request:r,pageLoad:"request"===(0,sZ.oc)(r)&&"page"===(0,sZ.hg)(r)&&!1===(0,sK.E7)(r)&&r.htmlRequestId===h,selected:a===d,shadowRoot:v,onSelect:()=>g(a)})},a)},u[18]=d,u[19]=f,u[20]=h,u[21]=m,u[22]=g,u[23]=v,u[24]=j,u[25]=e):e=u[25],i=p.slice(j,C).map(e),u[8]=d,u[9]=f,u[10]=C,u[11]=p,u[12]=h,u[13]=m,u[14]=g,u[15]=v,u[16]=j,u[17]=i}else i=u[17];return u[26]!==o||u[27]!==i?(s=(0,z.jsx)("div",{className:"request-insights-list-virtual-content",style:o,children:i}),u[26]=o,u[27]=i,u[28]=s):s=u[28],u[29]!==N||u[30]!==O||u[31]!==k||u[32]!==P||u[33]!==L||u[34]!==R||u[35]!==I?(l=N>0?(0,z.jsx)("div",{"aria-hidden":"true",className:"request-insights-list-scrollbar",onPointerDown:e=>{if(0!==e.button)return;let t=e.currentTarget.getBoundingClientRect(),r=Math.min(R,Math.max(0,e.clientY-t.top-P/2)),n=x.current;n&&R>0&&(n.scrollTop=r/R*N)},style:{height:I,transform:`translateY(${k+4}px)`},children:(0,z.jsx)("div",{className:"request-insights-list-scrollbar-thumb",onPointerDown:e=>{0===e.button&&(e.preventDefault(),e.stopPropagation(),e.currentTarget.setPointerCapture(e.pointerId),b.current={pointerId:e.pointerId,pointerY:e.clientY,scrollTop:k})},onPointerMove:e=>{let t=b.current;t&&t.pointerId===e.pointerId&&O(e.clientY-t.pointerY,t.scrollTop)},onPointerCancel:()=>{b.current=null},onPointerUp:e=>{b.current?.pointerId===e.pointerId&&(b.current=null)},style:{height:P,transform:`translateY(${L}px)`}})}):null,u[29]=N,u[30]=O,u[31]=k,u[32]=P,u[33]=L,u[34]=R,u[35]=I,u[36]=l):l=u[36],u[37]!==s||u[38]!==l?(c=(0,z.jsxs)("div",{"aria-label":"Requests",className:"request-insights-list-scroll",onScroll:a,ref:x,role:"region",tabIndex:0,children:[s,l]}),u[37]=s,u[38]=l,u[39]=c):c=u[39],c}function lp(e){let t,r,n,a,o,i,s,l=(0,S.c)(21),{activeFilters:c,onReset:u,onToggle:d,optionCounts:f,shadowRoot:p}=e,h=`Filter requests${c.length>0?`, ${c.length} active`:""}`;l[0]!==c.length?(t=c.length>0?(0,z.jsx)("span",{className:"request-insights-filter-active-count",children:c.length}):null,l[0]=c.length,l[1]=t):t=l[1],l[2]!==h||l[3]!==t?(r=(0,z.jsxs)(ib,{"aria-label":h,className:"request-insights-filter-trigger",children:["Filter",t]}),l[2]=h,l[3]=t,l[4]=r):r=l[4],l[5]!==c||l[6]!==d||l[7]!==f?(n=sG.map(e=>(0,z.jsxs)(iZ,{children:[(0,z.jsx)(iB,{className:"request-insights-filter-group-label",children:e.label}),e.options.map(e=>{let t=c.includes(e.value),r=f[e.value];return(0,z.jsxs)(sU,{checked:t,className:"request-insights-filter-item",closeOnClick:!1,"data-filter-value":e.value,disabled:!t&&0===r,onCheckedChange:()=>d(e.value),children:[(0,z.jsx)("span",{className:"request-insights-settings-checkbox","data-checked":t||void 0,children:t?(0,z.jsx)(lb,{}):null}),(0,z.jsx)("span",{className:"request-insights-filter-option-label",children:e.label}),(0,z.jsx)("span",{className:"request-insights-filter-option-count",children:r})]},e.value)})]},e.label)),l[5]=c,l[6]=d,l[7]=f,l[8]=n):n=l[8];let m=0===c.length;return l[9]!==u||l[10]!==m?(a=(0,z.jsx)(iG,{className:"request-insights-filter-reset",disabled:m,onClick:u,children:"Reset filters"}),l[9]=u,l[10]=m,l[11]=a):a=l[11],l[12]!==n||l[13]!==a?(o=(0,z.jsx)(iT,{align:"end",className:"request-insights-filter-positioner",side:"bottom",sideOffset:4,children:(0,z.jsxs)(iF,{"aria-label":"Request filters",className:"request-insights-filter-menu",children:[n,a]})}),l[12]=n,l[13]=a,l[14]=o):o=l[14],l[15]!==p||l[16]!==o?(i=(0,z.jsx)(iw,{container:p,children:o}),l[15]=p,l[16]=o,l[17]=i):i=l[17],l[18]!==r||l[19]!==i?(s=(0,z.jsxs)(iu,{delay:0,modal:!1,children:[r,i]}),l[18]=r,l[19]=i,l[20]=s):s=l[20],s}function lh(e){let t,r,n,a,o,i,s,l,c,u,d,f,p,h,m,g,v,x,b,y,w,k,_,j,C,E,T=(0,S.c)(75),{request:N,nested:I,pageLoad:P,selected:R,shadowRoot:L,contextMenuOpen:O,onContextMenuOpenChange:M,onSelect:A}=e;T[0]!==N?(t=(0,sZ.oc)(N),T[0]=N,T[1]=t):t=T[1];let D="instant-insights"===t;T[2]!==P||T[3]!==N?(r=s1(N,P),T[2]=P,T[3]=N,T[4]=r):r=T[4];let q=r,$="rsc"===q.type;T[5]!==N||T[6]!==$?(n=function(e,t){let r=sY(e);if(!t)return r;try{let e=r.startsWith("//"),t=!e&&r.startsWith("/"),n=new URL(r,"http://next.local");if(!n.searchParams.has("_rsc"))return r;return n.searchParams.delete("_rsc"),e?`//${n.host}${n.pathname}${n.search}${n.hash}`:t?`${n.pathname}${n.search}${n.hash}`:n.toString()}catch{return r}}(N,$),T[5]=N,T[6]=$,T[7]=n):n=T[7];let F=n;T[8]!==N.startTime?(a=new Date(N.startTime).toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit",second:"2-digit"}),T[8]=N.startTime,T[9]=a):a=T[9];let U=a,Z=q.accessibleLabel;T[10]!==N.durationMs?(o=sW(N.durationMs),T[10]=N.durationMs,T[11]=o):o=T[11];let V=`${D?`Instant Insights for ${F}`:F}, ${Z}, ${o}, ${U}`,B=D||void 0,H=I||void 0;T[12]!==A||T[13]!==P||T[14]!==R||T[15]!==H||T[16]!==V||T[17]!==B?(i=(0,z.jsx)("button",{"aria-label":V,className:"request-insights-row","data-internal":B,"data-nested":H,"data-page-load":P,"data-selected":R,onClick:A,onContextMenu:A,type:"button"}),T[12]=A,T[13]=P,T[14]=R,T[15]=H,T[16]=V,T[17]=B,T[18]=i):i=T[18],T[19]!==N.status?(s=(0,z.jsx)("span",{className:"request-insights-status","data-status":N.status}),T[19]=N.status,T[20]=s):s=T[20],T[21]!==I?(l=I?(0,z.jsx)(lx,{}):null,T[21]=I,T[22]=l):l=T[22];let W=D?"Instant Insights":F;T[23]!==W?(c=(0,z.jsx)("span",{className:"request-insights-route-label",children:W}),T[23]=W,T[24]=c):c=T[24],T[25]!==l||T[26]!==c?(u=(0,z.jsxs)("span",{className:"request-insights-route",children:[l,c]}),T[25]=l,T[26]=c,T[27]=u):u=T[27],T[28]!==N.durationMs?(d=sW(N.durationMs),T[28]=N.durationMs,T[29]=d):d=T[29],T[30]!==d?(f=(0,z.jsx)("span",{className:"request-insights-duration",children:d}),T[30]=d,T[31]=f):f=T[31],T[32]!==q.accessibleLabel||T[33]!==q.label||T[34]!==q.type?(p=(0,z.jsx)("span",{className:"request-insights-request-type","data-type":q.type,title:q.accessibleLabel,children:q.label}),T[32]=q.accessibleLabel,T[33]=q.label,T[34]=q.type,T[35]=p):p=T[35],T[36]!==U?(h=(0,z.jsx)("span",{children:U}),T[36]=U,T[37]=h):h=T[37],T[38]!==p||T[39]!==h?(m=(0,z.jsxs)("span",{className:"request-insights-meta request-insights-row-metadata",children:[p,h]}),T[38]=p,T[39]=h,T[40]=m):m=T[40];let K=N.fetches.length?`${N.fetches.length} fetch${1===N.fetches.length?"":"es"}`:"No fetches";T[41]!==K?(g=(0,z.jsx)("span",{className:"request-insights-meta request-insights-fetch-summary",children:K}),T[41]=K,T[42]=g):g=T[42],T[43]!==i||T[44]!==s||T[45]!==u||T[46]!==f||T[47]!==m||T[48]!==g?(v=(0,z.jsxs)(sR,{render:i,children:[s,u,f,m,g]}),T[43]=i,T[44]=s,T[45]=u,T[46]=f,T[47]=m,T[48]=g,T[49]=v):v=T[49],T[50]!==M?(x=(0,z.jsx)(lv,{onClose:()=>M(!1)}),T[50]=M,T[51]=x):x=T[51];let G=`Actions for request ${N.requestId}`;return T[52]===Symbol.for("react.memo_cache_sentinel")?(b=(0,z.jsx)(iB,{className:"request-insights-context-label",children:"Request"}),T[52]=b):b=T[52],T[53]!==N||T[54]!==F?(y=(0,z.jsxs)(iZ,{children:[b,(0,z.jsx)("div",{className:"request-insights-context-preview",children:(0,z.jsx)(lm,{request:N,requestUrl:F})})]}),T[53]=N,T[54]=F,T[55]=y):y=T[55],T[56]===Symbol.for("react.memo_cache_sentinel")?(w=(0,z.jsx)(sL,{className:"request-insights-context-separator"}),T[56]=w):w=T[56],T[57]!==N.requestId?(k=(0,z.jsx)(lg,{getValue:()=>N.requestId,label:"Copy request ID"}),T[57]=N.requestId,T[58]=k):k=T[58],T[59]!==N?(_=(0,z.jsx)(lg,{getValue:()=>`Inspect Request Insights request ${N.requestId} with the get_request_insights MCP tool. Focus only on its server fetches. Trace slow, failed, or uncached fetches back to the application code, fix the underlying issue, and verify the request again in Request Insights.`,label:"Copy agent prompt"}),T[59]=N,T[60]=_):_=T[60],T[61]!==G||T[62]!==y||T[63]!==k||T[64]!==_?(j=(0,z.jsx)(iT,{className:"request-insights-context-positioner",sideOffset:4,children:(0,z.jsxs)(iF,{"aria-label":G,className:"request-insights-context-menu",children:[y,w,k,_]})}),T[61]=G,T[62]=y,T[63]=k,T[64]=_,T[65]=j):j=T[65],T[66]!==L||T[67]!==x||T[68]!==j?(C=(0,z.jsxs)(iw,{container:L,children:[x,j]}),T[66]=L,T[67]=x,T[68]=j,T[69]=C):C=T[69],T[70]!==O||T[71]!==M||T[72]!==v||T[73]!==C?(E=(0,z.jsxs)(sO,{onOpenChange:M,open:O,children:[v,C]}),T[70]=O,T[71]=M,T[72]=v,T[73]=C,T[74]=E):E=T[74],E}function lm(e){let t,r,n,a,o,i,s,l,c=(0,S.c)(24),{request:u,requestUrl:d}=e;c[0]!==u?(t=(0,sK.h3)(u),c[0]=u,c[1]=t):t=c[1];let f=t,p=u.fetches.length,h=u.spans.length;c[2]!==d?(r=(0,z.jsx)("strong",{title:d,children:d}),c[2]=d,c[3]=r):r=c[3];let m=f??u.status;c[4]!==u?(n=s2(u),c[4]=u,c[5]=n):n=c[5],c[6]!==m||c[7]!==n?(a=(0,z.jsxs)("span",{children:[m," \xb7"," ",n]}),c[6]=m,c[7]=n,c[8]=a):a=c[8],c[9]!==u.durationMs?(o=sW(u.durationMs),c[9]=u.durationMs,c[10]=o):o=c[10];let g=1===h?"":"s",v=1===p?"":"es";return c[11]!==p||c[12]!==h||c[13]!==o||c[14]!==g||c[15]!==v?(i=(0,z.jsxs)("span",{children:[o," \xb7 ",h," span",g," \xb7 ",p," fetch",v]}),c[11]=p,c[12]=h,c[13]=o,c[14]=g,c[15]=v,c[16]=i):i=c[16],c[17]!==u.requestId?(s=(0,z.jsx)("code",{title:u.requestId,children:u.requestId}),c[17]=u.requestId,c[18]=s):s=c[18],c[19]!==s||c[20]!==r||c[21]!==a||c[22]!==i?(l=(0,z.jsxs)(z.Fragment,{children:[r,a,i,s]}),c[19]=s,c[20]=r,c[21]=a,c[22]=i,c[23]=l):l=c[23],l}function lg(e){let t,r,n=(0,S.c)(6),{getValue:a,label:o}=e,i=(0,E.useContext)(ls);return n[0]!==a||n[1]!==i?(t=async()=>{if(i(null),!navigator.clipboard)return void i("Copy is unavailable. Use HTTPS or localhost.");try{await navigator.clipboard.writeText(a())}catch{i("Could not copy. Check browser permissions and try again.")}},n[0]=a,n[1]=i,n[2]=t):t=n[2],n[3]!==o||n[4]!==t?(r=(0,z.jsx)(iG,{className:"request-insights-context-item",onClick:t,children:o}),n[3]=o,n[4]=t,n[5]=r):r=n[5],r}function lv(e){let t,r=(0,S.c)(2),{onClose:n}=e;return r[0]!==n?(t=(0,z.jsx)(sA,{className:"request-insights-context-backdrop",onPointerDown:n}),r[0]=n,r[1]=t):t=r[1],t}function lx(){let e,t=(0,S.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,z.jsx)("svg",{"aria-hidden":"true",className:"request-insights-nested-arrow",fill:"none",height:"12",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5",viewBox:"0 0 16 16",width:"12",children:(0,z.jsx)("path",{d:"M4 3v5.5A2.5 2.5 0 0 0 6.5 11H12M12 11l-3-3m3 3-3 3"})}),t[0]=e):e=t[0],e}function lb(){let e,t=(0,S.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,z.jsx)("svg",{"aria-hidden":"true",fill:"currentColor",height:"12",viewBox:"0 0 16 16",width:"12",children:(0,z.jsx)("path",{d:"M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z"})}),t[0]=e):e=t[0],e}function ly(e){var t,r;let n,a,o,i,s,l,c,u,d,f,p,h,m,g,v,x,b,y,w,k,_,j,C,E,T,N,I=(0,S.c)(49),{request:P,verbose:R}=e;I[0]!==P||I[1]!==R?(d=function(e,t,r){let n=new Map;for(let t of e.spans){let e=ln(t);lr(t)&&void 0!==e&&n.set(e,t)}let a=new Set(e.fetches.map(e=>e.index).filter(e=>void 0!==e)),o=[];e.spans.forEach((e,t)=>{var r,n;let i,s=ln(e);lr(e)&&void 0!==s&&a.has(s)||o.push((r=e,n=t,i=r.attributes?.["next.span_type"],{id:`span:${r.spanId??n}:${r.startTime}`,spanId:r.spanId,parentSpanId:r.parentSpanId,spanType:"string"==typeof i?i:void 0,category:la(r),label:function(e){let t=e.attributes?.["next.span_name"],r=("string"==typeof t&&t.trim().length>0?t:e.name).replace(s7,"HTML").replace(s8,"RSC");if(e.attributes?.["next.span_type"]===s4)return"load code";if(e.attributes?.["next.span_type"]===s5){let t=e.attributes["http.method"];return"string"==typeof t&&t.length>0?`proxy ${t}`:r.replace(/^middleware\b/i,"proxy")}if("resolve segment modules"===r)return"resolve segment";if("build component tree"===r)return"build component tree";if(!r.includes(".")&&!/[a-z][A-Z]|[_-]/.test(r))return r;let n=r.slice(r.lastIndexOf(".")+1).replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g,"$1 $2").replace(/[_-]+/g," ").trim().split(/\s+/).map(e=>s9[e.toLowerCase()]??e.toLowerCase()).filter((e,t,r)=>"Node"!==e&&"web"!==e||"HTML"!==r[t+1]&&"RSC"!==r[t+1]);return"wait"===n[0]&&"for"!==n[1]&&n.splice(1,0,"for"),n.join(" ")}(r),startTime:r.startTime,durationMs:r.durationMs,status:r.status??"pending",kind:"span"}))}),e.fetches.forEach((e,t)=>{let a=void 0===e.index?void 0:n.get(e.index),i=function(e,t,r,n){let a=e.startTime??r?.startTime;if(void 0===a)return null;let o=e.method??"GET",i=sV(e.url,n);return{id:`fetch:${r?.spanId??e.index??t}:${a}`,spanId:r?.spanId,parentSpanId:r?.parentSpanId,spanType:s3,category:r?la(r):"application",label:`${o} ${i.path}${n?` \xb7 ${i.originLabel}`:""}`,fullLabel:`${o} ${i.fullUrl}`,startTime:a,durationMs:e.durationMs??r?.durationMs,status:e.statusCode&&e.statusCode>=400?"error":r?.status??"ok",kind:"fetch"}}(e,t,a,r);i&&o.push(i)});let i=function(e){let t=[...e].sort(lt),r=new Map,n=new Map,a=[];for(let e of t)e.spanId&&!r.has(e.spanId)&&r.set(e.spanId,e);for(let e of t){let t=e.parentSpanId?r.get(e.parentSpanId):void 0;if(!t||t.id===e.id){a.push(e);continue}let o=n.get(t.id)??[];o.push(e),n.set(t.id,o)}let o=[],i=new Set;function s(e,t){if(!i.has(e.id))for(let r of(i.add(e.id),o.push({...e,depth:t}),n.get(e.id)??[]))s(r,t+1)}for(let e of a)s(e,0);for(let e of t)s(e,0);return o}(o);return t?i:function(e){let t=new Map,r=new Map,n=[];for(let r of e)r.spanId&&t.set(r.spanId,r);for(let o of e){var a;if(!(void 0===(a=o).spanType||"error"===a.status||s6.has(a.spanType)))continue;let e=0,i=o.parentSpanId?t.get(o.parentSpanId):void 0,s=new Set;for(;i&&!s.has(i.id);){s.add(i.id);let n=i.spanId?r.get(i.spanId):void 0;if(void 0!==n){e=n+1;break}i=i.parentSpanId?t.get(i.parentSpanId):void 0}let l={...o,depth:e};n.push(l),l.spanId&&r.set(l.spanId,e)}return n}(i)}(P,R,"undefined"==typeof window?void 0:window.location.origin),I[0]=P,I[1]=R,I[2]=d):d=I[2];let L=d;I[3]!==P?(t=P,a="instant-insights"===(0,sZ.oc)(t)?void 0:function(e,t){for(let r of e.spans){let e=r.attributes?.[t];if("string"==typeof e)return e}}(t,"http.method")??(r=t.spans[0]?.name,n=r?.match(/^(?:RSC )?(GET|HEAD|POST|PUT|PATCH|DELETE|OPTIONS)\b/),n?.[1])??"GET",o=(0,sK.h3)(t),s=(i=t.spans.find(e=>"error"===e.status||e.error))?`${i.name}: ${i.error?.message??i.error?.type??"error"}`:void 0,c=(l=t.fetches.reduce((e,t)=>("hit"===t.cacheStatus?e.hit+=1:"miss"===t.cacheStatus?e.miss+=1:"skip"===t.cacheStatus?e.skip+=1:e.unknown+=1,e),{hit:0,miss:0,skip:0,unknown:0})).hit+l.miss+l.skip,u=t.spans.reduce((e,t)=>{let r=t.attributes?.["next.request_insights.omitted_spans"];return e+("number"==typeof r?r:0)},0),f={method:a,statusCode:o,statusLabel:o??t.status,kind:s2(t),fetchSummary:t.fetches.length?`${t.fetches.length} fetch${1===t.fetches.length?"":"es"}`:"No fetches",cacheSummary:0===t.fetches.length?"No cache data":0===c?"Cache status unknown":`Cache ${l.hit} hit, ${l.miss} miss, ${l.skip} skip${l.unknown?`, ${l.unknown} unknown`:""}`,spanSummary:`${t.spans.length} span${1===t.spans.length?"":"s"}${u?`, ${u} omitted`:""}`,route:t.route,routeParams:function(e,t=process.env.__NEXT_ROUTER_BASEPATH||""){if(!e.route||!e.url)return;let r=function(e){try{if(e.startsWith("/"))return new URL(e,"http://next.local").pathname;let t=new URL(e);return"http:"===t.protocol||"https:"===t.protocol?t.pathname:void 0}catch{return}}(e.url);if(!r)return;let n=sX(e.route),a=sX(function(e,t){if(!function(e,t){let r,n,a;if("string"!=typeof e)return!1;let{pathname:o}=(r=e.indexOf("#"),(a=(n=e.indexOf("?"))>-1&&(r<0||n<r))||r>-1?{pathname:e.substring(0,a?n:r),query:a?e.substring(n,r>-1?r:void 0):"",hash:r>-1?e.slice(r):""}:{pathname:e,query:"",hash:""});return o===t||o.startsWith(t+"/")}(e,t))return e;let r=e.slice(t.length);return r.startsWith("/")?r:`/${r}`}(r,t));if(!n||!a)return;let o=[],i=new Set,s=0;for(let e of n){let t=function(e){let t=e.match(/^\[\[\.\.\.([^[/\]]+)\]\]$/),r=e.match(/^\[\.\.\.([^[/\]]+)\]$/),n=e.match(/^\[([^[/\]]+)\]$/),a=t??r??n;if(a)return{name:a[1],catchAll:null!==t||null!==r,optional:null!==t}}(e);if(!t){if(e.includes("[")||e.includes("]")||a[s]!==e)return;s+=1;continue}if(i.has(t.name))return;if(i.add(t.name),t.catchAll){let e=a.slice(s);if(0===e.length&&!t.optional)return;o.push({name:t.name,value:e}),s=a.length;continue}let r=a[s];if(void 0===r)return;o.push({name:t.name,value:r}),s+=1}return s===a.length?o:void 0}(t),errorSummary:s},I[3]=P,I[4]=f):f=I[4];let O=f;I[5]!==P||I[6]!==L||I[7]!==R?(p=R?function(e,t){let r=t.filter(e=>e.depth>0),n=(r.length>0?r:t).reduce((e,t)=>!e||(t.durationMs??0)>(e.durationMs??0)?t:e,null),a=e.fetches.reduce((e,t)=>!e||(t.durationMs??0)>(e.durationMs??0)?t:e,null);if(a&&(!n||(a.durationMs??0)>=(n.durationMs??0))){let e=sV(a.url,"undefined"==typeof window?void 0:window.location.origin);return`Slowest recorded operation: ${e.path} \xb7 ${sW(a.durationMs)}${function(e){if(!e.cacheStatus)return"";let t=e.cacheReason?`, ${e.cacheReason}`:"";return` (${e.cacheStatus}${t})`}(a)}.`}return n?`Slowest recorded operation: ${n.label} \xb7 ${sW(n.durationMs)}.`:"No slow server work was captured for this request."}(P,L):null,I[5]=P,I[6]=L,I[7]=R,I[8]=p):p=I[8];let M=p;I[9]!==P?(h=sY(P),I[9]=P,I[10]=h):h=I[10];let A=h;return I[11]!==P||I[12]!==A?(m="instant-insights"===(0,sZ.oc)(P)?`Instant Insights \xb7 ${A}`:A,I[11]=P,I[12]=A,I[13]=m):m=I[13],I[14]!==m?(g=(0,z.jsx)("div",{className:"request-insights-title",children:m}),I[14]=m,I[15]=g):g=I[15],I[16]!==A?(v=(0,z.jsx)(ei.i8,{actionLabel:"Copy request path",className:"request-insights-copy",content:A,successLabel:"Copied request path"}),I[16]=A,I[17]=v):v=I[17],I[18]!==g||I[19]!==v?(x=(0,z.jsx)("div",{className:"request-insights-heading",children:(0,z.jsxs)("div",{className:"request-insights-title-row",children:[g,v]})}),I[18]=g,I[19]=v,I[20]=x):x=I[20],I[21]!==P.durationMs?(b=sW(P.durationMs),I[21]=P.durationMs,I[22]=b):b=I[22],I[23]!==b?(y=(0,z.jsx)("div",{className:"request-insights-total",children:b}),I[23]=b,I[24]=y):y=I[24],I[25]!==y||I[26]!==x?(w=(0,z.jsxs)("div",{className:"request-insights-summary",children:[x,y]}),I[25]=y,I[26]=x,I[27]=w):w=I[27],I[28]!==O?(k=(0,z.jsx)(lw,{overview:O}),I[28]=O,I[29]=k):k=I[29],I[30]!==O.errorSummary?(_=O.errorSummary?(0,z.jsx)("div",{className:"request-insights-error",children:O.errorSummary}):null,I[30]=O.errorSummary,I[31]=_):_=I[31],I[32]!==M?(j=M?(0,z.jsx)("div",{className:"request-insights-diagnosis",children:M}):null,I[32]=M,I[33]=j):j=I[33],I[34]!==P?(C=(0,sZ.v6)(P),I[34]=P,I[35]=C):C=I[35],I[36]!==P||I[37]!==C||I[38]!==L?(E=(0,z.jsx)(lj,{items:L,request:P},C),I[36]=P,I[37]=C,I[38]=L,I[39]=E):E=I[39],I[40]!==P.fetches?(T=(0,z.jsx)(lE,{fetches:P.fetches}),I[40]=P.fetches,I[41]=T):T=I[41],I[42]!==w||I[43]!==k||I[44]!==_||I[45]!==j||I[46]!==E||I[47]!==T?(N=(0,z.jsxs)("div",{className:"request-insights-details",children:[w,k,_,j,E,T]}),I[42]=w,I[43]=k,I[44]=_,I[45]=j,I[46]=E,I[47]=T,I[48]=N):N=I[48],N}function lw(e){let t,r,n,a,o,i,s,l,c,u=(0,S.c)(25),{overview:d}=e;return(u[0]!==d.method?(t=d.method?(0,z.jsxs)("span",{children:["Method ",d.method]}):null,u[0]=d.method,u[1]=t):t=u[1],u[2]!==d.statusLabel?(r=(0,z.jsxs)("span",{children:["Status ",d.statusLabel]}),u[2]=d.statusLabel,u[3]=r):r=u[3],u[4]!==d.kind?(n=(0,z.jsx)("span",{children:d.kind}),u[4]=d.kind,u[5]=n):n=u[5],u[6]!==d.fetchSummary?(a=(0,z.jsx)("span",{children:d.fetchSummary}),u[6]=d.fetchSummary,u[7]=a):a=u[7],u[8]!==d.cacheSummary?(o=(0,z.jsx)("span",{children:d.cacheSummary}),u[8]=d.cacheSummary,u[9]=o):o=u[9],u[10]!==d.spanSummary?(i=(0,z.jsx)("span",{children:d.spanSummary}),u[10]=d.spanSummary,u[11]=i):i=u[11],u[12]!==d.route?(s=d.route?(0,z.jsxs)("span",{className:"request-insights-route-template",children:["Route ",d.route]}):null,u[12]=d.route,u[13]=s):s=u[13],u[14]!==d.routeParams)?(l=d.routeParams?.length?(0,z.jsx)(a3,{className:"request-insights-params-tooltip",title:JSON.stringify(Object.fromEntries(d.routeParams.map(({name:e,value:t})=>[e,t])),null,2),children:(0,z.jsxs)("button",{"aria-label":`Route parameters: ${d.routeParams.map(l_).join(", ")}`,className:"request-insights-params-trigger",type:"button",children:["Params ",d.routeParams.map(lk).join(", ")]})}):null,u[14]=d.routeParams,u[15]=l):l=u[15],u[16]!==t||u[17]!==r||u[18]!==n||u[19]!==a||u[20]!==o||u[21]!==i||u[22]!==s||u[23]!==l?(c=(0,z.jsxs)("div",{className:"request-insights-overview",children:[t,r,n,a,o,i,s,l]}),u[16]=t,u[17]=r,u[18]=n,u[19]=a,u[20]=o,u[21]=i,u[22]=s,u[23]=l,u[24]=c):c=u[24],c}function lk(e){let{name:t}=e;return t}function l_(e){let{name:t}=e;return t}function lj(e){let t,r,n,a,o,i,s,l,c,u,d,f,p,h,m,g,v,x=(0,S.c)(47),{request:b,items:y}=e,{shadowRoot:w}=(0,R.OS)(),[k,_]=(0,E.useState)(y[0]?.id??null),[j,C]=(0,E.useState)(null),[T,N]=(0,E.useState)(null),[I,P]=(0,E.useState)(null),[L,O]=(0,E.useState)(!1),[M,A]=(0,E.useState)(!1),D=(0,E.useRef)(null),q=(0,E.useRef)(!1),$=(0,E.useId)(),F={startTime:b.startTime,durationMs:Math.max(b.durationMs??0,.1)};if(x[0]!==k||x[1]!==y){let e;x[3]!==k?(e=e=>e.id===k,x[3]=k,x[4]=e):e=x[4],t=y.findIndex(e),x[0]=k,x[1]=y,x[2]=t}else t=x[2];let U=t,Z=0===y.length?-1:Math.max(U,0),V=T??j??(L?y[Z]?.id:null);if(x[5]!==V||x[6]!==y){let e;x[8]!==V?(e=e=>e.id===V,x[8]=V,x[9]=e):e=x[9],r=y.findIndex(e),x[5]=V,x[6]=y,x[7]=r}else r=x[7];let B=r,H=y[B]??y[Z],W=H?lC(H,F):null;x[10]!==Z?(n=()=>{if(!q.current||-1===Z)return;q.current=!1;let e=D.current?.children.item(Z);e instanceof HTMLElement&&e.scrollIntoView({block:"nearest",inline:"nearest"})},a=[Z],x[10]=Z,x[11]=n,x[12]=a):(n=x[11],a=x[12]),(0,E.useEffect)(n,a);let K=Array.from({length:5},(e,t)=>{let r=t/4;return{label:sW(F.durationMs*r),position:100*r}});x[13]!==U||x[14]!==y?(o=e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;let t=function(e,t,r){if(t<=0)return;let n=t-1,a=Math.min(Math.max(e,0),n);switch(r){case"ArrowDown":return Math.min(a+1,n);case"ArrowUp":return Math.max(a-1,0);case"Home":return 0;case"End":return n;default:return}}(U,y.length,e.key);void 0!==t&&(e.preventDefault(),q.current=!0,C(null),_(y[t]?.id??null))},x[13]=U,x[14]=y,x[15]=o):o=x[15];let G=o;x[16]!==y?(i=e=>{let t=e.target;if(!(t instanceof Element))return;let r=t.closest("[data-trace-index]");if(null===r||!e.currentTarget.contains(r))return;let n=Number(r.dataset.traceIndex);if(Number.isSafeInteger(n)){q.current=!1;let e=y[n]?.id;void 0!==e&&(C(e),_(t=>t===e?t:e))}},x[16]=y,x[17]=i):i=x[17];let Y=i;x[18]===Symbol.for("react.memo_cache_sentinel")?(s=(0,z.jsx)("div",{className:"request-insights-section-title",children:"Trace"}),x[18]=s):s=x[18],x[19]===Symbol.for("react.memo_cache_sentinel")?(l=()=>C(null),x[19]=l):l=x[19],x[20]===Symbol.for("react.memo_cache_sentinel")?(c=(0,z.jsx)("span",{children:"Span"}),x[20]=c):c=x[20],x[21]!==K?(u=(0,z.jsx)("span",{className:"request-insights-trace-axis",children:K.map((e,t)=>(0,z.jsx)("span",{className:"request-insights-trace-tick","data-edge":0===t?"start":t===K.length-1?"end":void 0,style:{left:`${e.position}%`},children:e.label},e.position))}),x[21]=K,x[22]=u):u=x[22],x[23]===Symbol.for("react.memo_cache_sentinel")?(d=(0,z.jsx)("span",{className:"request-insights-trace-duration-heading",children:"Duration"}),x[23]=d):d=x[23],x[24]!==u?(f=(0,z.jsxs)("div",{className:"request-insights-trace-header",children:[c,u,d]}),x[24]=u,x[25]=f):f=x[25];let X=L||M,Q=L&&-1!==Z?`${$}-item-${Z}`:void 0,J=`Trace spans, ${y.length} item${1===y.length?"":"s"}. Use arrow keys to inspect timing.`;x[26]===Symbol.for("react.memo_cache_sentinel")?(p=()=>O(!1),h=()=>O(!0),x[26]=p,x[27]=h):(p=x[26],h=x[27]);let ee=0===y.length?void 0:0,et=y.map((e,t)=>{let r=le(e,F),n=lC(e,F);return(0,z.jsx)(lS,{item:e,onOpenChange:t=>{N(r=>t?e.id:r===e.id?null:r)},open:T===e.id,request:b,shadowRoot:w,children:(0,z.jsxs)("div",{"aria-label":n,"aria-selected":L&&t===Z,className:"request-insights-span-row","data-active":t===B||void 0,"data-kind":e.kind,"data-trace-item-id":e.id,"data-trace-index":t,id:`${$}-item-${t}`,onContextMenu:()=>_(e.id),ref:t===B?P:void 0,role:"option",children:[(0,z.jsx)("span",{className:"request-insights-span-name",style:{paddingLeft:`${14*e.depth+4}px`},children:(0,z.jsxs)("span",{className:"request-insights-span-label",children:[(0,z.jsx)("span",{className:"request-insights-span-marker","data-kind":e.kind,"data-status":e.status}),(0,z.jsx)("span",{children:e.label})]})}),(0,z.jsx)("span",{className:"request-insights-span-track",children:(0,z.jsx)("span",{className:"request-insights-span-bar","data-status":e.status,style:{left:`${r.left}%`,width:`${r.width}%`}})}),(0,z.jsx)("span",{className:"request-insights-span-duration",children:sW(e.durationMs)})]})},e.id)});return x[28]!==G||x[29]!==Q||x[30]!==J||x[31]!==p||x[32]!==h||x[33]!==ee||x[34]!==et?(m=(0,z.jsx)("div",{"aria-activedescendant":Q,"aria-label":J,className:"request-insights-trace-rows",onBlur:p,onFocus:h,onKeyDown:G,ref:D,role:"listbox",tabIndex:ee,children:et}),x[28]=G,x[29]=Q,x[30]=J,x[31]=p,x[32]=h,x[33]=ee,x[34]=et,x[35]=m):m=x[35],x[36]!==a3||x[37]!==W||x[38]!==I||x[39]!==X||x[40]!==m?(g=(0,z.jsx)(a3,{anchor:I,asChild:!0,className:"request-insights-trace-tooltip",direction:"top",onOpenChange:A,open:X,title:W,children:m}),x[36]=a3,x[37]=W,x[38]=I,x[39]=X,x[40]=m,x[41]=g):g=x[41],x[42]!==Y||x[43]!==l||x[44]!==f||x[45]!==g?(v=(0,z.jsx)("div",{className:"request-insights-trace-viewport",children:(0,z.jsxs)("div",{className:"request-insights-trace",onPointerLeave:l,onPointerMove:Y,children:[f,g]})}),x[42]=Y,x[43]=l,x[44]=f,x[45]=g,x[46]=v):v=x[46],(0,z.jsxs)("div",{className:"request-insights-section",children:[(0,z.jsxs)("div",{className:"request-insights-section-heading",children:[s,(0,z.jsxs)("div",{className:"request-insights-section-note",children:[y.length," span",1===y.length?"":"s"," \xb7"," ",sW(F.durationMs)]})]}),v]})}function lS(e){let t,r,n,a,o,i,s,l,c,u,d,f,p,h,m=(0,S.c)(40),{children:g,item:v,onOpenChange:x,open:b,request:y,shadowRoot:w}=e,k=v.spanId;if(!k)return g;let _=v.fullLabel??v.label;m[0]!==g?(t=(0,z.jsx)(sR,{render:g}),m[0]=g,m[1]=t):t=m[1],m[2]!==x?(r=(0,z.jsx)(lv,{onClose:()=>x(!1)}),m[2]=x,m[3]=r):r=m[3];let j=`Actions for span ${k}`;m[4]===Symbol.for("react.memo_cache_sentinel")?(n=(0,z.jsx)(iB,{className:"request-insights-context-label",children:"Span"}),m[4]=n):n=m[4],m[5]!==_?(a=(0,z.jsx)("strong",{title:_,children:_}),m[5]=_,m[6]=a):a=m[6];let C="nextjs"===v.category?"Next.js":"Application";return m[7]!==v.durationMs?(o=sW(v.durationMs),m[7]=v.durationMs,m[8]=o):o=m[8],m[9]!==v.status||m[10]!==C||m[11]!==o?(i=(0,z.jsxs)("span",{children:[C," \xb7"," ",o," \xb7 ",v.status]}),m[9]=v.status,m[10]=C,m[11]=o,m[12]=i):i=m[12],m[13]!==k?(s=(0,z.jsx)("code",{title:k,children:k}),m[13]=k,m[14]=s):s=m[14],m[15]!==a||m[16]!==i||m[17]!==s?(l=(0,z.jsxs)(iZ,{children:[n,(0,z.jsxs)("div",{className:"request-insights-context-preview",children:[a,i,s]})]}),m[15]=a,m[16]=i,m[17]=s,m[18]=l):l=m[18],m[19]===Symbol.for("react.memo_cache_sentinel")?(c=(0,z.jsx)(sL,{className:"request-insights-context-separator"}),m[19]=c):c=m[19],m[20]!==k?(u=(0,z.jsx)(lg,{getValue:()=>k,label:"Copy span ID"}),m[20]=k,m[21]=u):u=m[21],m[22]!==_||m[23]!==y.requestId||m[24]!==k?(d=(0,z.jsx)(lg,{getValue:()=>{var e,t;return e=y.requestId,t={spanId:k,label:_},`Inspect Request Insights request ${e} with the get_request_insights MCP tool and focus on span ${t.spanId} (${t.label}). Explain what the span did, where its time went, and whether its children, fetches, cache behavior, or errors explain the duration.`},label:"Copy agent prompt"}),m[22]=_,m[23]=y.requestId,m[24]=k,m[25]=d):d=m[25],m[26]!==l||m[27]!==u||m[28]!==d||m[29]!==j?(f=(0,z.jsx)(iT,{className:"request-insights-context-positioner",sideOffset:4,children:(0,z.jsxs)(iF,{"aria-label":j,className:"request-insights-context-menu",children:[l,c,u,d]})}),m[26]=l,m[27]=u,m[28]=d,m[29]=j,m[30]=f):f=m[30],m[31]!==w||m[32]!==f||m[33]!==r?(p=(0,z.jsxs)(iw,{container:w,children:[r,f]}),m[31]=w,m[32]=f,m[33]=r,m[34]=p):p=m[34],m[35]!==x||m[36]!==b||m[37]!==t||m[38]!==p?(h=(0,z.jsxs)(sO,{onOpenChange:x,open:b,children:[t,p]}),m[35]=x,m[36]=b,m[37]=t,m[38]=p,m[39]=h):h=m[39],h}function lC(e,t){let r=le(e,t);return`${e.fullLabel??e.label} \xb7 +${sW(r.offsetMs)} \xb7 ${sW(e.durationMs)}`}function lE(e){let t,r,n=(0,S.c)(3),{fetches:a}=e,o="undefined"==typeof window?void 0:window.location.origin;return n[0]===Symbol.for("react.memo_cache_sentinel")?(t=(0,z.jsx)("div",{className:"request-insights-section-title",children:"Fetches"}),n[0]=t):t=n[0],n[1]!==a?(r=(0,z.jsxs)("div",{className:"request-insights-section",children:[t,0===a.length?(0,z.jsx)("div",{className:"request-insights-muted",children:"No server fetches captured."}):(0,z.jsxs)("div",{className:"request-insights-fetch-table",children:[(0,z.jsxs)("div",{className:"request-insights-fetch request-insights-fetch-header",children:[(0,z.jsx)("span",{children:"Method"}),(0,z.jsx)("span",{children:"URL"}),(0,z.jsx)("span",{children:"Duration"}),(0,z.jsx)("span",{children:"Status"}),(0,z.jsx)("span",{children:"Cache"}),(0,z.jsx)("span",{children:"Reason"})]}),a.map((e,t)=>{let r=sV(e.url,o);return(0,z.jsxs)("div",{className:"request-insights-fetch","data-origin":r.originKind,children:[(0,z.jsx)("span",{className:"request-insights-method",children:e.method??"GET"}),(0,z.jsx)("span",{className:"request-insights-fetch-url",children:(0,z.jsx)(a3,{className:"request-insights-fetch-tooltip",title:r.fullUrl,children:(0,z.jsxs)("span",{className:"request-insights-fetch-url-trigger",children:[(0,z.jsx)("span",{className:"request-insights-fetch-path",children:r.path}),(0,z.jsx)("span",{className:"request-insights-fetch-origin","data-origin":r.originKind,children:r.originLabel})]})})}),(0,z.jsx)("span",{children:sW(e.durationMs)}),(0,z.jsx)("span",{children:e.statusCode??"-"}),(0,z.jsx)("span",{children:e.cacheStatus??"unknown"}),(0,z.jsx)("span",{className:"request-insights-cache-reason",children:e.cacheReason??"-"})]},t)})]})]}),n[1]=a,n[2]=r):r=n[2],r}var lT=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/menu/panel-router.css"),lN={};function lI(e){let t,r,n,a,o=(0,S.c)(5);return o[0]===Symbol.for("react.memo_cache_sentinel")?(t=(0,z.jsx)("p",{className:"dev-tools-info-paragraph",children:"While loading this page, all caches were bypassed."}),r=(0,z.jsx)("p",{className:"dev-tools-info-paragraph",children:"This is the case when the cache was disabled in the browser's devtools, the page was hard-reloaded, or draft mode is enabled."}),n=(0,z.jsx)("p",{className:"dev-tools-info-paragraph",children:"As a result, the loading experience might not be the same as in production. React's DevTools will also not accurately show information about what would normally suspend in the page, and Next.js cannot validate whether a navigation to this page would be instant or blocking."}),o[0]=t,o[1]=r,o[2]=n):(t=o[0],r=o[1],n=o[2]),o[3]!==e?(a=(0,z.jsxs)("article",{className:"dev-tools-info-article",...e,children:[t,r,n]}),o[3]=e,o[4]=a):a=o[4],a}function lz(e){let t,r,n,a,o=(0,S.c)(5);return o[0]===Symbol.for("react.memo_cache_sentinel")?(t=(0,z.jsx)("p",{className:"dev-tools-info-paragraph",children:"While loading this page, one or more caches were empty and had to be filled while the response was streaming."}),r=(0,z.jsx)("p",{className:"dev-tools-info-paragraph",children:"This happens on the first render after a cache is cleared, for example after a server restart, a revalidation, or an entry expiring, i.e. the request that fills the cache."}),n=(0,z.jsx)("p",{className:"dev-tools-info-paragraph",children:"As a result, this load isn't representative of production: cached content streamed in as it was computed instead of being served instantly, and React's DevTools won't accurately show what would normally suspend in the page. Reload the page, now that the caches are warm, to see the production-like loading sequence."}),o[0]=t,o[1]=r,o[2]=n):(t=o[0],r=o[1],n=o[2]),o[3]!==e?(a=(0,z.jsxs)("article",{className:"dev-tools-info-article",...e,children:[t,r,n]}),o[3]=e,o[4]=a):a=o[4],a}lN.styleTagTransform=y(),lN.setAttributes=g(),lN.insert=h(),lN.domAPI=f(),lN.insertStyleElement=x(),u()(lT.A,lN),lT.A&&lT.A.locals&&lT.A.locals;var lP=r("../../node_modules/.pnpm/css-loader@7.1.2_@rspack+core@1.6.7_patch_hash=4cf28ea116b0e27c7c80b09035905f9d16a7b18d_1fd11470021f4333b8c47c78f1f33f87/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./src/next-devtools/dev-overlay/components/devtools-indicator/indicator-visibility-notice.css"),lR={};function lL(e){let t,r,n,a,o,i,s,l,c,u,d,f,p,h=(0,S.c)(25),{shortcut:m,position:g,onUndo:v,onDismiss:x}=e,[b,y]=(0,E.useState)(!1);h[0]!==g?(t=g.split("-"),h[0]=g,h[1]=t):t=h[1];let[w,k]=t,_=(0,E.useEffectEvent)(x);return h[2]!==_||h[3]!==b?(r=()=>{if(b)return;let e=setTimeout(()=>_(),5e3);return()=>clearTimeout(e)},h[2]=_,h[3]=b,h[4]=r):r=h[4],h[5]!==b?(n=[b],h[5]=b,h[6]=n):n=h[6],(0,E.useEffect)(r,n),h[7]!==k||h[8]!==w?(a={[w]:20,[k]:20},h[7]=k,h[8]=w,h[9]=a):a=h[9],h[10]===Symbol.for("react.memo_cache_sentinel")?(o=()=>y(!0),i=()=>y(!1),s=()=>y(!0),l=()=>y(!1),h[10]=o,h[11]=i,h[12]=s,h[13]=l):(o=h[10],i=h[11],s=h[12],l=h[13]),h[14]===Symbol.for("react.memo_cache_sentinel")?(c=(0,z.jsx)("strong",{children:"Indicator hidden"}),h[14]=c):c=h[14],h[15]!==m?(u=m?(0,z.jsxs)(z.Fragment,{children:["Press"," ",(0,z.jsx)("span",{className:"indicator-visibility-notice-keys",children:m.split("+").map(lO)})," ","or restart the dev server to show it."]}):"Restart the dev server to show it again.",h[15]=m,h[16]=u):u=h[16],h[17]!==u?(d=(0,z.jsxs)("div",{role:"status",className:"indicator-visibility-notice-text",children:[c,(0,z.jsx)("span",{children:u})]}),h[17]=u,h[18]=d):d=h[18],h[19]!==v?(f=(0,z.jsx)("button",{type:"button",onClick:v,children:"Undo"}),h[19]=v,h[20]=f):f=h[20],h[21]!==d||h[22]!==f||h[23]!==a?(p=(0,z.jsxs)("div",{className:"indicator-visibility-notice",style:a,onPointerEnter:o,onPointerLeave:i,onFocus:s,onBlur:l,children:[d,f]}),h[21]=d,h[22]=f,h[23]=a,h[24]=p):p=h[24],p}function lO(e){return(0,z.jsx)(eh,{children:e},e)}lR.styleTagTransform=y(),lR.setAttributes=g(),lR.insert=h(),lR.domAPI=f(),lR.insertStyleElement=x(),u()(lP.A,lR),lP.A&&lP.A.locals&&lP.A.locals;let lM="nextjs-devtools-indicator-shortcut";function lA(){try{let e=localStorage.getItem(lM);return e&&/^(?:(?:Meta|Control|Alt|Shift)\+){0,4}[A-Za-z][A-Za-z0-9]{0,31}$/.test(e)?e:null}catch{return null}}let lD=()=>{let e,t,r,n,a,o,i,s,l,c,u,d,f,p,h,m,g,v=(0,S.c)(57),{setPanel:x,setSelectedIndex:b}=e1(),{state:y,dispatch:w}=(0,R.OS)(),{normalErrorCount:k,instantErrorCount:_}=lW(),j="app"===y.routerType;v[0]!==_||v[1]!==k?(e=e2(k,_),v[0]=_,v[1]=k,v[2]=e):e=v[2];let{hasNormal:C,hasInstant:E,hasAny:T}=e;v[3]!==E||v[4]!==C||v[5]!==_||v[6]!==k?(t=[],C&&t.push(`${k} ${1===k?"issue":"issues"}`),E&&t.push(`${_} ${1===_?"Insight":"Insights"}`),v[3]=E,v[4]=C,v[5]=_,v[6]=k,v[7]=t):t=v[7],v[8]!==w||v[9]!==x||v[10]!==b||v[11]!==y.errorOverlayTab||v[12]!==y.isErrorOverlayOpen?(r=function(e){(x(null),b(-1),y.isErrorOverlayOpen&&y.errorOverlayTab===e)?w({type:ec.kO}):w({type:ec.Wv,tab:e})},v[8]=w,v[9]=x,v[10]=b,v[11]=y.errorOverlayTab,v[12]=y.isErrorOverlayOpen,v[13]=r):r=v[13];let N=r;return v[14]!==T||v[15]!==E||v[16]!==C||v[17]!==_||v[18]!==k||v[19]!==N||v[20]!==t?(n=T&&{title:`${t.join(" and ")} found. Click to view details in the dev overlay.`,label:"Diagnostics",value:(0,z.jsxs)("span",{className:"dev-tools-indicator-issue-counts",children:[C&&(0,z.jsx)(ob,{variant:"issue",children:k}),E&&(0,z.jsx)(ob,{variant:"insight",children:_})]}),onClick:()=>N(C?"errors":"instant"),attributes:{"data-menu-diagnostics":!0}},v[14]=T,v[15]=E,v[16]=C,v[17]=_,v[18]=k,v[19]=N,v[20]=t,v[21]=n):n=v[21],v[22]!==x||v[23]!==y.staticIndicator?(a="disabled"===y.staticIndicator?void 0:"pending"===y.staticIndicator?{title:"Loading...",label:"Route",value:(0,z.jsx)(sf,{})}:{title:`Current route is ${y.staticIndicator}.`,label:"Route",value:"static"===y.staticIndicator?"Static":"Dynamic",onClick:()=>x("route-type"),attributes:{"data-nextjs-route-type":y.staticIndicator}},v[22]=x,v[23]=y.staticIndicator,v[24]=a):a=v[24],v[25]===Symbol.for("react.memo_cache_sentinel")?(o=process.env.TURBOPACK?{title:"Turbopack is enabled.",label:"Bundler",value:"Turbopack"}:{title:"Learn about Turbopack and how to enable it in your application.",label:"Bundler",value:(0,z.jsx)("a",{href:"https://nextjs.org/docs/app/api-reference/config/next-config-js/turbopack",target:"_blank",rel:"noreferrer noopener",className:"turbopack-upgrade-link",children:process.env.__NEXT_BUNDLER||"Turbopack"})},i=!!process.env.__NEXT_CACHE_COMPONENTS&&{title:"Cache Components is enabled.",label:"Cache Components",value:"Enabled"},v[25]=o,v[26]=i):(o=v[25],i=v[26]),v[27]!==j||v[28]!==x?(s=j&&!!process.env.__NEXT_INSTANT_NAV_TOGGLE&&{title:"Test instant navigation behavior.",label:"Navigation Inspector",value:(0,z.jsx)(oy,{}),onClick:()=>{x("instant-navs")},attributes:{"data-instant-nav":!0}},v[27]=j,v[28]=x,v[29]=s):s=v[29],v[30]!==j||v[31]!==x?(l=j&&!!process.env.__NEXT_REQUEST_INSIGHTS&&{title:"Inspect recent App Router requests.",label:"Request Insights",value:(0,z.jsx)(oy,{}),onClick:()=>{x("request-insights")},attributes:{"data-request-insights":!0}},v[30]=j,v[31]=x,v[32]=l):l=v[32],v[33]!==x||v[34]!==y.cacheIndicator?(c="bypass"===y.cacheIndicator&&{title:"Caching is currently disabled (bypassed). Click to learn more.",label:"Cache",value:"Disabled",onClick:()=>x("cache-disabled"),attributes:{"data-cache-disabled":!0}},v[33]=x,v[34]=y.cacheIndicator,v[35]=c):c=v[35],v[36]!==x||v[37]!==y.cacheIndicator?(u="cold"===y.cacheIndicator&&{title:"This load filled one or more caches while streaming, so it is not representative of production. Click to learn more.",label:"Cache",value:"Cold",onClick:()=>x("cold-cache"),attributes:{"data-cold-cache":!0}},v[36]=x,v[37]=y.cacheIndicator,v[38]=u):u=v[38],v[39]!==j||v[40]!==x?(d=j&&{label:"Route Info",value:(0,z.jsx)(oy,{}),onClick:()=>x("segment-explorer"),attributes:{"data-segment-explorer":!0}},v[39]=j,v[40]=x,v[41]=d):d=v[41],v[42]===Symbol.for("react.memo_cache_sentinel")?(f=(0,z.jsx)(sd,{}),v[42]=f):f=v[42],v[43]!==x?(p=()=>x("preferences"),v[43]=x,v[44]=p):p=v[44],v[45]===Symbol.for("react.memo_cache_sentinel")?(h={"data-preferences":!0},v[45]=h):h=v[45],v[46]!==p?(m={label:"Preferences",value:f,onClick:p,footer:!0,attributes:h},v[46]=p,v[47]=m):m=v[47],v[48]!==d||v[49]!==m||v[50]!==n||v[51]!==a||v[52]!==s||v[53]!==l||v[54]!==c||v[55]!==u?(g=(0,z.jsx)(ov,{items:[n,a,o,i,s,l,c,u,d,m]}),v[48]=d,v[49]=m,v[50]=n,v[51]=a,v[52]=s,v[53]=l,v[54]=c,v[55]=u,v[56]=g):g=v[56],g},lq=()=>{var e;let t,r,n,a,o,i,s,l,c,u,d,f,p,h,m,g,v,x,b,y,w,k=(0,S.c)(56),{state:_}=(0,R.OS)(),[j,C]=(0,E.useState)(lA);k[0]===Symbol.for("react.memo_cache_sentinel")?(t=function(e){C(e);try{null===e?localStorage.removeItem(lM):localStorage.setItem(lM,e)}catch{}},k[0]=t):t=k[0];let T=t,{triggerRef:N,setPanel:I}=e1(),{toggleDevtools:P,showDevtools:L,showHideNotice:O,dismissHideNotice:M}=(()=>{let e,t,r,n,a,o=(0,S.c)(17),{state:i,dispatch:s}=(0,R.OS)(),{setPanel:l,setSelectedIndex:c}=e1(),[u,d]=(0,E.useState)(null),f=u?.errors===i.errors&&u?.hasVulnerabilityInsight===i.hasVulnerabilityInsight&&!i.buildError;o[0]!==s||o[1]!==l||o[2]!==c||o[3]!==i.buildError||o[4]!==i.errors||o[5]!==i.hasVulnerabilityInsight?(e=function(e){s({type:ec.s2,disabled:e}),l(null),c(-1),d(e&&!i.buildError?{errors:i.errors,hasVulnerabilityInsight:i.hasVulnerabilityInsight}:null),fetch("/__nextjs_disable_dev_indicator",{method:e?"POST":"DELETE"}).catch(lB)},o[0]=s,o[1]=l,o[2]=c,o[3]=i.buildError,o[4]=i.errors,o[5]=i.hasVulnerabilityInsight,o[6]=e):e=o[6];let p=e;return o[7]!==p||o[8]!==i.disableDevIndicator?(t=()=>p(!i.disableDevIndicator),o[7]=p,o[8]=i.disableDevIndicator,o[9]=t):t=o[9],o[10]!==p?(r=()=>p(!1),o[10]=p,o[11]=r):r=o[11],o[12]===Symbol.for("react.memo_cache_sentinel")?(n=()=>d(null),o[12]=n):n=o[12],o[13]!==f||o[14]!==t||o[15]!==r?(a={toggleDevtools:t,showDevtools:r,showHideNotice:f,dismissHideNotice:n},o[13]=f,o[14]=t,o[15]=r,o[16]=a):a=o[16],a})(),A="app"===_.routerType,D=(0,E.useRef)(!1);k[1]!==_.isErrorOverlayOpen?(r=()=>{if(_.isErrorOverlayOpen){D.current=!0;return}let e=setTimeout(()=>{D.current=!1});return()=>clearTimeout(e)},n=[_.isErrorOverlayOpen],k[1]=_.isErrorOverlayOpen,k[2]=r,k[3]=n):(r=k[2],n=k[3]),(0,E.useEffect)(r,n),k[4]!==I?(a=e=>{"outside"===e||"escape"===e&&D.current||I("panel-selector")},k[4]=I,k[5]=a):a=k[5];let q=a;k[6]!==j||k[7]!==P?(o=j?{[j]:P}:{},k[6]=j,k[7]=P,k[8]=o):o=k[8],e=o,(w=(0,S.c)(4))[0]!==N||w[1]!==e?(b=()=>{let t=function(t){var r;let n;if(t.repeat||(r=N,(n=(0,on.bq)(r.current))&&("true"===n.contentEditable||"INPUT"===n.tagName||"TEXTAREA"===n.tagName||"SELECT"===n.tagName||"true"===n.dataset["shortcut-recorder"])&&!n.hasAttribute("readonly")))return;let a=[];t.metaKey&&a.push("Meta"),t.ctrlKey&&a.push("Control"),t.altKey&&a.push("Alt"),t.shiftKey&&a.push("Shift"),"Meta"!==t.key&&"Control"!==t.key&&"Alt"!==t.key&&"Shift"!==t.key&&a.push(t.code);let o=a.join("+");e[o]&&(t.preventDefault(),e[o]())};return window.addEventListener("keydown",t),()=>window.removeEventListener("keydown",t)},y=[N,e],w[0]=N,w[1]=e,w[2]=b,w[3]=y):(b=w[2],y=w[3]),(0,E.useEffect)(b,y),k[9]!==M||k[10]!==j||k[11]!==L||k[12]!==O||k[13]!==_.devToolsPosition||k[14]!==_.disableDevIndicator?(i=O&&_.disableDevIndicator&&(0,z.jsx)(lL,{shortcut:j,position:_.devToolsPosition,onUndo:L,onDismiss:M}),k[9]=M,k[10]=j,k[11]=L,k[12]=O,k[13]=_.devToolsPosition,k[14]=_.disableDevIndicator,k[15]=i):i=k[15],k[16]===Symbol.for("react.memo_cache_sentinel")?(s=(0,z.jsx)(lV,{name:"panel-selector",children:(0,z.jsx)(lD,{})}),k[16]=s):s=k[16];let $=600/_.scale;return k[17]!==$?(l={kind:"fixed",height:$,width:462},k[17]=$,k[18]=l):l=k[18],k[19]===Symbol.for("react.memo_cache_sentinel")?(c=(0,z.jsx)(sc,{title:"Preferences"}),k[19]=c):c=k[19],k[20]!==j||k[21]!==P?(u=(0,z.jsx)(lF,{toggleVisibility:P,hideShortcut:j,setHideShortcut:T}),k[20]=j,k[21]=P,k[22]=u):u=k[22],k[23]!==u||k[24]!==l?(d=(0,z.jsx)(lV,{name:"preferences",children:(0,z.jsx)(oM,{sharePanelSizeGlobally:!1,sizeConfig:l,closeOnClickOutside:!0,header:c,children:u})}),k[23]=u,k[24]=l,k[25]=d):d=k[25],k[26]!==_.routerType||k[27]!==_.scale||k[28]!==_.staticIndicator?(f="disabled"!==_.staticIndicator&&"pending"!==_.staticIndicator&&(0,z.jsx)(lV,{name:"route-type",children:(0,z.jsx)(oM,{sharePanelSizeGlobally:!1,sizeConfig:{kind:"fixed",height:"static"===_.staticIndicator?300/_.scale:325/_.scale,width:400/_.scale},closeOnClickOutside:!0,header:(0,z.jsx)(sc,{title:`${"static"===_.staticIndicator?"Static":"Dynamic"} Route`}),children:(0,z.jsxs)("div",{className:"panel-content",children:[(0,z.jsx)(o$,{routerType:_.routerType,isStaticRoute:"static"===_.staticIndicator}),(0,z.jsx)(l$,{href:oq[_.routerType][_.staticIndicator]})]})},_.staticIndicator)}),k[26]=_.routerType,k[27]=_.scale,k[28]=_.staticIndicator,k[29]=f):f=k[29],k[30]!==A||k[31]!==_.page||k[32]!==_.scale?(p=A&&(0,z.jsx)(lV,{name:"segment-explorer",children:(0,z.jsx)(oM,{sharePanelSizeGlobally:!1,sharePanelPositionGlobally:!1,draggable:!0,sizeConfig:{kind:"resizable",maxHeight:"90vh",maxWidth:"90vw",minHeight:200/_.scale,minWidth:250/_.scale,initialSize:{height:375/_.scale,width:400/_.scale}},header:(0,z.jsx)(sc,{title:"Route Info"}),children:(0,z.jsx)(sn,{page:_.page})})}),k[30]=A,k[31]=_.page,k[32]=_.scale,k[33]=p):p=k[33],k[34]!==q||k[35]!==A||k[36]!==_.scale?(h=A&&!!process.env.__NEXT_INSTANT_NAV_TOGGLE&&(0,z.jsx)(lV,{name:"instant-navs",children:(0,z.jsx)(oM,{sharePanelSizeGlobally:!1,sharePanelPositionGlobally:!1,draggable:!0,keepBehindErrorOverlay:!0,onClose:q,sizeConfig:{kind:"auto",width:460/_.scale},header:(0,z.jsx)(sc,{title:"Navigation Inspector",onClose:()=>q()}),children:(0,z.jsx)(sE,{})})}),k[34]=q,k[35]=A,k[36]=_.scale,k[37]=h):h=k[37],k[38]!==A||k[39]!==_.scale?(m=A&&!!process.env.__NEXT_REQUEST_INSIGHTS&&(0,z.jsx)(lV,{name:"request-insights",children:(0,z.jsx)(oM,{containerProps:{className:"request-insights-panel-container"},sharePanelSizeGlobally:!1,sharePanelPositionGlobally:!1,draggable:!0,sizeConfig:{kind:"resizable",maxHeight:"90vh",maxWidth:"90vw",minHeight:260/_.scale,minWidth:`min(${560/_.scale}px, 90vw)`,initialSize:{height:440/_.scale,width:760/_.scale}},header:(0,z.jsx)(sc,{title:"Request Insights"}),children:(0,z.jsx)(ll,{})})}),k[38]=A,k[39]=_.scale,k[40]=m):m=k[40],k[41]!==_.cacheIndicator||k[42]!==_.scale?(g="bypass"===_.cacheIndicator&&(0,z.jsx)(lV,{name:"cache-disabled",children:(0,z.jsx)(oM,{sharePanelSizeGlobally:!1,sizeConfig:{kind:"fixed",height:340/_.scale,width:480/_.scale},closeOnClickOutside:!0,header:(0,z.jsx)(sc,{title:"Cache disabled"}),children:(0,z.jsx)("div",{className:"panel-content",children:(0,z.jsx)(lI,{})})})}),k[41]=_.cacheIndicator,k[42]=_.scale,k[43]=g):g=k[43],k[44]!==_.cacheIndicator||k[45]!==_.scale?(v="cold"===_.cacheIndicator&&(0,z.jsx)(lV,{name:"cold-cache",children:(0,z.jsx)(oM,{sharePanelSizeGlobally:!1,sizeConfig:{kind:"fixed",height:400/_.scale,width:480/_.scale},closeOnClickOutside:!0,header:(0,z.jsx)(sc,{title:"Cold cache"}),children:(0,z.jsx)("div",{className:"panel-content",children:(0,z.jsx)(lz,{})})})}),k[44]=_.cacheIndicator,k[45]=_.scale,k[46]=v):v=k[46],k[47]!==d||k[48]!==f||k[49]!==p||k[50]!==h||k[51]!==m||k[52]!==g||k[53]!==v||k[54]!==i?(x=(0,z.jsxs)(z.Fragment,{children:[i,s,d,f,p,h,m,g,v]}),k[47]=d,k[48]=f,k[49]=p,k[50]=h,k[51]=m,k[52]=g,k[53]=v,k[54]=i,k[55]=x):x=k[55],x},l$=e=>{let t,r=(0,S.c)(2),{href:n}=e;return r[0]!==n?(t=(0,z.jsx)("div",{className:"dev-tools-info-button-container",children:(0,z.jsx)("a",{className:"dev-tools-info-learn-more-button",href:n,target:"_blank",rel:"noreferrer noopener",children:"Learn More"})}),r[0]=n,r[1]=t):t=r[1],t},lF=e=>{let t,r,n,a=(0,S.c)(14),{toggleVisibility:o,hideShortcut:i,setHideShortcut:s}=e,{dispatch:l,state:c}=(0,R.OS)(),u=op();return a[0]!==l?(t=e=>{l({type:ec.xZ,scale:e})},a[0]=l,a[1]=t):t=a[1],a[2]!==l||a[3]!==u?(r=e=>{l({type:ec.Gu,devToolsPosition:e}),u(e)},a[2]=l,a[3]=u,a[4]=r):r=a[4],a[5]!==i||a[6]!==s||a[7]!==c.devToolsPosition||a[8]!==c.scale||a[9]!==c.theme||a[10]!==t||a[11]!==r||a[12]!==o?(n=(0,z.jsx)("div",{className:"user-preferences-wrapper",children:(0,z.jsx)(eS,{theme:c.theme,position:c.devToolsPosition,scale:c.scale,setScale:t,setPosition:r,hideShortcut:i,setHideShortcut:s,toggleVisibility:o})}),a[5]=i,a[6]=s,a[7]=c.devToolsPosition,a[8]=c.scale,a[9]=c.theme,a[10]=t,a[11]=r,a[12]=o,a[13]=n):n=a[13],n},lU=()=>(0,E.useContext)(lZ),lZ=(0,E.createContext)(null);function lV(e){let t,r,n,a,o,i=(0,S.c)(12),{children:s,name:l}=e,{panel:c}=e1();i[0]===Symbol.for("react.memo_cache_sentinel")?(t={enterDelay:0,exitDelay:on.ay},i[0]=t):t=i[0];let{mounted:u,rendered:d}=eM(l===c,t);if(!u)return null;i[1]!==u||i[2]!==l?(r={name:l,mounted:u},i[1]=u,i[2]=l,i[3]=r):r=i[3];let f=+!!d;i[4]!==f?(n={"--panel-opacity":f,"--panel-transition":`opacity ${on.ay}ms ${on.OB}`},i[4]=f,i[5]=n):n=i[5];let p=n;return i[6]!==s||i[7]!==p?(a=(0,z.jsx)("div",{id:"panel-route",className:"panel-route",style:p,children:s}),i[6]=s,i[7]=p,i[8]=a):a=i[8],i[9]!==r||i[10]!==a?(o=(0,z.jsx)(lZ,{value:r,children:a}),i[9]=r,i[10]=a,i[11]=o):o=i[11],o}function lB(){}let lH=(0,E.createContext)(null),lW=()=>(0,E.useContext)(lH);function lK(){var e;let t,r,n,a,o,i,s,l,c,u=(0,S.c)(13),[d,f]=(0,E.useState)(-1),{state:p,dispatch:h,getSquashedHydrationErrorDetails:m}=(0,R.OS)();u[0]!==p.instantNavs?(t=()=>p.instantNavs?"instant-navs":null,u[0]=p.instantNavs,u[1]=t):t=u[1];let[g,v]=(0,E.useState)(t);e=p.page,l=(0,S.c)(4),c=(0,E.useRef)(null),l[0]!==h||l[1]!==e?(i=()=>{if(""!==e){if(null===c.current){c.current=e;return}e!==c.current&&(c.current=e,h({type:ec.Vv,currentPath:e}))}},s=[e,h],l[0]=h,l[1]=e,l[2]=i,l[3]=s):(i=l[2],s=l[3]),(0,E.useEffect)(i,s);let x=(0,E.useRef)(null);return u[2]===Symbol.for("react.memo_cache_sentinel")?(r=(0,z.jsx)(eZ,{}),n=(0,z.jsx)(eO,{}),u[2]=r,u[3]=n):(r=u[2],n=u[3]),u[4]!==h||u[5]!==m||u[6]!==g||u[7]!==d||u[8]!==p?(a=e=>{let{runtimeErrors:t,totalErrorCount:r,normalErrorCount:n,instantErrorCount:a}=e;return(0,z.jsx)(lH,{value:{runtimeErrors:t,totalErrorCount:r+ +!!p.hasVulnerabilityInsight,normalErrorCount:n,instantErrorCount:a+ +!!p.hasVulnerabilityInsight},children:(0,z.jsxs)(e0,{value:{panel:g,setPanel:v,triggerRef:x,selectedIndex:d,setSelectedIndex:f},children:[(0,z.jsx)(eA,{state:p,dispatch:h,getSquashedHydrationErrorDetails:m,runtimeErrors:t,errorCount:r}),p.showIndicator?(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(lq,{}),(0,z.jsx)(of,{})]}):null]})})},u[4]=h,u[5]=m,u[6]=g,u[7]=d,u[8]=p,u[9]=a):a=u[9],u[10]!==p||u[11]!==a?(o=(0,z.jsxs)(L,{children:[r,n,(0,z.jsx)(eq,{state:p,isAppDir:!0,children:a})]}),u[10]=p,u[11]=a,u[12]=o):o=u[12],o}},"./src/next-devtools/dev-overlay.browser.tsx"(e,t,r){"use strict";r.d(t,{qs:()=>p,iw:()=>m,pj:()=>k,yl:()=>T,Z8:()=>E,oh:()=>b,hu:()=>g,OS:()=>_,ac:()=>v});var n=r("./dist/compiled/react/jsx-runtime.js"),a=r("./dist/compiled/react/compiler-runtime.js"),o=r("./src/shared/lib/error-source.ts"),i=r("./src/next-devtools/dev-overlay/shared.ts"),s=r("./dist/compiled/react/index.js"),l=r("./dist/compiled/react-dom/client.js"),c=r("./src/next-devtools/dev-overlay/segment-explorer-trie.ts");let u=new class{dispatch=null;queue=[];enqueue(e){this.dispatch?e(this.dispatch):this.queue.push(e)}connect(e){try{for(let t=0;t<this.queue.length;t++)this.queue[t](e)}finally{this.queue.length=0,this.dispatch=e}}disconnect(e){this.dispatch===e&&(this.dispatch=null)}},d=null,f=null;function p(){return d?{...d,errors:d.errors.map(e=>({...e,error:e.error?{name:e.error.name,message:e.error.message,stack:e.error.stack}:null}))}:null}function h(e){return{routerType:e.routerType,errors:e.errors.map(e=>{let{error:t,isFatal:r,boundary:n,...a}=e;return{...a,fatal:r,...n?{boundary:n}:{},error:{name:t.name,message:t.message,stack:t.stack,source:(0,o.C)(t)}}})}}function m(){return d?h(d):null}function g(e){let t=f??=new Set;t.add(e);let r=m();return r&&e({errors:r.errors,routerType:r.routerType}),()=>t.delete(e)}function v(){return d?{segmentTrie:(0,c.kN)(),routerType:d.routerType}:null}function x(e){return(...t)=>{u.enqueue(r=>{e(r,...t)})}}let b={onBuildOk:x(e=>{e({type:i.Z7})}),onBuildError:x((e,t)=>{e({type:i.JS,message:t})}),onBeforeRefresh:x(e=>{e({type:i.jQ})}),onRefresh:x(e=>{e({type:i.z8})}),onVersionInfo:x((e,t)=>{e({type:i.Rm,versionInfo:t})}),onVulnerabilityInsight:x((e,t)=>{e({type:i.z9,hasVulnerabilityInsight:t})}),onCacheIndicator:x((e,t)=>{e({type:i.ei,cacheIndicator:t})}),onStaticIndicator:x((e,t)=>{e({type:i.Wq,staticIndicator:t})}),onDebugInfo:x((e,t)=>{e({type:i.cV,debugInfo:t})}),onDevIndicator:x((e,t)=>{e({type:i.VA,devIndicator:t})}),onDevToolsConfig:x((e,t)=>{e({type:i.$P,devToolsConfig:t})}),onUnhandledError:x((e,t,r)=>{e({type:i.iL,reason:t,...void 0===r?{}:{metadata:r}})}),onUnhandledRejection:x((e,t,r)=>{e({type:i.Bz,reason:t,...void 0===r?{}:{metadata:r}})}),openErrorOverlay:x(e=>{e({type:i.Wv,tab:"errors"})}),closeErrorOverlay:x(e=>{e({type:i.kO})}),toggleErrorOverlay:x(e=>{e({type:i.AE})}),buildingIndicatorHide:x(e=>{e({type:i.rS})}),buildingIndicatorShow:x(e=>{e({type:i.sG})}),renderingIndicatorHide:x(e=>{e({type:i.dP})}),renderingIndicatorShow:x(e=>{e({type:i.W7})}),segmentExplorerNodeAdd:x((e,t)=>{(0,c.JW)(t)}),segmentExplorerNodeRemove:x((e,t)=>{(0,c.YY)(t)}),segmentExplorerUpdateRouteState:x((e,t,r)=>{e({type:i.P6,page:t,tree:r})}),instantNavsToggle:x(e=>{e({type:i.TJ})}),onRequestInsightsSnapshot:x((e,t)=>{e({type:i.Ok,snapshot:t})}),onRequestInsightsUpdate:x((e,t)=>{e({type:i.xo,insight:t})})};function y(e){let t,o,l,c,f,p,h,m,g,v,x,b,y,_=(0,a.c)(29),{enableCacheIndicator:j,enableRuntimeErrorReporting:S,getOwnerStack:C,getSquashedHydrationErrorDetails:E,isRecoverableError:T,routerType:N,shadowRoot:I}=e,[z,P]=(0,i.Kr)(N,C,T,j,S);_[0]!==N||_[1]!==z?(t=()=>{d={...z,routerType:N}},o=[z,N],_[0]=N,_[1]=z,_[2]=t,_[3]=o):(t=_[2],o=_[3]),(0,s.useEffect)(t,o),_[4]!==I.host||_[5]!==z.theme?(l=()=>{let e=I.host;"dark"===z.theme?(e.classList.add("dark"),e.classList.remove("light")):"light"===z.theme?(e.classList.add("light"),e.classList.remove("dark")):(e.classList.remove("dark"),e.classList.remove("light"))},_[4]=I.host,_[5]=z.theme,_[6]=l):l=_[6],_[7]!==I||_[8]!==z.theme?(c=[I,z.theme],_[7]=I,_[8]=z.theme,_[9]=c):c=_[9],(0,s.useLayoutEffect)(l,c),_[10]!==P?(f=()=>{let e=setTimeout(()=>{u.connect(P)});return()=>{u.disconnect(P),clearTimeout(e)}},_[10]=P,_[11]=f):f=_[11],_[12]===Symbol.for("react.memo_cache_sentinel")?(p=[],_[12]=p):p=_[12],(0,s.useInsertionEffect)(f,p),_[13]!==S||_[14]!==z?(h=S?(0,n.jsx)(w,{state:z}):null,_[13]=S,_[14]=z,_[15]=h):h=_[15];let R=h;if(process.env.__NEXT_DISABLE_DEV_OVERLAY_UX)return R;_[16]===Symbol.for("react.memo_cache_sentinel")?(m=function(){let{DevOverlay:e,FontStyles:t}=r("./src/next-devtools/dev-overlay-ux.ts");return{DevOverlay:e,FontStyles:t}}(),_[16]=m):m=_[16];let{DevOverlay:L,FontStyles:O}=m;return _[17]===Symbol.for("react.memo_cache_sentinel")?(g=(0,n.jsx)(O,{}),_[17]=g):g=_[17],_[18]!==P||_[19]!==E||_[20]!==I||_[21]!==z?(v={dispatch:P,getSquashedHydrationErrorDetails:E,shadowRoot:I,state:z},_[18]=P,_[19]=E,_[20]=I,_[21]=z,_[22]=v):v=_[22],_[23]===Symbol.for("react.memo_cache_sentinel")?(x=(0,n.jsx)(L,{}),_[23]=x):x=_[23],_[24]!==v?(b=(0,n.jsx)(k,{value:v,children:x}),_[24]=v,_[25]=b):b=_[25],_[26]!==R||_[27]!==b?(y=(0,n.jsxs)(n.Fragment,{children:[R,g,b]}),_[26]=R,_[27]=b,_[28]=y):y=_[28],y}function w(e){let t,r,n=(0,a.c)(4),{state:o}=e,{errors:i,routerType:l}=o;return n[0]!==i||n[1]!==l?(t=()=>{if(f){let e=h({errors:i,routerType:l});for(let t of f)t(e)}},r=[i,l],n[0]=i,n[1]=l,n[2]=t,n[3]=r):(t=n[2],r=n[3]),(0,s.useEffect)(t,r),null}let k=(0,s.createContext)(null),_=()=>(0,s.useContext)(k),j=!1,S=!1;function C(){return null}function E(e,t,r,a){if(j)throw Error("Next DevTools: Pages Dev Overlay is already mounted. This is a bug in Next.js");if(!S){let o=!process.env.__NEXT_DISABLE_DEV_OVERLAY_UX,i=document.createElement("nextjs-portal");if(o){let e=document.createElement("script");e.style.display="block",e.style.position="absolute",e.setAttribute("data-nextjs-dev-overlay","true"),e.appendChild(i),document.body.appendChild(e)}let c=(0,l.createRoot)(i,{identifierPrefix:"ndt-",onDefaultTransitionIndicator:()=>()=>{}}),u=i.attachShadow({mode:"open"});(0,s.startTransition)(()=>{c.render((0,n.jsx)(y,{enableCacheIndicator:r,enableRuntimeErrorReporting:a,getOwnerStack:e,getSquashedHydrationErrorDetails:C,isRecoverableError:t,routerType:"app",shadowRoot:u}))}),S=!0}}function T(e,t,r){if(S)throw Error("Next DevTools: App Dev Overlay is already mounted. This is a bug in Next.js");if(!j){let a=!process.env.__NEXT_DISABLE_DEV_OVERLAY_UX,o=document.createElement("nextjs-portal");o.style.position="absolute",a&&(new MutationObserver(e=>{for(let t of e)if("childList"===t.type)for(let e of t.removedNodes)e===o&&document.body.appendChild(o)}).observe(document.body,{childList:!0}),document.body.appendChild(o));let i=(0,l.createRoot)(o,{identifierPrefix:"ndt-"}),c=o.attachShadow({mode:"open"});(0,s.startTransition)(()=>{i.render((0,n.jsx)(y,{enableCacheIndicator:!1,enableRuntimeErrorReporting:!1,getOwnerStack:e,getSquashedHydrationErrorDetails:t,isRecoverableError:r,routerType:"pages",shadowRoot:c}))}),j=!0}}},"./src/next-devtools/dev-overlay/components/call-stack-frame/call-stack-frame.tsx"(e,t,r){"use strict";r.d(t,{C:()=>u,l:()=>d});var n=r("./dist/compiled/react/jsx-runtime.js"),a=r("./dist/compiled/react/compiler-runtime.js"),o=r("./src/next-devtools/dev-overlay/components/hot-linked-text/index.tsx"),i=r("./src/next-devtools/dev-overlay/icons/external.tsx"),s=r("./src/next-devtools/dev-overlay/icons/code.tsx"),l=r("./src/next-devtools/shared/stack-frame.ts"),c=r("./src/next-devtools/dev-overlay/utils/use-open-in-editor.ts");let u=function(e){let t,r,u,d,f,p,h,m,g=(0,a.c)(26),{frame:v}=e,x=v.originalStackFrame??v.sourceStackFrame,b=!!v.originalCodeFrame;g[0]!==x||g[1]!==b?(t=b?{file:x.file,line1:x.line1??1,column1:x.column1??1}:void 0,g[0]=x,g[1]=b,g[2]=t):t=g[2];let y=(0,c.Y)(t);g[3]!==x?(r=(0,l.Q)(x),g[3]=x,g[4]=r):r=g[4];let w=r;if(!w)return null;let k=!b;return g[5]!==x.methodName?(u=(0,n.jsx)(o.E,{text:x.methodName}),g[5]=x.methodName,g[6]=u):u=g[6],g[7]!==x.methodName||g[8]!==b||g[9]!==y?(d=b&&(0,n.jsx)("button",{type:"button",onClick:y,className:"call-stack-frame-editor-button","aria-label":`Open ${x.methodName} in editor`,children:(0,n.jsx)(s.l,{width:16,height:16,"aria-hidden":"true"})}),g[7]=x.methodName,g[8]=b,g[9]=y,g[10]=d):d=g[10],g[11]!==v.error||g[12]!==v.reason?(f=v.error?(0,n.jsx)("button",{className:"source-mapping-error-button",onClick:()=>console.error(v.reason),title:"Sourcemapping failed. Click to log cause of error.",children:(0,n.jsx)(i.N,{width:16,height:16})}):null,g[11]=v.error,g[12]=v.reason,g[13]=f):f=g[13],g[14]!==u||g[15]!==d||g[16]!==f?(p=(0,n.jsxs)("div",{className:"call-stack-frame-method-name",children:[u,d,f]}),g[14]=u,g[15]=d,g[16]=f,g[17]=p):p=g[17],g[18]!==b||g[19]!==w?(h=(0,n.jsx)("span",{className:"call-stack-frame-file","data-has-original-code-frame":b,children:w}),g[18]=b,g[19]=w,g[20]=h):h=g[20],g[21]!==v.ignored||g[22]!==k||g[23]!==p||g[24]!==h?(m=(0,n.jsxs)("div",{"data-nextjs-call-stack-frame":!0,"data-nextjs-call-stack-frame-no-source":k,"data-nextjs-call-stack-frame-ignored":v.ignored,children:[p,h]}),g[21]=v.ignored,g[22]=k,g[23]=p,g[24]=h,g[25]=m):m=g[25],m},d=`
  [data-nextjs-call-stack-frame-no-source] {
    padding: 6px 8px;

    border-radius: var(--rounded-lg);
  }

  [data-nextjs-call-stack-frame-ignored="true"] {
    opacity: 0.6;
  }

  [data-nextjs-call-stack-frame] {
    user-select: text;
    display: block;
    box-sizing: border-box;

    user-select: text;
    -webkit-user-select: text;
    -moz-user-select: text;
    -ms-user-select: text;

    padding: 0;

    border-radius: var(--rounded-lg);
  }

  .call-stack-frame-method-name {
    display: flex;
    align-items: center;
    gap: 4px;

    margin: 0;
    font-family: var(--font-stack-monospace);

    color: var(--color-gray-1000);
    font-size: var(--size-14);
    font-weight: 500;
    line-height: var(--size-20);

    svg {
      width: var(--size-16);
      height: var(--size-16);
    }
  }

  .call-stack-frame-editor-button, .source-mapping-error-button {
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--rounded-full);
    padding: 4px;
    color: var(--color-font);

    svg {
      width: var(--size-16);
      height: var(--size-16);
    }

    &:focus-visible {
      outline: var(--focus-ring);
      outline-offset: -2px;
    }

    &:hover {
      background: var(--color-gray-alpha-100);
    }

    &:active {
      background: var(--color-gray-alpha-200);
    }
  }

  .call-stack-frame-file {
    color: var(--color-gray-900);
    font-size: var(--size-13);
    line-height: var(--size-20);
    word-wrap: break-word;
  }
`},"./src/next-devtools/dev-overlay/components/call-stack/call-stack.tsx"(e,t,r){"use strict";r.d(t,{b:()=>c,N:()=>l});var n=r("./dist/compiled/react/jsx-runtime.js"),a=r("./dist/compiled/react/compiler-runtime.js"),o=r("./src/next-devtools/dev-overlay/components/call-stack-frame/call-stack-frame.tsx");function i(){let e,t=(0,a.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,n.jsx)("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M8.70722 2.39641C8.3167 2.00588 7.68353 2.00588 7.29301 2.39641L4.46978 5.21963L3.93945 5.74996L5.00011 6.81062L5.53044 6.28029L8.00011 3.81062L10.4698 6.28029L11.0001 6.81062L12.0608 5.74996L11.5304 5.21963L8.70722 2.39641ZM5.53044 9.71963L5.00011 9.1893L3.93945 10.25L4.46978 10.7803L7.29301 13.6035C7.68353 13.994 8.3167 13.994 8.70722 13.6035L11.5304 10.7803L12.0608 10.25L11.0001 9.1893L10.4698 9.71963L8.00011 12.1893L5.53044 9.71963Z",fill:"currentColor"})}),t[0]=e):e=t[0],e}var s=r("./src/next-devtools/dev-overlay/utils/css.ts");function l(e){let t,r,s,l,c,u=(0,a.c)(17),{frames:d,isIgnoreListOpen:f,ignoredFramesTally:p,onToggleIgnoreList:h}=e;if(u[0]!==d.length?(t=(0,n.jsxs)("p",{"data-nextjs-call-stack-title":!0,children:["Call Stack ",(0,n.jsx)("span",{"data-nextjs-call-stack-count":!0,children:d.length})]}),u[0]=d.length,u[1]=t):t=u[1],u[2]!==p||u[3]!==f||u[4]!==h?(r=p>0&&(0,n.jsxs)("button",{"data-nextjs-call-stack-ignored-list-toggle-button":f,onClick:h,children:[`${f?"Hide":"Show"} ${p} ignore-listed frame(s)`,(0,n.jsx)(i,{})]}),u[2]=p,u[3]=f,u[4]=h,u[5]=r):r=u[5],u[6]!==t||u[7]!==r?(s=(0,n.jsxs)("div",{"data-nextjs-call-stack-header":!0,children:[t,r]}),u[6]=t,u[7]=r,u[8]=s):s=u[8],u[9]!==d||u[10]!==f){let e;u[12]!==f?(e=(e,t)=>!e.ignored||f?(0,n.jsx)(o.C,{frame:e},t):null,u[12]=f,u[13]=e):e=u[13],l=d.map(e),u[9]=d,u[10]=f,u[11]=l}else l=u[11];return u[14]!==s||u[15]!==l?(c=(0,n.jsxs)("div",{"data-nextjs-call-stack-container":!0,children:[s,l]}),u[14]=s,u[15]=l,u[16]=c):c=u[16],c}let c=(0,s.A)`
  [data-nextjs-call-stack-container] {
    display: flex;
    flex-direction: column;
    gap: 12px;
    position: relative;
    margin: 0;
    padding: 20px 0 0;
  }

  [data-nextjs-call-stack-header] {
    display: flex;
    justify-content: space-between;
    align-items: center;
    min-height: var(--size-28);
    padding: 0;
    width: 100%;
  }

  [data-nextjs-call-stack-title] {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;

    margin: 0;

    color: var(--color-gray-1000);
    font-size: var(--size-16);
    font-weight: 500;
  }

  [data-nextjs-call-stack-count] {
    display: flex;
    justify-content: center;
    align-items: center;

    padding: 0 6px;
    height: var(--size-20);
    min-width: var(--size-20);
    gap: 4px;

    color: var(--color-gray-1000);
    text-align: center;
    font-size: var(--size-11);
    font-weight: 500;
    line-height: var(--size-16);

    border-radius: var(--rounded-full);
    background: var(--color-gray-200);
  }

  [data-nextjs-call-stack-ignored-list-toggle-button] {
    all: unset;
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--color-gray-900);
    font-size: var(--size-14);
    line-height: var(--size-20);
    border-radius: var(--rounded-md-2);
    padding: 4px 6px;
    margin-right: -6px;
    &:hover {
      background: var(--color-gray-100);
    }

    &:focus {
      outline: var(--focus-ring);
    }

    svg {
      width: var(--size-16);
      height: var(--size-16);
    }
  }
`},"./src/next-devtools/dev-overlay/components/code-frame/code-frame-shell.tsx"(e,t,r){"use strict";r.d(t,{T:()=>i});var n=r("./dist/compiled/react/jsx-runtime.js"),a=r("./dist/compiled/react/compiler-runtime.js"),o=r("./src/next-devtools/dev-overlay/components/open-in-editor-button.tsx");function i(e){let t,r,i,s,l=(0,a.c)(11),{header:c,onOpen:u,openLabel:d,children:f}=e;return l[0]!==u||l[1]!==d?(t=u&&(0,n.jsx)(o.D,{"aria-label":d,"data-with-open-in-editor-link-source-file":!0,onClick:u}),l[0]=u,l[1]=d,l[2]=t):t=l[2],l[3]!==c||l[4]!==t?(r=(0,n.jsx)("div",{className:"code-frame-header",children:(0,n.jsxs)("p",{className:"code-frame-link",children:[c,t]})}),l[3]=c,l[4]=t,l[5]=r):r=l[5],l[6]!==f?(i=(0,n.jsx)("pre",{className:"code-frame-pre",children:(0,n.jsx)("div",{className:"code-frame-lines",children:f})}),l[6]=f,l[7]=i):i=l[7],l[8]!==r||l[9]!==i?(s=(0,n.jsxs)("div",{"data-nextjs-codeframe":!0,children:[r,i]}),l[8]=r,l[9]=i,l[10]=s):s=l[10],s}},"./src/next-devtools/dev-overlay/components/code-frame/code-frame.tsx"(e,t,r){"use strict";r.d(t,{V:()=>h,Z:()=>d});var n=r("./dist/compiled/react/jsx-runtime.js"),a=r("./dist/compiled/react/compiler-runtime.js"),o=r("./src/next-devtools/dev-overlay/components/hot-linked-text/index.tsx"),i=r("./src/next-devtools/shared/stack-frame.ts"),s=r("./src/next-devtools/dev-overlay/utils/use-open-in-editor.ts"),l=r("./src/next-devtools/dev-overlay/icons/file.tsx"),c=r("./src/next-devtools/dev-overlay/components/code-frame/code-frame-shell.tsx"),u=r("./src/next-devtools/dev-overlay/components/code-frame/parse-code-frame.ts");function d(e){let t,r,d,p,h,m,g,v,x,b,y=(0,a.c)(29),{stackFrame:w,codeFrame:k}=e;if(y[0]!==k||y[1]!==w){let e,r=(0,u.ZG)((0,u.w5)(k));y[3]!==w?(e=e=>({line:e,parsedLine:(0,u.tI)(e,w)}),y[3]=w,y[4]=e):e=y[4],t=r.map(e),y[0]=k,y[1]=w,y[2]=t}else t=y[2];let _=t,j=w.line1??1,S=w.column1??1;y[5]!==w.file||y[6]!==j||y[7]!==S?(r={file:w.file,line1:j,column1:S},y[5]=w.file,y[6]=j,y[7]=S,y[8]=r):r=y[8];let C=(0,s.Y)(r);y[9]!==w.file?(d=w?.file?.split(".").pop(),y[9]=w.file,y[10]=d):d=y[10];let E=d;return y[11]!==E?(p=(0,n.jsx)("span",{className:"code-frame-icon",children:(0,n.jsx)(l.o,{lang:E})}),y[11]=E,y[12]=p):p=y[12],y[13]!==w?(h=(0,i.Q)(w),y[13]=w,y[14]=h):h=y[14],y[15]!==w.methodName?(m=(0,n.jsx)(o.E,{text:w.methodName}),y[15]=w.methodName,y[16]=m):m=y[16],y[17]!==h||y[18]!==m?(g=(0,n.jsxs)("span",{"data-text":!0,children:[h," @"," ",m]}),y[17]=h,y[18]=m,y[19]=g):g=y[19],y[20]!==p||y[21]!==g?(v=(0,n.jsxs)(n.Fragment,{children:[p,g]}),y[20]=p,y[21]=g,y[22]=v):v=y[22],y[23]!==_?(x=_.map(f),y[23]=_,y[24]=x):x=y[24],y[25]!==C||y[26]!==v||y[27]!==x?(b=(0,n.jsx)(c.T,{header:v,onOpen:C,children:x}),y[25]=C,y[26]=v,y[27]=x,y[28]=b):b=y[28],b}function f(e,t){let{line:r,parsedLine:a}=e,{lineNumber:o,isErroredLine:i}=a,s={};return o&&(s["data-nextjs-codeframe-line"]=o),i&&(s["data-nextjs-codeframe-line--errored"]=!0),(0,n.jsx)("div",{...s,children:r.map(p)},`line-${t}`)}function p(e,t){return(0,n.jsx)("span",{style:{color:e.fg?`var(--color-${e.fg})`:void 0,..."bold"===e.decoration?{fontWeight:500}:"italic"===e.decoration?{fontStyle:"italic"}:void 0},children:e.content},`frame-${t}`)}let h=`
  [data-nextjs-codeframe] {
    --code-frame-padding: 12px;
    --code-frame-line-height: var(--size-20);
    background-color: var(--color-background-200);
    color: var(--color-gray-1000);
    text-overflow: ellipsis;
    border: 1px solid var(--color-gray-400);
    border-radius: var(--rounded-xl);
    font-family: var(--font-stack-monospace);
    font-size: var(--size-13);
    line-height: var(--code-frame-line-height);
    margin: 0;
    overflow: hidden;

    svg {
      width: var(--size-16);
      height: var(--size-16);
    }
  }

  .code-frame-link,
  .code-frame-pre {
    padding: var(--code-frame-padding);
  }

  .code-frame-pre {
    background: var(--color-background-100) !important;
    border: 1px solid var(--color-gray-200);
    border-radius: var(--rounded-xl);
    border-bottom: none;
    margin-left: -1px !important;
    width: calc(100% + 2px);
    max-width: calc(100% + 2px) !important;
  }

  .code-frame-link svg {
    display: block;
    flex-shrink: 0;
  }

  .code-frame-lines {
    min-width: max-content;
  }

  .code-frame-link [data-text] {
    font-size: var(--size-12);
    text-align: left;
    min-width: 0;
    overflow-wrap: anywhere;
  }

  .code-frame-header {
    width: 100%;
    transition: background 100ms ease-out;
    border-radius: var(--rounded-lg) var(--rounded-lg) 0 0;
  }

  [data-with-open-in-editor-link-source-file] {
    margin-left: auto;
  }

  [data-nextjs-codeframe]::selection,
  [data-nextjs-codeframe] *::selection {
    background-color: var(--color-ansi-selection);
  }

  [data-nextjs-codeframe] *:not(a):not(.open-in-editor-button):not(.open-in-editor-button *) {
    color: inherit;
    background-color: transparent;
    font-family: var(--font-stack-monospace);
  }

  [data-nextjs-codeframe-line][data-nextjs-codeframe-line--errored="true"] {
    position: relative;
    isolation: isolate;

    > span { 
      position: relative;
      z-index: 1;
    }

    &::after {
      content: "";
      width: calc(100% + var(--code-frame-padding) * 2);
      height: var(--code-frame-line-height);
      left: calc(-1 * var(--code-frame-padding));
      background: var(--color-red-200);
      box-shadow: 2px 0 0 0 var(--color-red-900) inset;
      position: absolute;
    }
  }

  [data-nextjs-codeframe-line] > span:first-child {
    color: var(--color-gray-alpha-500) !important;
  }

  [data-nextjs-codeframe-line][data-nextjs-codeframe-line--errored="true"]
    > span:first-child {
    color: var(--color-gray-alpha-1000) !important;
  }


  [data-nextjs-codeframe] > * {
    margin: 0;
  }

  .code-frame-link {
    display: flex;
    align-items: center;
    gap: 6px;
    margin: 0;
    outline: 0;
    padding-top: 8px;
    padding-bottom: 8px;
    padding-right: 8px;
  }
  .code-frame-pre {
    overflow-x: auto;
    overflow-y: hidden;
    display: block;
    max-width: 100%;
  }

  [data-nextjs-codeframe] svg {
    color: var(--color-gray-900);
  }
`},"./src/next-devtools/dev-overlay/components/code-frame/parse-code-frame.ts"(e,t,r){"use strict";r.d(t,{ZG:()=>l,tI:()=>c,w5:()=>s});var n=r("./dist/compiled/anser/index.js"),a=r.n(n),o=r("./dist/compiled/strip-ansi/index.js"),i=r.n(o);function s(e){let t=e.split(/\r?\n/g),r=t.map(e=>null===/^>? +\d+ +\| [ ]+/.exec(i()(e))?null:/^>? +\d+ +\| ( *)/.exec(i()(e))).filter(Boolean).map(e=>e.pop()).reduce((e,t)=>isNaN(e)?t.length:Math.min(e,t.length),NaN);return r>1?t.map((e,t)=>~(t=e.indexOf("|"))?e.substring(0,t)+e.substring(t).replace(`^\\ {${r}}`,""):e).join("\n"):t.join("\n")}function l(e){let t=a().ansiToJson(e,{json:!0,use_classes:!0,remove_empty:!0}),r=[],n=[];for(let e of t)if("string"==typeof e.content&&e.content.includes("\n")){let t=e.content.split("\n");for(let a=0;a<t.length;a++){let o=t[a];o&&n.push({...e,content:o}),a<t.length-1&&(r.push(n),n=[])}}else n.push(e);return n.length>0&&r.push(n),r}function c(e,t){var r;let n=0;for(;n<e.length&&void 0!==(r=e[n]?.content)&&/^[\s>]+$/.test(r)&&!r.includes("|");)n++;let a=e[n]?.content?.replace("|","").trim(),o=a&&/^\d+$/.test(a)?a:void 0;return{lineNumber:o,isErroredLine:void 0!==o&&o===t.line1?.toString()}}},"./src/next-devtools/dev-overlay/components/copy-button/index.tsx"(e,t,r){"use strict";r.d(t,{KY:()=>p,i8:()=>u});var n=r("./dist/compiled/react/jsx-runtime.js"),a=r("./dist/compiled/react/compiler-runtime.js"),o=r("./dist/compiled/react/index.js"),i=r("./src/next-devtools/dev-overlay/utils/cx.ts");function s(e){return navigator.clipboard.writeText(e).then(c,l)}function l(e){return{state:"error",error:e}}function c(){return{state:"success"}}function u(e){let t,r,l,c,u,p,h,m,g,v,x,b,y,w,k,_,j,S,C=(0,a.c)(45);C[0]!==e?({content:r,getContent:c,actionLabel:t,successLabel:m,icon:u,showLabel:h,disabled:l,...p}=e,C[0]=e,C[1]=t,C[2]=r,C[3]=l,C[4]=c,C[5]=u,C[6]=p,C[7]=h,C[8]=m):(t=C[1],r=C[2],l=C[3],c=C[4],u=C[5],p=C[6],h=C[7],m=C[8]),C[9]!==r||C[10]!==c?(g=()=>r?Promise.resolve(r):c?c():Promise.resolve(""),C[9]=r,C[10]=c,C[11]=g):g=C[11];let[E,T,N,I]=function(e){let t,r,n,i,l,c=(0,a.c)(8);c[0]!==e?(t=(t,r)=>"reset"===r?{state:"initial"}:"copy"===r?navigator.clipboard?e().then(s):{state:"error",error:"Copy to clipboard is not supported in this browser"}:t,c[0]=e,c[1]=t):t=c[1],c[2]===Symbol.for("react.memo_cache_sentinel")?(r={state:"initial"},c[2]=r):r=c[2];let[u,d,f]=o.useActionState(t,r);c[3]===Symbol.for("react.memo_cache_sentinel")?(n=function(){o.startTransition(()=>{d("copy")})},c[3]=n):n=c[3];let p=n;c[4]===Symbol.for("react.memo_cache_sentinel")?(i=()=>{d("reset")},c[4]=i):i=c[4];let h=i;return c[5]!==u||c[6]!==f?(l=[u,p,h,f],c[5]=u,c[6]=f,c[7]=l):l=c[7],l}(g),z="error"===E.state?E.error:null;C[12]!==z?(v=()=>{null!==z&&console.warn(z)},x=[z],C[12]=z,C[13]=v,C[14]=x):(v=C[13],x=C[14]),o.useEffect(v,x),C[15]!==E.state||C[16]!==N?(b=()=>{if("success"===E.state){let e=setTimeout(()=>{N()},2e3);return()=>{clearTimeout(e)}}},C[15]=E.state,C[16]=N,C[17]=b):b=C[17],C[18]!==E.state||C[19]!==I||C[20]!==N?(y=[I,E.state,N],C[18]=E.state,C[19]=I,C[20]=N,C[21]=y):y=C[21],o.useEffect(b,y);let P=!navigator.clipboard||I||l||!!z,R="success"===E.state?m:t;C[22]!==E.state||C[23]!==u?(w="success"===E.state?(0,n.jsx)(f,{}):u||(0,n.jsx)(d,{width:14,height:14,className:"error-overlay-toolbar-button-icon"}),C[22]=E.state,C[23]=u,C[24]=w):w=C[24];let L=w,O=h?void 0:R,M=`nextjs-data-copy-button--${E.state}`;C[25]!==e.className||C[26]!==M?(k=(0,i.cx)(e.className,"nextjs-data-copy-button",M),C[25]=e.className,C[26]=M,C[27]=k):k=C[27],C[28]!==T||C[29]!==P?(_=()=>{P||T()},C[28]=T,C[29]=P,C[30]=_):_=C[30],C[31]!==R||C[32]!==h?(j=h?(0,n.jsx)("span",{"data-nextjs-copy-button-label":!0,children:R}):null,C[31]=R,C[32]=h,C[33]=j):j=C[33];let A="error"===E.state?` ${E.error}`:null;return C[34]!==P||C[35]!==I||C[36]!==R||C[37]!==L||C[38]!==p||C[39]!==j||C[40]!==A||C[41]!==O||C[42]!==k||C[43]!==_?(S=(0,n.jsxs)("button",{...p,type:"button",title:O,"aria-label":R,"aria-disabled":P,"data-nextjs-copy-button":!0,"data-pending":I,className:k,onClick:_,children:[L,j,A]}),C[34]=P,C[35]=I,C[36]=R,C[37]=L,C[38]=p,C[39]=j,C[40]=A,C[41]=O,C[42]=k,C[43]=_,C[44]=S):S=C[44],S}function d(e){let t,r,o=(0,a.c)(3);return o[0]===Symbol.for("react.memo_cache_sentinel")?(t=(0,n.jsx)("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M2.406.438c-.845 0-1.531.685-1.531 1.53v6.563c0 .846.686 1.531 1.531 1.531H3.937V8.75H2.406a.219.219 0 0 1-.219-.219V1.97c0-.121.098-.219.22-.219h4.812c.12 0 .218.098.218.219v.656H8.75v-.656c0-.846-.686-1.532-1.531-1.532H2.406zm4.375 3.5c-.845 0-1.531.685-1.531 1.53v6.563c0 .846.686 1.531 1.531 1.531h4.813c.845 0 1.531-.685 1.531-1.53V5.468c0-.846-.686-1.532-1.531-1.532H6.78zm-.218 1.53c0-.12.097-.218.218-.218h4.813c.12 0 .219.098.219.219v6.562c0 .121-.098.219-.22.219H6.782a.219.219 0 0 1-.218-.219V5.47z",fill:"currentColor"}),o[0]=t):t=o[0],o[1]!==e?(r=(0,n.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 14 14",fill:"none",xmlns:"http://www.w3.org/2000/svg",...e,children:t}),o[1]=e,o[2]=r):r=o[2],r}function f(){let e,t=(0,a.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)("svg",{height:"16",xlinkTitle:"copied",viewBox:"0 0 16 16",width:"16",stroke:"currentColor",fill:"currentColor",children:(0,n.jsx)("path",{d:"M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z"})}),t[0]=e):e=t[0],e}let p=`
  .nextjs-data-copy-button {
    color: inherit;

    svg {
      width: var(--size-16);
      height: var(--size-16);
    }
  }
  .nextjs-data-copy-button[aria-disabled="true"] {
    background-color: var(--color-gray-100);
    cursor: not-allowed;
  }
  .nextjs-data-copy-button[data-pending="true"] {
    cursor: wait;
  }
  .nextjs-data-copy-button--initial:hover:not([aria-disabled="true"]) {
    cursor: pointer;
  }
  .nextjs-data-copy-button--error:not([aria-disabled="true"]),
  .nextjs-data-copy-button--error:hover:not([aria-disabled="true"]) {
    color: var(--color-ansi-red);
  }
  .nextjs-data-copy-button--success:not([aria-disabled="true"]) {
    color: var(--color-gray-900);
  }
`},"./src/next-devtools/dev-overlay/components/dialog/index.ts"(e,t,r){"use strict";r.d(t,{R4:()=>o,R7:()=>l,Cf:()=>i});var n=r("./dist/compiled/react/jsx-runtime.js"),a=r("./dist/compiled/react/compiler-runtime.js");r("./dist/compiled/react/index.js");let o=function(e){let t,r,o,i,s=(0,a.c)(8);return s[0]!==e?({children:t,className:r,...o}=e,s[0]=e,s[1]=t,s[2]=r,s[3]=o):(t=s[1],r=s[2],o=s[3]),s[4]!==t||s[5]!==r||s[6]!==o?(i=(0,n.jsx)("div",{"data-nextjs-dialog-body":!0,className:r,...o,children:t}),s[4]=t,s[5]=r,s[6]=o,s[7]=i):i=s[7],i},i=function(e){let t,r,o,i,s=(0,a.c)(8);return s[0]!==e?({children:t,className:r,...o}=e,s[0]=e,s[1]=t,s[2]=r,s[3]=o):(t=s[1],r=s[2],o=s[3]),s[4]!==t||s[5]!==r||s[6]!==o?(i=(0,n.jsx)("div",{"data-nextjs-dialog-content":!0,className:r,...o,children:t}),s[4]=t,s[5]=r,s[6]=o,s[7]=i):i=s[7],i};var s=r("./src/next-devtools/dev-overlay/utils/css.ts");let l=(0,s.A)`
  [data-nextjs-dialog-root] {
    --next-dialog-radius: var(--rounded-xl);
    --next-dialog-max-width: 960px;
    --next-dialog-row-padding: 16px;
    --next-dialog-padding: 12px;
    --next-dialog-border-width: 1px;

    background-color: var(--color-gray-100);
    padding: 0 4px 4px 4px;
    border-radius: var(--rounded-2xl);
    display: flex;
    flex-direction: column;
    width: 100%;
    max-height: calc(100% - 56px);
    max-width: var(--next-dialog-max-width);
    margin-right: auto;
    margin-left: auto;
    scale: 0.97;
    opacity: 0;
    transition-property: scale, opacity;
    transition-duration: var(--transition-duration);
    transition-timing-function: var(--timing-overlay);

    &[data-rendered='true'] {
      opacity: 1;
      scale: 1;

      @starting-style {
        opacity: 0;
        scale: 0.97;
      }
    }
  }

  [data-nextjs-dialog] {
    outline: 0;
  }

  [data-nextjs-dialog-backdrop] {
    opacity: 0;
    transition: opacity var(--transition-duration) var(--timing-overlay);
  }

  [data-nextjs-dialog-overlay] {
    margin: 8px;
  }

  [data-nextjs-dialog-overlay][data-rendered='true']
    [data-nextjs-dialog-backdrop] {
    opacity: 1;

    @starting-style {
      opacity: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    [data-nextjs-dialog-root],
    [data-nextjs-dialog-backdrop] {
      transition: none;
    }
  }

  [data-nextjs-dialog-content] {
    border: none;
    margin: 0;
    display: flex;
    flex-direction: column;
    position: relative;
    padding: 0;
  }

  [data-nextjs-dialog-content] > [data-nextjs-dialog-header] {
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    gap: 4px;
    margin-bottom: 8px;
    padding: 20px;
  }

  [data-nextjs-dialog-content] > [data-nextjs-dialog-body] {
    position: relative;
    flex: 1 1 auto;
  }

  @media (max-height: 812px) {
    [data-nextjs-dialog-overlay] {
      max-height: calc(100% - 15px);
    }
  }

  @media (min-width: 576px) {
    [data-nextjs-dialog-root] {
      --next-dialog-max-width: 540px;
    }
  }

  @media (min-width: 768px) {
    [data-nextjs-dialog-root] {
      --next-dialog-max-width: 720px;
    }
  }

  @media (min-width: 992px) {
    [data-nextjs-dialog-root] {
      --next-dialog-max-width: 960px;
    }
  }
`},"./src/next-devtools/dev-overlay/components/errors/dev-tools-indicator/utils.ts"(e,t,r){"use strict";r.d(t,{OB:()=>c,ay:()=>l,bq:()=>i,rM:()=>o,xj:()=>s});var n=r("./dist/compiled/react/compiler-runtime.js"),a=r("./dist/compiled/react/index.js");function o(e,t,r,o){let s,l,c,u=(0,n.c)(11);u[0]!==o?(s=e=>{o?o():e?.focus()},u[0]=o,u[1]=s):s=u[1];let d=(0,a.useEffectEvent)(s);u[2]!==r||u[3]!==d||u[4]!==e||u[5]!==t?(l=()=>{let n=null,a=function(e){let t;if("Tab"!==e.key||null===n)return;let[r,a]=(t=n.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'))?[t[0],t[t.length-1]]:[],o=i(n);e.shiftKey?o===r&&(a?.focus(),e.preventDefault()):o===a&&(r?.focus(),e.preventDefault())},o=setTimeout(()=>{if(n=e.current,r)d(n),n?.addEventListener("keydown",a);else{let e=i(n);t&&n?.contains(e)&&t.current?.focus()}});return()=>{clearTimeout(o),n?.removeEventListener("keydown",a)}},u[2]=r,u[3]=d,u[4]=e,u[5]=t,u[6]=l):l=u[6],u[7]!==r||u[8]!==e||u[9]!==t?(c=[r,e,t],u[7]=r,u[8]=e,u[9]=t,u[10]=c):c=u[10],(0,a.useEffect)(l,c)}function i(e){let t=e?.getRootNode();return t instanceof ShadowRoot?t?.activeElement:null}function s(e,t,r,o,i){let s,l,c=(0,n.c)(7);c[0]!==r||c[1]!==o||c[2]!==i||c[3]!==e||c[4]!==t?(s=()=>{if(!r)return;let n=i||e.current?.ownerDocument,a=function(r){let n=r.target;!(e.current&&e.current.contains(n))&&(e.current?.getBoundingClientRect()&&r.clientX>=e.current.getBoundingClientRect().left-10&&r.clientX<=e.current.getBoundingClientRect().right+10&&r.clientY>=e.current.getBoundingClientRect().top-10&&r.clientY<=e.current.getBoundingClientRect().bottom+10||t.current?.getBoundingClientRect()&&r.clientX>=t.current.getBoundingClientRect().left-10&&r.clientX<=t.current.getBoundingClientRect().right+10&&r.clientY>=t.current.getBoundingClientRect().top-10&&r.clientY<=t.current.getBoundingClientRect().bottom+10||o("outside"))},s=function(e){"Escape"===e.key&&o("escape")};return n?.addEventListener("mousedown",a),n?.addEventListener("keydown",s),()=>{n?.removeEventListener("mousedown",a),n?.removeEventListener("keydown",s)}},l=[r,o,i,e,t],c[0]=r,c[1]=o,c[2]=i,c[3]=e,c[4]=t,c[5]=s,c[6]=l):(s=c[5],l=c[6]),(0,a.useEffect)(s,l)}let l=200,c="cubic-bezier(0.175, 0.885, 0.32, 1.1)"},"./src/next-devtools/dev-overlay/components/errors/dialog/body.tsx"(e,t,r){"use strict";r.d(t,{J:()=>s,a:()=>i});var n=r("./dist/compiled/react/jsx-runtime.js"),a=r("./dist/compiled/react/compiler-runtime.js"),o=r("./src/next-devtools/dev-overlay/components/dialog/index.ts");function i(e){let t,r=(0,a.c)(2),{children:i}=e;return r[0]!==i?(t=(0,n.jsx)(o.R4,{className:"nextjs-container-errors-body",children:i}),r[0]=i,r[1]=t):t=r[1],t}let s=`
  [data-nextjs-dialog-body] {
    padding-left: 20px;
    padding-right: 20px;
    padding-bottom: 20px;
  }
`},"./src/next-devtools/dev-overlay/components/errors/dialog/dialog.tsx"(e,t,r){"use strict";r.d(t,{P:()=>c,s:()=>u});var n=r("./dist/compiled/react/jsx-runtime.js"),a=r("./dist/compiled/react/compiler-runtime.js"),o=r("./dist/compiled/react/index.js");let i=["[data-next-mark]","[data-issues-open]","#nextjs-dev-tools-menu","[data-nextjs-error-overlay-nav]","[data-nextjs-error-overlay-tab-bar]","[data-info-popover]","[data-nextjs-devtools-panel-overlay]","[data-nextjs-devtools-panel-footer]"],s=function(e){var t;let r,s,l,c,u,d,f,p,h,m,g,v,x,b,y,w,k=(0,a.c)(23);k[0]!==e?({children:l,className:c,onClose:u,"aria-labelledby":s,"aria-describedby":r,...d}=e,k[0]=e,k[1]=r,k[2]=s,k[3]=l,k[4]=c,k[5]=u,k[6]=d):(r=k[1],s=k[2],l=k[3],c=k[4],u=k[5],d=k[6]);let _=o.useRef(null),[j,S]=o.useState("undefined"!=typeof document&&document.hasFocus()?"dialog":void 0);return k[7]!==u?(f=e=>(e.preventDefault(),u?.()),k[7]=u,k[8]=f):f=k[8],t=f,(w=(0,a.c)(5))[0]!==i||w[1]!==_||w[2]!==t?(b=()=>{let e=_&&"current"in _?_.current:_;if(null==e||null==t)return;let r=r=>{!e||e.contains(r.target)||i.some(e=>r.target.closest(e))||t(r)},n=e.getRootNode();return n.addEventListener("mouseup",r),n.addEventListener("touchend",r,{passive:!1}),function(){n.removeEventListener("mouseup",r),n.removeEventListener("touchend",r)}},y=[t,_,i],w[0]=i,w[1]=_,w[2]=t,w[3]=b,w[4]=y):(b=w[3],y=w[4]),o.useEffect(b,y),k[9]===Symbol.for("react.memo_cache_sentinel")?(p=()=>{if(null==_.current)return;let e=function(){S(document.hasFocus()?"dialog":void 0)};return window.addEventListener("focus",e),window.addEventListener("blur",e),()=>{window.removeEventListener("focus",e),window.removeEventListener("blur",e)}},h=[],k[9]=p,k[10]=h):(p=k[9],h=k[10]),o.useEffect(p,h),k[11]===Symbol.for("react.memo_cache_sentinel")?(m=()=>{let e=_.current,t=e?.getRootNode(),r=t instanceof ShadowRoot?t?.activeElement:null;return e?.focus(),()=>{e?.blur(),r?.focus()}},g=[],k[11]=m,k[12]=g):(m=k[11],g=k[12]),o.useEffect(m,g),k[13]!==u?(v=e=>{"Escape"===e.key&&u?.()},k[13]=u,k[14]=v):v=k[14],k[15]!==r||k[16]!==s||k[17]!==l||k[18]!==c||k[19]!==d||k[20]!==j||k[21]!==v?(x=(0,n.jsx)("div",{ref:_,tabIndex:-1,"data-nextjs-dialog":!0,"data-nextjs-scrollable-content":!0,role:j,"aria-labelledby":s,"aria-describedby":r,"aria-modal":"true",className:c,onKeyDown:v,...d,children:l}),k[15]=r,k[16]=s,k[17]=l,k[18]=c,k[19]=d,k[20]=j,k[21]=v,k[22]=x):x=k[22],x};function l(e){let t,r,n,a=e.querySelector("[data-nextjs-dialog-content]"),o=e.closest("[data-nextjs-dialog-root]");if(!a||!o)return;let i=window.matchMedia("(prefers-reduced-motion: reduce)"),s=new ResizeObserver(([{contentRect:a}])=>{let s=t?.playState==="running"?e.offsetHeight:r;t?.cancel();let l=e.offsetHeight,c=n===a.width;n=a.width,r=l,void 0!==s&&s!==l&&c&&!i.matches&&"1"===getComputedStyle(o).opacity&&(t=e.animate([{height:`${s}px`},{height:`${l}px`}],{duration:160,easing:"ease-out"}))});return s.observe(a),()=>{s.disconnect(),t?.cancel()}}function c(e){let t,r,o,i,c=(0,a.c)(8);return c[0]!==e?({children:t,onClose:r,...o}=e,c[0]=e,c[1]=t,c[2]=r,c[3]=o):(t=c[1],r=c[2],o=c[3]),c[4]!==t||c[5]!==r||c[6]!==o?(i=(0,n.jsx)("div",{className:"error-overlay-dialog-container",ref:l,children:(0,n.jsx)(s,{"aria-labelledby":"nextjs__container_errors_label","aria-describedby":"nextjs__container_errors_desc",className:"error-overlay-dialog-scroll",onClose:r,...o,children:t})}),c[4]=t,c[5]=r,c[6]=o,c[7]=i):i=c[7],i}let u=`
  .error-overlay-dialog-container {
    display: flex;
    flex-direction: column;
    background: var(--color-background-100);
    background-clip: padding-box;
    border-radius: var(--next-dialog-radius);
    box-shadow: var(--shadow-menu);
    position: relative;
    overflow: hidden;
  }

  .error-overlay-dialog-scroll {
    overflow-y: auto;
    scrollbar-gutter: stable;
    height: 100%;
  }
`},"./src/next-devtools/dev-overlay/components/errors/dialog/header.tsx"(e,t,r){"use strict";r.d(t,{q:()=>i,M:()=>s});var n=r("./dist/compiled/react/jsx-runtime.js"),a=r("./dist/compiled/react/compiler-runtime.js");function o(e){let t,r=(0,a.c)(2);return r[0]!==e?(t=(0,n.jsx)("div",{"data-nextjs-dialog-header":!0,...e,children:e.children}),r[0]=e,r[1]=t):t=r[1],t}function i(e){let t,r=(0,a.c)(2),{children:i}=e;return r[0]!==i?(t=(0,n.jsx)(o,{className:"nextjs-container-errors-header",children:i}),r[0]=i,r[1]=t):t=r[1],t}let s=`
  .nextjs-container-errors-header {
    position: relative;
  }
  [data-nextjs-dialog-content] > .nextjs-container-errors-header {
    margin-bottom: 0;
  }
  .nextjs-container-errors-header > h1 {
    font-size: var(--size-20);
    line-height: var(--size-24);
    font-weight: bold;
    margin: calc(16px * 1.5) 0;
    color: var(--color-title-h1);
  }
  .nextjs-container-errors-header small {
    font-size: var(--size-14);
    color: var(--color-accents-1);
    margin-left: 16px;
  }
  .nextjs-container-errors-header small > span {
    font-family: var(--font-stack-monospace);
  }
  .nextjs-container-errors-header > div > small {
    margin: 0;
    margin-top: 4px;
  }
  .nextjs-container-errors-header > p > a {
    font-weight: 600;
  }
  .nextjs-container-errors-header
    > .nextjs-container-build-error-version-status {
    position: absolute;
    top: 16px;
    right: 16px;
  }
`},"./src/next-devtools/dev-overlay/components/errors/environment-name-label/environment-name-label.tsx"(e,t,r){"use strict";r.d(t,{F:()=>o,o:()=>i});var n=r("./dist/compiled/react/jsx-runtime.js"),a=r("./dist/compiled/react/compiler-runtime.js");function o(e){let t,r=(0,a.c)(2),{environmentName:o}=e;return r[0]!==o?(t=(0,n.jsx)("span",{"data-nextjs-environment-name-label":!0,children:o}),r[0]=o,r[1]=t):t=r[1],t}let i=`
  [data-nextjs-environment-name-label] {
    padding: 2px 6px;
    margin: 0;
    border-radius: var(--rounded-md-2);
    background: var(--color-gray-100);
    font-weight: 600;
    font-size: var(--size-12);
    color: var(--color-gray-900);
    font-family: var(--font-stack-monospace);
    line-height: var(--size-20);
  }
`},"./src/next-devtools/dev-overlay/components/errors/error-overlay-call-stack/error-overlay-call-stack.tsx"(e,t,r){"use strict";r.d(t,{d:()=>s});var n=r("./dist/compiled/react/jsx-runtime.js"),a=r("./dist/compiled/react/compiler-runtime.js"),o=r("./dist/compiled/react/index.js"),i=r("./src/next-devtools/dev-overlay/components/call-stack/call-stack.tsx");function s(e){let t,r,s,u=(0,a.c)(7),{frames:d}=e,[f,p]=(0,o.useState)(!1);u[0]!==d?(t=d.reduce(c,0),u[0]=d,u[1]=t):t=u[1];let h=t;return u[2]===Symbol.for("react.memo_cache_sentinel")?(r=()=>p(l),u[2]=r):r=u[2],u[3]!==d||u[4]!==h||u[5]!==f?(s=(0,n.jsx)(i.N,{frames:d,isIgnoreListOpen:f,onToggleIgnoreList:r,ignoredFramesTally:h}),u[3]=d,u[4]=h,u[5]=f,u[6]=s):s=u[6],s}function l(e){return!e}function c(e,t){return e+ +!!t.ignored}},"./src/next-devtools/dev-overlay/components/errors/error-overlay-layout/error-overlay-layout.tsx"(e,t,r){"use strict";r.d(t,{V:()=>z,R:()=>P});var n=r("./dist/compiled/react/jsx-runtime.js"),a=r("./dist/compiled/react/compiler-runtime.js"),o=r("./dist/compiled/react/index.js"),i=r("./src/next-devtools/dev-overlay/components/dialog/index.ts"),s=r("./src/next-devtools/dev-overlay/components/copy-button/index.tsx");function l(e){let t,r,o,i,s,l,c,u,d,f,p,h,m,g=(0,a.c)(14);return g[0]===Symbol.for("react.memo_cache_sentinel")?(t={maskType:"luminance"},g[0]=t):t=g[0],g[1]===Symbol.for("react.memo_cache_sentinel")?(r=(0,n.jsx)("mask",{id:"nodejs_icon_mask_a",style:t,maskUnits:"userSpaceOnUse",x:"0",y:"0",width:"14",height:"14",children:(0,n.jsx)("path",{d:"M6.67.089 1.205 3.256a.663.663 0 0 0-.33.573v6.339c0 .237.126.455.33.574l5.466 3.17a.66.66 0 0 0 .66 0l5.465-3.17a.664.664 0 0 0 .329-.574V3.829a.663.663 0 0 0-.33-.573L7.33.089a.663.663 0 0 0-.661 0",fill:"#fff"})}),g[1]=r):r=g[1],g[2]===Symbol.for("react.memo_cache_sentinel")?(o=(0,n.jsx)("g",{mask:"url(#nodejs_icon_mask_a)",children:(0,n.jsx)("path",{d:"M18.648 2.717 3.248-4.86-4.648 11.31l15.4 7.58 7.896-16.174z",fill:"url(#nodejs_icon_linear_gradient_b)"})}),g[2]=o):o=g[2],g[3]===Symbol.for("react.memo_cache_sentinel")?(i={maskType:"luminance"},g[3]=i):i=g[3],g[4]===Symbol.for("react.memo_cache_sentinel")?(s=(0,n.jsx)("mask",{id:"nodejs_icon_mask_c",style:i,maskUnits:"userSpaceOnUse",x:"1",y:"0",width:"12",height:"14",children:(0,n.jsx)("path",{d:"M1.01 10.57a.663.663 0 0 0 .195.17l4.688 2.72.781.45a.66.66 0 0 0 .51.063l5.764-10.597a.653.653 0 0 0-.153-.122L9.216 1.18 7.325.087a.688.688 0 0 0-.171-.07L1.01 10.57z",fill:"#fff"})}),g[4]=s):s=g[4],g[5]===Symbol.for("react.memo_cache_sentinel")?(l=(0,n.jsx)("g",{mask:"url(#nodejs_icon_mask_c)",children:(0,n.jsx)("path",{d:"M-5.647 4.958 5.226 19.734l14.38-10.667L8.734-5.71-5.647 4.958z",fill:"url(#nodejs_icon_linear_gradient_d)"})}),g[5]=l):l=g[5],g[6]===Symbol.for("react.memo_cache_sentinel")?(c={maskType:"luminance"},g[6]=c):c=g[6],g[7]===Symbol.for("react.memo_cache_sentinel")?(u=(0,n.jsx)("mask",{id:"nodejs_icon_mask_e",style:c,maskUnits:"userSpaceOnUse",x:"1",y:"0",width:"13",height:"14",children:(0,n.jsx)("path",{d:"M6.934.004A.665.665 0 0 0 6.67.09L1.22 3.247l5.877 10.746a.655.655 0 0 0 .235-.08l5.465-3.17a.665.665 0 0 0 .319-.453L7.126.015a.684.684 0 0 0-.189-.01",fill:"#fff"})}),g[7]=u):u=g[7],g[8]===Symbol.for("react.memo_cache_sentinel")?(d=(0,n.jsxs)("g",{children:[u,(0,n.jsx)("g",{mask:"url(#nodejs_icon_mask_e)",children:(0,n.jsx)("path",{d:"M1.22.002v13.992h11.894V.002H1.22z",fill:"url(#nodejs_icon_linear_gradient_f)"})})]}),g[8]=d):d=g[8],g[9]===Symbol.for("react.memo_cache_sentinel")?(f=(0,n.jsxs)("linearGradient",{id:"nodejs_icon_linear_gradient_b",x1:"10.943",y1:"-1.084",x2:"2.997",y2:"15.062",gradientUnits:"userSpaceOnUse",children:[(0,n.jsx)("stop",{offset:".3",stopColor:"#3E863D"}),(0,n.jsx)("stop",{offset:".5",stopColor:"#55934F"}),(0,n.jsx)("stop",{offset:".8",stopColor:"#5AAD45"})]}),g[9]=f):f=g[9],g[10]===Symbol.for("react.memo_cache_sentinel")?(p=(0,n.jsxs)("linearGradient",{id:"nodejs_icon_linear_gradient_d",x1:"-.145",y1:"12.431",x2:"14.277",y2:"1.818",gradientUnits:"userSpaceOnUse",children:[(0,n.jsx)("stop",{offset:".57",stopColor:"#3E863D"}),(0,n.jsx)("stop",{offset:".72",stopColor:"#619857"}),(0,n.jsx)("stop",{offset:"1",stopColor:"#76AC64"})]}),g[10]=p):p=g[10],g[11]===Symbol.for("react.memo_cache_sentinel")?(h=(0,n.jsxs)("defs",{children:[f,p,(0,n.jsxs)("linearGradient",{id:"nodejs_icon_linear_gradient_f",x1:"1.225",y1:"6.998",x2:"13.116",y2:"6.998",gradientUnits:"userSpaceOnUse",children:[(0,n.jsx)("stop",{offset:".16",stopColor:"#6BBF47"}),(0,n.jsx)("stop",{offset:".38",stopColor:"#79B461"}),(0,n.jsx)("stop",{offset:".47",stopColor:"#75AC64"}),(0,n.jsx)("stop",{offset:".7",stopColor:"#659E5A"}),(0,n.jsx)("stop",{offset:".9",stopColor:"#3E863D"})]})]}),g[11]=h):h=g[11],g[12]!==e?(m=(0,n.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 14 14",fill:"none",xmlns:"http://www.w3.org/2000/svg",...e,children:[r,o,s,l,d,h]}),g[12]=e,g[13]=m):m=g[13],m}function c(e){let t,r,o,i,s,l,c,u,d,f,p,h,m,g=(0,a.c)(14);return g[0]===Symbol.for("react.memo_cache_sentinel")?(t={maskType:"luminance"},g[0]=t):t=g[0],g[1]===Symbol.for("react.memo_cache_sentinel")?(r=(0,n.jsx)("mask",{id:"nodejs_icon_mask_a",style:t,maskUnits:"userSpaceOnUse",x:"0",y:"0",width:"14",height:"14",children:(0,n.jsx)("path",{d:"M6.67.089 1.205 3.256a.663.663 0 0 0-.33.573v6.339c0 .237.126.455.33.574l5.466 3.17a.66.66 0 0 0 .66 0l5.465-3.17a.664.664 0 0 0 .329-.574V3.829a.663.663 0 0 0-.33-.573L7.33.089a.663.663 0 0 0-.661 0",fill:"#fff"})}),g[1]=r):r=g[1],g[2]===Symbol.for("react.memo_cache_sentinel")?(o=(0,n.jsx)("g",{mask:"url(#nodejs_icon_mask_a)",children:(0,n.jsx)("path",{d:"M18.648 2.717 3.248-4.86-4.646 11.31l15.399 7.58 7.896-16.174z",fill:"url(#nodejs_icon_linear_gradient_b)"})}),g[2]=o):o=g[2],g[3]===Symbol.for("react.memo_cache_sentinel")?(i={maskType:"luminance"},g[3]=i):i=g[3],g[4]===Symbol.for("react.memo_cache_sentinel")?(s=(0,n.jsx)("mask",{id:"nodejs_icon_mask_c",style:i,maskUnits:"userSpaceOnUse",x:"1",y:"0",width:"12",height:"15",children:(0,n.jsx)("path",{d:"M1.01 10.571a.66.66 0 0 0 .195.172l4.688 2.718.781.451a.66.66 0 0 0 .51.063l5.764-10.597a.653.653 0 0 0-.153-.122L9.216 1.181 7.325.09a.688.688 0 0 0-.171-.07L1.01 10.572z",fill:"#fff"})}),g[4]=s):s=g[4],g[5]===Symbol.for("react.memo_cache_sentinel")?(l=(0,n.jsx)("g",{mask:"url(#nodejs_icon_mask_c)",children:(0,n.jsx)("path",{d:"M-5.647 4.96 5.226 19.736 19.606 9.07 8.734-5.707-5.647 4.96z",fill:"url(#nodejs_icon_linear_gradient_d)"})}),g[5]=l):l=g[5],g[6]===Symbol.for("react.memo_cache_sentinel")?(c={maskType:"luminance"},g[6]=c):c=g[6],g[7]===Symbol.for("react.memo_cache_sentinel")?(u=(0,n.jsx)("mask",{id:"nodejs_icon_mask_e",style:c,maskUnits:"userSpaceOnUse",x:"1",y:"0",width:"13",height:"14",children:(0,n.jsx)("path",{d:"M6.935.003a.665.665 0 0 0-.264.085l-5.45 3.158 5.877 10.747a.653.653 0 0 0 .235-.082l5.465-3.17a.665.665 0 0 0 .319-.452L7.127.014a.684.684 0 0 0-.189-.01",fill:"#fff"})}),g[7]=u):u=g[7],g[8]===Symbol.for("react.memo_cache_sentinel")?(d=(0,n.jsxs)("g",{children:[u,(0,n.jsx)("g",{mask:"url(#nodejs_icon_mask_e)",children:(0,n.jsx)("path",{d:"M1.222.001v13.992h11.893V0H1.222z",fill:"url(#nodejs_icon_linear_gradient_f)"})})]}),g[8]=d):d=g[8],g[9]===Symbol.for("react.memo_cache_sentinel")?(f=(0,n.jsxs)("linearGradient",{id:"nodejs_icon_linear_gradient_b",x1:"10.944",y1:"-1.084",x2:"2.997",y2:"15.062",gradientUnits:"userSpaceOnUse",children:[(0,n.jsx)("stop",{offset:".3",stopColor:"#676767"}),(0,n.jsx)("stop",{offset:".5",stopColor:"#858585"}),(0,n.jsx)("stop",{offset:".8",stopColor:"#989A98"})]}),g[9]=f):f=g[9],g[10]===Symbol.for("react.memo_cache_sentinel")?(p=(0,n.jsxs)("linearGradient",{id:"nodejs_icon_linear_gradient_d",x1:"-.145",y1:"12.433",x2:"14.277",y2:"1.819",gradientUnits:"userSpaceOnUse",children:[(0,n.jsx)("stop",{offset:".57",stopColor:"#747474"}),(0,n.jsx)("stop",{offset:".72",stopColor:"#707070"}),(0,n.jsx)("stop",{offset:"1",stopColor:"#929292"})]}),g[10]=p):p=g[10],g[11]===Symbol.for("react.memo_cache_sentinel")?(h=(0,n.jsxs)("defs",{children:[f,p,(0,n.jsxs)("linearGradient",{id:"nodejs_icon_linear_gradient_f",x1:"1.226",y1:"6.997",x2:"13.117",y2:"6.997",gradientUnits:"userSpaceOnUse",children:[(0,n.jsx)("stop",{offset:".16",stopColor:"#878787"}),(0,n.jsx)("stop",{offset:".38",stopColor:"#A9A9A9"}),(0,n.jsx)("stop",{offset:".47",stopColor:"#A5A5A5"}),(0,n.jsx)("stop",{offset:".7",stopColor:"#8F8F8F"}),(0,n.jsx)("stop",{offset:".9",stopColor:"#626262"})]})]}),g[11]=h):h=g[11],g[12]!==e?(m=(0,n.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 14 14",fill:"none",xmlns:"http://www.w3.org/2000/svg",...e,children:[r,o,s,l,d,h]}),g[12]=e,g[13]=m):m=g[13],m}function u({defaultDevtoolsFrontendUrl:e}){let[t,r,a]=(0,o.useActionState)(async()=>{try{let e=await fetch("/__nextjs_attach-nodejs-inspector",{method:"POST"});if(!e.ok)throw Error(`${e.status} ${e.statusText}: ${await e.text()}`);let t=await e.json();return{status:"fulfilled",value:t}}catch(e){return{status:"rejected",reason:Error("Failed to attach Node.js inspector: "+String(e))}}},{status:"fulfilled",value:e}),i="fulfilled"===t.status?t.value:void 0;(0,o.useEffect)(()=>{"rejected"===t.status&&console.error(t.reason)},[t]);let u=o.startTransition.bind(null,r);return void 0===i?(0,n.jsx)("button",{className:"nodejs-inspector-button","data-pending":a,onClick:a?void 0:u,title:"rejected"===t.status?"Retry attaching Node.js inspector":"Attach Node.js inspector",children:(0,n.jsx)(c,{className:"error-overlay-toolbar-button-icon",width:14,height:14})}):(0,n.jsx)(s.i8,{"data-nextjs-data-runtime-error-copy-devtools-url":!0,className:"nodejs-inspector-button",actionLabel:"Copy DevTools URL for Chrome",successLabel:"Copied",content:i,icon:(0,n.jsx)(l,{className:"error-overlay-toolbar-button-icon",width:14,height:14})})}function d(e){let t,r=(0,a.c)(3),{error:o,generateErrorInfo:i}=e,l=!o;return r[0]!==i||r[1]!==l?(t=(0,n.jsx)(s.i8,{"data-nextjs-data-runtime-error-copy-stack":!0,className:"copy-error-button",actionLabel:"Copy Error Info",successLabel:"Error Info Copied",getContent:i,disabled:l}),r[0]=i,r[1]=l,r[2]=t):t=r[2],t}var f=r("./src/next-devtools/shared/react-19-hydration-error.ts");let p=["https://nextjs.org","https://react.dev"];function h(e){return p.some(t=>e.startsWith(t))}function m(e){let t,r,o,i=(0,a.c)(6),{errorMessage:s}=e;i[0]!==s?(t=function(e){let t,r=(t=Array.from(e.matchAll(/https?:\/\/[^\s/$.?#].[^\s)'"]*/gi),e=>e[0]),h?t.filter(e=>h(e)):t);if(0===r.length)return null;let n=r[0];return n===f.rz?f.Gg:n}(s),i[0]=s,i[1]=t):t=i[1];let l=t;if(!l){let e;return i[2]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)("button",{title:"No related documentation found","aria-label":"No related documentation found",className:"docs-link-button",disabled:!0,children:(0,n.jsx)(g,{className:"error-overlay-toolbar-button-icon",width:14,height:14})}),i[2]=e):e=i[2],e}return i[3]===Symbol.for("react.memo_cache_sentinel")?(r=(0,n.jsx)(g,{className:"error-overlay-toolbar-button-icon",width:14,height:14}),i[3]=r):r=i[3],i[4]!==l?(o=(0,n.jsx)("a",{title:"Go to related documentation","aria-label":"Go to related documentation",className:"docs-link-button",href:l,target:"_blank",rel:"noopener noreferrer",children:r}),i[4]=l,i[5]=o):o=i[5],o}function g(e){let t,r,o=(0,a.c)(3);return o[0]===Symbol.for("react.memo_cache_sentinel")?(t=(0,n.jsx)("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M0 .875h4.375C5.448.875 6.401 1.39 7 2.187A3.276 3.276 0 0 1 9.625.875H14v11.156H9.4c-.522 0-1.023.208-1.392.577l-.544.543h-.928l-.544-.543c-.369-.37-.87-.577-1.392-.577H0V.875zm6.344 3.281a1.969 1.969 0 0 0-1.969-1.968H1.312v8.53H4.6c.622 0 1.225.177 1.744.502V4.156zm1.312 7.064V4.156c0-1.087.882-1.968 1.969-1.968h3.063v8.53H9.4c-.622 0-1.225.177-1.744.502z",fill:"currentColor"}),o[0]=t):t=o[0],o[1]!==e?(r=(0,n.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 14 14",fill:"none",xmlns:"http://www.w3.org/2000/svg",...e,children:t}),o[1]=e,o[2]=r):r=o[2],r}function v(e){let t,r,o,i,s=(0,a.c)(12),{error:l,debugInfo:c,generateErrorInfo:f}=e;s[0]!==l||s[1]!==f?(t=(0,n.jsx)(d,{error:l,generateErrorInfo:f}),s[0]=l,s[1]=f,s[2]=t):t=s[2],s[3]!==l.message?(r=(0,n.jsx)(m,{errorMessage:l.message}),s[3]=l.message,s[4]=r):r=s[4];let p=c?.devtoolsFrontendUrl,h=c?.devtoolsFrontendUrl;return s[5]!==p||s[6]!==h?(o=(0,n.jsx)(u,{defaultDevtoolsFrontendUrl:h},p),s[5]=p,s[6]=h,s[7]=o):o=s[7],s[8]!==t||s[9]!==r||s[10]!==o?(i=(0,n.jsxs)("span",{className:"error-overlay-toolbar",children:[t,r,o]}),s[8]=t,s[9]=r,s[10]=o,s[11]=i):i=s[11],i}let x=`
  .error-overlay-toolbar {
    display: flex;
    gap: 6px;
  }

  @media (max-width: 575px) {
    .error-overlay-toolbar {
      gap: 4px;
    }
  }

  .nodejs-inspector-button,
  .copy-error-button,
  .docs-link-button {
    display: flex;
    justify-content: center;
    align-items: center;

    width: var(--size-24);
    height: var(--size-24);
    background: none;
    border: none;
    border-radius: var(--rounded-full);

    svg {
      width: var(--size-14);
      height: var(--size-14);
    }

    &:focus {
      outline: var(--focus-ring);
    }

    &:not(:disabled):hover {
      background: var(--color-gray-alpha-100);
    }

    &:not(:disabled):active {
      background: var(--color-gray-alpha-200);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  .nodejs-inspector-button[data-pending='true'] {
    cursor: wait;
  }

  .error-overlay-toolbar-button-icon {
    color: var(--color-gray-900);
  }
`;function b(e){let t,r,i,s,l,c=(0,a.c)(12),{errorMessage:u,errorType:d}=e,[f,p]=(0,o.useState)(!1),[h,m]=(0,o.useState)(!1),g=(0,o.useRef)(null);if(c[0]===Symbol.for("react.memo_cache_sentinel")?(t=()=>{g.current&&m(g.current.scrollHeight>200)},c[0]=t):t=c[0],c[1]!==u?(r=[u],c[1]=u,c[2]=r):r=c[2],(0,o.useLayoutEffect)(t,r),!u)return null;let v="Instant"===d||"Blocking Route"===d||"Static Route"===d,x=h&&!v,b=`nextjs__container_errors_desc ${x&&!f?"truncated":""} ${v?"nextjs__container_errors_desc_instant":""}`;return c[3]!==u||c[4]!==b?(i=(0,n.jsx)("div",{className:"nextjs__container_errors_wrapper",children:(0,n.jsx)("div",{ref:g,id:"nextjs__container_errors_desc",className:b,children:u})}),c[3]=u,c[4]=b,c[5]=i):i=c[5],c[6]!==f||c[7]!==x?(s=x&&!f&&(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("div",{className:"nextjs__container_errors_gradient_overlay"}),(0,n.jsx)("button",{onClick:()=>p(!0),className:"nextjs__container_errors_expand_button","aria-expanded":f,"aria-controls":"nextjs__container_errors_desc",children:"Show More"})]}),c[6]=f,c[7]=x,c[8]=s):s=c[8],c[9]!==i||c[10]!==s?(l=(0,n.jsxs)(n.Fragment,{children:[i,s]}),c[9]=i,c[10]=s,c[11]=l):l=c[11],l}let y=`
  .nextjs__container_errors_wrapper {
  }

  .nextjs__container_errors_desc {
    margin: 0;
    color: var(--color-red-900);
    font-weight: 500;
    font-size: var(--size-16);
    letter-spacing: -0.32px;
    line-height: var(--size-24);
    overflow-wrap: break-word;
    white-space: pre-wrap;
  }

  .nextjs__container_errors_desc.nextjs__container_errors_desc_instant {
    color: var(--color-gray-1000);
  }

  .nextjs__container_errors_desc.truncated {
    max-height: 200px;
    overflow: hidden;
  }

  .nextjs__container_errors_desc code {
    font-family: var(--font-stack-monospace);
    font-weight: 500;
    line-height: var(--size-20);
    color: var(--color-gray-1000);
    padding: 2px 6px;
    background: var(--color-background-200);
    border: 1px solid var(--color-gray-200);
    border-radius: var(--rounded-md-2);
  }

  .nextjs__container_errors_gradient_overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 85px;
    background: linear-gradient(
      180deg,
      rgba(250, 250, 250, 0) 0%,
      var(--color-background-100) 100%
    );
  }

  .nextjs__container_errors_expand_button {
    position: absolute;
    bottom: 10px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    align-items: center;
    padding: 6px 12px;
    background: var(--color-background-100);
    border: none;
    border-radius: var(--rounded-full);
    box-shadow:
      0px 2px 2px var(--color-gray-alpha-100),
      0px 8px 8px -8px var(--color-gray-alpha-100),
      0px 0px 0px 1px var(--color-gray-alpha-400);
    font-size: var(--size-13);
    cursor: pointer;
    color: var(--color-gray-900);
    font-weight: 500;
    transition: background-color 0.2s ease;
  }

  .nextjs__container_errors_expand_button:hover {
    background: var(--color-gray-100);
  }
`;function w(e){let t,r=(0,a.c)(3),{errorType:o}=e,i=`nextjs__container_errors_label ${"Ambiguous Metadata"===o?"nextjs__container_errors_label_blocking_page":""} ${"Instant"===o?"nextjs__container_errors_label_instant":""}`;return r[0]!==o||r[1]!==i?(t=(0,n.jsx)("span",{id:"nextjs__container_errors_label",className:i,children:o}),r[0]=o,r[1]=i,r[2]=t):t=r[2],t}let k=`
  .nextjs__container_errors_label {
    padding: 2px 6px;
    margin: 0;
    border-radius: var(--rounded-md-2);
    background: var(--color-red-100);
    font-weight: 600;
    font-size: var(--size-12);
    color: var(--color-red-900);
    font-family: var(--font-stack-monospace);
    line-height: var(--size-20);
  }

  .nextjs__container_errors_label_blocking_page {
    background: var(--color-blue-100);
    color: var(--color-blue-900);
  }

  .nextjs__container_errors_label_instant {
    background: var(--color-amber-200);
    color: var(--color-amber-900);
  }
`;var _=r("./src/next-devtools/dev-overlay/components/errors/error-overlay-nav/error-overlay-nav.tsx"),j=r("./src/next-devtools/dev-overlay/components/errors/dialog/dialog.tsx"),S=r("./src/next-devtools/dev-overlay/components/errors/dialog/header.tsx"),C=r("./src/next-devtools/dev-overlay/components/errors/dialog/body.tsx"),E=r("./src/next-devtools/dev-overlay/components/errors/overlay/overlay.tsx"),T=r("./src/next-devtools/dev-overlay/components/errors/environment-name-label/environment-name-label.tsx"),N=r("./src/next-devtools/dev-overlay/components/errors/dev-tools-indicator/utils.ts"),I=r("./src/next-devtools/dev-overlay/components/overlay/index.tsx");function z(e){let t,r,s,l,c,u,d,f,p,h,m,g,x,y,k,z,P,R=(0,a.c)(56),{errorMessage:L,errorType:O,children:M,headerChildren:A,renderTabBar:D,canGoPrevious:q,canGoNext:$,onPrevious:F,onNext:U,error:Z,debugInfo:V,isBuildError:B,onClose:H,versionInfo:W,runtimeErrors:K,activeIdx:G,setActiveIndex:Y,generateErrorInfo:X,rendered:Q,transitionDurationMs:J}=e,ee=void 0===Q||Q,et=`${J}ms`;R[0]!==et?(t={"--transition-duration":et},R[0]=et,R[1]=t):t=R[1];let er=t;R[2]!==ee||R[3]!==er?(r={"data-rendered":ee,style:er},R[2]=ee,R[3]=er,R[4]=r):r=R[4];let en=r,ea=o.useRef(null);return(0,N.rM)(ea,null,ee),R[5]!==B?(s=(0,n.jsx)(I.D,{fixed:B}),R[5]=B,R[6]=s):s=R[6],R[7]!==G||R[8]!==$||R[9]!==q||R[10]!==U||R[11]!==F||R[12]!==D||R[13]!==K||R[14]!==Y||R[15]!==W?(l=(0,n.jsx)(_.s,{runtimeErrors:K,activeIdx:G,setActiveIndex:Y,canGoPrevious:q,canGoNext:$,onPrevious:F,onNext:U,versionInfo:W,renderTabBar:D}),R[7]=G,R[8]=$,R[9]=q,R[10]=U,R[11]=F,R[12]=D,R[13]=K,R[14]=Y,R[15]=W,R[16]=l):l=R[16],R[17]!==O?(c=(0,n.jsx)(w,{errorType:O}),R[17]=O,R[18]=c):c=R[18],R[19]!==Z.environmentName?(u=Z.environmentName&&(0,n.jsx)(T.F,{environmentName:Z.environmentName}),R[19]=Z.environmentName,R[20]=u):u=R[20],R[21]!==c||R[22]!==u?(d=(0,n.jsxs)("span",{"data-nextjs-error-label-group":!0,children:[c,u]}),R[21]=c,R[22]=u,R[23]=d):d=R[23],R[24]!==V||R[25]!==Z||R[26]!==X?(f=(0,n.jsx)(v,{error:Z,debugInfo:V,generateErrorInfo:X}),R[24]=V,R[25]=Z,R[26]=X,R[27]=f):f=R[27],R[28]!==d||R[29]!==f?(p=(0,n.jsxs)("div",{className:"nextjs__container_errors__error_title__row",children:[d,f]}),R[28]=d,R[29]=f,R[30]=p):p=R[30],R[31]!==L||R[32]!==O?(h=(0,n.jsx)(b,{errorMessage:L,errorType:O}),R[31]=L,R[32]=O,R[33]=h):h=R[33],R[34]!==p||R[35]!==h?(m=(0,n.jsxs)("div",{className:"nextjs__container_errors__error_title",children:[p,h]}),R[34]=p,R[35]=h,R[36]=m):m=R[36],R[37]!==A||R[38]!==m?(g=(0,n.jsxs)(S.q,{children:[m,A]}),R[37]=A,R[38]=m,R[39]=g):g=R[39],R[40]!==M?(x=(0,n.jsx)(C.a,{children:M}),R[40]=M,R[41]=x):x=R[41],R[42]!==g||R[43]!==x?(y=(0,n.jsxs)(i.Cf,{children:[g,x]}),R[42]=g,R[43]=x,R[44]=y):y=R[44],R[45]!==H||R[46]!==y?(k=(0,n.jsx)(j.P,{onClose:H,children:y}),R[45]=H,R[46]=y,R[47]=k):k=R[47],R[48]!==en||R[49]!==k||R[50]!==l?(z=(0,n.jsxs)("div",{"data-nextjs-dialog-root":!0,ref:ea,...en,children:[l,k]}),R[48]=en,R[49]=k,R[50]=l,R[51]=z):z=R[51],R[52]!==en||R[53]!==z||R[54]!==s?(P=(0,n.jsxs)(E.J,{...en,children:[s,z]}),R[52]=en,R[53]=z,R[54]=s,R[55]=P):P=R[55],P}let P=`
  ${E.q}
  ${j.s}
  ${S.M}
  ${C.J}

  ${_.R}
  ${k}
  ${y}
  ${x}

  [data-nextjs-error-label-group] {
    display: flex;
    align-items: center;
    gap: 8px;
    white-space: nowrap;
    flex-shrink: 0;
  }
`},"./src/next-devtools/dev-overlay/components/errors/error-overlay-nav/error-overlay-nav.tsx"(e,t,r){"use strict";r.d(t,{R:()=>c,s:()=>s});var n=r("./dist/compiled/react/jsx-runtime.js"),a=r("./dist/compiled/react/compiler-runtime.js"),o=r("./src/next-devtools/dev-overlay/components/errors/error-overlay-pagination/error-overlay-pagination.tsx"),i=r("./src/next-devtools/dev-overlay/components/version-staleness-info/version-staleness-info.tsx");function s(e){let t,r,s,c,d=(0,a.c)(16),{runtimeErrors:f,activeIdx:p,setActiveIndex:h,canGoPrevious:m,canGoNext:g,onPrevious:v,onNext:x,versionInfo:b,renderTabBar:y}=e,w=process.env.__NEXT_BUNDLER||"Turbopack";d[0]!==f?(t=f??[],d[0]=f,d[1]=t):t=d[1];let k=p??0,_=h??l;return d[2]!==g||d[3]!==m||d[4]!==x||d[5]!==v||d[6]!==y||d[7]!==t||d[8]!==k||d[9]!==_?(r=(0,n.jsx)(u,{side:"left",children:(0,n.jsx)(o.R,{runtimeErrors:t,activeIdx:k,onActiveIndexChange:_,canGoPrevious:m,canGoNext:g,onPrevious:v,onNext:x,renderTabBar:y})}),d[2]=g,d[3]=m,d[4]=x,d[5]=v,d[6]=y,d[7]=t,d[8]=k,d[9]=_,d[10]=r):r=d[10],d[11]!==b?(s=b&&(0,n.jsx)(u,{side:"right",children:(0,n.jsx)(i.T,{versionInfo:b,bundlerName:w})}),d[11]=b,d[12]=s):s=d[12],d[13]!==r||d[14]!==s?(c=(0,n.jsxs)("div",{"data-nextjs-error-overlay-nav":!0,children:[r,s]}),d[13]=r,d[14]=s,d[15]=c):c=d[15],c}function l(){}let c=`
  [data-nextjs-error-overlay-nav] {
    --stroke-color: var(--color-gray-400);
    --background-color: var(--color-background-100);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;

    width: 100%;

    position: relative;
    z-index: 2;
    outline: none;
    translate: var(--next-dialog-border-width) var(--next-dialog-border-width);
    max-width: var(--next-dialog-max-width);

    .error-overlay-nav-item {
      translate: calc(var(--next-dialog-border-width) * -1);
      width: auto;
      padding: 12px;
      position: relative;

      &[data-side='left'] {
        padding-right: 0;
      }

      &[data-side='right'] {
        padding-left: 0;
      }
    }
  }

  @media (max-width: 767px) {
    [data-nextjs-error-overlay-nav] {
      /* When the tabs and the version pill don't fit on one row, give the
         wrapped pill its own row with the same spacing as the rest of the
         header instead of stacking it tight against the tabs and the card. */
      flex-wrap: wrap;
      justify-content: flex-start;
      column-gap: 8px;
      row-gap: 8px;
      box-sizing: border-box;
      padding: 10px 12px 12px;

      .error-overlay-nav-item {
        max-width: 100%;
        padding: 0;

        &[data-side='left'] {
          flex-grow: 1;
        }
      }

      .error-overlay-tab {
        white-space: nowrap;
      }
    }
  }

`;function u(e){let t,r=(0,a.c)(3),{children:o,side:i}=e,s=void 0===i?"left":i;return r[0]!==o||r[1]!==s?(t=(0,n.jsx)("div",{className:"error-overlay-nav-item","data-side":s,children:o}),r[0]=o,r[1]=s,r[2]=t):t=r[2],t}},"./src/next-devtools/dev-overlay/components/errors/error-overlay-pagination/error-overlay-pagination.tsx"(e,t,r){"use strict";r.d(t,{R:()=>l,i:()=>u});var n=r("./dist/compiled/react/jsx-runtime.js"),a=r("./dist/compiled/react/compiler-runtime.js"),o=r("./dist/compiled/react/index.js");function i(e){let t,r,o=(0,a.c)(4),{title:i,className:s}=e;return o[0]===Symbol.for("react.memo_cache_sentinel")?(t=(0,n.jsx)("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M9.24996 12.0608L8.71963 11.5304L5.89641 8.70722C5.50588 8.3167 5.50588 7.68353 5.89641 7.29301L8.71963 4.46978L9.24996 3.93945L10.3106 5.00011L9.78029 5.53044L7.31062 8.00011L9.78029 10.4698L10.3106 11.0001L9.24996 12.0608Z",fill:"currentColor"}),o[0]=t):t=o[0],o[1]!==s||o[2]!==i?(r=(0,n.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-label":i,className:s,children:t}),o[1]=s,o[2]=i,o[3]=r):r=o[3],r}function s(e){let t,r,o=(0,a.c)(4),{title:i,className:s}=e;return o[0]===Symbol.for("react.memo_cache_sentinel")?(t=(0,n.jsx)("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M6.75011 3.93945L7.28044 4.46978L10.1037 7.29301C10.4942 7.68353 10.4942 8.3167 10.1037 8.70722L7.28044 11.5304L6.75011 12.0608L5.68945 11.0001L6.21978 10.4698L8.68945 8.00011L6.21978 5.53044L5.68945 5.00011L6.75011 3.93945Z",fill:"currentColor"}),o[0]=t):t=o[0],o[1]!==s||o[2]!==i?(r=(0,n.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",className:s,"aria-label":i,children:t}),o[1]=s,o[2]=i,o[3]=r):r=o[3],r}function l(e){let t,r,l,u,d,f,p,h,m,g,v,x,b,y=(0,a.c)(36),{runtimeErrors:w,activeIdx:k,onActiveIndexChange:_,canGoPrevious:j,canGoNext:S,onPrevious:C,onNext:E,renderTabBar:T}=e;y[0]!==k||y[1]!==_?(t=()=>(0,o.startTransition)(()=>{k>0&&_(Math.max(0,k-1))}),y[0]=k,y[1]=_,y[2]=t):t=y[2];let N=t;y[3]!==k||y[4]!==_||y[5]!==w.length?(r=()=>(0,o.startTransition)(()=>{k<w.length-1&&_(Math.max(0,Math.min(w.length-1,k+1)))}),y[3]=k,y[4]=_,y[5]=w.length,y[6]=r):r=y[6];let I=r,z=j??k>0,P=S??k<w.length-1,R=C??N,L=E??I,O=(0,o.useRef)(null),M=(0,o.useRef)(null),[A,D]=(0,o.useState)(null);y[7]===Symbol.for("react.memo_cache_sentinel")?(l=e=>{D(e)},y[7]=l):l=y[7];let q=l;y[8]!==L||y[9]!==R||y[10]!==A?(u=()=>{if(null==A)return;let e=A.getRootNode(),t=self.document,r=function(e){"ArrowLeft"===e.key?(e.preventDefault(),e.stopPropagation(),R&&R()):"ArrowRight"===e.key&&(e.preventDefault(),e.stopPropagation(),L&&L())};return e.addEventListener("keydown",r),e!==t&&t.addEventListener("keydown",r),function(){e.removeEventListener("keydown",r),e!==t&&t.removeEventListener("keydown",r)}},d=[A,L,R],y[8]=L,y[9]=R,y[10]=A,y[11]=u,y[12]=d):(u=y[11],d=y[12]),(0,o.useEffect)(u,d),y[13]!==P||y[14]!==z||y[15]!==A?(f=()=>{if(null==A)return;let e=A.getRootNode();if(e instanceof ShadowRoot){let t=e.activeElement;z?!P&&M.current&&t===M.current&&M.current.blur():O.current&&t===O.current&&O.current.blur()}},p=[A,P,z],y[13]=P,y[14]=z,y[15]=A,y[16]=f,y[17]=p):(f=y[16],p=y[17]),(0,o.useEffect)(f,p);let $=!z,F=!z;y[18]===Symbol.for("react.memo_cache_sentinel")?(h=(0,n.jsx)(i,{title:"previous",className:"error-overlay-pagination-button-icon"}),y[18]=h):h=y[18],y[19]!==R||y[20]!==$||y[21]!==F?(m=(0,n.jsx)("button",{ref:O,type:"button",disabled:$,"aria-disabled":F,onClick:R,"data-nextjs-dialog-error-previous":!0,className:"error-overlay-pagination-button",children:h}),y[19]=R,y[20]=$,y[21]=F,y[22]=m):m=y[22];let U=m,Z=c,V=!P,B=!P;y[23]===Symbol.for("react.memo_cache_sentinel")?(g=(0,n.jsx)(s,{title:"next",className:"error-overlay-pagination-button-icon"}),y[23]=g):g=y[23],y[24]!==L||y[25]!==V||y[26]!==B?(v=(0,n.jsx)("button",{ref:M,type:"button",disabled:V,"aria-disabled":B,onClick:L,"data-nextjs-dialog-error-next":!0,className:"error-overlay-pagination-button",children:g}),y[24]=L,y[25]=V,y[26]=B,y[27]=v):v=y[27];let H=v;return y[28]!==k||y[29]!==H||y[30]!==U||y[31]!==T||y[32]!==w.length?(x=T?T({previousButton:U,createCount:Z,nextButton:H}):(0,n.jsxs)(n.Fragment,{children:[U,Z(k,w.length||1),H]}),y[28]=k,y[29]=H,y[30]=U,y[31]=T,y[32]=w.length,y[33]=x):x=y[33],y[34]!==x?(b=(0,n.jsx)("nav",{className:"error-overlay-pagination dialog-exclude-closing-from-outside-click",ref:q,children:x}),y[34]=x,y[35]=b):b=y[35],b}function c(e,t,r){let a=void 0===r||r;return(0,n.jsxs)("div",{className:"error-overlay-pagination-count",children:[(0,n.jsxs)("span",{...a?{"data-nextjs-dialog-error-index":e}:{},children:[0===t?0:e+1,"/"]}),(0,n.jsx)("span",{...a?{"data-nextjs-dialog-header-total-count":""}:{},children:t})]})}let u=`
  .error-overlay-pagination {
    -webkit-font-smoothing: antialiased;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 6px;
    width: fit-content;
  }

  @media (max-width: 575px) {
    .error-overlay-pagination {
      gap: 4px;
    }
  }

  .error-overlay-pagination-count {
    display: flex;
    align-items: center;
    color: inherit;
    text-align: center;
    font-size: var(--size-13);
    font-family: var(--font-mono);
    line-height: var(--size-16);
    font-variant-numeric: tabular-nums;
  }

  .error-overlay-pagination-button {
    display: flex;
    justify-content: center;
    align-items: center;

    width: var(--size-24);
    height: var(--size-24);
    background: none;
    flex-shrink: 0;

    border: none;
    border-radius: var(--rounded-full);

    svg {
      width: var(--size-16);
      height: var(--size-16);
    }

    &:focus-visible {
      outline: var(--focus-ring);
    }

    &:not(:disabled):hover {
      background: var(--color-gray-alpha-100);
    }

    &:not(:disabled):active {
      background: var(--color-gray-alpha-200);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  .error-overlay-pagination-button-icon {
    color: var(--color-gray-1000);
  }
`},"./src/next-devtools/dev-overlay/components/errors/overlay/overlay.tsx"(e,t,r){"use strict";r.d(t,{J:()=>s,q:()=>l});var n=r("./dist/compiled/react/jsx-runtime.js"),a=r("./dist/compiled/react/compiler-runtime.js"),o=r("./src/next-devtools/dev-overlay/utils/css.ts"),i=r("./src/next-devtools/dev-overlay/components/overlay/overlay.tsx");function s(e){let t,r,o,s=(0,a.c)(6);return s[0]!==e?({children:t,...r}=e,s[0]=e,s[1]=t,s[2]=r):(t=s[1],r=s[2]),s[3]!==t||s[4]!==r?(o=(0,n.jsx)(i.h,{...r,children:t}),s[3]=t,s[4]=r,s[5]=o):o=s[5],o}let l=(0,o.A)`
  [data-nextjs-dialog-overlay] {
    padding: initial;
    top: 10vh;
  }
`},"./src/next-devtools/dev-overlay/components/hot-linked-text/index.tsx"(e,t,r){"use strict";r.d(t,{E:()=>d});var n=r("./dist/compiled/react/jsx-runtime.js"),a=r("./dist/compiled/react/compiler-runtime.js"),o=r("./dist/compiled/react/index.js");function i(e){if(""===e.trim())throw Error("can't decode empty hex");let t=parseInt(e,16);if(isNaN(t))throw Error(`invalid hex: \`${e}\``);return String.fromCodePoint(t)}let s=/^__TURBOPACK__([a-zA-Z0-9_$]+)__$/,l=/__TURBOPACK__[a-zA-Z0-9_$]+__/g;function c(e){return e.replace(/\[project\]/g,".").replace(/\s\[([^\]]*)\]/g,"").replace(/\s\(([^)]*)\)/g,"").replace(/\s<([^>]*)>/g,"").trim()}let u=/https?:\/\/[^\s/$.?#].[^\s)'"]*/i,d=function(e){let t,r,d=(0,a.c)(7),{text:f,matcher:p}=e;if(d[0]!==p||d[1]!==f){let e,r=function(e){let t=e.replace(/\(0\s*,\s*(__TURBOPACK__[a-zA-Z0-9_$]+__\.[^\s)]+)\)/g,"$1"),r=[],n=0,a=RegExp(l.source,"g");for(let e=a.exec(t);null!==e;e=a.exec(t)){let o=e.index,l=a.lastIndex,u=e[0];if(o>n){let e=t.substring(n,o);r.push(["raw",e])}try{let e=function(e){let t=e.match(s);if(!t)return e;let r=t[1],n="",a=0,o="";for(let e=0;e<r.length;e++){let t=r[e];if(0===a)"_"===t?a=1:"$"===t?a=2:n+=t;else if(1===a)"_"===t?(n+=" ",a=0):"$"===t?(n+="_",a=2):(n+=t,a=0);else if(2===a)if(2===o.length&&(n+=i(o),o=""),"_"===t){if(""!==o)throw Error(`invalid hex: \`${o}\``);a=3}else if("$"===t){if(""!==o)throw Error(`invalid hex: \`${o}\``);a=0}else o+=t;else if(3===a)if("_"===t)throw Error(`invalid hex: \`${o+t}\``);else"$"===t?(n+=i(o),o="",a=0):o+=t}return n}(u);if(e!==u){let t=e.match(/^imported module (.+)$/);if(t){let e=t[1],n=c(e);r.push(["deobfuscated",`{imported module ${n}}`])}else{let t=c(e);r.push(["deobfuscated",`{${t}}`])}}else r.push(["raw",u])}catch(e){r.push(["deobfuscated",`{${u} (decoding failed: ${e})}`])}n=l}if(n<t.length){let e=t.substring(n);r.push(["raw",e])}return r}(f);d[3]!==p?(e=(e,t)=>{let[r,a]=e;if("raw"===r)return a.split(/(\s+|https?:\/\/[^\s/$.?#].[^\s)'"]*)/).map((e,r)=>{if(!u.test(e))return(0,n.jsx)(o.Fragment,{children:e},`text-${t}-${r}`);{let a=u.exec(e)[0],i=null;return"function"==typeof p&&null===(i=p(a))?(0,n.jsx)(o.Fragment,{children:e},`link-${t}-${r}`):(0,n.jsx)(o.Fragment,{children:(0,n.jsx)("a",{href:a,target:"_blank",rel:"noreferrer noopener",className:i||void 0,children:e})},`link-${t}-${r}`)}});if("deobfuscated"===r)return(0,n.jsx)("i",{children:a},`ident-${t}`);throw Error(`Unknown text part type: ${r}`)},d[3]=p,d[4]=e):e=d[4],t=r.map(e),d[0]=p,d[1]=f,d[2]=t}else t=d[2];return d[5]!==t?(r=(0,n.jsx)(n.Fragment,{children:t}),d[5]=t,d[6]=r):r=d[6],r}},"./src/next-devtools/dev-overlay/components/instant-navs/instant-nav-cookie.ts"(e,t,r){"use strict";let n;r.d(t,{pt:()=>c,Vi:()=>f,ON:()=>l});var a=r("./dist/compiled/react/compiler-runtime.js"),o=r("./dist/compiled/react/index.js");function i(e){try{let t=JSON.parse(e);if(Array.isArray(t)&&t.length>=3){let e=t[2];if(null===e)return{state:"mpa"};if("object"==typeof e&&null!==e){let t=e.from??["",{}],r=e.to??null;return{state:"spa",fromTree:t,toTree:r}}return{state:"spa",fromTree:["",{}],toTree:null}}}catch{}return{state:"pending"}}let s="next-instant-navigation-testing";function l(){if("undefined"==typeof document)return null;let e=document.cookie.match(/next-instant-navigation-testing=([^;]*)/);return e?i(e[1]).state:null}function c(e){let t=[],r=e;for(;r;){let e=r[0],n=r[1];if("string"==typeof e)""===e||"__PAGE__"===e||"__DEFAULT__"===e||e.startsWith("(")&&e.endsWith(")")||t.push(e);else if(Array.isArray(e)){let r=e[0],n=e[2];"c"===n||n.startsWith("ci")?t.push(`[...${r}]`):"oc"===n?t.push(`[[...${r}]]`):t.push(`[${r}]`)}r=n?.children}return"/"+t.join("/")}function u(){if(void 0!==n)return n;if("undefined"==typeof document)return"";let e=document.cookie.match(/next-instant-navigation-testing=([^;]*)/);return e?e[1]:""}function d(e){if("undefined"==typeof cookieStore)return()=>{};function t(t){for(let r of t.changed)if(r.name===s){n=r.value??"",e();return}for(let r of t.deleted)if(r.name===s){n="",e();return}}return cookieStore.addEventListener("change",t),()=>{cookieStore.removeEventListener("change",t)}}function f(){let e,t=(0,a.c)(3),r=(0,o.useSyncExternalStore)(d,u);r:{let a;if(!r){e=null;break r}if(""!==r&&void 0===n&&"undefined"!=typeof self&&self.__next_instant_test){let r;t[0]===Symbol.for("react.memo_cache_sentinel")?(r={state:"mpa"},t[0]=r):r=t[0],e=r;break r}t[1]!==r?(a=i(r),t[1]=r,t[2]=a):a=t[2],e=a}return e}},"./src/next-devtools/dev-overlay/components/instant/instant-guidance-data.ts"(e,t,r){"use strict";r.d(t,{Ed:()=>n,Eg:()=>q,HI:()=>N,Ig:()=>$,Oq:()=>L,Rd:()=>I,Z8:()=>P,cV:()=>T,fK:()=>O,h6:()=>C,iJ:()=>R,nT:()=>z,vX:()=>S,zu:()=>E});let n={stream:{label:"Stream",color:"blue",icon:"align-left"},block:{label:"Block",color:"red",icon:"loading"},cache:{label:"Cache",color:"purple",icon:"database"},static:{label:"Static",color:"gray",icon:"zap"},dynamic:{label:"Dynamic",color:"blue",icon:"server-stack"},client:{label:"Client",color:"amber",icon:"layout"},defer:{label:"Defer",color:"amber",icon:"pointer-click"},measure:{label:"Measure",color:"gray",icon:"timer"},ignore:{label:"Ignore",color:"red",icon:"minus-circle"},render:{label:"Render",color:"gray",icon:"layout"},mark:{label:"Mark",color:"amber",icon:"check"},upgrade:{label:"Upgrade",color:"amber",icon:"arrow-up"},disable:{label:"Disable",color:"gray",icon:"minus"},remove:{label:"Remove",color:"red",icon:"minus"}},a=[{id:"wrap-in-or-move-into-suspense",title:"Wrap in or move into Suspense",group:"stream",link:"https://nextjs.org/docs/messages/instant-shell-url-data#wrap-in-or-move-into-suspense",snippets:[{text:"<Suspense fallback={…}>",highlight:!0},{text:"  <Details params={params} />"},{text:"</Suspense>",highlight:!0}],copyable:!0},{id:"allow-blocking-route",title:"Allow blocking route",group:"block",link:"https://nextjs.org/docs/messages/instant-shell-url-data#allow-blocking-route",snippets:[{text:"// page.tsx or layout.tsx"},{text:"export const instant = false",highlight:!0}],copyable:!0}],o=[{id:"wrap-in-or-move-into-suspense",title:"Wrap in or move into Suspense",group:"stream",link:"https://nextjs.org/docs/messages/instant-navigation-stage#wrap-in-or-move-into-suspense",snippets:[{text:"<Suspense fallback={…}>",highlight:!0},{text:"  <DataChild />"},{text:"</Suspense>",highlight:!0}],copyable:!0},{id:"allow-blocking-route",title:"Allow blocking route",group:"block",link:"https://nextjs.org/docs/messages/instant-navigation-stage#allow-blocking-route",snippets:[{text:"// page.tsx or layout.tsx"},{text:"export const instant = false",highlight:!0}],copyable:!0}],i=[{id:"wrap-in-or-move-into-suspense",title:"Wrap in or move into Suspense",group:"stream",link:"https://nextjs.org/docs/messages/blocking-prerender-runtime#wrap-in-or-move-into-suspense",snippets:[{text:"<Suspense fallback={…}>",highlight:!0},{text:"  <DataChild />"},{text:"</Suspense>",highlight:!0}],copyable:!0},{id:"allow-blocking-route",title:"Allow blocking route",group:"block",link:"https://nextjs.org/docs/messages/blocking-prerender-runtime#allow-blocking-route",snippets:[{text:"// page.tsx or layout.tsx"},{text:"export const instant = false",highlight:!0}],copyable:!0}],s=[{id:"wrap-in-or-move-into-suspense",title:"Wrap in or move into Suspense",group:"stream",link:"https://nextjs.org/docs/messages/blocking-prerender-client-hook#wrap-in-or-move-into-suspense",snippets:[{text:"<Suspense fallback={…}>",highlight:!0},{text:"  <SidebarNav />"},{text:"</Suspense>",highlight:!0}],copyable:!0},{id:"allow-blocking-route",title:"Allow blocking route",group:"block",link:"https://nextjs.org/docs/messages/blocking-prerender-client-hook#allow-blocking-route",snippets:[{text:"// page.tsx or layout.tsx"},{text:"export const instant = false",highlight:!0}],copyable:!0}],l=[{id:"wrap-in-or-move-into-suspense",title:"Wrap in or move into Suspense",group:"stream",link:"https://nextjs.org/docs/messages/blocking-prerender-dynamic#wrap-in-or-move-into-suspense",snippets:[{text:"<Suspense fallback={…}>",highlight:!0},{text:"  <DataChild />"},{text:"</Suspense>",highlight:!0}],copyable:!0},{id:"cache-the-component-or-data",title:"Cache the component or data",group:"cache",link:"https://nextjs.org/docs/messages/blocking-prerender-dynamic#cache-the-component-or-data",snippets:[{text:"async function Posts() {"},{text:'  "use cache"',highlight:!0},{text:"  return <List items={…} />"}],copyable:!0},{id:"allow-blocking-route",title:"Allow blocking route",group:"block",link:"https://nextjs.org/docs/messages/blocking-prerender-dynamic#allow-blocking-route",snippets:[{text:"// page.tsx or layout.tsx"},{text:"export const instant = false",highlight:!0}],copyable:!0}],c=[{id:"render-the-dropped-segment",title:"Render the dropped segment",group:"render",link:"https://nextjs.org/docs/messages/instant-unrendered-segment#render-the-dropped-segment",snippets:[{text:"function Layout({ children }) {",parts:[{text:"function Layout({ "},{text:"children",highlight:!0},{text:" }) {"}]},{text:"  return <><Nav />{children}</>",parts:[{text:"  return <><Nav />{"},{text:"children",highlight:!0},{text:"}</>"}]},{text:"}"}],copyable:!0},{id:"skip-validation-on-the-segment",title:"Skip validation on the segment",group:"ignore",link:"https://nextjs.org/docs/messages/instant-unrendered-segment#skip-validation-on-the-segment",snippets:[{text:"// page.tsx or layout.tsx"},{text:""},{text:"export const instant = false",highlight:!0}],copyable:!0}],u=[{id:"opt-into-partial-prefetching",title:"Opt into Partial Prefetching",group:"upgrade",link:"https://nextjs.org/docs/messages/instant-link-prefetch-partial#opt-into-partial-prefetching",snippets:[{text:"// page.tsx or layout.tsx"},{text:"export const prefetch = 'partial'",highlight:!0}],copyable:!0},{id:"use-the-default-prefetch",title:"Use the default prefetch",group:"disable",link:"https://nextjs.org/docs/messages/instant-link-prefetch-partial#use-the-default-prefetch",snippets:[{text:'<Link href="/dashboard">',highlight:!0},{text:"  Dashboard"},{text:"</Link>"}],copyable:!0},{id:"disable-validation-on-this-route",title:"Disable validation on this route",group:"ignore",link:"https://nextjs.org/docs/messages/instant-link-prefetch-partial#disable-validation-on-this-route",snippets:[{text:"// page.tsx or layout.tsx"},{text:"export const instant = false",highlight:!0}],copyable:!0}],d=[{id:"use-static-metadata",title:"Use static metadata",group:"static",link:"https://nextjs.org/docs/messages/blocking-prerender-metadata-runtime#use-static-metadata",snippets:[{text:"export const metadata = {",highlight:!0},{text:'  title: "My Page"'},{text:"}"}],copyable:!0},{id:"mark-the-route-as-dynamic",title:"Mark the route as dynamic",group:"dynamic",link:"https://nextjs.org/docs/messages/blocking-prerender-metadata-runtime#mark-the-route-as-dynamic",snippets:[{text:"// page.tsx or layout.tsx"},{text:"await connection()",highlight:!0}],copyable:!0}],f=[{id:"cache-the-metadata",title:"Cache the metadata",group:"cache",link:"https://nextjs.org/docs/messages/blocking-prerender-metadata-dynamic#cache-the-metadata",snippets:[{text:"async function generateMetadata() {"},{text:'  "use cache"',highlight:!0},{text:"  return await cms.getMeta(…)"}],copyable:!0},{id:"mark-the-route-as-dynamic",title:"Mark the route as dynamic",group:"dynamic",link:"https://nextjs.org/docs/messages/blocking-prerender-metadata-dynamic#mark-the-route-as-dynamic",snippets:[{text:"// page.tsx or layout.tsx"},{text:"await connection()",highlight:!0}],copyable:!0}],p=[{id:"use-static-viewport",title:"Use static viewport",group:"static",link:"https://nextjs.org/docs/messages/blocking-prerender-viewport-runtime#use-static-viewport",snippets:[{text:"export const viewport = {",highlight:!0},{text:'  themeColor: "#000"'},{text:"}"}],copyable:!0},{id:"allow-blocking-route",title:"Allow blocking route",group:"block",link:"https://nextjs.org/docs/messages/blocking-prerender-viewport-runtime#allow-blocking-route",snippets:[{text:"// page.tsx or layout.tsx"},{text:"export const instant = false",highlight:!0}],copyable:!0}],h=[{id:"cache-the-viewport-data",title:"Cache the viewport data",group:"cache",link:"https://nextjs.org/docs/messages/blocking-prerender-viewport-dynamic#cache-the-viewport-data",snippets:[{text:"async function generateViewport() {"},{text:'  "use cache"',highlight:!0},{text:"  return await db.getViewport(…)"}],copyable:!0},{id:"allow-blocking-route",title:"Allow blocking route",group:"block",link:"https://nextjs.org/docs/messages/blocking-prerender-viewport-dynamic#allow-blocking-route",snippets:[{text:"// page.tsx or layout.tsx"},{text:"export const instant = false",highlight:!0}],copyable:!0}],m=[{id:"render-at-request-time",title:"Generate on every request",group:"dynamic",link:"https://nextjs.org/docs/messages/blocking-prerender-current-time#generate-on-every-request",snippets:[{text:"await io()",highlight:!0},{text:"return Date.now()"}],copyable:!0},{id:"cache-the-timestamp",title:"Cache the timestamp",group:"cache",link:"https://nextjs.org/docs/messages/blocking-prerender-current-time#cache-the-timestamp",snippets:[{text:'"use cache"',highlight:!0},{text:"return Date.now()"}],copyable:!0},{id:"render-on-the-client",title:"Render on the client",group:"client",link:"https://nextjs.org/docs/messages/blocking-prerender-current-time#render-on-the-client",snippets:[{text:'<Suspense fallback="…">',highlight:!0},{text:"  <TimeDisplay />"},{text:"</Suspense>"}],copyable:!0},{id:"measure-elapsed-time",title:"For telemetry, use a timing API",group:"measure",link:"https://nextjs.org/docs/messages/blocking-prerender-current-time#for-telemetry-use-a-timing-api",snippets:[{text:"const t = performance.now()",highlight:!0},{text:"doWork()"},{text:"return performance.now() - t"}],copyable:!0}],g=[{id:"render-at-request-time",title:"Generate on every request",group:"dynamic",link:"https://nextjs.org/docs/messages/blocking-prerender-crypto#generate-on-every-request",snippets:[{text:"await io()",highlight:!0},{text:"const id = crypto.randomUUID()"},{text:"return <Token id={id} />"}],copyable:!0},{id:"cache-the-generated-value",title:"Cache the generated value",group:"cache",link:"https://nextjs.org/docs/messages/blocking-prerender-crypto#cache-the-generated-value",snippets:[{text:'"use cache"',highlight:!0},{text:"const key = crypto.randomUUID()"},{text:"return db.query(key)"}],copyable:!0},{id:"render-on-the-client",title:"Render on the client",group:"client",link:"https://nextjs.org/docs/messages/blocking-prerender-crypto#render-on-the-client",snippets:[{text:'<Suspense fallback="…">',highlight:!0},{text:"  <CorrelationId />"},{text:"</Suspense>"}],copyable:!0}],v=[{id:"wrap-in-or-move-into-suspense",title:"Wrap in or move into Suspense",group:"stream",link:"https://nextjs.org/docs/messages/blocking-prerender-current-time-client#wrap-in-or-move-into-suspense",snippets:[{text:"<Suspense fallback={…}>",highlight:!0},{text:"  <DateDisplay />"},{text:"</Suspense>",highlight:!0}],copyable:!0},{id:"move-into-effect-or-event-handler",title:"Move into effect or event handler",group:"defer",link:"https://nextjs.org/docs/messages/blocking-prerender-current-time-client#move-into-effect-or-event-handler",snippets:[{text:"<button onClick={() => {",highlight:!0},{text:"  setTaken(Date.now())"},{text:"}}>Snapshot</button>"}],copyable:!0},{id:"measure-elapsed-time",title:"For telemetry, use a timing API",group:"measure",link:"https://nextjs.org/docs/messages/blocking-prerender-current-time-client#for-telemetry-use-a-timing-api",snippets:[{text:"const t = performance.now()",highlight:!0},{text:"doWork()"},{text:"return performance.now() - t"}],copyable:!0}],x=[{id:"wrap-in-or-move-into-suspense",title:"Wrap in or move into Suspense",group:"stream",link:"https://nextjs.org/docs/messages/blocking-prerender-crypto-client#wrap-in-or-move-into-suspense",snippets:[{text:"<Suspense fallback={…}>",highlight:!0},{text:"  <TokenId />"},{text:"</Suspense>",highlight:!0}],copyable:!0},{id:"move-into-effect-or-event-handler",title:"Move into effect or event handler",group:"defer",link:"https://nextjs.org/docs/messages/blocking-prerender-crypto-client#move-into-effect-or-event-handler",snippets:[{text:"<button onClick={() => {",highlight:!0},{text:"  setId(crypto.randomUUID())"},{text:"}}>Start a draft</button>"}],copyable:!0}],b=[{id:"remove-the-data-access",title:"Remove the data access",group:"remove",snippets:[{text:"async function Page() {"},{text:"- const store = await cookies()",highlight:!0},{text:"  return <Content />"}],copyable:!0,link:"https://nextjs.org/docs/messages/static-route-runtime#remove-the-data-access"},{id:"read-the-data-on-the-client",title:"Read the data on the client",group:"client",snippets:[{text:"'use client'"},{text:"use(browser())",highlight:!0},{text:"const value = readBrowserData()"}],copyable:!0,link:"https://nextjs.org/docs/messages/static-route-runtime#read-the-data-on-the-client"}],y=[{id:"cache-the-data",title:"Cache the data",group:"cache",snippets:[{text:"async function getData() {"},{text:'  "use cache"',highlight:!0},{text:"  return await db.query(…)"}],copyable:!0,link:"https://nextjs.org/docs/messages/static-route-dynamic#cache-the-data"},{id:"remove-the-data-access",title:"Remove the data access",group:"remove",snippets:[{text:"async function Page() {"},{text:"- await connection()",highlight:!0},{text:"  return <Content />"}],copyable:!0,link:"https://nextjs.org/docs/messages/static-route-dynamic#remove-the-data-access"},{id:"read-the-data-on-the-client",title:"Read the data on the client",group:"client",snippets:[{text:"'use client'"},{text:"const data = useSWR('/api')",highlight:!0},{text:"return <Content data={data} />"}],copyable:!0,link:"https://nextjs.org/docs/messages/static-route-dynamic#read-the-data-on-the-client"}],w=[{id:"use-static-metadata",title:"Use static metadata",group:"static",snippets:[{text:"export const metadata = {",highlight:!0},{text:"  title: 'My page'"},{text:"}"}],copyable:!0,link:"https://nextjs.org/docs/messages/static-metadata-runtime#use-static-metadata"}],k=[{id:"cache-the-metadata",title:"Cache the metadata",group:"cache",snippets:[{text:"async function generateMetadata() {"},{text:'  "use cache"',highlight:!0},{text:"  return await cms.getMeta(…)"}],copyable:!0,link:"https://nextjs.org/docs/messages/static-metadata-dynamic#cache-the-metadata"},{id:"use-static-metadata",title:"Use static metadata",group:"static",snippets:[{text:"export const metadata = {",highlight:!0},{text:"  title: 'My page'"},{text:"}"}],copyable:!0,link:"https://nextjs.org/docs/messages/static-metadata-dynamic#use-static-metadata"}],_=[{id:"use-static-viewport",title:"Use static viewport",group:"static",snippets:[{text:"export const viewport = {",highlight:!0},{text:"  themeColor: 'black'"},{text:"}"}],copyable:!0,link:"https://nextjs.org/docs/messages/static-viewport-runtime#use-static-viewport"}],j=[{id:"cache-the-viewport",title:"Cache the viewport",group:"cache",snippets:[{text:"async function generateViewport() {"},{text:'  "use cache"',highlight:!0},{text:"  return await cms.getViewport(…)"}],copyable:!0,link:"https://nextjs.org/docs/messages/static-viewport-dynamic#cache-the-viewport"},{id:"use-static-viewport",title:"Use static viewport",group:"static",snippets:[{text:"export const viewport = {",highlight:!0},{text:"  themeColor: 'black'"},{text:"}"}],copyable:!0,link:"https://nextjs.org/docs/messages/static-viewport-dynamic#use-static-viewport"}],S={"static-viewport":"https://nextjs.org/docs/messages/static-viewport","static-metadata":"https://nextjs.org/docs/messages/static-metadata","static-route":"https://nextjs.org/docs/messages/static-route","blocking-route":"https://nextjs.org/docs/messages/blocking-route","client-hook":"https://nextjs.org/docs/messages/blocking-prerender-client-hook",metadata:"https://nextjs.org/docs/messages/blocking-prerender-metadata-dynamic",viewport:"https://nextjs.org/docs/messages/blocking-prerender-viewport-dynamic","sync-io":"","sync-io-client":"","unrendered-segment":"https://nextjs.org/docs/messages/instant-unrendered-segment","link-prefetch-partial":"https://nextjs.org/docs/messages/instant-link-prefetch-partial"},C={runtime:"https://nextjs.org/docs/messages/blocking-prerender-runtime",link:"https://nextjs.org/docs/messages/blocking-prerender-runtime",prefetch:"https://nextjs.org/docs/messages/instant-navigation-stage",navigation:"https://nextjs.org/docs/messages/instant-navigation-stage",dynamic:"https://nextjs.org/docs/messages/blocking-prerender-dynamic"},E={runtime:"https://nextjs.org/docs/messages/blocking-prerender-metadata-runtime",link:"https://nextjs.org/docs/messages/blocking-prerender-metadata-runtime",prefetch:"https://nextjs.org/docs/messages/instant-navigation-stage-metadata",navigation:"https://nextjs.org/docs/messages/instant-navigation-stage-metadata",dynamic:"https://nextjs.org/docs/messages/blocking-prerender-metadata-dynamic"},T={runtime:"https://nextjs.org/docs/messages/blocking-prerender-viewport-runtime",link:"https://nextjs.org/docs/messages/blocking-prerender-viewport-runtime",prefetch:"https://nextjs.org/docs/messages/instant-navigation-stage-viewport",navigation:"https://nextjs.org/docs/messages/instant-navigation-stage-viewport",dynamic:"https://nextjs.org/docs/messages/blocking-prerender-viewport-dynamic"},N={"Math.random()":"https://nextjs.org/docs/messages/blocking-prerender-random","Date.now()":"https://nextjs.org/docs/messages/blocking-prerender-current-time","Date()":"https://nextjs.org/docs/messages/blocking-prerender-current-time","new Date()":"https://nextjs.org/docs/messages/blocking-prerender-current-time","crypto.randomUUID()":"https://nextjs.org/docs/messages/blocking-prerender-crypto","crypto.getRandomValues()":"https://nextjs.org/docs/messages/blocking-prerender-crypto","require('node:crypto').randomUUID()":"https://nextjs.org/docs/messages/blocking-prerender-crypto","require('node:crypto').randomBytes(size)":"https://nextjs.org/docs/messages/blocking-prerender-crypto","require('node:crypto').randomFillSync(...)":"https://nextjs.org/docs/messages/blocking-prerender-crypto","require('node:crypto').randomInt(min, max)":"https://nextjs.org/docs/messages/blocking-prerender-crypto","require('node:crypto').generatePrimeSync(...)":"https://nextjs.org/docs/messages/blocking-prerender-crypto","require('node:crypto').generateKeyPairSync(...)":"https://nextjs.org/docs/messages/blocking-prerender-crypto","require('node:crypto').generateKeySync(...)":"https://nextjs.org/docs/messages/blocking-prerender-crypto"},I={"Math.random()":"https://nextjs.org/docs/messages/blocking-prerender-random-client","Date.now()":"https://nextjs.org/docs/messages/blocking-prerender-current-time-client","Date()":"https://nextjs.org/docs/messages/blocking-prerender-current-time-client","new Date()":"https://nextjs.org/docs/messages/blocking-prerender-current-time-client","crypto.randomUUID()":"https://nextjs.org/docs/messages/blocking-prerender-crypto-client","crypto.getRandomValues()":"https://nextjs.org/docs/messages/blocking-prerender-crypto-client","require('node:crypto').randomUUID()":"https://nextjs.org/docs/messages/blocking-prerender-crypto-client","require('node:crypto').randomBytes(size)":"https://nextjs.org/docs/messages/blocking-prerender-crypto-client","require('node:crypto').randomFillSync(...)":"https://nextjs.org/docs/messages/blocking-prerender-crypto-client","require('node:crypto').randomInt(min, max)":"https://nextjs.org/docs/messages/blocking-prerender-crypto-client","require('node:crypto').generatePrimeSync(...)":"https://nextjs.org/docs/messages/blocking-prerender-crypto-client","require('node:crypto').generateKeyPairSync(...)":"https://nextjs.org/docs/messages/blocking-prerender-crypto-client","require('node:crypto').generateKeySync(...)":"https://nextjs.org/docs/messages/blocking-prerender-crypto-client"},z={"static-viewport":"This route is configured to be fully static, but some data requires rendering at request time.","static-metadata":"This route is configured to be fully static, but some data requires rendering at request time.","static-route":"This route is configured to be fully static, but some data requires rendering at request time.","blocking-route":"This prevents the route from being prerendered, blocking navigation and leading to a slower user experience.","client-hook":"This blocks prerendering because the value is only available at runtime.",metadata:"This route's metadata is blocked, but the rest of its content can be prerendered.",viewport:"This prevents the page from being prerendered, leading to a slower user experience.","sync-io":"","sync-io-client":"This value would be evaluated during the prerender and fixed at build time, instead of recomputed on each visit.","unrendered-segment":"This segment was dropped from rendering. Issues that would prevent instant navigation will go undetected.","link-prefetch-partial":"This will lead to slower, more expensive prefetches."},P="This prevents the navigation from being instant, leading to a slower user experience.",R="This may prevent the navigation from being instant, leading to a slower user experience.",L="Metadata can already stream, so delaying it may be unintentional.",O="This prevents Next.js from creating the App Shell, leading to a slower user experience.",M={"Math.random()":[{id:"render-at-request-time",title:"Generate on every request",group:"dynamic",link:"https://nextjs.org/docs/messages/blocking-prerender-random#generate-on-every-request",snippets:[{text:"await io()",highlight:!0},{text:"return Math.random()"}],copyable:!0},{id:"cache-the-random-value",title:"Cache the random value",group:"cache",link:"https://nextjs.org/docs/messages/blocking-prerender-random#cache-the-random-value",snippets:[{text:'"use cache"',highlight:!0},{text:"return Math.random()"}],copyable:!0},{id:"render-on-the-client",title:"Render on the client",group:"client",link:"https://nextjs.org/docs/messages/blocking-prerender-random#render-on-the-client",snippets:[{text:"<Suspense fallback={initials}>",highlight:!0},{text:"  <Avatar />"},{text:"</Suspense>"}],copyable:!0}],"Date.now()":m,"Date()":m,"new Date()":m,"crypto.randomUUID()":g,"crypto.getRandomValues()":g,"require('node:crypto').randomUUID()":g,"require('node:crypto').randomBytes(size)":g,"require('node:crypto').randomFillSync(...)":g,"require('node:crypto').randomInt(min, max)":g,"require('node:crypto').generatePrimeSync(...)":g,"require('node:crypto').generateKeyPairSync(...)":g,"require('node:crypto').generateKeySync(...)":g},A={"Math.random()":[{id:"wrap-in-or-move-into-suspense",title:"Wrap in or move into Suspense",group:"stream",link:"https://nextjs.org/docs/messages/blocking-prerender-random-client#wrap-in-or-move-into-suspense",snippets:[{text:"<Suspense fallback={…}>",highlight:!0},{text:"  <RandomId />"},{text:"</Suspense>",highlight:!0}],copyable:!0},{id:"move-into-effect-or-event-handler",title:"Move into effect or event handler",group:"defer",link:"https://nextjs.org/docs/messages/blocking-prerender-random-client#move-into-effect-or-event-handler",snippets:[{text:"<button onClick={() => {",highlight:!0},{text:"  setSeed(Math.random())"},{text:"}}>Shuffle</button>"}],copyable:!0}],"Date.now()":v,"Date()":v,"new Date()":v,"crypto.randomUUID()":x,"crypto.getRandomValues()":x,"require('node:crypto').randomUUID()":x,"require('node:crypto').randomBytes(size)":x,"require('node:crypto').randomFillSync(...)":x,"require('node:crypto').randomInt(min, max)":x,"require('node:crypto').generatePrimeSync(...)":x,"require('node:crypto').generateKeyPairSync(...)":x,"require('node:crypto').generateKeySync(...)":x};function D(e,t,r){return"dynamic"!==t||"connection"!==r?e:e.filter(e=>"cache"!==e.group)}function q(e,t,r){switch(e){case"static-viewport":return"runtime"===t?_:D(j,t,r);case"static-metadata":return"runtime"===t?w:D(k,t,r);case"static-route":return"runtime"===t?b:D(y,t,r);case"blocking-route":switch(t){case"link":return a;case"runtime":return i;case"prefetch":case"navigation":return o;case"dynamic":return D(l,t,r);default:return t}case"client-hook":return s;case"metadata":switch(t){case"link":case"runtime":return d;case"prefetch":case"navigation":let n;return n="prefetch"===t?"prefetch":"navigation",[{id:"remove-the-api-call",title:"Remove the API call",group:"remove",link:"https://nextjs.org/docs/messages/instant-navigation-stage-metadata#remove-the-api-call",snippets:[{text:"async function generateMetadata() {"},{text:`-  await ${n}()`,highlight:!0},{text:"}"}]},{id:"confirm-the-metadata-delay",title:"Confirm the metadata delay",group:"mark",link:"https://nextjs.org/docs/messages/instant-navigation-stage-metadata#confirm-the-metadata-delay",snippets:[{text:"// page.tsx or layout.tsx"},{text:`await ${n}()`,highlight:!0}],copyable:!0}];case"dynamic":return D(f,t,r);default:return t}case"viewport":switch(t){case"link":case"runtime":return p;case"prefetch":case"navigation":return[{id:"remove-the-api-call",title:"Remove the API call",group:"remove",link:"https://nextjs.org/docs/messages/instant-navigation-stage-viewport#remove-the-api-call",snippets:[{text:"async function generateViewport() {"},{text:`-  await ${"prefetch"===t?"prefetch":"navigation"}()`,highlight:!0},{text:"}"}]},{id:"disable-validation-on-this-route",title:"Disable validation on this route",group:"ignore",link:"https://nextjs.org/docs/messages/instant-navigation-stage-viewport#disable-validation-on-this-route",snippets:[{text:"// page.tsx or layout.tsx"},{text:"export const instant = false",highlight:!0}],copyable:!0}];case"dynamic":return D(h,t,r);default:return t}case"sync-io":return r&&M[r]||[];case"sync-io-client":return r&&A[r]||[];case"unrendered-segment":return c;case"link-prefetch-partial":return u;default:return e}}function $(e,t){return"runtime"===t||"dynamic"===t?`${S[e]}-${t}`:S[e]}},"./src/next-devtools/dev-overlay/components/instant/instant-guidance.tsx"(e,t,r){"use strict";r.d(t,{YO:()=>I,gD:()=>N,HI:()=>j.HI,Rd:()=>j.Rd,Qz:()=>z});var n=r("./dist/compiled/react/jsx-runtime.js"),a=r("./dist/compiled/react/compiler-runtime.js");let o={width:16,height:16,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};function i(){let e,t=(0,a.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)("svg",{...o,children:(0,n.jsx)("path",{d:"M3 6h18M3 12h12M3 18h18"})}),t[0]=e):e=t[0],e}function s(){let e,t=(0,a.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,n.jsx)("path",{fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd",d:"M13.5 1.5h-11v3a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1zM15 0H1v4.5A2.5 2.5 0 0 0 3.5 7h9A2.5 2.5 0 0 0 15 4.5V0M2.5 13.5v-3h11v3a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1M1 9h14v4.5a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 1 13.5V9m3.75 4.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5M8 12.5a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0m2.5-9a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0m-1.75.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5"})}),t[0]=e):e=t[0],e}function l(){let e,t=(0,a.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsxs)("svg",{...o,children:[(0,n.jsx)("path",{d:"M3 12a9 9 0 109-9 9.75 9.75 0 00-6.74 2.74L3 8"}),(0,n.jsx)("path",{d:"M3 3v5h5"}),(0,n.jsx)("path",{d:"M12 7v5l4 2"})]}),t[0]=e):e=t[0],e}function c(){let e,t=(0,a.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:Array.from({length:12},u)}),t[0]=e):e=t[0],e}function u(e,t){let r=30*t;return(0,n.jsx)("circle",{cx:"8",cy:"2.3",r:"0.9",fill:"currentColor",stroke:"none",opacity:1-.05*t,transform:`rotate(${r} 8 8)`},r)}function d(){let e,t=(0,a.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsxs)("svg",{...o,children:[(0,n.jsx)("circle",{cx:"12",cy:"12",r:"10"}),(0,n.jsx)("path",{d:"M7 12h10"})]}),t[0]=e):e=t[0],e}function f(){let e,t=(0,a.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsxs)("svg",{...o,children:[(0,n.jsx)("path",{d:"M12 4v16"}),(0,n.jsx)("path",{d:"M5 11l7-7 7 7"})]}),t[0]=e):e=t[0],e}function p(){let e,t=(0,a.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)("svg",{...o,children:(0,n.jsx)("path",{d:"M5 12l4 4L19 6"})}),t[0]=e):e=t[0],e}function h(){let e,t=(0,a.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)("svg",{...o,children:(0,n.jsx)("path",{d:"M5 12h14"})}),t[0]=e):e=t[0],e}function m(){let e,t=(0,a.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,n.jsx)("path",{fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd",d:"M0 2a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v8.5a1 1 0 0 1-1 1H8.75v3h1.75V16h-5v-1.5h1.75v-3H1a1 1 0 0 1-1-1zm1.5.5V10h13V2.5z"})}),t[0]=e):e=t[0],e}function g(){let e,t=(0,a.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,n.jsx)("path",{fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd",d:"M6.94 2.06 8 1l1.06 1.06 4.88 4.88L15 8l-1.06 1.06-4.88 4.88L8 15l-1.06-1.06-4.88-4.88L1 8l1.06-1.06zM3.12 8 8 12.88 12.88 8 8 3.12z"})}),t[0]=e):e=t[0],e}function v(){let e,t=(0,a.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,n.jsx)("path",{fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd",d:"M7.25 1.25v.79a7 7 0 0 0-3.64 1.5l-.58-.57-.53-.53L1.44 3.5l.53.53.58.58a7 7 0 1 0 10.9 0l.58-.58.53-.53-1.06-1.06-.53.53-.58.58a7 7 0 0 0-3.64-1.51v-.79H10v-1.5H6v1.5h1.25M2.5 9a5.5 5.5 0 1 1 11 0 5.5 5.5 0 0 1-11 0m6.25-2.25V6h-1.5v3.75h1.5v-3"})}),t[0]=e):e=t[0],e}function x(){let e,t=(0,a.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,n.jsx)("path",{fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd",d:"M3.3.79C4.54.29 6.2 0 8 0s3.46.29 4.7.79a5 5 0 0 1 1.57.94c.41.39.73.9.73 1.52v9.5a2 2 0 0 1-.73 1.52 5 5 0 0 1-1.57.94c-1.24.5-2.9.79-4.7.79s-3.46-.29-4.7-.79a5 5 0 0 1-1.57-.94A2 2 0 0 1 1 12.75v-9.5c0-.62.32-1.13.73-1.52A5 5 0 0 1 3.3.8m-.8 4.54V8c0 .07.03.22.26.43q.33.33 1.1.64c1.02.41 2.49.68 4.14.68s3.12-.27 4.14-.68q.77-.31 1.1-.64c.23-.21.26-.36.26-.43V5.33a6 6 0 0 1-.8.38c-1.24.5-2.9.79-4.7.79s-3.46-.29-4.7-.79a6 6 0 0 1-.8-.38m11-2.08c0 .07-.03.22-.26.43q-.33.33-1.1.64C11.12 4.73 9.65 5 8 5s-3.12-.27-4.14-.68q-.77-.31-1.1-.64c-.23-.21-.26-.36-.26-.43s.03-.22.26-.43q.33-.33 1.1-.64C4.88 1.77 6.35 1.5 8 1.5s3.12.27 4.14.68q.77.31 1.1.64c.23.21.26.36.26.43m0 6.83a6 6 0 0 1-.8.38c-1.24.5-2.9.79-4.7.79s-3.46-.29-4.7-.79a6 6 0 0 1-.8-.38v2.67c0 .07.03.22.26.43q.33.33 1.1.64c1.02.41 2.49.68 4.14.68s3.12-.27 4.14-.68q.77-.31 1.1-.64c.23-.21.26-.36.26-.43z"})}),t[0]=e):e=t[0],e}function b(){let e,t=(0,a.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,n.jsx)("path",{fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd",d:"M5.5 2V0H7v2zm-4.53.03 1.5 1.5 1.06-1.06-1.5-1.5zm3.28 2.22.55 1.5 3 8.26.67 1.84.73-1.82 1.07-2.7 3.2 3.2 1.06-1.06-3.2-3.2 2.7-1.07 1.82-.73-1.84-.67-8.25-3zm7.4 4.28-1.53.61q-.7.29-.98.98l-.6 1.53-1.79-4.9zM0 7h2V5.5H0z"})}),t[0]=e):e=t[0],e}var y=r("./src/next-devtools/dev-overlay/components/copy-button/index.tsx"),w=r("./src/next-devtools/dev-overlay/icons/external.tsx"),k=r("./src/next-devtools/dev-overlay/icons/copy-prompt.tsx"),_=r("./src/next-devtools/dev-overlay/utils/css.ts"),j=r("./src/next-devtools/dev-overlay/components/instant/instant-guidance-data.ts");function S(e){let t,r,o,i=(0,a.c)(8),{title:s,group:l,link:c,generateErrorInfo:u}=e,d=j.Ed[l].label;if(i[0]!==c){let e=c.indexOf("#");t=-1===e?c:c.slice(0,e),i[0]=c,i[1]=t}else t=i[1];let f=t,p=`Apply the [${d}] "${s}" fix to the Next.js Insight raised in this project.`,h=`3. Read the rule docs at ${f} for the full Insight explanation, then read the fix section at ${c}. Pick the pattern under "### Patterns" that matches the failing code, then read "### Gotchas" before editing — they list constraints that are easy to miss. Use the canonical imports and code shape from the page; don't improvise variations.`;i[2]!==p||i[3]!==h?(r=[p,"","Steps:","","1. Make sure you can drive a browser before you start. The fix isn't verified until you've reloaded the route and looked at what renders. If you don't already have browser tooling set up, install the next-dev-loop skill (https://github.com/vercel/next.js/tree/canary/skills/next-dev-loop) first.","","2. Identify the failing code in the error block below. It may be a data-access call, a hook call, a metadata or viewport export, or a component. Keep the fix focused on that code. If you think a related refactor (a sibling component, a shared layout, a wrapping boundary) would make the result meaningfully better, name it and check with the user before doing it — don't expand the scope silently.","",h,"","4. Apply the chosen pattern to the code identified in step 2. Don't narrate the change with new comments — the code should explain itself. Only leave a comment when the *why* isn't clear (e.g. a deliberate Block with a reason).","","5. Verify the fix at runtime. The Insight clearing in the dev overlay confirms the build is happy, but not what actually renders. Reload the route in a browser and confirm the static shell still paints first and any new `<Suspense>` fallback resolves to its real content.","","6. Check the shell isn't empty. A `<Suspense>` boundary placed too high (around the whole page body, or with `fallback={null}`) can leave the build reporting a shell while the shell itself contains nothing and everything streams. If that's what you see, pull the boundary down closer to the actual dynamic read.","","7. If the fix touched shared code (a layout, a wrapper, a sidebar), re-check the sibling routes too — a shell-level change can fix one route and break another. A before/after capture of the affected routes is a useful sanity check: the visible UI may look the same (the fix often just changes what's in the shell vs streamed), but if anything regressed visually, you'll see it.","",'When you reply to the user, just summarize what you changed and why in plain prose. Don\'t echo this checklist back as headers, sections, or bullet lists labeled "Verification" or "Scope" — those are your internal steps, not the user\'s report.'],i[2]=p,i[3]=h,i[4]=r):r=i[4];let m=r.join("\n");return i[5]!==m||i[6]!==u?(o=u?(0,n.jsx)(y.i8,{getContent:async()=>{let e=await u();return e?`${m}

${e}`:m},actionLabel:"Copy prompt",successLabel:"Copied",icon:(0,n.jsx)(k.n,{}),showLabel:!0,"data-nextjs-fix-card-copy-button":!0}):(0,n.jsx)(y.i8,{content:m,actionLabel:"Copy prompt",successLabel:"Copied",icon:(0,n.jsx)(k.n,{}),showLabel:!0,"data-nextjs-fix-card-copy-button":!0}),i[5]=m,i[6]=u,i[7]=o):o=i[7],o}function C(e){let t,r,o=(0,a.c)(7),{cards:u,generateErrorInfo:y}=e;if(o[0]!==u||o[1]!==y){let e;o[3]!==y?(e=e=>{let t=j.Ed[e.group],r=(0,n.jsxs)(n.Fragment,{children:[e.link&&!e.copyable?(0,n.jsx)("span",{"data-nextjs-fix-card-link-icon":!0,"aria-hidden":"true",children:(0,n.jsx)(w.X,{width:16,height:16})}):null,(0,n.jsxs)("div",{"data-nextjs-fix-card-header":!0,children:[(0,n.jsx)("div",{"data-nextjs-fix-card-icon":!0,children:function(e){switch(e){case"align-left":return(0,n.jsx)(i,{});case"server-stack":return(0,n.jsx)(s,{});case"pointer-click":return(0,n.jsx)(b,{});case"history":return(0,n.jsx)(l,{});case"database":return(0,n.jsx)(x,{});case"timer":return(0,n.jsx)(v,{});case"minus-circle":return(0,n.jsx)(d,{});case"loading":return(0,n.jsx)(c,{});case"zap":return(0,n.jsx)(g,{});case"layout":return(0,n.jsx)(m,{});case"arrow-up":return(0,n.jsx)(f,{});case"check":return(0,n.jsx)(p,{});case"minus":return(0,n.jsx)(h,{});default:return null}}(t.icon)}),(0,n.jsxs)("div",{"data-nextjs-fix-card-header-text":!0,children:[(0,n.jsxs)("div",{"data-nextjs-fix-card-title-row":!0,children:[(0,n.jsx)("span",{"data-nextjs-fix-card-title":!0,children:t.label}),e.copyable&&e.link?(0,n.jsx)("span",{"data-nextjs-fix-card-title-link-icon":!0,"aria-hidden":"true",children:(0,n.jsx)(w.X,{width:12,height:12})}):null]}),(0,n.jsx)("span",{"data-nextjs-fix-card-description":!0,children:e.title})]})]}),(0,n.jsx)("pre",{"data-nextjs-fix-snippet":!0,children:e.snippets.map(E)})]}),a={"data-nextjs-fix-card":"","data-card-color":t.color},o=e.link?(0,n.jsx)("a",{...a,href:e.link,target:"_blank",rel:"noopener noreferrer","aria-label":`Open docs for ${e.title}`,children:r}):(0,n.jsx)("div",{...a,children:r});return e.copyable&&e.link?(0,n.jsxs)("div",{"data-nextjs-fix-card-wrapper":!0,children:[o,(0,n.jsx)(S,{title:e.title,group:e.group,link:e.link,generateErrorInfo:y})]},e.id):(0,n.jsx)("div",{"data-nextjs-fix-card-wrapper":!0,children:o},e.id)},o[3]=y,o[4]=e):e=o[4],t=u.map(e),o[0]=u,o[1]=y,o[2]=t}else t=o[2];return o[5]!==t?(r=(0,n.jsx)("div",{"data-nextjs-card-grid":!0,children:t}),o[5]=t,o[6]=r):r=o[6],r}function E(e,t){return(0,n.jsxs)("span",{"data-snippet-line":!0,children:[e.parts?e.parts.map(T):e.highlight?(0,n.jsx)("span",{"data-snippet-highlight":!0,children:e.text}):e.text,"\n"]},t)}function T(e,t){return(0,n.jsx)("span",{"data-snippet-highlight":e.highlight?"":void 0,children:e.text},t)}function N(e){let t,r,o,i,s,l,c=(0,a.c)(18),{variant:u,kind:d,explanation:f,cause:p,showExplanation:h,generateErrorInfo:m}=e,g=void 0===d?"blocking-route":d,v=void 0===h||h;c[0]!==p||c[1]!==g||c[2]!==u?(t=(0,j.Eg)(g,u,p),c[0]=p,c[1]=g,c[2]=u,c[3]=t):t=c[3];let x=t;switch(g){case"static-route":case"static-metadata":case"static-viewport":{let e;c[4]!==g||c[5]!==u?(e=(0,j.Ig)(g,u),c[4]=g,c[5]=u,c[6]=e):e=c[6],r=e;break}case"sync-io":r=(p?j.HI[p]:void 0)??j.vX[g];break;case"sync-io-client":r=(p?j.Rd[p]:void 0)??j.vX[g];break;case"blocking-route":r=j.h6[u];break;case"metadata":r=j.zu[u];break;case"viewport":r=j.cV[u];break;case"client-hook":case"unrendered-segment":case"link-prefetch-partial":r=j.vX[g]}let b=f||j.nT[g];return c[7]!==b||c[8]!==r||c[9]!==v?(o=v&&(b||r)?(0,n.jsxs)("p",{"data-nextjs-instant-explanation":!0,children:[b?(0,n.jsxs)(n.Fragment,{children:[b," "]}):null,r?(0,n.jsx)("a",{href:r,target:"_blank",rel:"noopener noreferrer",children:"Learn more"}):null]}):null,c[7]=b,c[8]=r,c[9]=v,c[10]=o):o=c[10],c[11]===Symbol.for("react.memo_cache_sentinel")?(i=(0,n.jsx)("div",{"data-nextjs-instant-fix-heading":!0,className:"nextjs__container_errors_desc nextjs__container_errors_desc_instant",children:"Ways to fix this:"}),c[11]=i):i=c[11],c[12]!==x||c[13]!==m?(s=(0,n.jsx)(C,{cards:x,generateErrorInfo:m}),c[12]=x,c[13]=m,c[14]=s):s=c[14],c[15]!==o||c[16]!==s?(l=(0,n.jsxs)("div",{"data-nextjs-instant-guidance":!0,children:[o,i,s]}),c[15]=o,c[16]=s,c[17]=l):l=c[17],l}function I(e){let t,r,o=(0,a.c)(8),{kind:i,variant:s,explanation:l,docsUrl:c}=e,u=l||(i?j.nT[i]:""),d=c;if(d||"blocking-route"!==i)if(d||"metadata"!==i)if(d||"viewport"!==i)if(d||"static-route"!==i&&"static-metadata"!==i&&"static-viewport"!==i)!d&&i&&(d=j.vX[i]);else{let e,t=s??"dynamic";o[0]!==i||o[1]!==t?(e=(0,j.Ig)(i,t),o[0]=i,o[1]=t,o[2]=e):e=o[2],d=e}else d=j.cV[s??"dynamic"];else d=j.zu[s??"dynamic"];else d=j.h6[s??"dynamic"];return o[3]!==d?(t=d?(0,n.jsx)("a",{href:d,target:"_blank",rel:"noopener noreferrer",children:"Learn more"}):null,o[3]=d,o[4]=t):t=o[4],o[5]!==u||o[6]!==t?(r=(0,n.jsxs)("p",{"data-nextjs-instant-explanation":!0,children:[u," ",t]}),o[5]=u,o[6]=t,o[7]=r):r=o[7],r}let z=(0,_.A)`
  [data-nextjs-instant-guidance] {
    margin: 0;
    padding: 0;
  }

  [data-nextjs-instant-explanation] {
    font-size: var(--size-14);
    line-height: var(--size-20);
    color: var(--color-gray-900);
    margin: 0;
  }

  [data-nextjs-instant-explanation] a {
    color: var(--color-blue-900);
    text-decoration: none;
  }

  [data-nextjs-instant-explanation] a:hover {
    text-decoration: underline;
  }

  [data-nextjs-instant-fix-heading] {
    padding: 20px 0;
  }

  [data-nextjs-card-grid] {
    --copy-prompt-offset: 10px;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: calc(12px + var(--copy-prompt-offset)) 12px;
  }

  [data-nextjs-fix-card] {
    border: 1px solid var(--color-gray-200);
    border-bottom: none;
    border-radius: var(--rounded-xl);
    color: inherit;
    display: flex;
    flex-direction: column;
    min-width: 0;
    position: relative;
    text-decoration: none;
  }

  a[data-nextjs-fix-card],
  a[data-nextjs-fix-card]:hover,
  a[data-nextjs-fix-card]:visited {
    color: inherit;
    text-decoration: none;
  }

  [data-nextjs-fix-card]:hover {
    border-color: var(--color-gray-500);
    background: var(--color-background-200);
  }

  [data-nextjs-fix-card]:hover [data-nextjs-fix-card-link-icon] {
    color: var(--color-gray-1000);
  }

  [data-nextjs-fix-card]:hover [data-nextjs-fix-snippet] {
    border-color: var(--color-gray-500);
    background: var(--color-gray-100);
  }

  a[data-nextjs-fix-card]:focus-visible {
    outline: var(--focus-ring);
    outline-offset: 2px;
  }

  [data-nextjs-fix-card-header] {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 0;
    padding: 14px;
  }

  [data-nextjs-fix-card-icon] {
    width: var(--size-28);
    height: var(--size-28);
    border-radius: var(--rounded-full);
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0.85;
  }

  [data-nextjs-fix-card-icon] svg {
    width: var(--size-14);
    height: var(--size-14);
  }

  [data-nextjs-fix-card-header-text] {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }

  [data-nextjs-fix-card-title-row] {
    display: flex;
    align-items: center;
    gap: 4px;
    color: var(--color-gray-1000);
  }

  [data-nextjs-fix-card-link-icon] {
    align-items: center;
    color: var(--color-gray-800);
    display: flex;
    opacity: 1;
    position: absolute;
    right: 14px;
    top: 14px;
    z-index: 1;
  }

  [data-nextjs-fix-card-title] {
    display: block;
    margin: 0;
    font-size: var(--size-13);
    font-weight: 500;
    line-height: var(--size-16);
    text-align: left;
  }

  [data-nextjs-fix-card-description] {
    display: block;
    margin: 0;
    font-size: var(--size-13);
    line-height: var(--size-16);
    color: var(--color-gray-900);
    text-align: left;
  }

  [data-nextjs-fix-snippet] {
    flex: 1;
    font-family: var(--font-stack-monospace);
    font-size: var(--size-12);
    line-height: 1.5;
    margin: 0;
    margin-left: -1px;
    margin-bottom: -1px;
    padding: 14px 16px;
    width: calc(100% + 2px);
    white-space: pre;
    overflow: hidden;
    background: var(--color-background-200);
    border: 1px solid var(--color-gray-200);
    border-radius: var(--rounded-xl);
    display: flex;
    flex-direction: column;
    justify-content: center;
    text-align: left;
  }

  [data-snippet-line] {
    display: block;
    color: var(--color-gray-800);
  }

  [data-nextjs-fix-snippet] [data-snippet-highlight] {
    color: var(--color-gray-1000);
    font-weight: 500;
  }

  [data-card-color='blue'] [data-nextjs-fix-snippet] [data-snippet-highlight] {
    color: var(--color-blue-800);
  }

  [data-card-color='blue'] [data-nextjs-fix-card-icon] {
    background: var(--color-blue-100);
    color: var(--color-blue-800);
  }

  [data-card-color='purple']
    [data-nextjs-fix-snippet]
    [data-snippet-highlight] {
    color: var(--color-instant-text-purple);
  }

  [data-card-color='purple'] [data-nextjs-fix-card-icon] {
    background: var(--color-purple-100);
    color: var(--color-purple-800);
  }

  [data-card-color='red'] [data-nextjs-fix-snippet] [data-snippet-highlight] {
    color: var(--color-red-800);
  }

  [data-card-color='red'] [data-nextjs-fix-card-icon] {
    background: var(--color-red-100);
    color: var(--color-red-800);
  }

  [data-card-color='gray'] [data-nextjs-fix-snippet] [data-snippet-highlight] {
    color: var(--color-gray-1000);
  }

  [data-card-color='gray'] [data-nextjs-fix-card-icon] {
    background: var(--color-gray-100);
    color: var(--color-gray-800);
  }

  [data-card-color='amber'] [data-nextjs-fix-snippet] [data-snippet-highlight] {
    color: var(--color-instant-text-amber);
  }

  [data-card-color='amber'] [data-nextjs-fix-card-icon] {
    background: var(--color-amber-100);
    color: var(--color-amber-900);
  }

  [data-nextjs-fix-card-title-link-icon] {
    align-items: center;
    color: inherit;
    display: inline-flex;
    flex-shrink: 0;
  }

  [data-nextjs-fix-card]:hover [data-nextjs-fix-card-title-link-icon] {
    color: inherit;
  }

  [data-nextjs-fix-card-wrapper] {
    display: flex;
    position: relative;
  }

  [data-nextjs-fix-card-wrapper] > [data-nextjs-fix-card] {
    flex: 1;
  }

  [data-nextjs-fix-card-copy-button] {
    align-items: center;
    background: var(--color-background-100);
    border: 1px solid var(--color-gray-alpha-300);
    border-radius: 9999px;
    color: var(--color-gray-900);
    cursor: pointer;
    display: inline-flex;
    font-family: var(--font-stack-sans);
    font-size: var(--size-11);
    font-weight: 500;
    gap: 6px;
    height: auto;
    line-height: 1;
    padding: 5px 10px;
    position: absolute;
    right: 10px;
    top: calc(-1 * var(--copy-prompt-offset));
    transition:
      background 120ms ease,
      border-color 120ms ease,
      color 120ms ease;
    z-index: 2;
  }

  [data-nextjs-fix-card-copy-button] svg {
    width: var(--size-12);
    height: var(--size-12);
    flex-shrink: 0;
  }

  [data-nextjs-fix-card-copy-button] span {
    line-height: 1;
  }

  [data-nextjs-fix-card-copy-button]:hover {
    background: var(--color-background-200);
    border-color: var(--color-gray-alpha-500);
    color: var(--color-gray-1000);
  }

  [data-nextjs-fix-card-copy-button]:focus-visible {
    outline: var(--focus-ring);
    outline-offset: 2px;
  }
`},"./src/next-devtools/dev-overlay/components/instant/unrendered-segment-info.tsx"(e,t,r){"use strict";r.d(t,{g:()=>l,r:()=>f});var n=r("./dist/compiled/react/jsx-runtime.js"),a=r("./dist/compiled/react/compiler-runtime.js"),o=r("./src/next-devtools/dev-overlay/icons/file.tsx"),i=r("./src/next-devtools/dev-overlay/components/code-frame/code-frame-shell.tsx"),s=r("./src/next-devtools/dev-overlay/utils/css.ts");function l(e){let t,r,s,l,d,f,p,h,m,g,v=(0,a.c)(32),{route:x,files:b}=e;if(v[0]!==b||v[1]!==x){let e,a,h,m,g=function(e,t){let r=e.split("/").filter(Boolean)[0],n=new Set,a=new Set;for(let e of t){let t=e.split("/").filter(Boolean);if(0===t.length)continue;if(r){let e=t.indexOf(r);e>=0&&(t=t.slice(e))}for(let e=1;e<t.length;e++)n.add(t.slice(0,e).join("/"));let o=t.join("/");n.add(o),a.add(o)}let o=Array.from(n).sort().map(e=>{let t=e.split("/"),r=a.has(e);return{key:e,parts:t,isLeaf:r}}),i=(e,t)=>!o.some((r,n)=>n>e&&r.parts.length>t&&r.parts.slice(0,t).join("/")===o[e].parts.slice(0,t).join("/"));return o.map((e,t)=>{let r=e.parts.length-1,n=i(t,r),a=[];for(let e=0;e<r;e++)a.push(i(t,e));return{label:0!==r&&e.isLeaf?e.parts[r]:`${e.parts[r]}/`,depth:r,isLastSibling:n,pipeMask:a,isMissing:e.isLeaf}})}(x,b),y=b[0]??null;v[9]!==y?(e=()=>{if(!y)return;let e=y.replace(/^.*?app\//,""),t=new URLSearchParams;t.append("file",e),t.append("isAppRelativePath","1"),self.fetch(`${process.env.__NEXT_ROUTER_BASEPATH||""}/__nextjs_launch-editor?${t.toString()}`).then(u,e=>{console.error(`Failed to open file "${y}" in your editor. Cause:`,e)})},v[9]=y,v[10]=e):e=v[10];let w=e;v[11]!==y?(a=y?.split(".").pop()??void 0,v[11]=y,v[12]=a):a=v[12];let k=a;t=i.T,v[13]!==k?(h=(0,n.jsx)("span",{className:"code-frame-icon",children:(0,n.jsx)(o.o,{lang:k})}),v[13]=k,v[14]=h):h=v[14],v[15]!==x?(m=(0,n.jsx)("span",{"data-text":!0,children:x}),v[15]=x,v[16]=m):m=v[16],v[17]!==m||v[18]!==h?(d=(0,n.jsxs)(n.Fragment,{children:[h,m]}),v[17]=m,v[18]=h,v[19]=d):d=v[19],f=y?w:void 0,p=y?`Open ${y} in editor`:void 0,r=!0,v[20]===Symbol.for("react.memo_cache_sentinel")?(s=(0,n.jsx)("div",{"data-nextjs-codeframe-line":"",children:(0,n.jsx)("span",{"data-nextjs-unrendered-segment-tree-prefix":!0,children:"│"})}),v[20]=s):s=v[20],l=g.map(c),v[0]=b,v[1]=x,v[2]=t,v[3]=r,v[4]=s,v[5]=l,v[6]=d,v[7]=f,v[8]=p}else t=v[2],r=v[3],s=v[4],l=v[5],d=v[6],f=v[7],p=v[8];return v[21]===Symbol.for("react.memo_cache_sentinel")?(h=(0,n.jsx)("div",{"data-nextjs-codeframe-line":"",children:(0,n.jsx)("span",{"data-nextjs-unrendered-segment-tree-prefix":!0,children:"│"})}),v[21]=h):h=v[21],v[22]!==r||v[23]!==s||v[24]!==l?(m=(0,n.jsxs)("div",{"data-nextjs-unrendered-segment-tree":r,children:[s,l,h]}),v[22]=r,v[23]=s,v[24]=l,v[25]=m):m=v[25],v[26]!==t||v[27]!==d||v[28]!==f||v[29]!==p||v[30]!==m?(g=(0,n.jsx)(t,{header:d,onOpen:f,openLabel:p,children:m}),v[26]=t,v[27]=d,v[28]=f,v[29]=p,v[30]=m,v[31]=g):g=v[31],g}function c(e,t){return(0,n.jsx)(d,{node:e},t)}function u(){}function d(e){let t,r,o,i,s,l=(0,a.c)(13),{node:c}=e;l[0]!==c.isMissing?(t={"data-nextjs-codeframe-line":""},c.isMissing&&(t["data-nextjs-codeframe-line--errored"]=!0),l[0]=c.isMissing,l[1]=t):t=l[1];let u="│ ";for(let e=0;e<c.depth;e++)u+=c.pipeMask[e]?"   ":"│  ";return u+=c.isLastSibling?"└─ ":"├─ ",l[2]!==u?(r=(0,n.jsx)("span",{"data-nextjs-unrendered-segment-tree-prefix":!0,children:u}),l[2]=u,l[3]=r):r=l[3],l[4]!==c.label?(o=(0,n.jsx)("span",{children:c.label}),l[4]=c.label,l[5]=o):o=l[5],l[6]!==c.isMissing?(i=c.isMissing&&(0,n.jsxs)("span",{"data-nextjs-unrendered-segment-tree-pointer":!0,children:[" ","← dropped from rendering"]}),l[6]=c.isMissing,l[7]=i):i=l[7],l[8]!==t||l[9]!==r||l[10]!==o||l[11]!==i?(s=(0,n.jsxs)("div",{...t,children:[r,o,i]}),l[8]=t,l[9]=r,l[10]=o,l[11]=i,l[12]=s):s=l[12],s}let f=(0,s.A)`
  [data-nextjs-unrendered-segment-tree-prefix] {
    color: var(--color-gray-alpha-700) !important;
  }

  [data-nextjs-unrendered-segment-tree]
    [data-nextjs-codeframe-line--errored='true']
    [data-nextjs-unrendered-segment-tree-prefix] {
    color: var(--color-gray-alpha-1000) !important;
  }

  [data-nextjs-unrendered-segment-tree-pointer] {
    color: var(--color-red-900) !important;
    margin-left: 8px;
    white-space: pre;
  }
`},"./src/next-devtools/dev-overlay/components/open-in-editor-button.tsx"(e,t,r){"use strict";r.d(t,{B:()=>s,D:()=>i});var n=r("./dist/compiled/react/jsx-runtime.js"),a=r("./dist/compiled/react/compiler-runtime.js"),o=r("./src/next-devtools/dev-overlay/icons/code.tsx");function i(e){let t,r,i,s=(0,a.c)(5),l=e["aria-label"]??"Open in Editor";return s[0]===Symbol.for("react.memo_cache_sentinel")?(t=(0,n.jsx)(o.l,{"aria-hidden":"true"}),r=(0,n.jsx)("span",{className:"open-in-editor-button-label",children:"Open in Editor"}),s[0]=t,s[1]=r):(t=s[0],r=s[1]),s[2]!==e||s[3]!==l?(i=(0,n.jsxs)("button",{type:"button",...e,"aria-label":l,className:"open-in-editor-button",children:[t,r]}),s[2]=e,s[3]=l,s[4]=i):i=s[4],i}let s=`
  .open-in-editor-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    gap: 6px;
    height: var(--size-28);
    padding: 0 10px;
    border: 1px solid var(--color-gray-400);
    border-radius: var(--rounded-lg);
    color: var(--color-gray-1000);
    background: var(--color-background-100);
    font-family: var(--font-stack-sans);
    font-size: var(--size-12);
    font-weight: 500;
    line-height: var(--size-16);
    white-space: nowrap;
    cursor: pointer;

    svg {
      width: var(--size-12);
      height: var(--size-12);
    }

    &:focus-visible {
      outline: var(--focus-ring);
      outline-offset: 2px;
    }

    &:hover {
      background: var(--color-gray-alpha-100);
    }

    &:active {
      background: var(--color-gray-alpha-200);
    }
  }

  @media (max-width: 767px) {
    .open-in-editor-button {
      width: var(--size-28);
      padding: 0;
      gap: 0;
    }

    .open-in-editor-button-label {
      display: none;
    }
  }
`},"./src/next-devtools/dev-overlay/components/overlay/index.tsx"(e,t,r){"use strict";r.d(t,{h:()=>n.h,D:()=>i});var n=r("./src/next-devtools/dev-overlay/components/overlay/overlay.tsx"),a=r("./dist/compiled/react/jsx-runtime.js"),o=r("./dist/compiled/react/compiler-runtime.js");function i(e){let t,r,n,i=(0,o.c)(6);i[0]!==e?({fixed:t,...r}=e,i[0]=e,i[1]=t,i[2]=r):(t=i[1],r=i[2]);let s=!!t||void 0;return i[3]!==r||i[4]!==s?(n=(0,a.jsx)("div",{"data-nextjs-dialog-backdrop":!0,"data-nextjs-dialog-backdrop-fixed":s,...r}),i[3]=r,i[4]=s,i[5]=n):n=i[5],n}},"./src/next-devtools/dev-overlay/components/overlay/overlay.tsx"(e,t,r){"use strict";let n,a;r.d(t,{h:()=>c});var o=r("./dist/compiled/react/jsx-runtime.js"),i=r("./dist/compiled/react/compiler-runtime.js"),s=r("./dist/compiled/react/index.js");let l=0,c=function(e){let t,r,n,a,l,c=(0,i.c)(9);return c[0]!==e?({className:r,children:t,...n}=e,c[0]=e,c[1]=t,c[2]=r,c[3]=n):(t=c[1],r=c[2],n=c[3]),c[4]===Symbol.for("react.memo_cache_sentinel")?(a=[],c[4]=a):a=c[4],s.useEffect(d,a),c[5]!==t||c[6]!==r||c[7]!==n?(l=(0,o.jsx)("div",{"data-nextjs-dialog-overlay":!0,className:r,...n,children:t}),c[5]=t,c[6]=r,c[7]=n,c[8]=l):l=c[8],l};function u(){setTimeout(()=>{0!==l&&0==--l&&(void 0!==n&&(document.body.style.paddingRight=n,n=void 0),void 0!==a&&(document.body.style.overflow=a,a=void 0))})}function d(){return setTimeout(()=>{if(l++>0)return;let e=window.innerWidth-document.documentElement.clientWidth;e>0&&(n=document.body.style.paddingRight,document.body.style.paddingRight=`${e}px`),a=document.body.style.overflow,document.body.style.overflow="hidden"}),u}},"./src/next-devtools/dev-overlay/components/version-staleness-info/version-staleness-info.tsx"(e,t,r){"use strict";r.d(t,{R:()=>l,T:()=>s});var n=r("./dist/compiled/react/jsx-runtime.js"),a=r("./dist/compiled/react/compiler-runtime.js"),o=r("./src/next-devtools/dev-overlay/utils/cx.ts");function i(e){let t,r,o=(0,a.c)(3);return o[0]===Symbol.for("react.memo_cache_sentinel")?(t=(0,n.jsx)("circle",{cx:"7",cy:"7",r:"5.5",strokeWidth:"3"}),o[0]=t):t=o[0],o[1]!==e?(r=(0,n.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 14 14",fill:"none",xmlns:"http://www.w3.org/2000/svg",...e,children:t}),o[1]=e,o[2]=r):r=o[2],r}function s(e){let t,r,s,l,c,u,d,f,p,h,m,g,v=(0,a.c)(31),{versionInfo:x,bundlerName:b}=e,{staleness:y}=x;if(v[0]!==b||v[1]!==y||v[2]!==x){c=Symbol.for("react.early_return_sentinel");r:{let{text:e,indicatorClass:a,title:f}=function({installed:e,staleness:t,expected:r}){let n="",a="",o="",i=`Next.js ${e}`;switch(t){case"newer-than-npm":case"fresh":n=i,a=`Latest available version is detected (${e}).`,o="fresh";break;case"stale-patch":case"stale-minor":n=`${i} (stale)`,a=`There is a newer version (${r}) available, upgrade recommended! `,o="stale";break;case"stale-major":n=`${i} (outdated)`,a=`An outdated version detected (latest is ${r}), upgrade is highly recommended!`,o="outdated";break;case"stale-prerelease":n=`${i} (stale)`,a=`There is a newer canary version (${r}) available, please upgrade! `,o="stale";break;case"unknown":n=`${i} (unknown)`,a="No Next.js version data was found.",o="unknown"}return{text:n,indicatorClass:o,title:a}}(x);if(u=e,d=f,r="Turbopack"===b,y.startsWith("stale")){let e,t,s=r&&"turbopack-text";v[10]!==s?(e=(0,o.cx)(s),v[10]=s,v[11]=e):e=v[11],v[12]!==b||v[13]!==e?(t=(0,n.jsx)("span",{className:e,children:b}),v[12]=b,v[13]=e,v[14]=t):t=v[14],c=(0,n.jsxs)("a",{className:"nextjs-container-build-error-version-status dialog-exclude-closing-from-outside-click",target:"_blank",rel:"noopener noreferrer",href:"https://nextjs.org/docs/messages/version-staleness",children:[(0,n.jsx)(i,{className:(0,o.cx)("version-staleness-indicator",a)}),(0,n.jsx)("span",{"data-nextjs-version-checker":!0,title:d,children:u}),t]});break r}l="nextjs-container-build-error-version-status dialog-exclude-closing-from-outside-click",t=i,s=(0,o.cx)("version-staleness-indicator",a)}v[0]=b,v[1]=y,v[2]=x,v[3]=t,v[4]=r,v[5]=s,v[6]=l,v[7]=c,v[8]=u,v[9]=d}else t=v[3],r=v[4],s=v[5],l=v[6],c=v[7],u=v[8],d=v[9];if(c!==Symbol.for("react.early_return_sentinel"))return c;v[15]!==t||v[16]!==s?(f=(0,n.jsx)(t,{className:s}),v[15]=t,v[16]=s,v[17]=f):f=v[17],v[18]!==u||v[19]!==d?(p=(0,n.jsx)("span",{"data-nextjs-version-checker":!0,title:d,children:u}),v[18]=u,v[19]=d,v[20]=p):p=v[20];let w=r&&"turbopack-text";return v[21]!==w?(h=(0,o.cx)(w),v[21]=w,v[22]=h):h=v[22],v[23]!==b||v[24]!==h?(m=(0,n.jsx)("span",{className:h,children:b}),v[23]=b,v[24]=h,v[25]=m):m=v[25],v[26]!==l||v[27]!==f||v[28]!==p||v[29]!==m?(g=(0,n.jsxs)("span",{className:l,children:[f,p,m]}),v[26]=l,v[27]=f,v[28]=p,v[29]=m,v[30]=g):g=v[30],g}let l=`
  .nextjs-container-build-error-version-status {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 4px;
    white-space: nowrap;
    flex-shrink: 0;

    height: var(--size-24);
    padding: 6px 8px 6px 6px;
    background: var(--color-background-100);
    border-radius: var(--rounded-full);

    color: var(--color-gray-900);
    font-size: var(--size-12);
    font-weight: 500;
    line-height: var(--size-16);
  }

  a.nextjs-container-build-error-version-status {
    text-decoration: none;
    color: var(--color-gray-900);

    &:hover {
      background: var(--color-gray-100);
    }

    &:focus {
      outline: var(--focus-ring);
    }
  }

  .version-staleness-indicator.fresh {
    fill: var(--color-green-800);
    stroke: var(--color-green-300);
  }
  .version-staleness-indicator.stale {
    fill: var(--color-amber-800);
    stroke: var(--color-amber-300);
  }
  .version-staleness-indicator.outdated {
    fill: var(--color-red-800);
    stroke: var(--color-red-300);
  }
  .version-staleness-indicator.unknown {
    fill: var(--color-gray-800);
    stroke: var(--color-gray-300);
  }

  .nextjs-container-build-error-version-status > .turbopack-text {
    background: linear-gradient(
      to right,
      var(--color-turbopack-text-red) 0%,
      var(--color-turbopack-text-blue) 100%
    );
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`},"./src/next-devtools/dev-overlay/container/errors.tsx"(e,t,r){"use strict";r.d(t,{n3:()=>K,R7:()=>en,I:()=>ee,s9:()=>U,go:()=>Q,Xw:()=>$});var n=r("./dist/compiled/react/jsx-runtime.js"),a=r("./dist/compiled/react/compiler-runtime.js"),o=r("./dist/compiled/react/index.js"),i=r("./src/next-devtools/dev-overlay/components/errors/error-overlay-nav/error-overlay-nav.tsx"),s=r("./src/next-devtools/dev-overlay/components/errors/overlay/overlay.tsx"),l=r("./src/next-devtools/dev-overlay/components/errors/dialog/dialog.tsx"),c=r("./src/next-devtools/dev-overlay/components/errors/dialog/header.tsx"),u=r("./src/next-devtools/dev-overlay/components/errors/dialog/body.tsx"),d=r("./src/next-devtools/dev-overlay/components/overlay/index.tsx"),f=r("./src/next-devtools/dev-overlay/components/dialog/index.ts"),p=r("./src/next-devtools/dev-overlay/components/errors/dev-tools-indicator/utils.ts"),h=r("./src/next-devtools/dev-overlay/components/copy-button/index.tsx"),m=r("./src/next-devtools/dev-overlay/components/code-frame/code-frame-shell.tsx"),g=r("./src/next-devtools/dev-overlay/icons/copy-prompt.tsx"),v=r("./src/next-devtools/dev-overlay/utils/css.ts");function x(e){let t,r,v,x,y,w,k,_,j,S,C,E,T,N,I,z=(0,a.c)(33),{renderTabBar:P,canGoPrevious:R,canGoNext:L,onPrevious:O,onNext:M,onClose:A,rendered:D,transitionDurationMs:q,versionInfo:$}=e,F=`${q}ms`;z[0]!==F?(t={"--transition-duration":F},z[0]=F,z[1]=t):t=z[1];let U=t;z[2]!==D||z[3]!==U?(r={"data-rendered":D,style:U},z[2]=D,z[3]=U,z[4]=r):r=z[4];let Z=r,V=o.useRef(null);return(0,p.rM)(V,null,D),z[5]===Symbol.for("react.memo_cache_sentinel")?(v=(0,n.jsx)(d.D,{fixed:!1}),z[5]=v):v=z[5],z[6]!==L||z[7]!==R||z[8]!==M||z[9]!==O||z[10]!==P||z[11]!==$?(x=(0,n.jsx)(i.s,{versionInfo:$,renderTabBar:P,canGoPrevious:R,canGoNext:L,onPrevious:O,onNext:M}),z[6]=L,z[7]=R,z[8]=M,z[9]=O,z[10]=P,z[11]=$,z[12]=x):x=z[12],z[13]===Symbol.for("react.memo_cache_sentinel")?(y=(0,n.jsx)("span",{id:"nextjs__container_errors_label",className:"nextjs__container_errors_label nextjs__container_errors_label_instant","data-nextjs-vulnerability-label":!0,children:"Security Insight"}),w=(0,n.jsx)("h2",{id:"nextjs__container_errors_desc",className:"nextjs__container_errors_desc nextjs__container_errors_desc_instant",children:"Upgrade Next.js to a safe version."}),z[13]=y,z[14]=w):(y=z[13],w=z[14]),z[15]!==$.installed?(k=(0,n.jsx)(c.q,{children:(0,n.jsxs)("div",{"data-nextjs-vulnerability-insight":!0,children:[y,w,(0,n.jsxs)("p",{children:["Next.js ",$.installed," is affected by a known security vulnerability. We strongly recommend upgrading."]})]})}),z[15]=$.installed,z[16]=k):k=z[16],z[17]===Symbol.for("react.memo_cache_sentinel")?(_=(0,n.jsx)("p",{children:"Ask your coding agent to upgrade:"}),z[17]=_):_=z[17],z[18]===Symbol.for("react.memo_cache_sentinel")?(j=(0,n.jsx)("span",{"data-nextjs-vulnerability-prompt-title":!0,children:"Agent prompt"}),z[18]=j):j=z[18],z[19]===Symbol.for("react.memo_cache_sentinel")?(S=(0,n.jsx)(u.a,{children:(0,n.jsxs)("div",{"data-nextjs-vulnerability-action":!0,children:[_,(0,n.jsx)(m.T,{header:(0,n.jsxs)(n.Fragment,{children:[j,(0,n.jsx)(h.i8,{content:"Run `next upgrade --agent=security` and follow its instructions.",actionLabel:"Copy prompt",successLabel:"Copied",icon:(0,n.jsx)(g.n,{}),showLabel:!0,"data-nextjs-vulnerability-copy":!0})]}),children:(0,n.jsx)("span",{"data-nextjs-vulnerability-prompt":!0,children:"Run `next upgrade --agent=security` and follow its instructions."})})]})}),z[19]=S):S=z[19],z[20]!==k?(C=(0,n.jsxs)(f.Cf,{children:[k,S]}),z[20]=k,z[21]=C):C=z[21],z[22]!==A||z[23]!==C?(E=(0,n.jsx)(l.P,{onClose:A,children:C}),z[22]=A,z[23]=C,z[24]=E):E=z[24],z[25]!==Z||z[26]!==E||z[27]!==x?(T=(0,n.jsxs)("div",{"data-nextjs-dialog-root":!0,ref:V,...Z,children:[x,E]}),z[25]=Z,z[26]=E,z[27]=x,z[28]=T):T=z[28],z[29]===Symbol.for("react.memo_cache_sentinel")?(N=(0,n.jsx)("style",{children:b}),z[29]=N):N=z[29],z[30]!==Z||z[31]!==T?(I=(0,n.jsxs)(s.J,{...Z,children:[v,T,N]}),z[30]=Z,z[31]=T,z[32]=I):I=z[32],I}let b=(0,v.A)`
  [data-nextjs-dialog-header]:has([data-nextjs-vulnerability-insight]) {
    padding-bottom: 0;
  }
  [data-nextjs-vulnerability-insight] h2 {
    margin: 16px 0 8px;
  }
  [data-nextjs-vulnerability-insight] p,
  [data-nextjs-vulnerability-action] > p {
    margin: 8px 0;
    font-size: var(--size-14);
    line-height: var(--size-20);
    font-family: var(--font-stack-sans);
    letter-spacing: normal;
    color: var(--color-gray-900);
  }
  [data-nextjs-vulnerability-action] {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  [data-nextjs-vulnerability-action] > p {
    margin-bottom: 0;
  }
  [data-nextjs-vulnerability-action] .code-frame-lines {
    min-width: 0;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
  [data-nextjs-vulnerability-action] [data-nextjs-vulnerability-prompt],
  [data-nextjs-vulnerability-action] [data-nextjs-vulnerability-prompt-title] {
    font-family: var(--font-stack-sans);
    font-size: var(--size-14);
    line-height: var(--size-20);
    letter-spacing: normal;
  }
  [data-nextjs-vulnerability-prompt-title] {
    font-size: var(--size-13);
  }
  [data-nextjs-vulnerability-copy] {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    margin-left: auto;
    gap: 6px;
    height: auto;
    padding: 5px 10px;
    border: 1px solid var(--color-gray-alpha-300);
    border-radius: 9999px;
    background: var(--color-background-100);
    color: var(--color-gray-900);
    font-family: var(--font-stack-sans);
    font-size: var(--size-11);
    font-weight: 500;
    line-height: 1;
    cursor: pointer;
    transition:
      background 120ms ease,
      border-color 120ms ease,
      color 120ms ease;
  }
  [data-nextjs-vulnerability-action] [data-nextjs-copy-button-label] {
    font-family: var(--font-stack-sans);
    font-size: var(--size-11);
    line-height: 1;
  }
  [data-nextjs-vulnerability-copy] svg {
    width: var(--size-12);
    height: var(--size-12);
  }
  [data-nextjs-vulnerability-copy]:hover {
    background: var(--color-background-200);
    border-color: var(--color-gray-alpha-500);
    color: var(--color-gray-1000);
  }
  [data-nextjs-vulnerability-copy]:focus-visible {
    outline: var(--focus-ring);
    outline-offset: 2px;
  }
  [data-nextjs-vulnerability-copy][aria-disabled='true'] {
    opacity: 0.5;
  }
`;var y=r("./src/next-devtools/dev-overlay/container/runtime-error/index.tsx"),w=r("./src/shared/lib/error-source.ts"),k=r("./src/next-devtools/dev-overlay/components/hot-linked-text/index.tsx"),_=r("./src/next-devtools/dev-overlay/container/runtime-error/component-stack-pseudo-html.tsx"),j=r("./src/next-devtools/dev-overlay/components/errors/error-overlay-layout/error-overlay-layout.tsx"),S=r("./src/next-devtools/shared/react-19-hydration-error.ts"),C=r("./src/next-devtools/dev-overlay/components/code-frame/parse-code-frame.ts"),E=r("./dist/compiled/strip-ansi/index.js"),T=r.n(E);async function N({activeError:e,errorType:t,versionInfo:r,bundler:n}){if(!e)return"";let a=[];t&&a.push(`## Error Type
${t}`);let o=e.error,i=o.message;if("environmentName"in o&&o.environmentName){let e=`[ ${o.environmentName} ] `;i.startsWith(e)&&(i=i.slice(e.length))}i&&a.push(`## Error Message
${i}`);let s=await Promise.race([e.frames(),new Promise(e=>setTimeout(()=>e(null),2e3))]);if(null===s)a.push("Unable to retrieve stack frames for this error. Falling back to unsourcemapped stack\n\n"+o.stack);else{if(s.length>0){let e=s.filter(e=>!e.ignored);if(e.length>0){let t=e.map(e=>{if(e.originalStackFrame){let{methodName:t,file:r,line1:n,column1:a}=e.originalStackFrame;return`    at ${t} (${r}:${n}:${a})`}if(e.sourceStackFrame){let{methodName:t,file:r,line1:n,column1:a}=e.sourceStackFrame;return`    at ${t} (${r}:${n}:${a})`}return""}).filter(Boolean);t.length>0&&a.push(`
${t.join("\n")}`)}}let e=s.findIndex(e=>!e.ignored&&!!e.originalCodeFrame&&!!e.originalStackFrame),t=s[e]??null;if(t?.originalCodeFrame){let e=T()((0,C.w5)(t.originalCodeFrame));a.push(`## Code Frame
${e}`)}}return`${a.join("\n\n")}

Next.js version: ${r} (${n})
`}var I=r("./src/next-devtools/dev-overlay/components/instant/instant-guidance.tsx"),z=r("./src/next-devtools/dev-overlay/components/instant/instant-guidance-data.ts"),P=r("./src/next-devtools/dev-overlay/components/instant/unrendered-segment-info.tsx"),R=r("./src/next-devtools/dev-overlay/components/code-frame/code-frame.tsx"),L=r("./src/next-devtools/dev-overlay/components/errors/error-overlay-call-stack/error-overlay-call-stack.tsx"),O=r("./src/next-devtools/dev-overlay/container/runtime-error/error-cause.tsx"),M=r("./src/next-devtools/dev-overlay/utils/get-error-by-type.ts");function A(e){return e.startsWith("https://nextjs.org")?"nextjs-link":e.startsWith("https://")||e.startsWith("http://")?"external-link":null}function D(e){let t,r=(0,a.c)(2),{message:o}=e;return r[0]!==o?(t=(0,n.jsx)(k.E,{text:o,matcher:A}),r[0]=o,r[1]=t):t=r[1],t}function q(e){let t,r,o=(0,a.c)(7),{error:i}=e,s="environmentName"in i?i.environmentName:"",l=s?`[ ${s} ] `:"",c=i.message;if(c.startsWith(l)){let e;o[0]!==l.length||o[1]!==c?(e=c.slice(l.length),o[0]=l.length,o[1]=c,o[2]=e):e=o[2],c=e}return(o[3]!==c?(t=c.trim(),o[3]=c,o[4]=t):t=o[4],c=t)?(o[5]!==c?(r=(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(k.E,{text:c,matcher:A})}),o[5]=c,o[6]=r):r=o[6],r):null}function $(e,t,r){return"blocking-route"===r.type?r.inNavigation?"Instant":"Blocking Route":"static-route"===r.type?"Static Route":"client-hook"===r.type?"Blocking Route":"dynamic-metadata"===r.type||"dynamic-viewport"===r.type?"prefetch"===r.variant||"navigation"===r.variant?"Instant":"Blocking Route":"sync-io"===r.type||"sync-io-client"===r.type?"Blocking Route":"unrendered-segment"===r.type||"link-prefetch-partial"===r.type?"Instant":"recoverable"===t?`Recoverable ${e.name}`:"console"===t?`Console ${e.name}`:`Runtime ${e.name}`}let F={type:"empty"};function U(e,t){let r,n=(0,a.c)(9);r:{let a,o,i,s;if(void 0===e){r=F;break r}n[0]!==e||n[1]!==t?(a=function(e,t){let r=t(e);if(null!==r)return{type:"hydration",warning:r.warning??null,notes:null,reactOutputComponentDiff:r.reactOutputComponentDiff??null};if(!(0,S.rJ)(e))return null;let{message:n,notes:a,diff:o}=(0,S.f5)(e);return null===n?null:{type:"hydration",warning:n,notes:a,reactOutputComponentDiff:o}}(e,t),n[0]=e,n[1]=t,n[2]=a):a=n[2];let l=a;if(l){r=l;break r}n[3]!==e?(o=G(e),n[3]=e,n[4]=o):o=n[4];let c=o;if(c){r=c;break r}n[5]!==e?(i=Y(e),n[5]=e,n[6]=i):i=n[6];let u=i;if(u){r=u;break r}n[7]!==e?(s=X(e),n[7]=e,n[8]=s):s=n[8];let d=s;if(d){r=d;break r}r=F}return r}function Z(e){let t,r,o,i,s,l,c=(0,a.c)(23),{error:u,variant:d,kind:f,explanation:p,cause:h,showExplanation:m,generateErrorInfo:g}=e,v=void 0===f?"blocking-route":f,x=void 0===m||m,b=(0,M.s)(u),y=b.findIndex(V),w=b[y]??null;c[0]!==h||c[1]!==w?.originalCodeFrame||c[2]!==v||c[3]!==d?(t=h??function(e,t,r){if("dynamic"===t&&("blocking-route"===e||"metadata"===e||"viewport"===e||"static-route"===e||"static-metadata"===e||"static-viewport"===e)&&r){for(let e of T()(r).split("\n"))if(/^\s*>/.test(e)&&/\bconnection\s*\(/.test(e))return"connection"}}(v,d,w?.originalCodeFrame),c[0]=h,c[1]=w?.originalCodeFrame,c[2]=v,c[3]=d,c[4]=t):t=c[4];let k=t;return c[5]!==w?(r=w&&(0,n.jsx)(R.Z,{stackFrame:w.originalStackFrame,codeFrame:w.originalCodeFrame}),c[5]=w,c[6]=r):r=c[6],c[7]!==k||c[8]!==p||c[9]!==g||c[10]!==v||c[11]!==x||c[12]!==d?(o=(0,n.jsx)(I.gD,{variant:d,kind:v,explanation:p,cause:k,showExplanation:x,generateErrorInfo:g}),c[7]=k,c[8]=p,c[9]=g,c[10]=v,c[11]=x,c[12]=d,c[13]=o):o=c[13],c[14]!==b?(i=b.length>0&&(0,n.jsx)(L.d,{frames:b}),c[14]=b,c[15]=i):i=c[15],c[16]!==u.cause?(s=u.cause&&(0,n.jsx)(O.C,{cause:u.cause}),c[16]=u.cause,c[17]=s):s=c[17],c[18]!==r||c[19]!==o||c[20]!==i||c[21]!==s?(l=(0,n.jsxs)(n.Fragment,{children:[r,o,i,s]}),c[18]=r,c[19]=o,c[20]=i,c[21]=s,c[22]=l):l=c[22],l}function V(e){return!e.ignored&&!!e.originalCodeFrame&&!!e.originalStackFrame}function B(e){return e.includes("encountered `navigation()`")?"navigation":e.includes("encountered `prefetch()`")?"prefetch":e.includes("encountered URL data")&&!e.includes("encountered uncached data")?"link":e.includes("encountered runtime data")&&!e.includes("encountered uncached data")?"runtime":"dynamic"}let H=["Math.random()","new Date()","Date()","Date.now()","require('node:crypto').generateKeyPairSync(...)","require('node:crypto').generateKeySync(...)","require('node:crypto').generatePrimeSync(...)","require('node:crypto').randomFillSync(...)","require('node:crypto').randomBytes(size)","require('node:crypto').randomInt(min, max)","require('node:crypto').randomUUID()","crypto.getRandomValues()","crypto.randomUUID()"],W=/https:\/\/nextjs\.org\/docs\/messages\/blocking-prerender-(random|current-time|crypto)(-client)?/;function K(e){return e.includes("or a navigation")||e.includes("/instant-navigation-stage-metadata")||e.includes("/instant-navigation-stage-viewport")||e.includes("Could not validate `instant`")||e.includes("Could not validate that a segment in your UI has instant navigation")}function G(e){let t=e.message,r=K(t),n=/https:\/\/nextjs\.org\/docs\/messages\/static-(route|metadata|viewport)\b/.exec(t);if(n)return{type:"static-route",kind:`static-${n[1]}`,variant:B(t),headline:t.split("\n")[0].replace(/^Route "[^"]*": /,"")};let a=/Next\.js encountered URL data `([^`]+)` in a Client Component outside of `<Suspense>`\./.exec(t);if(a)return{type:"client-hook",expression:a[1]};if(t.includes("/blocking-prerender-runtime")||t.includes("/blocking-prerender-dynamic")||t.includes("/instant-shell-url-data")||t.includes("/instant-navigation-stage")&&!t.includes("/instant-navigation-stage-metadata")&&!t.includes("/instant-navigation-stage-viewport"))return{type:"blocking-route",variant:B(t),inNavigation:r};if(t.includes("/blocking-prerender-metadata-dynamic")||t.includes("/blocking-prerender-metadata-runtime")||t.includes("/instant-navigation-stage-metadata")){let e=B(t);return{type:"dynamic-metadata",variant:e,explanation:"prefetch"===e||"navigation"===e?z.Oq:void 0}}if(t.includes("/blocking-prerender-viewport-dynamic")||t.includes("/blocking-prerender-viewport-runtime")||t.includes("/instant-navigation-stage-viewport")){let e=B(t);return{type:"dynamic-viewport",variant:e,explanation:"prefetch"===e||"navigation"===e?z.fK:void 0}}if(W.test(t)){let e,r=null!==(e=W.exec(t))&&"-client"===e[2];for(let e of H)if(t.includes(e))return{type:r?"sync-io-client":"sync-io",cause:e}}return null}function Y(e){let t=e.message;if("string"!=typeof t||!t.includes("Could not validate that a segment in your UI has instant navigation"))return null;let r=/^Route "([^"]+)":/.exec(t);if(!r)return null;let n=r[1],a=[],o=/\nDropped segments?:\n([^]*?)(?:\n\n|$)/.exec(t);if(o)for(let e of o[1].split("\n")){let t=e.replace(/^\s+/,"");t&&a.push(t)}return{type:"unrendered-segment",route:n,files:a}}function X(e){let t=e.message;if("string"!=typeof t)return null;let r=/^Next\.js encountered dynamic data during prefetching for "([^"]+)"\./.exec(t);return r?{type:"link-prefetch-partial",pathname:r[1]}:null}function Q(e){if(Y(e)||X(e))return!0;let t=G(e);return t?.type==="blocking-route"?t.inNavigation:(t?.type==="dynamic-metadata"||t?.type==="dynamic-viewport")&&("prefetch"===t.variant||"navigation"===t.variant)}function J(e){let t,r,o,i,s,l=(0,a.c)(24),{activeTab:c,onTabChange:u,errorCount:d,instantCount:f,errorActiveIdx:p,instantActiveIdx:h,previousButton:m,nextButton:g,createCount:v}=e,x="errors"===c,b=0===d,y=0===d;return l[0]!==u?(t=()=>u("errors"),l[0]=u,l[1]=t):t=l[1],l[2]!==c||l[3]!==v||l[4]!==p||l[5]!==d?(r=0===d?"No issues":(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("span",{"aria-hidden":!0,className:"error-overlay-tab-dot","data-variant":"issue"}),"Issues",(0,n.jsx)("span",{className:"error-overlay-tab-count","data-active":"errors"===c,children:v(p,d,"errors"===c)})]}),l[2]=c,l[3]=v,l[4]=p,l[5]=d,l[6]=r):r=l[6],l[7]!==x||l[8]!==b||l[9]!==y||l[10]!==t||l[11]!==r?(o=(0,n.jsx)("button",{type:"button",className:"error-overlay-tab","data-active":x,disabled:b,"aria-disabled":y,onClick:t,children:r}),l[7]=x,l[8]=b,l[9]=y,l[10]=t,l[11]=r,l[12]=o):o=l[12],l[13]!==c||l[14]!==v||l[15]!==h||l[16]!==f||l[17]!==u?(i=f>0&&(0,n.jsxs)("button",{type:"button",className:"error-overlay-tab","data-active":"instant"===c,onClick:()=>u("instant"),children:[(0,n.jsx)("span",{"aria-hidden":!0,className:"error-overlay-tab-dot","data-variant":"insight"}),"Insights",(0,n.jsx)("span",{className:"error-overlay-tab-count","data-active":"instant"===c,children:v(h,f,"instant"===c)})]}),l[13]=c,l[14]=v,l[15]=h,l[16]=f,l[17]=u,l[18]=i):i=l[18],l[19]!==g||l[20]!==m||l[21]!==o||l[22]!==i?(s=(0,n.jsxs)("div",{className:"error-overlay-tab-bar","data-nextjs-error-overlay-tab-bar":!0,children:[m,o,i,g]}),l[19]=g,l[20]=m,l[21]=o,l[22]=i,l[23]=s):s=l[23],s}function ee(e){let t,r,i,s,l,c,u,f,p,h,m,g,v,b,C,E,T,R,L,O,M,F=(0,a.c)(364);if(F[0]!==e?({getSquashedHydrationErrorDetails:i,runtimeErrors:f,debugInfo:r,onClose:l,hasVulnerabilityInsight:s,activeTab:t,onTabChange:c,...u}=e,F[0]=e,F[1]=t,F[2]=r,F[3]=i,F[4]=s,F[5]=l,F[6]=c,F[7]=u,F[8]=f):(t=F[1],r=F[2],i=F[3],s=F[4],l=F[5],c=F[6],u=F[7],f=F[8]),F[9]!==f){let e=[],t=[];for(let r of f)Q(r.error)?t.push(r):e.push(r);p={normalErrors:e,instantErrors:t},F[9]=f,F[10]=p}else p=F[10];let{normalErrors:V,instantErrors:B}=p,H=B.length+ +!!s;F[11]===Symbol.for("react.memo_cache_sentinel")?(h={errors:0,instant:0},F[11]=h):h=F[11];let[W,K]=(0,o.useState)(h),G=H>0&&("instant"===t||0===V.length)?"instant":"errors",Y="instant"===G?B:V,X=Math.max(0,Math.min(W.errors,Math.max(0,V.length-1))),ee=Math.max(0,Math.min(W.instant,Math.max(0,H-1))),en="instant"===G?ee:X;F[12]!==G?(m=e=>{K(t=>({...t,[G]:e}))},F[12]=G,F[13]=m):m=F[13],F[14]!==Y||F[15]!==en||F[16]!==i||F[17]!==m?(g={runtimeErrors:Y,getSquashedHydrationErrorDetails:i,activeIdx:en,setActiveIndex:m},F[14]=Y,F[15]=en,F[16]=i,F[17]=m,F[18]=g):g=F[18];let{isLoading:ea,errorType:eo,activeIdx:ei,errorDetails:es,activeError:el,setActiveIndex:ec}=function(e){let t,r,n=(0,a.c)(15),{runtimeErrors:i,getSquashedHydrationErrorDetails:s,activeIdx:l,setActiveIndex:c}=e,[u,d]=(0,o.useState)(0),f=l??u,p=c??d,h=0===i.length,m=i[f]??null,g=U(m?.error,s);if(h||!m){let e;return n[0]!==f||n[1]!==h||n[2]!==p?(e={isLoading:h,activeIdx:f,setActiveIndex:p,activeError:null,errorDetails:null,errorType:null},n[0]=f,n[1]=h,n[2]=p,n[3]=e):e=n[3],e}let v=m.error;n[4]!==m.type||n[5]!==v||n[6]!==g?(t=$(v,m.type,g),n[4]=m.type,n[5]=v,n[6]=g,n[7]=t):t=n[7];let x=t;return n[8]!==m||n[9]!==f||n[10]!==g||n[11]!==x||n[12]!==h||n[13]!==p?(r={isLoading:h,activeIdx:f,setActiveIndex:p,activeError:m,errorDetails:g,errorType:x},n[8]=m,n[9]=f,n[10]=g,n[11]=x,n[12]=h,n[13]=p,n[14]=r):r=n[14],r}(g);F[19]!==el||F[20]!==eo||F[21]!==u.versionInfo.installed?(v=()=>N({activeError:el,errorType:eo,versionInfo:u.versionInfo.installed,bundler:process.env.__NEXT_BUNDLER}),F[19]=el,F[20]=eo,F[21]=u.versionInfo.installed,F[22]=v):v=F[22];let eu=v,ed=H>0;F[23]!==G||F[24]!==X||F[25]!==H||F[26]!==ee||F[27]!==V.length||F[28]!==c||F[29]!==ed?(b=ed?e=>{let{previousButton:t,createCount:r,nextButton:a}=e;return(0,n.jsx)(J,{activeTab:G,onTabChange:e=>{(0,o.startTransition)(()=>{c(e)})},errorCount:V.length,instantCount:H,errorActiveIdx:X,instantActiveIdx:ee,previousButton:t,nextButton:a,createCount:r})}:void 0,F[23]=G,F[24]=X,F[25]=H,F[26]=ee,F[27]=V.length,F[28]=c,F[29]=ed,F[30]=b):b=F[30];let ef=b,ep=ed?"errors"===G?X>0:ee>0||V.length>0:ei>0,eh=ed?"errors"===G?X<V.length-1||H>0:ee<H-1:ei<Y.length-1;F[31]!==G||F[32]!==X||F[33]!==ee||F[34]!==V.length||F[35]!==c||F[36]!==ec||F[37]!==ed?(C=ed?()=>{(0,o.startTransition)(()=>{if("errors"===G){X>0&&ec(X-1);return}ee>0?ec(ee-1):V.length>0&&(c("errors"),K(e=>({...e,errors:Math.max(0,V.length-1)})))})}:void 0,F[31]=G,F[32]=X,F[33]=ee,F[34]=V.length,F[35]=c,F[36]=ec,F[37]=ed,F[38]=C):C=F[38];let em=C;F[39]!==G||F[40]!==X||F[41]!==H||F[42]!==ee||F[43]!==V.length||F[44]!==c||F[45]!==ec||F[46]!==ed?(E=ed?()=>{(0,o.startTransition)(()=>{"errors"===G?X<V.length-1?ec(X+1):H>0&&(c("instant"),K(er)):ee<H-1&&ec(ee+1)})}:void 0,F[39]=G,F[40]=X,F[41]=H,F[42]=ee,F[43]=V.length,F[44]=c,F[45]=ec,F[46]=ed,F[47]=E):E=F[47];let eg=E;if(s&&"instant"===G&&ee===B.length){let e,t=f.some(et)?void 0:l;return F[48]!==eh||F[49]!==ep||F[50]!==eg||F[51]!==em||F[52]!==u||F[53]!==ef||F[54]!==t?(e=(0,n.jsx)(x,{...u,renderTabBar:ef,canGoPrevious:ep,canGoNext:eh,onPrevious:em,onNext:eg,onClose:t}),F[48]=eh,F[49]=ep,F[50]=eg,F[51]=em,F[52]=u,F[53]=ef,F[54]=t,F[55]=e):e=F[55],e}if(ea){let e;return F[56]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)(d.h,{children:(0,n.jsx)(d.D,{})}),F[56]=e):e=F[56],e}if(!el)return null;let ev=el.error,ex=["server","edge-server"].includes((0,w.C)(ev)||""),eb=null,ey=null;switch(es.type){case"hydration":{let e,t,r,a;if(F[57]!==es.warning||F[58]!==ev?(e=es.warning?(0,n.jsx)(D,{message:es.warning}):(0,n.jsx)(q,{error:ev}),F[57]=es.warning,F[58]=ev,F[59]=e):e=F[59],T=e,F[60]!==es.notes?(t=es.notes?(0,n.jsx)(n.Fragment,{children:(0,n.jsx)("p",{id:"nextjs__container_errors__notes",className:"nextjs__container_errors__notes",children:es.notes})}):null,F[60]=es.notes,F[61]=t):t=F[61],F[62]!==es.warning?(r=es.warning?(0,n.jsx)("p",{id:"nextjs__container_errors__link",className:"nextjs__container_errors__link",children:(0,n.jsx)(k.E,{text:`See more info here: ${S.Gg}`})}):null,F[62]=es.warning,F[63]=r):r=F[63],F[64]!==t||F[65]!==r?(a=(0,n.jsxs)("div",{className:"error-overlay-notes-container",children:[t,r]}),F[64]=t,F[65]=r,F[66]=a):a=F[66],eb=a,es.reactOutputComponentDiff){let e,t=es.reactOutputComponentDiff||"";F[67]!==t?(e=(0,n.jsx)(_.B,{reactOutputComponentDiff:t}),F[67]=t,F[68]=e):e=F[68],ey=e}break}case"blocking-route":{let e,t,a,i,s;switch(es.variant){case"runtime":T=es.inNavigation?"Next.js encountered runtime data during a navigation.":"Next.js encountered runtime data during prerendering.";break;case"link":T="Next.js encountered URL data outside of Suspense.";break;case"navigation":{let e;F[69]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsxs)(n.Fragment,{children:["Next.js encountered ",(0,n.jsx)("code",{children:"navigation()"})," outside of Suspense."]}),F[69]=e):e=F[69],T=e;break}case"prefetch":{let e;F[70]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsxs)(n.Fragment,{children:["Next.js encountered ",(0,n.jsx)("code",{children:"prefetch()"})," outside of Suspense."]}),F[70]=e):e=F[70],T=e;break}case"dynamic":T=es.inNavigation?"Next.js encountered uncached data during a navigation.":"Next.js encountered uncached data during prerendering.";break;default:T=es.variant}let c=T,d="link"===es.variant||"prefetch"===es.variant||"navigation"===es.variant?z.iJ:es.inNavigation?z.Z8:void 0;F[71]!==es.variant||F[72]!==d?(e=(0,n.jsx)(I.YO,{kind:"blocking-route",variant:es.variant,explanation:d}),F[71]=es.variant,F[72]=d,F[73]=e):e=F[73];let f=ex?void 0:l;return F[74]===Symbol.for("react.memo_cache_sentinel")?(t=(0,n.jsx)("div",{"data-nextjs-error-suspended":!0}),F[74]=t):t=F[74],F[75]!==el.id?(a=el.id.toString(),F[75]=el.id,F[76]=a):a=F[76],F[77]!==el||F[78]!==es.variant||F[79]!==eu||F[80]!==a?(i=(0,n.jsx)(o.Suspense,{fallback:t,children:(0,n.jsx)(Z,{error:el,variant:es.variant,showExplanation:!1,generateErrorInfo:eu},a)}),F[77]=el,F[78]=es.variant,F[79]=eu,F[80]=a,F[81]=i):i=F[81],F[82]!==Y||F[83]!==ei||F[84]!==eh||F[85]!==ep||F[86]!==r||F[87]!==T||F[88]!==eo||F[89]!==ev||F[90]!==eu||F[91]!==eg||F[92]!==em||F[93]!==u||F[94]!==ef||F[95]!==ec||F[96]!==e||F[97]!==f||F[98]!==i?(s=(0,n.jsx)(j.V,{errorType:eo,errorMessage:c,headerChildren:e,renderTabBar:ef,canGoPrevious:ep,canGoNext:eh,onPrevious:em,onNext:eg,onClose:f,debugInfo:r,error:ev,runtimeErrors:Y,activeIdx:ei,setActiveIndex:ec,generateErrorInfo:eu,...u,children:i}),F[82]=Y,F[83]=ei,F[84]=eh,F[85]=ep,F[86]=r,F[87]=T,F[88]=eo,F[89]=ev,F[90]=eu,F[91]=eg,F[92]=em,F[93]=u,F[94]=ef,F[95]=ec,F[96]=e,F[97]=f,F[98]=i,F[99]=s):s=F[99],s}case"client-hook":{let e,t,a,i,s,c;F[100]!==es.expression?(e=(0,n.jsxs)(n.Fragment,{children:["Next.js encountered URL data"," ",(0,n.jsx)("code",{children:es.expression})," in a Client Component outside of Suspense."]}),F[100]=es.expression,F[101]=e):e=F[101],F[102]===Symbol.for("react.memo_cache_sentinel")?(t=(0,n.jsx)(I.YO,{kind:"client-hook"}),F[102]=t):t=F[102];let d=ex?void 0:l;return F[103]===Symbol.for("react.memo_cache_sentinel")?(a=(0,n.jsx)("div",{"data-nextjs-error-suspended":!0}),F[103]=a):a=F[103],F[104]!==el.id?(i=el.id.toString(),F[104]=el.id,F[105]=i):i=F[105],F[106]!==el||F[107]!==es.expression||F[108]!==eu||F[109]!==i?(s=(0,n.jsx)(o.Suspense,{fallback:a,children:(0,n.jsx)(Z,{error:el,variant:"runtime",kind:"client-hook",cause:es.expression,showExplanation:!1,generateErrorInfo:eu},i)}),F[106]=el,F[107]=es.expression,F[108]=eu,F[109]=i,F[110]=s):s=F[110],F[111]!==Y||F[112]!==ei||F[113]!==eh||F[114]!==ep||F[115]!==r||F[116]!==eo||F[117]!==ev||F[118]!==eu||F[119]!==eg||F[120]!==em||F[121]!==u||F[122]!==ef||F[123]!==ec||F[124]!==d||F[125]!==s||F[126]!==e?(c=(0,n.jsx)(j.V,{errorType:eo,errorMessage:e,headerChildren:t,renderTabBar:ef,canGoPrevious:ep,canGoNext:eh,onPrevious:em,onNext:eg,onClose:d,debugInfo:r,error:ev,runtimeErrors:Y,activeIdx:ei,setActiveIndex:ec,generateErrorInfo:eu,...u,children:s}),F[111]=Y,F[112]=ei,F[113]=eh,F[114]=ep,F[115]=r,F[116]=eo,F[117]=ev,F[118]=eu,F[119]=eg,F[120]=em,F[121]=u,F[122]=ef,F[123]=ec,F[124]=d,F[125]=s,F[126]=e,F[127]=c):c=F[127],c}case"static-route":{let e,t,a,i,s,c;F[128]!==es.headline?(e=(0,n.jsx)(k.E,{text:es.headline,matcher:A}),F[128]=es.headline,F[129]=e):e=F[129],F[130]!==es.kind||F[131]!==es.variant?(t=(0,n.jsx)(I.YO,{kind:es.kind,variant:es.variant}),F[130]=es.kind,F[131]=es.variant,F[132]=t):t=F[132];let d=ex?void 0:l;return F[133]===Symbol.for("react.memo_cache_sentinel")?(a=(0,n.jsx)("div",{"data-nextjs-error-suspended":!0}),F[133]=a):a=F[133],F[134]!==el.id?(i=el.id.toString(),F[134]=el.id,F[135]=i):i=F[135],F[136]!==el||F[137]!==es.kind||F[138]!==es.variant||F[139]!==eu||F[140]!==i?(s=(0,n.jsx)(o.Suspense,{fallback:a,children:(0,n.jsx)(Z,{error:el,variant:es.variant,kind:es.kind,showExplanation:!1,generateErrorInfo:eu},i)}),F[136]=el,F[137]=es.kind,F[138]=es.variant,F[139]=eu,F[140]=i,F[141]=s):s=F[141],F[142]!==Y||F[143]!==ei||F[144]!==eh||F[145]!==ep||F[146]!==r||F[147]!==eo||F[148]!==ev||F[149]!==eu||F[150]!==eg||F[151]!==em||F[152]!==u||F[153]!==ef||F[154]!==ec||F[155]!==t||F[156]!==d||F[157]!==s||F[158]!==e?(c=(0,n.jsx)(j.V,{errorType:eo,errorMessage:e,headerChildren:t,renderTabBar:ef,canGoPrevious:ep,canGoNext:eh,onPrevious:em,onNext:eg,onClose:d,debugInfo:r,error:ev,runtimeErrors:Y,activeIdx:ei,setActiveIndex:ec,generateErrorInfo:eu,...u,children:s}),F[142]=Y,F[143]=ei,F[144]=eh,F[145]=ep,F[146]=r,F[147]=eo,F[148]=ev,F[149]=eu,F[150]=eg,F[151]=em,F[152]=u,F[153]=ef,F[154]=ec,F[155]=t,F[156]=d,F[157]=s,F[158]=e,F[159]=c):c=F[159],c}case"dynamic-metadata":{let e,t,a,i,s;switch(es.variant){case"runtime":{let e;F[160]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsxs)(n.Fragment,{children:["Next.js encountered runtime data in"," ",(0,n.jsx)("code",{children:"generateMetadata()"}),"."]}),F[160]=e):e=F[160],T=e;break}case"link":{let e;F[161]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsxs)(n.Fragment,{children:["Next.js encountered URL data in ",(0,n.jsx)("code",{children:"generateMetadata()"}),"."]}),F[161]=e):e=F[161],T=e;break}case"navigation":{let e,t;F[162]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)("code",{children:"navigation()"}),F[162]=e):e=F[162],F[163]===Symbol.for("react.memo_cache_sentinel")?(t=(0,n.jsxs)(n.Fragment,{children:["Next.js encountered ",e," in"," ",(0,n.jsx)("code",{children:"generateMetadata()"}),"."]}),F[163]=t):t=F[163],T=t;break}case"prefetch":{let e,t;F[164]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)("code",{children:"prefetch()"}),F[164]=e):e=F[164],F[165]===Symbol.for("react.memo_cache_sentinel")?(t=(0,n.jsxs)(n.Fragment,{children:["Next.js encountered ",e," in"," ",(0,n.jsx)("code",{children:"generateMetadata()"}),"."]}),F[165]=t):t=F[165],T=t;break}case"dynamic":{let e;F[166]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsxs)(n.Fragment,{children:["Next.js encountered uncached data in"," ",(0,n.jsx)("code",{children:"generateMetadata()"}),"."]}),F[166]=e):e=F[166],T=e;break}default:T=es.variant}let c=T;F[167]!==es.explanation||F[168]!==es.variant?(e=(0,n.jsx)(I.YO,{kind:"metadata",variant:es.variant,explanation:es.explanation}),F[167]=es.explanation,F[168]=es.variant,F[169]=e):e=F[169];let d=ex?void 0:l;return F[170]===Symbol.for("react.memo_cache_sentinel")?(t=(0,n.jsx)("div",{"data-nextjs-error-suspended":!0}),F[170]=t):t=F[170],F[171]!==el.id?(a=el.id.toString(),F[171]=el.id,F[172]=a):a=F[172],F[173]!==el||F[174]!==es.variant||F[175]!==eu||F[176]!==a?(i=(0,n.jsx)(o.Suspense,{fallback:t,children:(0,n.jsx)(Z,{error:el,variant:es.variant,kind:"metadata",showExplanation:!1,generateErrorInfo:eu},a)}),F[173]=el,F[174]=es.variant,F[175]=eu,F[176]=a,F[177]=i):i=F[177],F[178]!==Y||F[179]!==ei||F[180]!==eh||F[181]!==ep||F[182]!==r||F[183]!==T||F[184]!==eo||F[185]!==ev||F[186]!==eu||F[187]!==eg||F[188]!==em||F[189]!==u||F[190]!==ef||F[191]!==ec||F[192]!==e||F[193]!==d||F[194]!==i?(s=(0,n.jsx)(j.V,{errorType:eo,errorMessage:c,headerChildren:e,renderTabBar:ef,canGoPrevious:ep,canGoNext:eh,onPrevious:em,onNext:eg,onClose:d,debugInfo:r,error:ev,runtimeErrors:Y,activeIdx:ei,setActiveIndex:ec,generateErrorInfo:eu,...u,children:i}),F[178]=Y,F[179]=ei,F[180]=eh,F[181]=ep,F[182]=r,F[183]=T,F[184]=eo,F[185]=ev,F[186]=eu,F[187]=eg,F[188]=em,F[189]=u,F[190]=ef,F[191]=ec,F[192]=e,F[193]=d,F[194]=i,F[195]=s):s=F[195],s}case"dynamic-viewport":{let e,t,a,i,s;switch(es.variant){case"link":{let e;F[196]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsxs)(n.Fragment,{children:["Next.js encountered URL data in ",(0,n.jsx)("code",{children:"generateViewport()"}),"."]}),F[196]=e):e=F[196],T=e;break}case"runtime":{let e;F[197]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsxs)(n.Fragment,{children:["Next.js encountered runtime data in"," ",(0,n.jsx)("code",{children:"generateViewport()"}),"."]}),F[197]=e):e=F[197],T=e;break}case"navigation":{let e,t;F[198]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)("code",{children:"navigation()"}),F[198]=e):e=F[198],F[199]===Symbol.for("react.memo_cache_sentinel")?(t=(0,n.jsxs)(n.Fragment,{children:["Next.js encountered ",e," in"," ",(0,n.jsx)("code",{children:"generateViewport()"}),"."]}),F[199]=t):t=F[199],T=t;break}case"prefetch":{let e,t;F[200]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)("code",{children:"prefetch()"}),F[200]=e):e=F[200],F[201]===Symbol.for("react.memo_cache_sentinel")?(t=(0,n.jsxs)(n.Fragment,{children:["Next.js encountered ",e," in"," ",(0,n.jsx)("code",{children:"generateViewport()"}),"."]}),F[201]=t):t=F[201],T=t;break}case"dynamic":{let e;F[202]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsxs)(n.Fragment,{children:["Next.js encountered uncached data in"," ",(0,n.jsx)("code",{children:"generateViewport()"}),"."]}),F[202]=e):e=F[202],T=e;break}default:T=es.variant}let c=T;F[203]!==es.explanation||F[204]!==es.variant?(e=(0,n.jsx)(I.YO,{kind:"viewport",variant:es.variant,explanation:es.explanation}),F[203]=es.explanation,F[204]=es.variant,F[205]=e):e=F[205];let d=ex?void 0:l;return F[206]===Symbol.for("react.memo_cache_sentinel")?(t=(0,n.jsx)("div",{"data-nextjs-error-suspended":!0}),F[206]=t):t=F[206],F[207]!==el.id?(a=el.id.toString(),F[207]=el.id,F[208]=a):a=F[208],F[209]!==el||F[210]!==es.variant||F[211]!==eu||F[212]!==a?(i=(0,n.jsx)(o.Suspense,{fallback:t,children:(0,n.jsx)(Z,{error:el,variant:es.variant,kind:"viewport",showExplanation:!1,generateErrorInfo:eu},a)}),F[209]=el,F[210]=es.variant,F[211]=eu,F[212]=a,F[213]=i):i=F[213],F[214]!==Y||F[215]!==ei||F[216]!==eh||F[217]!==ep||F[218]!==r||F[219]!==T||F[220]!==eo||F[221]!==ev||F[222]!==eu||F[223]!==eg||F[224]!==em||F[225]!==u||F[226]!==ef||F[227]!==ec||F[228]!==e||F[229]!==d||F[230]!==i?(s=(0,n.jsx)(j.V,{errorType:eo,errorMessage:c,headerChildren:e,renderTabBar:ef,canGoPrevious:ep,canGoNext:eh,onPrevious:em,onNext:eg,onClose:d,debugInfo:r,error:ev,runtimeErrors:Y,activeIdx:ei,setActiveIndex:ec,generateErrorInfo:eu,...u,children:i}),F[214]=Y,F[215]=ei,F[216]=eh,F[217]=ep,F[218]=r,F[219]=T,F[220]=eo,F[221]=ev,F[222]=eu,F[223]=eg,F[224]=em,F[225]=u,F[226]=ef,F[227]=ec,F[228]=e,F[229]=d,F[230]=i,F[231]=s):s=F[231],s}case"sync-io":{let e,t,a,i,s,c;F[232]!==es.cause?(e=(0,n.jsxs)(n.Fragment,{children:["Next.js encountered the unstable value"," ",(0,n.jsx)("code",{children:es.cause})," while prerendering."]}),F[232]=es.cause,F[233]=e):e=F[233];let d=I.HI[es.cause];F[234]!==d?(t=(0,n.jsx)(I.YO,{explanation:"This value can change between renders, so it must be either prerendered or computed later.",docsUrl:d}),F[234]=d,F[235]=t):t=F[235];let f=ex?void 0:l;return F[236]===Symbol.for("react.memo_cache_sentinel")?(a=(0,n.jsx)("div",{"data-nextjs-error-suspended":!0}),F[236]=a):a=F[236],F[237]!==el.id?(i=el.id.toString(),F[237]=el.id,F[238]=i):i=F[238],F[239]!==el||F[240]!==es.cause||F[241]!==eu||F[242]!==i?(s=(0,n.jsx)(o.Suspense,{fallback:a,children:(0,n.jsx)(Z,{error:el,variant:"runtime",kind:"sync-io",cause:es.cause,showExplanation:!1,generateErrorInfo:eu},i)}),F[239]=el,F[240]=es.cause,F[241]=eu,F[242]=i,F[243]=s):s=F[243],F[244]!==Y||F[245]!==ei||F[246]!==eh||F[247]!==ep||F[248]!==r||F[249]!==eo||F[250]!==ev||F[251]!==eu||F[252]!==eg||F[253]!==em||F[254]!==u||F[255]!==ef||F[256]!==ec||F[257]!==t||F[258]!==f||F[259]!==s||F[260]!==e?(c=(0,n.jsx)(j.V,{errorType:eo,errorMessage:e,headerChildren:t,renderTabBar:ef,canGoPrevious:ep,canGoNext:eh,onPrevious:em,onNext:eg,onClose:f,debugInfo:r,error:ev,runtimeErrors:Y,activeIdx:ei,setActiveIndex:ec,generateErrorInfo:eu,...u,children:s}),F[244]=Y,F[245]=ei,F[246]=eh,F[247]=ep,F[248]=r,F[249]=eo,F[250]=ev,F[251]=eu,F[252]=eg,F[253]=em,F[254]=u,F[255]=ef,F[256]=ec,F[257]=t,F[258]=f,F[259]=s,F[260]=e,F[261]=c):c=F[261],c}case"sync-io-client":{let e,t,a,i,s,c;F[262]!==es.cause?(e=(0,n.jsxs)(n.Fragment,{children:["Next.js encountered the unstable value"," ",(0,n.jsx)("code",{children:es.cause})," in a Client Component."]}),F[262]=es.cause,F[263]=e):e=F[263];let d=I.Rd[es.cause];F[264]!==d?(t=(0,n.jsx)(I.YO,{explanation:"This value would be evaluated during the prerender, instead of recomputed on each visit.",docsUrl:d}),F[264]=d,F[265]=t):t=F[265];let f=ex?void 0:l;return F[266]===Symbol.for("react.memo_cache_sentinel")?(a=(0,n.jsx)("div",{"data-nextjs-error-suspended":!0}),F[266]=a):a=F[266],F[267]!==el.id?(i=el.id.toString(),F[267]=el.id,F[268]=i):i=F[268],F[269]!==el||F[270]!==es.cause||F[271]!==eu||F[272]!==i?(s=(0,n.jsx)(o.Suspense,{fallback:a,children:(0,n.jsx)(Z,{error:el,variant:"runtime",kind:"sync-io-client",cause:es.cause,showExplanation:!1,generateErrorInfo:eu},i)}),F[269]=el,F[270]=es.cause,F[271]=eu,F[272]=i,F[273]=s):s=F[273],F[274]!==Y||F[275]!==ei||F[276]!==eh||F[277]!==ep||F[278]!==r||F[279]!==eo||F[280]!==ev||F[281]!==eu||F[282]!==eg||F[283]!==em||F[284]!==u||F[285]!==ef||F[286]!==ec||F[287]!==t||F[288]!==f||F[289]!==s||F[290]!==e?(c=(0,n.jsx)(j.V,{errorType:eo,errorMessage:e,headerChildren:t,renderTabBar:ef,canGoPrevious:ep,canGoNext:eh,onPrevious:em,onNext:eg,onClose:f,debugInfo:r,error:ev,runtimeErrors:Y,activeIdx:ei,setActiveIndex:ec,generateErrorInfo:eu,...u,children:s}),F[274]=Y,F[275]=ei,F[276]=eh,F[277]=ep,F[278]=r,F[279]=eo,F[280]=ev,F[281]=eu,F[282]=eg,F[283]=em,F[284]=u,F[285]=ef,F[286]=ec,F[287]=t,F[288]=f,F[289]=s,F[290]=e,F[291]=c):c=F[291],c}case"unrendered-segment":{let e,t,a,o;F[292]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)(I.YO,{kind:"unrendered-segment"}),F[292]=e):e=F[292];let i=ex?void 0:l;return F[293]!==es.files||F[294]!==es.route?(t=(0,n.jsx)(P.g,{route:es.route,files:es.files}),F[293]=es.files,F[294]=es.route,F[295]=t):t=F[295],F[296]===Symbol.for("react.memo_cache_sentinel")?(a=(0,n.jsx)(I.gD,{kind:"unrendered-segment",variant:"dynamic",showExplanation:!1}),F[296]=a):a=F[296],F[297]!==Y||F[298]!==ei||F[299]!==eh||F[300]!==ep||F[301]!==r||F[302]!==eo||F[303]!==ev||F[304]!==eu||F[305]!==eg||F[306]!==em||F[307]!==u||F[308]!==ef||F[309]!==ec||F[310]!==i||F[311]!==t?(o=(0,n.jsxs)(j.V,{errorType:eo,errorMessage:"Next.js could not validate that a segment in your UI has instant navigation.",headerChildren:e,renderTabBar:ef,canGoPrevious:ep,canGoNext:eh,onPrevious:em,onNext:eg,onClose:i,debugInfo:r,error:ev,runtimeErrors:Y,activeIdx:ei,setActiveIndex:ec,generateErrorInfo:eu,...u,children:[t,a]}),F[297]=Y,F[298]=ei,F[299]=eh,F[300]=ep,F[301]=r,F[302]=eo,F[303]=ev,F[304]=eu,F[305]=eg,F[306]=em,F[307]=u,F[308]=ef,F[309]=ec,F[310]=i,F[311]=t,F[312]=o):o=F[312],o}case"link-prefetch-partial":{let e,t,a,i,s;F[313]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)(I.YO,{kind:"link-prefetch-partial"}),F[313]=e):e=F[313];let c=ex?void 0:l;return F[314]===Symbol.for("react.memo_cache_sentinel")?(t=(0,n.jsx)("div",{"data-nextjs-error-suspended":!0}),F[314]=t):t=F[314],F[315]!==el.id?(a=el.id.toString(),F[315]=el.id,F[316]=a):a=F[316],F[317]!==el||F[318]!==eu||F[319]!==a?(i=(0,n.jsx)(o.Suspense,{fallback:t,children:(0,n.jsx)(Z,{error:el,variant:"runtime",kind:"link-prefetch-partial",showExplanation:!1,generateErrorInfo:eu},a)}),F[317]=el,F[318]=eu,F[319]=a,F[320]=i):i=F[320],F[321]!==Y||F[322]!==ei||F[323]!==eh||F[324]!==ep||F[325]!==r||F[326]!==eo||F[327]!==ev||F[328]!==eu||F[329]!==eg||F[330]!==em||F[331]!==u||F[332]!==ef||F[333]!==ec||F[334]!==c||F[335]!==i?(s=(0,n.jsx)(j.V,{errorType:eo,errorMessage:"Next.js encountered dynamic data during prefetching.",headerChildren:e,renderTabBar:ef,canGoPrevious:ep,canGoNext:eh,onPrevious:em,onNext:eg,onClose:c,debugInfo:r,error:ev,runtimeErrors:Y,activeIdx:ei,setActiveIndex:ec,generateErrorInfo:eu,...u,children:i}),F[321]=Y,F[322]=ei,F[323]=eh,F[324]=ep,F[325]=r,F[326]=eo,F[327]=ev,F[328]=eu,F[329]=eg,F[330]=em,F[331]=u,F[332]=ef,F[333]=ec,F[334]=c,F[335]=i,F[336]=s):s=F[336],s}case"empty":{let e;F[337]!==ev?(e=(0,n.jsx)(q,{error:ev}),F[337]=ev,F[338]=e):e=F[338],T=e}}let ew=T,ek=ex?void 0:l,e_=eb,ej=ey;return F[339]===Symbol.for("react.memo_cache_sentinel")?(R=(0,n.jsx)("div",{"data-nextjs-error-suspended":!0}),F[339]=R):R=F[339],F[340]!==el.id?(L=el.id.toString(),F[340]=el.id,F[341]=L):L=F[341],F[342]!==el||F[343]!==L?(O=(0,n.jsx)(o.Suspense,{fallback:R,children:(0,n.jsx)(y.b,{error:el},L)}),F[342]=el,F[343]=L,F[344]=O):O=F[344],F[345]!==Y||F[346]!==ei||F[347]!==eh||F[348]!==ep||F[349]!==r||F[350]!==T||F[351]!==eo||F[352]!==ev||F[353]!==eu||F[354]!==eg||F[355]!==em||F[356]!==ey||F[357]!==eb||F[358]!==u||F[359]!==ef||F[360]!==ec||F[361]!==ek||F[362]!==O?(M=(0,n.jsxs)(j.V,{errorType:eo,errorMessage:ew,renderTabBar:ef,canGoPrevious:ep,canGoNext:eh,onPrevious:em,onNext:eg,onClose:ek,debugInfo:r,error:ev,runtimeErrors:Y,activeIdx:ei,setActiveIndex:ec,generateErrorInfo:eu,...u,children:[e_,ej,O]}),F[345]=Y,F[346]=ei,F[347]=eh,F[348]=ep,F[349]=r,F[350]=T,F[351]=eo,F[352]=ev,F[353]=eu,F[354]=eg,F[355]=em,F[356]=ey,F[357]=eb,F[358]=u,F[359]=ef,F[360]=ec,F[361]=ek,F[362]=O,F[363]=M):M=F[363],M}function et(e){let{error:t}=e;return["server","edge-server"].includes((0,w.C)(t)||"")}function er(e){return{...e,instant:0}}let en=`
  .nextjs-error-with-static {
    bottom: calc(16px * 4.5);
  }
  p.nextjs__container_errors__link {
    font-size: var(--size-14);
  }
  p.nextjs__container_errors__notes {
    color: var(--color-stack-notes);
    font-size: var(--size-14);
    line-height: 1.5;
  }
  .nextjs-container-errors-body > h2:not(:first-child) {
    margin-top: calc(16px + 8px);
  }
  .nextjs-container-errors-body > h2 {
    color: var(--color-title-color);
    margin-bottom: 8px;
    font-size: var(--size-20);
  }
  .nextjs-toast-errors-parent {
    cursor: pointer;
    transition: transform 0.2s ease;
  }
  .nextjs-toast-errors-parent:hover {
    transform: scale(1.1);
  }
  .nextjs-toast-errors {
    display: flex;
    align-items: center;
    justify-content: flex-start;
  }
  .nextjs-toast-errors > svg {
    margin-right: 8px;
  }
  .nextjs-toast-hide-button {
    margin-left: 24px;
    border: none;
    background: none;
    color: var(--color-ansi-bright-white);
    padding: 0;
    transition: opacity 0.25s ease;
    opacity: 0.7;
  }
  .nextjs-toast-hide-button:hover {
    opacity: 1;
  }
  .nextjs__container_errors__error_title {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    position: relative;
  }
  .nextjs__container_errors__error_title__row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 8px;
    width: 100%;
  }
  .error-overlay-notes-container {
    margin: 8px 2px;
  }
  .error-overlay-notes-container p {
    white-space: pre-wrap;
  }
  .external-link, .external-link:hover {
    color:inherit;
  }

  .error-overlay-tab-bar {
    display: flex;
    gap: 6px;
    translate: var(--next-dialog-border-width) 0;
    max-width: var(--next-dialog-max-width);
    width: 100%;
    position: relative;
    z-index: 1;
  }

  .error-overlay-tab {
    display: flex;
    align-items: center;
    gap: 2px;
    padding: 0 4px;
    border: none;
    background: none;
    color: var(--color-gray-800);
    font-size: var(--size-13);
    font-family: var(--font-stack-sans);
    cursor: pointer;
    position: relative;
    transition: color 0.15s ease;
    border-radius: var(--rounded-md);

    &:hover:not(:disabled) {
      color: var(--color-gray-1000);
    }

    &[data-active='true'] {
      color: var(--color-gray-1000);
      font-weight: 500;
    }

    &:disabled {
      opacity: 0.4;
      cursor: default;
    }

    &:focus-visible {
      outline: var(--focus-ring);
      outline-offset: 2px;
    }
  }

  /* The same dots as the DevTools menu's Issues and Insights rows, so each
     tab matches the badge button and menu row that opened it. */
  .error-overlay-tab-dot {
    flex: none;
    width: 7px;
    height: 7px;
    margin-right: 4px;
    border-radius: 50%;

    &[data-variant='issue'] {
      background: var(--color-red-800);
    }

    &[data-variant='insight'] {
      background: var(--color-amber-800);
    }
  }

  .error-overlay-tab-count {
    display: flex;
    align-items: center;
    color: inherit;

    &[data-active='true'] {
      .error-overlay-pagination-count {
        font-weight: 500;
      }
    }
  }

`},"./src/next-devtools/dev-overlay/container/runtime-error/component-stack-pseudo-html.tsx"(e,t,r){"use strict";r.d(t,{c:()=>u,B:()=>l});var n=r("./dist/compiled/react/jsx-runtime.js"),a=r("./dist/compiled/react/compiler-runtime.js"),o=r("./dist/compiled/react/index.js");function i(e){let t,r,o,i,s=(0,a.c)(8);s[0]!==e?(t=void 0===e?{}:e,s[0]=e,s[1]=t):t=s[1];let{collapsed:l}=t;return s[2]!==l?(r="boolean"==typeof l?{style:{transform:l?void 0:"rotate(90deg)"}}:{},s[2]=l,s[3]=r):r=s[3],s[4]===Symbol.for("react.memo_cache_sentinel")?(o=(0,n.jsx)("path",{style:{fill:"var(--color-font)"},fillRule:"evenodd",d:"m6.75 3.94.53.53 2.824 2.823a1 1 0 0 1 0 1.414L7.28 11.53l-.53.53L5.69 11l.53-.53L8.69 8 6.22 5.53 5.69 5l1.06-1.06Z",clipRule:"evenodd"}),s[4]=o):o=s[4],s[5]!==l||s[6]!==r?(i=(0,n.jsx)("svg",{"data-nextjs-call-stack-chevron-icon":!0,"data-collapsed":l,width:"16",height:"16",fill:"none",...r,children:o}),s[5]=l,s[6]=r,s[7]=i):i=s[7],i}function s(e){return e.map((e,t)=>{let r="+"===e[0]||"-"===e[0],a=">"===e[0],o=r||a,i=o?e[0]:"",s=o?e.indexOf(i):-1,[l,c]=o?[e.slice(0,s),e.slice(s+1)]:[e,""];return r?(0,n.jsx)("span",{"data-nextjs-container-errors-pseudo-html-line":!0,"data-nextjs-container-errors-pseudo-html--diff":"+"===i?"add":"remove",children:(0,n.jsxs)("span",{children:[l,(0,n.jsx)("span",{"data-nextjs-container-errors-pseudo-html-line-sign":!0,children:i}),c,"\n"]})},"comp-diff"+t):(0,n.jsxs)("span",{"data-nextjs-container-errors-pseudo-html-line":!0,...a?{"data-nextjs-container-errors-pseudo-html--diff":"error"}:void 0,children:[l,(0,n.jsx)("span",{"data-nextjs-container-errors-pseudo-html-line-sign":!0,children:i}),c,"\n"]},"comp-diff"+t)})}function l(e){let t,r,l,u,d,f,p,h,m,g,v,x,b=(0,a.c)(29),{reactOutputComponentDiff:y}=e,[w,k]=(0,o.useState)(!1);if(b[0]!==y){let e=y.split("\n"),n=!1;for(let t of e)if("+"===t[0]||"-"===t[0]){n=!0;break}let a=function(e,t){let r=e=>!e.includes("<Next.js Internal Component>"),n=e=>t.has(e[0])&&r(e),a=t.has("+")?3:1,o=[],i=[],s=!1,l=-1;for(let t=0;t<e.length;t++){let c=e[t];if(n(c)){if(!s){for(let e of o)i.push(e);s=!0}i.push(c),l=t;continue}if(s)continue;let u=c.trim();""!==u&&"..."!==u&&r(c)&&(/^\s*<[A-Z]/.test(c)&&(o.length=0),o.push(c),o.length>a&&o.shift())}if(!s)return e;let c=e[l+1];/^\s*\/?>(?:\s*)$/.test(c??"")&&i.push(c);let u=1/0;for(let e of i){let r=t.has(e[0])?e.slice(1):e,n=r.length-r.trimStart().length;n<u&&(u=n)}return i.map(e=>t.has(e[0])?`${e[0]}${e.slice(1+u)}`:e.slice(u))}(e,new Set(n?["+","-"]:[">"]));t=n,r=s(a),l=s(e),b[0]=y,b[1]=t,b[2]=r,b[3]=l}else t=b[1],r=b[2],l=b[3];b[4]!==t||b[5]!==r||b[6]!==l?(u={hasClientServerDiff:t,excerptComponents:r,fullComponents:l},b[4]=t,b[5]=r,b[6]=l,b[7]=u):u=b[7];let{hasClientServerDiff:_,excerptComponents:j,fullComponents:S}=u,C=_?"client/server diff":"Rendered tree",E=_?"client-server":"invalid-html",T=`${w?"Collapse":"Expand"} ${C}`;b[8]===Symbol.for("react.memo_cache_sentinel")?(d=()=>k(c),b[8]=d):d=b[8];let N=!w;b[9]!==N?(f=(0,n.jsx)(i,{collapsed:N}),b[9]=N,b[10]=f):f=b[10],b[11]!==C?(p=(0,n.jsx)("span",{"data-nextjs-hydration-diff-title":!0,children:C}),b[11]=C,b[12]=p):p=b[12],b[13]!==w||b[14]!==p||b[15]!==T||b[16]!==f?(h=(0,n.jsxs)("button",{type:"button","aria-expanded":w,"aria-label":T,"data-nextjs-container-errors-pseudo-html-collapse-button":!0,onClick:d,children:[f,p]}),b[13]=w,b[14]=p,b[15]=T,b[16]=f,b[17]=h):h=b[17],b[18]!==_?(m=_&&(0,n.jsxs)("div",{"data-nextjs-hydration-diff-badge":!0,children:[(0,n.jsxs)("span",{"data-nextjs-hydration-diff-badge-item":"client",children:[(0,n.jsx)("span",{children:"+"})," Client"]}),(0,n.jsxs)("span",{"data-nextjs-hydration-diff-badge-item":"server",children:[(0,n.jsx)("span",{children:"-"})," Server"]})]}),b[18]=_,b[19]=m):m=b[19],b[20]!==h||b[21]!==m?(g=(0,n.jsxs)("div",{"data-nextjs-hydration-diff-header":!0,children:[h,m]}),b[20]=h,b[21]=m,b[22]=g):g=b[22];let I=w?S:j;return b[23]!==I?(v=(0,n.jsx)("pre",{className:"nextjs__container_errors__component-stack",children:(0,n.jsx)("code",{children:I})}),b[23]=I,b[24]=v):v=b[24],b[25]!==g||b[26]!==v||b[27]!==E?(x=(0,n.jsxs)("div",{"data-nextjs-container-errors-pseudo-html":!0,"data-nextjs-hydration-diff-type":E,children:[g,v]}),b[25]=g,b[26]=v,b[27]=E,b[28]=x):x=b[28],x}function c(e){return!e}let u=`
  [data-nextjs-container-errors-pseudo-html] {
    padding: 8px 0;
    margin: 8px 0;
    border: 1px solid var(--color-gray-400);
    background: var(--color-background-200);
    color: var(--color-syntax-constant);
    font-family: var(--font-stack-monospace);
    font-size: var(--size-12);
    line-height: 1.33em; /* 16px in 12px font size */
    border-radius: var(--rounded-xl);
  }
  [data-nextjs-container-errors-pseudo-html-line] {
    display: inline-block;
    width: 100%;
    padding-left: 40px;
    line-height: calc(5 / 3);
  }
  [data-nextjs-container-errors-pseudo-html--diff='error'] {
    background: var(--color-red-200);
    box-shadow: 2px 0 0 0 var(--color-red-900) inset;
    font-weight: bold;
  }
  [data-nextjs-container-errors-pseudo-html--diff='add'] {
    background: var(--color-green-300);
  }
  [data-nextjs-container-errors-pseudo-html-line-sign] {
    margin-left: calc(24px * -1);
    margin-right: 24px;
  }
  [data-nextjs-container-errors-pseudo-html--diff='add']
    [data-nextjs-container-errors-pseudo-html-line-sign] {
    color: var(--color-green-900);
  }
  [data-nextjs-container-errors-pseudo-html--diff='remove'] {
    background: var(--color-red-300);
  }
  [data-nextjs-container-errors-pseudo-html--diff='remove']
    [data-nextjs-container-errors-pseudo-html-line-sign] {
    color: var(--color-red-900);
    margin-left: calc(24px * -1);
    margin-right: 24px;
  }
  [data-nextjs-container-errors-pseudo-html--diff='error']
    [data-nextjs-container-errors-pseudo-html-line-sign] {
    color: var(--color-red-900);
  }
  
  [data-nextjs-container-errors-pseudo-html--hint] {
    display: inline-block;
    font-size: 0;
    height: 0;
  }
  [data-nextjs-container-errors-pseudo-html--tag-adjacent='false'] {
    color: var(--color-accents-1);
  }
  .nextjs__container_errors__component-stack {
    margin: 0;
  }
  .nextjs__container_errors__component-stack code {
    display: block;
    width: 100%;
    white-space: pre-wrap;
    scroll-snap-type: y mandatory;
    overflow-y: hidden;
  }
  [data-nextjs-hydration-diff-type] {
    color: var(--color-gray-1000);
    font-size: var(--size-13);
    overflow: hidden;
    padding: 0;
  }
  [data-nextjs-hydration-diff-type]
    [data-nextjs-container-errors-pseudo-html-line] {
    box-sizing: border-box;
    font-weight: normal;
    line-height: var(--size-20);
  }
  [data-nextjs-hydration-diff-type='invalid-html']
    [data-nextjs-container-errors-pseudo-html-line-sign] {
    color: var(--color-gray-alpha-1000);
  }
  [data-nextjs-hydration-diff-type]
    .nextjs__container_errors__component-stack,
  [data-nextjs-hydration-diff-type]
    .nextjs__container_errors__component-stack code {
    overflow-x: hidden;
    overflow-wrap: anywhere;
  }
  [data-nextjs-hydration-diff-type]
    .nextjs__container_errors__component-stack {
    background: var(--color-background-100);
    padding: 8px 0 10px;
  }
  [data-nextjs-hydration-diff-title] {
    color: var(--color-gray-900);
    font-family: var(--font-stack-sans);
    font-size: var(--size-12);
  }
  [data-nextjs-container-errors-pseudo-html-collapse-button] {
    all: unset;
    display: flex;
    align-items: center;
    gap: 6px;
    cursor: pointer;
    border-radius: var(--rounded-md);
  }
  [data-nextjs-container-errors-pseudo-html-collapse-button]:focus-visible {
    outline: 2px solid var(--color-blue-600);
    outline-offset: 2px;
  }
  [data-nextjs-container-errors-pseudo-html--diff] {
    scroll-snap-align: center;
  }
  .error-overlay-hydration-error-diff-plus-icon {
    color: var(--color-green-900);
  }
  .error-overlay-hydration-error-diff-minus-icon {
    color: var(--color-red-900);
  }
  [data-nextjs-hydration-diff-header] {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid var(--color-gray-200);
    min-height: 36px;
    padding: 0 12px;
  }
  [data-nextjs-hydration-diff-badge] {
    display: flex;
    gap: 8px;
    font-size: var(--size-12);
  }
  [data-nextjs-hydration-diff-badge-item] {
    display: flex;
    align-items: center;
    gap: 4px;
    color: var(--color-gray-900);
  }
  [data-nextjs-hydration-diff-badge-item='client'] span:first-child {
    color: var(--color-green-900);
    font-weight: bold;
  }
  [data-nextjs-hydration-diff-badge-item='server'] span:first-child {
    color: var(--color-red-900);
    font-weight: bold;
  }
`},"./src/next-devtools/dev-overlay/container/runtime-error/error-aggregate-errors.tsx"(e,t,r){"use strict";r.d(t,{R:()=>p,t:()=>u});var n=r("./dist/compiled/react/jsx-runtime.js"),a=r("./dist/compiled/react/compiler-runtime.js"),o=r("./dist/compiled/react/index.js"),i=r("./src/next-devtools/dev-overlay/components/code-frame/code-frame.tsx"),s=r("./src/next-devtools/dev-overlay/components/errors/error-overlay-call-stack/error-overlay-call-stack.tsx"),l=r("./src/next-devtools/dev-overlay/container/runtime-error/error-cause.tsx"),c=r("./src/next-devtools/dev-overlay/components/hot-linked-text/index.tsx");function u(e){let t,r,o=(0,a.c)(6),{errors:i}=e;if(o[0]!==i){let e;o[2]!==i.length?(e=(e,t)=>(0,n.jsx)(d,{entry:e,index:t,total:i.length},t),o[2]=i.length,o[3]=e):e=o[3],t=i.map(e),o[0]=i,o[1]=t}else t=o[1];return o[4]!==t?(r=(0,n.jsx)(n.Fragment,{children:t}),o[4]=t,o[5]=r):r=o[5],r}function d(e){let t,r,d,p,h,m,g,v,x,b=(0,a.c)(25),{entry:y,index:w,total:k}=e;b[0]!==y?(t=y.frames(),b[0]=y,b[1]=t):t=b[1];let _=o.use(t);b[2]!==y.error.message?(r=y.error.message.trim(),b[2]=y.error.message,b[3]=r):r=b[3];let j=r,S=_.findIndex(f),C=_[S]??null,E=w+1,T=y.error.name||"Error";return b[4]!==E||b[5]!==T||b[6]!==k?(d=(0,n.jsx)("div",{className:"error-aggregate-error-header",children:(0,n.jsxs)("span",{className:"error-aggregate-error-label",children:[E," of ",k,": ",T]})}),b[4]=E,b[5]=T,b[6]=k,b[7]=d):d=b[7],b[8]!==j?(p=j?(0,n.jsx)("p",{className:"error-aggregate-error-message",children:(0,n.jsx)(c.E,{text:j})}):null,b[8]=j,b[9]=p):p=b[9],b[10]!==C?(h=C&&(0,n.jsx)(i.Z,{stackFrame:C.originalStackFrame,codeFrame:C.originalCodeFrame}),b[10]=C,b[11]=h):h=b[11],b[12]!==_?(m=_.length>0&&(0,n.jsx)(s.d,{frames:_}),b[12]=_,b[13]=m):m=b[13],b[14]!==y.cause?(g=y.cause&&(0,n.jsx)(l.C,{cause:y.cause}),b[14]=y.cause,b[15]=g):g=b[15],b[16]!==y?(v="aggregateErrors"in y&&null!==y.aggregateErrors&&(0,n.jsx)(u,{errors:y.aggregateErrors}),b[16]=y,b[17]=v):v=b[17],b[18]!==v||b[19]!==d||b[20]!==p||b[21]!==h||b[22]!==m||b[23]!==g?(x=(0,n.jsxs)("div",{"data-nextjs-error-aggregate-error":!0,children:[d,p,h,m,g,v]}),b[18]=v,b[19]=d,b[20]=p,b[21]=h,b[22]=m,b[23]=g,b[24]=x):x=b[24],x}function f(e){return!e.ignored&&!!e.originalCodeFrame&&!!e.originalStackFrame}let p=`
  [data-nextjs-error-aggregate-error] {
    border-top: 1px solid var(--color-gray-400);
    margin-top: 16px;
    padding-top: 16px;
  }

  .error-aggregate-error-header {
    display: flex;
    align-items: center;
    margin-bottom: 8px;
  }

  .error-aggregate-error-label {
    padding: 2px 6px;
    margin: 0;
    border-radius: var(--rounded-md-2);
    background: var(--color-red-100);
    font-weight: 600;
    font-size: var(--size-12);
    color: var(--color-red-900);
    font-family: var(--font-stack-monospace);
    line-height: var(--size-20);
  }

  .error-aggregate-error-message {
    margin: 0;
    margin-left: 4px;
    color: var(--color-red-900);
    font-weight: 500;
    font-size: var(--size-16);
    letter-spacing: -0.32px;
    line-height: var(--size-24);
    overflow-wrap: break-word;
    white-space: pre-wrap;
  }
`},"./src/next-devtools/dev-overlay/container/runtime-error/error-cause.tsx"(e,t,r){"use strict";r.d(t,{C:()=>u,R:()=>f});var n=r("./dist/compiled/react/jsx-runtime.js"),a=r("./dist/compiled/react/compiler-runtime.js"),o=r("./dist/compiled/react/index.js"),i=r("./src/next-devtools/dev-overlay/components/code-frame/code-frame.tsx"),s=r("./src/next-devtools/dev-overlay/components/errors/error-overlay-call-stack/error-overlay-call-stack.tsx"),l=r("./src/next-devtools/dev-overlay/container/runtime-error/error-aggregate-errors.tsx"),c=r("./src/next-devtools/dev-overlay/components/hot-linked-text/index.tsx");function u(e){let t,r,f,p,h,m,g,v,x,b=(0,a.c)(23),{cause:y}=e;b[0]!==y?(t=y.frames(),b[0]=y,b[1]=t):t=b[1];let w=o.use(t);b[2]!==y.error.message?(r=y.error.message.trim(),b[2]=y.error.message,b[3]=r):r=b[3];let k=r,_=w.findIndex(d),j=w[_]??null,S=y.error.name||"Error";return b[4]!==S?(f=(0,n.jsx)("div",{className:"error-cause-header",children:(0,n.jsxs)("span",{className:"error-cause-label",children:["Caused by: ",S]})}),b[4]=S,b[5]=f):f=b[5],b[6]!==k?(p=k?(0,n.jsx)("p",{className:"error-cause-message",children:(0,n.jsx)(c.E,{text:k})}):null,b[6]=k,b[7]=p):p=b[7],b[8]!==j?(h=j&&(0,n.jsx)(i.Z,{stackFrame:j.originalStackFrame,codeFrame:j.originalCodeFrame}),b[8]=j,b[9]=h):h=b[9],b[10]!==w?(m=w.length>0&&(0,n.jsx)(s.d,{frames:w}),b[10]=w,b[11]=m):m=b[11],b[12]!==y.cause?(g=y.cause&&(0,n.jsx)(u,{cause:y.cause}),b[12]=y.cause,b[13]=g):g=b[13],b[14]!==y?(v="aggregateErrors"in y&&null!==y.aggregateErrors&&(0,n.jsx)(l.t,{errors:y.aggregateErrors}),b[14]=y,b[15]=v):v=b[15],b[16]!==f||b[17]!==p||b[18]!==h||b[19]!==m||b[20]!==g||b[21]!==v?(x=(0,n.jsxs)("div",{"data-nextjs-error-cause":!0,children:[f,p,h,m,g,v]}),b[16]=f,b[17]=p,b[18]=h,b[19]=m,b[20]=g,b[21]=v,b[22]=x):x=b[22],x}function d(e){return!e.ignored&&!!e.originalCodeFrame&&!!e.originalStackFrame}let f=`
  [data-nextjs-error-cause] {
    border-top: 1px solid var(--color-gray-400);
    margin-top: 16px;
    padding-top: 16px;
  }

  .error-cause-header {
    display: flex;
    align-items: center;
    margin-bottom: 8px;
  }

  .error-cause-label {
    padding: 2px 6px;
    margin: 0;
    border-radius: var(--rounded-md-2);
    background: var(--color-red-100);
    font-weight: 600;
    font-size: var(--size-12);
    color: var(--color-red-900);
    font-family: var(--font-stack-monospace);
    line-height: var(--size-20);
  }

  .error-cause-message {
    margin: 0 0 16px 4px;
    color: var(--color-red-900);
    font-weight: 500;
    font-size: var(--size-16);
    letter-spacing: -0.32px;
    line-height: var(--size-24);
    overflow-wrap: break-word;
    white-space: pre-wrap;
  }
`},"./src/next-devtools/dev-overlay/container/runtime-error/index.tsx"(e,t,r){"use strict";r.d(t,{R:()=>p,b:()=>d});var n=r("./dist/compiled/react/jsx-runtime.js"),a=r("./dist/compiled/react/compiler-runtime.js"),o=r("./src/next-devtools/dev-overlay/components/code-frame/code-frame.tsx"),i=r("./src/next-devtools/dev-overlay/components/errors/error-overlay-call-stack/error-overlay-call-stack.tsx"),s=r("./src/next-devtools/dev-overlay/container/runtime-error/component-stack-pseudo-html.tsx"),l=r("./src/next-devtools/dev-overlay/container/runtime-error/error-cause.tsx"),c=r("./src/next-devtools/dev-overlay/container/runtime-error/error-aggregate-errors.tsx"),u=r("./src/next-devtools/dev-overlay/utils/get-error-by-type.ts");function d(e){let t,r,s,d,p,h=(0,a.c)(13),{error:m}=e,g=(0,u.s)(m),v=g.findIndex(f),x=g[v]??null;return h[0]!==x?(t=x&&(0,n.jsx)(o.Z,{stackFrame:x.originalStackFrame,codeFrame:x.originalCodeFrame}),h[0]=x,h[1]=t):t=h[1],h[2]!==g?(r=g.length>0&&(0,n.jsx)(i.d,{frames:g}),h[2]=g,h[3]=r):r=h[3],h[4]!==m.cause?(s=m.cause&&(0,n.jsx)(l.C,{cause:m.cause}),h[4]=m.cause,h[5]=s):s=h[5],h[6]!==m?(d="aggregateErrors"in m&&null!==m.aggregateErrors&&(0,n.jsx)(c.t,{errors:m.aggregateErrors}),h[6]=m,h[7]=d):d=h[7],h[8]!==t||h[9]!==r||h[10]!==s||h[11]!==d?(p=(0,n.jsxs)(n.Fragment,{children:[t,r,s,d]}),h[8]=t,h[9]=r,h[10]=s,h[11]=d,h[12]=p):p=h[12],p}function f(e){return!e.ignored&&!!e.originalCodeFrame&&!!e.originalStackFrame}let p=`
  ${s.c}
  ${l.R}
  ${c.R}
`},"./src/next-devtools/dev-overlay/icons/code.tsx"(e,t,r){"use strict";r.d(t,{l:()=>o});var n=r("./dist/compiled/react/jsx-runtime.js"),a=r("./dist/compiled/react/compiler-runtime.js");function o(e){let t,r,o=(0,a.c)(3);return o[0]===Symbol.for("react.memo_cache_sentinel")?(t=(0,n.jsx)("path",{fillRule:"evenodd",clipRule:"evenodd",d:"m7.23 14.18 3-12 .18-.73-1.46-.36-.18.73-3 12-.18.73 1.46.36zm-3.48-2.12-.53-.53L.4 8.71a1 1 0 0 1 0-1.42l2.82-2.82.53-.53L4.81 5l-.53.53L1.81 8l2.47 2.47.53.53zm8.5 0 .53-.53 2.82-2.82a1 1 0 0 0 0-1.42l-2.82-2.82-.53-.53L11.19 5l.53.53L14.19 8l-2.47 2.47-.53.53z",fill:"currentColor"}),o[0]=t):t=o[0],o[1]!==e?(r=(0,n.jsx)("svg",{width:"12",height:"12",strokeLinejoin:"round",viewBox:"0 0 16 16",fill:"currentColor",...e,children:t}),o[1]=e,o[2]=r):r=o[2],r}},"./src/next-devtools/dev-overlay/icons/copy-prompt.tsx"(e,t,r){"use strict";r.d(t,{n:()=>o});var n=r("./dist/compiled/react/jsx-runtime.js"),a=r("./dist/compiled/react/compiler-runtime.js");function o(e){let t,r,o=(0,a.c)(3);return o[0]===Symbol.for("react.memo_cache_sentinel")?(t=(0,n.jsx)("path",{fill:"currentColor",d:"M6.75 14C7.16421 14 7.5 14.3358 7.5 14.75C7.5 15.1642 7.16421 15.5 6.75 15.5C6.33579 15.5 6 15.1642 6 14.75C6 14.3358 6.33579 14 6.75 14ZM10.5 14C10.9142 14 11.25 14.3358 11.25 14.75C11.25 15.1642 10.9142 15.5 10.5 15.5C10.0858 15.5 9.75 15.1642 9.75 14.75C9.75 14.3358 10.0858 14 10.5 14ZM14.25 14C14.6642 14 15 14.3358 15 14.75C15 15.1642 14.6642 15.5 14.25 15.5C13.8358 15.5 13.5 15.1642 13.5 14.75C13.5 14.3358 13.8358 14 14.25 14ZM6.75 10.75C7.16421 10.75 7.5 11.0858 7.5 11.5C7.49987 11.9141 7.16413 12.25 6.75 12.25C6.33587 12.25 6.00013 11.9141 6 11.5C6 11.0858 6.33579 10.75 6.75 10.75ZM14.25 10.75C14.6642 10.75 15 11.0858 15 11.5C14.9999 11.9141 14.6641 12.25 14.25 12.25C13.8359 12.25 13.5001 11.9141 13.5 11.5C13.5 11.0858 13.8358 10.75 14.25 10.75ZM8.25 0.5C9.2165 0.5 10 1.2835 10 2.25V3H8.5V2.25C8.5 2.11193 8.38807 2 8.25 2H2.75C2.61193 2 2.5 2.11193 2.5 2.25V9.75C2.5 9.88807 2.61193 10 2.75 10H4.5V11.5H2.75C1.7835 11.5 1 10.7165 1 9.75V2.25C1 1.2835 1.7835 0.5 2.75 0.5H8.25ZM6.75 7.75C7.16413 7.75 7.49987 8.0859 7.5 8.5C7.5 8.91421 7.16421 9.25 6.75 9.25C6.33579 9.25 6 8.91421 6 8.5C6.00013 8.0859 6.33587 7.75 6.75 7.75ZM14.25 7.75C14.6641 7.75 14.9999 8.0859 15 8.5C15 8.91421 14.6642 9.25 14.25 9.25C13.8358 9.25 13.5 8.91421 13.5 8.5C13.5001 8.0859 13.8359 7.75 14.25 7.75ZM6.75 4.5C7.16421 4.5 7.5 4.83579 7.5 5.25C7.5 5.66421 7.16421 6 6.75 6C6.33579 6 6 5.66421 6 5.25C6 4.83579 6.33579 4.5 6.75 4.5ZM10.5 4.5C10.9142 4.5 11.25 4.83579 11.25 5.25C11.25 5.66421 10.9142 6 10.5 6C10.0858 6 9.75 5.66421 9.75 5.25C9.75 4.83579 10.0858 4.5 10.5 4.5ZM14.25 4.5C14.6642 4.5 15 4.83579 15 5.25C15 5.66421 14.6642 6 14.25 6C13.8358 6 13.5 5.66421 13.5 5.25C13.5 4.83579 13.8358 4.5 14.25 4.5Z"}),o[0]=t):t=o[0],o[1]!==e?(r=(0,n.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",...e,children:t}),o[1]=e,o[2]=r):r=o[2],r}},"./src/next-devtools/dev-overlay/icons/external.tsx"(e,t,r){"use strict";r.d(t,{N:()=>i,X:()=>o});var n=r("./dist/compiled/react/jsx-runtime.js"),a=r("./dist/compiled/react/compiler-runtime.js");function o(e){let t,r,o=(0,a.c)(3);return o[0]===Symbol.for("react.memo_cache_sentinel")?(t=(0,n.jsx)("path",{fillRule:"evenodd",clipRule:"evenodd",fill:"currentColor",d:"M11.5 9.75V11.25C11.5 11.3881 11.3881 11.5 11.25 11.5H4.75C4.61193 11.5 4.5 11.3881 4.5 11.25L4.5 4.75C4.5 4.61193 4.61193 4.5 4.75 4.5H6.25H7V3H6.25H4.75C3.7835 3 3 3.7835 3 4.75V11.25C3 12.2165 3.7835 13 4.75 13H11.25C12.2165 13 13 12.2165 13 11.25V9.75V9H11.5V9.75ZM8.5 3H9.25H12.2495C12.6637 3 12.9995 3.33579 12.9995 3.75V6.75V7.5H11.4995V6.75V5.56066L8.53033 8.52978L8 9.06011L6.93934 7.99945L7.46967 7.46912L10.4388 4.5H9.25H8.5V3Z"}),o[0]=t):t=o[0],o[1]!==e?(r=(0,n.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",...e,children:t}),o[1]=e,o[2]=r):r=o[2],r}function i(e){let t,r,o=(0,a.c)(3);return o[0]===Symbol.for("react.memo_cache_sentinel")?(t=(0,n.jsx)("path",{d:"M8.13748 3C8.69243 3.00017 9.20256 3.30665 9.46267 3.79688L13.5642 11.5312C13.9172 12.1971 13.434 12.9997 12.6804 13H3.32595C2.57197 13 2.08881 12.1973 2.44217 11.5312L6.54763 3.79688C6.80787 3.30678 7.31792 3.00005 7.87283 3H8.13748ZM4.15701 11.5H11.8494L8.13748 4.5H7.87283L4.15701 11.5ZM8.00857 9.55176C8.38926 9.55189 8.69788 9.86053 8.69802 10.2412C8.69802 10.622 8.38935 10.9305 8.00857 10.9307C7.62768 10.9307 7.31912 10.6221 7.31912 10.2412C7.31926 9.86045 7.62777 9.55176 8.00857 9.55176ZM8.75467 9H7.25467V6.25H8.75467V9Z",fill:"currentColor"}),o[0]=t):t=o[0],o[1]!==e?(r=(0,n.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",...e,children:t}),o[1]=e,o[2]=r):r=o[2],r}},"./src/next-devtools/dev-overlay/icons/file.tsx"(e,t,r){"use strict";r.d(t,{o:()=>o});var n=r("./dist/compiled/react/jsx-runtime.js"),a=r("./dist/compiled/react/compiler-runtime.js");function o(e){let t=(0,a.c)(6),{lang:r}=e;if(!r){let e;return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)(c,{}),t[0]=e):e=t[0],e}switch(r.toLowerCase()){case"jsx":case"tsx":{let e;return t[1]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)(u,{}),t[1]=e):e=t[1],e}case"ts":case"typescript":{let e;return t[2]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)(l,{}),t[2]=e):e=t[2],e}case"javascript":case"js":case"mjs":{let e;return t[3]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)(s,{}),t[3]=e):e=t[3],e}case"json":{let e;return t[4]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)(i,{}),t[4]=e):e=t[4],e}default:{let e;return t[5]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)(c,{}),t[5]=e):e=t[5],e}}}function i(){let e,t=(0,a.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)("svg",{clipRule:"evenodd",fillRule:"evenodd",height:"16",viewBox:"0 0 1321.45 1333.33",width:"16",children:(0,n.jsx)("path",{d:"M221.37 618.44h757.94V405.15H755.14c-23.5 0-56.32-12.74-71.82-28.24-15.5-15.5-25-43.47-25-66.97V82.89H88.39c-1.99 0-3.49 1-4.49 2-1.5 1-2 2.5-2 4.5v1155.04c0 1.5 1 3.5 2 4.5 1 1.49 3 1.99 4.49 1.99H972.8c2 0 1.89-.99 2.89-1.99 1.5-1 3.61-3 3.61-4.5v-121.09H221.36c-44.96 0-82-36.9-82-81.99V700.44c0-45.1 36.9-82 82-82zm126.51 117.47h75.24v146.61c0 30.79-2.44 54.23-7.33 70.31-4.92 16.03-14.8 29.67-29.65 40.85-14.86 11.12-33.91 16.72-57.05 16.72-24.53 0-43.51-3.71-56.94-11.06-13.5-7.36-23.89-18.1-31.23-32.3-7.35-14.14-11.69-31.67-12.99-52.53l71.5-10.81c.11 11.81 1.07 20.61 2.81 26.33 1.76 5.78 4.75 10.37 9 13.95 2.87 2.33 6.94 3.46 12.25 3.46 8.4 0 14.58-3.46 18.53-10.37 3.9-6.92 5.87-18.6 5.87-35V735.92zm112.77 180.67l71.17-4.97c1.54 12.81 4.69 22.62 9.44 29.28 7.74 10.88 18.74 16.34 33.09 16.34 10.68 0 18.93-2.76 24.68-8.36 5.81-5.58 8.7-12.07 8.7-19.41 0-6.97-2.71-13.26-8.2-18.79-5.47-5.53-18.23-10.68-38.28-15.65-32.89-8.17-56.27-19.1-70.26-32.74-14.12-13.57-21.18-30.92-21.18-52.03 0-13.83 3.61-26.89 10.85-39.21 7.22-12.38 18.07-22.06 32.59-29.09 14.52-7.04 34.4-10.56 59.65-10.56 31 0 54.62 6.41 70.88 19.29 16.28 12.81 25.92 33.24 29.04 61.27l-70.5 4.65c-1.87-12.25-5.81-21.17-11.81-26.7-6.05-5.6-14.35-8.36-24.9-8.36-8.71 0-15.31 2.07-19.73 6.16-4.4 4.09-6.59 9.12-6.59 15.02 0 4.27 1.81 8.11 5.37 11.57 3.45 3.59 11.8 6.85 25.02 9.93 32.75 7.86 56.2 15.84 70.31 23.87 14.18 8.05 24.52 17.98 30.96 29.92 6.44 11.88 9.66 25.2 9.66 39.96 0 17.29-4.3 33.24-12.88 47.89-8.63 14.58-20.61 25.7-36.08 33.24-15.41 7.54-34.85 11.31-58.33 11.31-41.24 0-69.81-8.86-85.68-26.52-15.88-17.65-24.85-40.09-26.96-67.3zm248.74-45.5c0-44.05 11.02-78.36 33.09-102.87 22.09-24.57 52.82-36.82 92.24-36.82 40.38 0 71.5 12.07 93.34 36.13 21.86 24.13 32.77 57.94 32.77 101.37 0 31.54-4.75 57.36-14.3 77.54-9.54 20.18-23.37 35.89-41.4 47.13-18.07 11.24-40.55 16.84-67.48 16.84-27.33 0-49.99-4.83-67.94-14.52-17.92-9.74-32.49-25.07-43.62-46.06-11.13-20.92-16.72-47.19-16.72-78.74zm74.89.19c0 27.21 4.57 46.81 13.68 58.68 9.13 11.88 21.57 17.85 37.26 17.85 16.1 0 28.65-5.84 37.45-17.47 8.87-11.68 13.28-32.54 13.28-62.77 0-25.39-4.63-43.92-13.84-55.61-9.26-11.76-21.75-17.6-37.56-17.6-15.13 0-27.34 5.97-36.49 17.85-9.21 11.88-13.78 31.61-13.78 59.07zm209.08-135.36h69.99l90.98 149.05V735.91h70.83v269.96h-70.83l-90.48-148.24v148.24h-70.49V735.91zm67.71-117.47h178.37c45.1 0 82 37.04 82 82v340.91c0 44.96-37.03 81.99-82 81.99h-178.37v147c0 17.5-6.99 32.99-18.5 44.5-11.5 11.49-27 18.5-44.5 18.5H62.97c-17.5 0-32.99-7-44.5-18.5-11.49-11.5-18.5-27-18.5-44.5V63.49c0-17.5 7-33 18.5-44.5S45.97.49 62.97.49H700.1c1.5-.5 3-.5 4.5-.5 7 0 14 3 19 7.49h1c1 .5 1.5 1 2.5 2l325.46 329.47c5.5 5.5 9.5 13 9.5 21.5 0 2.5-.5 4.5-1 7v250.98zM732.61 303.47V96.99l232.48 235.47H761.6c-7.99 0-14.99-3.5-20.5-8.49-4.99-5-8.49-12.5-8.49-20.5z",fill:"currentColor"})}),t[0]=e):e=t[0],e}function s(){let e,t=(0,a.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)("svg",{height:"16",viewBox:"0 0 50 50",width:"16",xmlns:"http://www.w3.org/2000/svg",children:(0,n.jsx)("path",{d:"M 43.335938 4 L 6.667969 4 C 5.195313 4 4 5.195313 4 6.667969 L 4 43.332031 C 4 44.804688 5.195313 46 6.667969 46 L 43.332031 46 C 44.804688 46 46 44.804688 46 43.335938 L 46 6.667969 C 46 5.195313 44.804688 4 43.335938 4 Z M 27 36.183594 C 27 40.179688 24.65625 42 21.234375 42 C 18.140625 42 15.910156 39.925781 15 38 L 18.144531 36.097656 C 18.75 37.171875 19.671875 38 21 38 C 22.269531 38 23 37.503906 23 35.574219 L 23 23 L 27 23 Z M 35.675781 42 C 32.132813 42 30.121094 40.214844 29 38 L 32 36 C 32.816406 37.335938 33.707031 38.613281 35.589844 38.613281 C 37.171875 38.613281 38 37.824219 38 36.730469 C 38 35.425781 37.140625 34.960938 35.402344 34.199219 L 34.449219 33.789063 C 31.695313 32.617188 29.863281 31.148438 29.863281 28.039063 C 29.863281 25.179688 32.046875 23 35.453125 23 C 37.878906 23 39.621094 23.84375 40.878906 26.054688 L 37.910156 27.964844 C 37.253906 26.789063 36.550781 26.328125 35.453125 26.328125 C 34.335938 26.328125 33.628906 27.039063 33.628906 27.964844 C 33.628906 29.109375 34.335938 29.570313 35.972656 30.28125 L 36.925781 30.691406 C 40.171875 32.078125 42 33.496094 42 36.683594 C 42 40.117188 39.300781 42 35.675781 42 Z",fill:"currentColor"})}),t[0]=e):e=t[0],e}function l(){let e,t=(0,a.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsxs)("svg",{fill:"none",height:"14",viewBox:"0 0 512 512",width:"14",xmlns:"http://www.w3.org/2000/svg",children:[(0,n.jsx)("rect",{fill:"currentColor",height:"512",rx:"50",width:"512"}),(0,n.jsx)("rect",{fill:"currentColor",height:"512",rx:"50",width:"512"}),(0,n.jsx)("path",{clipRule:"evenodd",d:"m316.939 407.424v50.061c8.138 4.172 17.763 7.3 28.875 9.386s22.823 3.129 35.135 3.129c11.999 0 23.397-1.147 34.196-3.442 10.799-2.294 20.268-6.075 28.406-11.342 8.138-5.266 14.581-12.15 19.328-20.65s7.121-19.007 7.121-31.522c0-9.074-1.356-17.026-4.069-23.857s-6.625-12.906-11.738-18.225c-5.112-5.319-11.242-10.091-18.389-14.315s-15.207-8.213-24.18-11.967c-6.573-2.712-12.468-5.345-17.685-7.9-5.217-2.556-9.651-5.163-13.303-7.822-3.652-2.66-6.469-5.476-8.451-8.448-1.982-2.973-2.974-6.336-2.974-10.091 0-3.441.887-6.544 2.661-9.308s4.278-5.136 7.512-7.118c3.235-1.981 7.199-3.52 11.894-4.615 4.696-1.095 9.912-1.642 15.651-1.642 4.173 0 8.581.313 13.224.938 4.643.626 9.312 1.591 14.008 2.894 4.695 1.304 9.259 2.947 13.694 4.928 4.434 1.982 8.529 4.276 12.285 6.884v-46.776c-7.616-2.92-15.937-5.084-24.962-6.492s-19.381-2.112-31.066-2.112c-11.895 0-23.163 1.278-33.805 3.833s-20.006 6.544-28.093 11.967c-8.086 5.424-14.476 12.333-19.171 20.729-4.695 8.395-7.043 18.433-7.043 30.114 0 14.914 4.304 27.638 12.912 38.172 8.607 10.533 21.675 19.45 39.204 26.751 6.886 2.816 13.303 5.579 19.25 8.291s11.086 5.528 15.415 8.448c4.33 2.92 7.747 6.101 10.252 9.543 2.504 3.441 3.756 7.352 3.756 11.733 0 3.233-.783 6.231-2.348 8.995s-3.939 5.162-7.121 7.196-7.147 3.624-11.894 4.771c-4.748 1.148-10.303 1.721-16.668 1.721-10.851 0-21.597-1.903-32.24-5.71-10.642-3.806-20.502-9.516-29.579-17.13zm-84.159-123.342h64.22v-41.082h-179v41.082h63.906v182.918h50.874z",fill:"var(--color-background-100)",fillRule:"evenodd"})]}),t[0]=e):e=t[0],e}function c(){let e,t=(0,a.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)("svg",{width:"16",height:"17",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,n.jsx)("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M14.5 7v7a2.5 2.5 0 0 1-2.5 2.5H4A2.5 2.5 0 0 1 1.5 14V.5h7.586a1 1 0 0 1 .707.293l4.414 4.414a1 1 0 0 1 .293.707V7zM13 7v7a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2h5v5h5zM9.5 2.621V5.5h2.879L9.5 2.621z",fill:"currentColor"})}),t[0]=e):e=t[0],e}function u(){let e,t,r=(0,a.c)(2);return r[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)("g",{clipPath:"url(#file_react_clip0_872_3183)",children:(0,n.jsx)("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M4.5 1.93782C4.70129 1.82161 4.99472 1.7858 5.41315 1.91053C5.83298 2.03567 6.33139 2.31073 6.87627 2.73948C7.01136 2.84578 7.14803 2.96052 7.28573 3.08331C6.86217 3.53446 6.44239 4.04358 6.03752 4.60092C5.35243 4.67288 4.70164 4.78186 4.09916 4.92309C4.06167 4.74244 4.03064 4.56671 4.00612 4.39656C3.90725 3.71031 3.91825 3.14114 4.01979 2.71499C4.12099 2.29025 4.29871 2.05404 4.5 1.93782ZM7.49466 1.95361C7.66225 2.08548 7.83092 2.22804 7.99999 2.38067C8.16906 2.22804 8.33773 2.08548 8.50532 1.95361C9.10921 1.47842 9.71982 1.12549 10.3012 0.952202C10.8839 0.778496 11.4838 0.7738 12 1.0718C12.5161 1.3698 12.812 1.89169 12.953 2.48322C13.0936 3.07333 13.0932 3.77858 12.9836 4.53917C12.9532 4.75024 12.9141 4.9676 12.8665 5.19034C13.0832 5.26044 13.291 5.33524 13.489 5.41444C14.2025 5.69983 14.8134 6.05217 15.2542 6.46899C15.696 6.8868 16 7.404 16 8C16 8.596 15.696 9.11319 15.2542 9.53101C14.8134 9.94783 14.2025 10.3002 13.489 10.5856C13.291 10.6648 13.0832 10.7396 12.8665 10.8097C12.9141 11.0324 12.9532 11.2498 12.9837 11.4608C13.0932 12.2214 13.0936 12.9267 12.953 13.5168C12.812 14.1083 12.5161 14.6302 12 14.9282C11.4839 15.2262 10.8839 15.2215 10.3012 15.0478C9.71984 14.8745 9.10923 14.5216 8.50534 14.0464C8.33775 13.9145 8.16906 13.7719 7.99999 13.6193C7.83091 13.7719 7.66223 13.9145 7.49464 14.0464C6.89075 14.5216 6.28014 14.8745 5.69879 15.0478C5.11605 15.2215 4.51613 15.2262 3.99998 14.9282C3.48383 14.6302 3.18794 14.1083 3.047 13.5168C2.9064 12.9267 2.90674 12.2214 3.01632 11.4608C3.04673 11.2498 3.08586 11.0324 3.13351 10.8097C2.91679 10.7395 2.709 10.6648 2.511 10.5856C1.79752 10.3002 1.18658 9.94783 0.745833 9.53101C0.304028 9.11319 0 8.596 0 8C0 7.404 0.304028 6.8868 0.745833 6.46899C1.18658 6.05217 1.79752 5.69983 2.511 5.41444C2.709 5.33524 2.9168 5.26044 3.13352 5.19034C3.08587 4.9676 3.04675 4.75024 3.01634 4.53917C2.90676 3.77858 2.90642 3.07332 3.04702 2.48321C3.18796 1.89169 3.48385 1.3698 4 1.0718C4.51615 0.773798 5.11607 0.778495 5.69881 0.952201C6.28016 1.12549 6.89077 1.47841 7.49466 1.95361ZM7.36747 4.51025C7.57735 4.25194 7.78881 4.00927 7.99999 3.78356C8.21117 4.00927 8.42263 4.25194 8.63251 4.51025C8.42369 4.50346 8.21274 4.5 8 4.5C7.78725 4.5 7.5763 4.50345 7.36747 4.51025ZM8.71425 3.08331C9.13781 3.53447 9.55759 4.04358 9.96246 4.60092C10.6475 4.67288 11.2983 4.78186 11.9008 4.92309C11.9383 4.74244 11.9693 4.56671 11.9939 4.39657C12.0927 3.71031 12.0817 3.14114 11.9802 2.71499C11.879 2.29025 11.7013 2.05404 11.5 1.93782C11.2987 1.82161 11.0053 1.7858 10.5868 1.91053C10.167 2.03568 9.66859 2.31073 9.12371 2.73948C8.98862 2.84578 8.85196 2.96052 8.71425 3.08331ZM8 5.5C8.48433 5.5 8.95638 5.51885 9.41188 5.55456C9.67056 5.93118 9.9229 6.33056 10.1651 6.75C10.4072 7.16944 10.6269 7.58766 10.8237 7.99998C10.6269 8.41232 10.4072 8.83055 10.165 9.25C9.92288 9.66944 9.67053 10.0688 9.41185 10.4454C8.95636 10.4812 8.48432 10.5 8 10.5C7.51567 10.5 7.04363 10.4812 6.58813 10.4454C6.32945 10.0688 6.0771 9.66944 5.83494 9.25C5.59277 8.83055 5.37306 8.41232 5.17624 7.99998C5.37306 7.58765 5.59275 7.16944 5.83492 6.75C6.07708 6.33056 6.32942 5.93118 6.5881 5.55456C7.04361 5.51884 7.51566 5.5 8 5.5ZM11.0311 6.25C11.1375 6.43423 11.2399 6.61864 11.3385 6.80287C11.4572 6.49197 11.5616 6.18752 11.6515 5.89178C11.3505 5.82175 11.0346 5.75996 10.706 5.70736C10.8163 5.8848 10.9247 6.06576 11.0311 6.25ZM11.0311 9.75C11.1374 9.56576 11.2399 9.38133 11.3385 9.19709C11.4572 9.50801 11.5617 9.81246 11.6515 10.1082C11.3505 10.1782 11.0346 10.24 10.7059 10.2926C10.8162 10.1152 10.9247 9.93424 11.0311 9.75ZM11.9249 7.99998C12.2051 8.62927 12.4362 9.24738 12.6151 9.83977C12.7903 9.78191 12.958 9.72092 13.1176 9.65708C13.7614 9.39958 14.2488 9.10547 14.5671 8.80446C14.8843 8.50445 15 8.23243 15 8C15 7.76757 14.8843 7.49555 14.5671 7.19554C14.2488 6.89453 13.7614 6.60042 13.1176 6.34292C12.958 6.27907 12.7903 6.21808 12.6151 6.16022C12.4362 6.7526 12.2051 7.37069 11.9249 7.99998ZM9.96244 11.3991C10.6475 11.3271 11.2983 11.2181 11.9008 11.0769C11.9383 11.2576 11.9694 11.4333 11.9939 11.6034C12.0928 12.2897 12.0817 12.8589 11.9802 13.285C11.879 13.7098 11.7013 13.946 11.5 14.0622C11.2987 14.1784 11.0053 14.2142 10.5868 14.0895C10.167 13.9643 9.66861 13.6893 9.12373 13.2605C8.98863 13.1542 8.85196 13.0395 8.71424 12.9167C9.1378 12.4655 9.55758 11.9564 9.96244 11.3991ZM8.63249 11.4898C8.42262 11.7481 8.21116 11.9907 7.99999 12.2164C7.78881 11.9907 7.57737 11.7481 7.36749 11.4897C7.57631 11.4965 7.78726 11.5 8 11.5C8.21273 11.5 8.42367 11.4965 8.63249 11.4898ZM4.96891 9.75C5.07528 9.93424 5.18375 10.1152 5.29404 10.2926C4.9654 10.24 4.64951 10.1782 4.34844 10.1082C4.43833 9.81246 4.54276 9.508 4.66152 9.19708C4.76005 9.38133 4.86254 9.56575 4.96891 9.75ZM6.03754 11.3991C5.35244 11.3271 4.70163 11.2181 4.09914 11.0769C4.06165 11.2576 4.03062 11.4333 4.0061 11.6034C3.90723 12.2897 3.91823 12.8589 4.01977 13.285C4.12097 13.7098 4.29869 13.946 4.49998 14.0622C4.70127 14.1784 4.9947 14.2142 5.41313 14.0895C5.83296 13.9643 6.33137 13.6893 6.87625 13.2605C7.01135 13.1542 7.14802 13.0395 7.28573 12.9167C6.86217 12.4655 6.4424 11.9564 6.03754 11.3991ZM4.07507 7.99998C3.79484 8.62927 3.56381 9.24737 3.38489 9.83977C3.20969 9.78191 3.042 9.72092 2.88239 9.65708C2.23864 9.39958 1.75123 9.10547 1.43294 8.80446C1.11571 8.50445 1 8.23243 1 8C1 7.76757 1.11571 7.49555 1.43294 7.19554C1.75123 6.89453 2.23864 6.60042 2.88239 6.34292C3.042 6.27907 3.2097 6.21808 3.3849 6.16022C3.56383 6.75261 3.79484 7.37069 4.07507 7.99998ZM4.66152 6.80287C4.54277 6.49197 4.43835 6.18752 4.34846 5.89178C4.64952 5.82175 4.96539 5.75996 5.29402 5.70736C5.18373 5.8848 5.07526 6.06576 4.96889 6.25C4.86253 6.43423 4.76005 6.61864 4.66152 6.80287ZM9.25 8C9.25 8.69036 8.69036 9.25 8 9.25C7.30964 9.25 6.75 8.69036 6.75 8C6.75 7.30965 7.30964 6.75 8 6.75C8.69036 6.75 9.25 7.30965 9.25 8Z",fill:"currentColor"})}),r[0]=e):e=r[0],r[1]===Symbol.for("react.memo_cache_sentinel")?(t=(0,n.jsxs)("svg",{height:"16",strokeLinejoin:"round",viewBox:"0 0 16 16",width:"16",children:[e,(0,n.jsx)("defs",{children:(0,n.jsx)("clipPath",{id:"file_react_clip0_872_3183",children:(0,n.jsx)("rect",{width:"16",height:"16",fill:"white"})})})]}),r[1]=t):t=r[1],t}},"./src/next-devtools/dev-overlay/segment-explorer-trie.ts"(e,t,r){"use strict";r.d(t,{JW:()=>c,YY:()=>u,j1:()=>f,kN:()=>d});var n=r("./dist/compiled/react/index.js");let a=new Set,{subscribe:o,getSnapshot:i,getServerSnapshot:s}={subscribe:e=>(a.add(e),()=>a.delete(e)),getSnapshot:()=>l.getRoot(),getServerSnapshot:()=>l.getRoot()},l=function({getCharacters:e=e=>[e],compare:t=(e,t)=>e===t}){let r={value:void 0,children:Object.create(null)};function n(){for(let e of a)e()}function o(e){return Object.assign(Object.create(null),e)}function i(e){let t={value:r.value,children:o(r.children)},n=[t],a=t;for(let t of e){let e=a.children[t],r={value:e?.value,children:e?o(e.children):Object.create(null)};a.children[t]=r,a=r,n.push(r)}return n}return{insert:function(t){let a=i(e(t));a[a.length-1].value=t,r=a[0],n()},remove:function(a){let o=e(a),s=r;for(let e of o){let t=s.children[e];if(!t)return;s=t}if(!t(s.value,a))return;let l=i(o);l[l.length-1].value=void 0;for(let e=o.length-1;e>=0;e--){let t=l[e],r=o[e],n=t.children[r];void 0===n.value&&0===Object.keys(n.children).length&&delete t.children[r]}r=l[0],n()},getRoot:function(){return r}}}({compare:(e,t)=>!!e&&!!t&&e.pagePath===t.pagePath&&e.type===t.type&&e.boundaryType===t.boundaryType,getCharacters:e=>e.pagePath.split("/")}),c=l.insert,u=l.remove,d=l.getRoot;function f(){return(0,n.useSyncExternalStore)(o,i,s)}},"./src/next-devtools/dev-overlay/shared.ts"(e,t,r){"use strict";r.d(t,{Ou:()=>Y,dP:()=>q,BI:()=>Q,ei:()=>w,Bz:()=>N,JS:()=>j,Z7:()=>_,Vv:()=>H,W7:()=>D,$P:()=>Z,z9:()=>G,TA:()=>J,Wq:()=>k,z8:()=>C,u6:()=>B,sG:()=>M,TJ:()=>V,ef:()=>X,Lf:()=>y,kO:()=>L,s2:()=>P,xo:()=>K,VA:()=>z,rS:()=>A,iL:()=>T,Rm:()=>E,Kr:()=>es,jQ:()=>S,xZ:()=>U,cV:()=>I,Zl:()=>F,Gu:()=>$,AE:()=>O,P6:()=>ee,Ok:()=>W,Wv:()=>R});var n=r("./dist/compiled/react/compiler-runtime.js"),a=r("./dist/compiled/react/index.js"),o=r("./src/server/lib/parse-stack.ts");let i=Symbol.for("next.console.error.digest");var s=r("./src/shared/lib/request-insights.ts"),l=r("./src/shared/lib/request-insights-summary.ts"),c=r("./src/next-devtools/dev-overlay/components/instant-navs/instant-nav-cookie.ts"),u=r("./src/next-devtools/dev-overlay/container/errors.tsx");let d=["(..)(..)","(.)","(..)","(...)"],f=/\/[^/]*\[[^/]+\][^/]*(?=\/|$)/,p=/\/\[[^/]+\](?=\/|$)/,h={shared:"shared",reactServerComponents:"rsc",serverSideRendering:"ssr",actionBrowser:"action-browser",apiNode:"api-node",apiEdge:"api-edge",middleware:"middleware",instrument:"instrument",edgeAsset:"edge-asset",appPagesBrowser:"app-pages-browser",pagesDirBrowser:"pages-dir-browser",pagesDirEdge:"pages-dir-edge",pagesDirNode:"pages-dir-node"};({...h,GROUP:{builtinReact:[h.reactServerComponents,h.actionBrowser],serverOnly:[h.reactServerComponents,h.actionBrowser,h.instrument,h.middleware],neutralTarget:[h.apiNode,h.apiEdge],clientOnly:[h.serverSideRendering,h.appPagesBrowser],bundled:[h.reactServerComponents,h.actionBrowser,h.serverSideRendering,h.appPagesBrowser,h.shared,h.instrument,h.middleware],appPages:[h.reactServerComponents,h.serverSideRendering,h.appPagesBrowser,h.actionBrowser]}});let m=/[|\\{}()[\]^$+*?.-]/,g=/[|\\{}()[\]^$+*?.-]/g;function v(e){return m.test(e)?e.replace(g,"\\$&"):e}let x=/^([^[]*)\[((?:\[[^\]]*\])|[^\]]+)\](.*)$/;function b(e){let t=e.startsWith("[")&&e.endsWith("]");t&&(e=e.slice(1,-1));let r=e.startsWith("...");return r&&(e=e.slice(3)),{key:e,repeat:r,optional:t}}let y={Small:16/14,Medium:1,Large:16/18},w="cache-indicator",k="static-indicator",_="build-ok",j="build-error",S="before-fast-refresh",C="fast-refresh",E="version-info",T="unhandled-error",N="unhandled-rejection",I="debug-info",z="dev-indicator",P="dev-indicator-disable",R="error-overlay-open",L="error-overlay-close",O="error-overlay-toggle",M="building-indicator-show",A="building-indicator-hide",D="rendering-indicator-show",q="rendering-indicator-hide",$="devtools-position",F="devtools-panel-position",U="devtools-scale",Z="devtools-config",V="instant-navs-toggle",B="instant-navs-reset",H="instant-errors-clear",W="request-insights-snapshot",K="request-insights-update",G="vulnerability-insight",Y="__nextjs-dev-tools-panel-position",X="__nextjs-dev-tools-panel-size",Q="__nextjs-dev-tools-shared-panel-size",J="__nextjs-dev-tools-shared-panel-location",ee="segment-explorer-update-route-state",et=/\s+(at Object\.react_stack_bottom_frame.*)|(react_stack_bottom_frame@.*)|(at react-stack-bottom-frame.*)|(react-stack-bottom-frame@.*)/;function er(e){return e?.split(et)[0]}let en=process.env.__NEXT_DEV_INDICATOR?.toString()==="false",ea=process.env.__NEXT_DEV_INDICATOR_POSITION??"bottom-left",eo=!!process.env.__NEXT_INSTANT_NAV_TOGGLE&&null!==(0,c.ON)(),ei={nextId:1,buildError:null,errors:[],notFound:!1,renderingIndicator:!1,cacheIndicator:"disabled",staticIndicator:"disabled",showIndicator:eo,disableDevIndicator:!1,devIndicatorHideVersion:0,buildingIndicator:!1,refreshState:{type:"idle"},versionInfo:{installed:"0.0.0",staleness:"unknown"},debugInfo:{devtoolsFrontendUrl:void 0},devToolsPosition:ea,devToolsPanelPosition:{[J]:ea},devToolsPanelSize:{},scale:y.Medium,page:"",tree:null,theme:"system",instantNavs:eo,requestInsights:[],requestInsightsConfig:{showInternal:!1,verbose:!1},hasVulnerabilityInsight:!1,errorOverlayTab:null};function es(e,t,r,c,h){let m,g,y,Y=(0,n.c)(9),X=void 0!==h&&h;Y[0]!==X||Y[1]!==t||Y[2]!==r?(m=function(e,n,a,s){let l=t(a),c=(0,o.G)((a.stack||"")+(l||"")),u={id:n,error:a,frames:c,type:X&&void 0!==s?"runtime":r(a)?"recoverable":a&&"NEXT_CONSOLE_ERROR"===a[i]?"console":"runtime"};if(X)return function(e,t,r){let n=e=>""+e.error==""+t.error&&(e.error.stack===t.error.stack||er(e.error.stack)===er(t.error.stack))&&r(e.error)===r(t.error),a=e.findIndex(e=>n(e)&&e.boundary?.kind===t.boundary?.kind&&e.boundary?.name===t.boundary?.name);if(-1===a&&t.isFatal&&(a=e.findIndex(e=>n(e)&&!e.isFatal&&void 0===e.boundary)),-1===a)return[...e,t];let o=e[a];return t.isFatal&&!o.isFatal?e.map((e,r)=>r===a?{...t,id:o.id}:e):e}(e,{...u,isFatal:s?.fatal??!1,boundary:s?.boundary},t);let d=e.filter(e=>""+e.error!=""+u.error||e.error.stack!==u.error.stack&&er(e.error.stack)!==er(u.error.stack)||t(e.error)!==t(u.error));return d.length===e.length?(d.push(u),d):e},Y[0]=X,Y[1]=t,Y[2]=r,Y[3]=m):m=Y[3];let Q=m;if(Y[4]!==Q?(g=(e,t)=>{switch(t.type){case I:return{...e,debugInfo:t.debugInfo};case w:return{...e,cacheIndicator:t.cacheIndicator};case k:return{...e,staticIndicator:t.staticIndicator};case _:return{...e,buildError:null};case j:return{...e,buildError:t.message};case S:return{...e,refreshState:{type:"pending",errors:[]}};case C:return{...e,buildError:null,errors:"pending"===e.refreshState.type?e.refreshState.errors:[],refreshState:{type:"idle"}};case T:case N:switch(e.refreshState.type){case"idle":return{...e,nextId:e.nextId+1,errors:Q(e.errors,e.nextId,t.reason,t.metadata)};case"pending":return{...e,nextId:e.nextId+1,refreshState:{...e.refreshState,errors:Q(e.errors,e.nextId,t.reason,t.metadata)}};default:return e}case E:return{...e,versionInfo:t.versionInfo};case P:return{...e,disableDevIndicator:t.disabled,devIndicatorHideVersion:e.devIndicatorHideVersion+ +!!t.disabled,isErrorOverlayOpen:(!t.disabled||!!e.buildError)&&e.isErrorOverlayOpen};case z:return{...e,showIndicator:!0,disableDevIndicator:en||!!t.devIndicator.disabledUntil};case R:return{...e,isErrorOverlayOpen:!0,errorOverlayTab:t.tab};case L:return{...e,isErrorOverlayOpen:!1};case O:return{...e,isErrorOverlayOpen:!e.isErrorOverlayOpen};case M:return{...e,buildingIndicator:!0};case A:return{...e,buildingIndicator:!1};case D:return{...e,renderingIndicator:!0};case q:return{...e,renderingIndicator:!1};case $:return{...e,devToolsPosition:t.devToolsPosition};case F:return{...e,devToolsPanelPosition:{...e.devToolsPanelPosition,[t.key]:t.devToolsPanelPosition}};case U:return{...e,scale:t.scale};case ee:return{...e,page:t.page,tree:t.tree};case Z:{let{theme:r,disableDevIndicator:n,devToolsPosition:a,devToolsPanelPosition:o,devToolsPanelSize:i,scale:s,requestInsights:l}=t.devToolsConfig;return{...e,theme:r??e.theme,disableDevIndicator:n??e.disableDevIndicator,devToolsPosition:a??e.devToolsPosition,devToolsPanelPosition:o??e.devToolsPanelPosition,scale:s??e.scale,devToolsPanelSize:i??e.devToolsPanelSize,requestInsightsConfig:l?{showInternal:l.showInternal??e.requestInsightsConfig.showInternal,verbose:l.verbose??e.requestInsightsConfig.verbose}:e.requestInsightsConfig}}case V:return{...e,instantNavs:!e.instantNavs};case B:return{...e,instantNavs:!1};case H:{let r=e.errors.filter(e=>{var r;let n=function(e){if(!e||"object"!=typeof e)return null;let t=e.message;if("string"!=typeof t||!(0,u.n3)(t))return null;let r=/^Route "([^"]+)":/.exec(t);return r?r[1]:null}(e.error);return null===n||n===(r=t.currentPath)||!!function(e,t=!0){return(void 0!==e.split("/").find(e=>d.find(t=>e.startsWith(t)))&&(e=function(e){var t;let r,n,a;for(let t of e.split("/"))if(n=d.find(e=>t.startsWith(e))){[r,a]=e.split(n,2);break}if(!r||!n||!a)throw Error(`Invalid interception route: ${e}. Must be in the format /<intercepting route>/(..|...|..)(..)/<intercepted route>`);switch(r=(t=r.split("/").reduce((e,t,r,n)=>t?"("===t[0]&&t.endsWith(")")||"@"===t[0]||("page"===t||"route"===t)&&r===n.length-1?e:`${e}/${t}`:e,"")).startsWith("/")?t:`/${t}`,n){case"(.)":a="/"===r?`/${a}`:r+"/"+a;break;case"(..)":if("/"===r)throw Error(`Invalid interception route: ${e}. Cannot use (..) marker at the root level, use (.) instead.`);a=r.split("/").slice(0,-1).concat(a).join("/");break;case"(...)":a="/"+a;break;case"(..)(..)":let o=r.split("/");if(o.length<=2)throw Error(`Invalid interception route: ${e}. Cannot use (..)(..) marker at the root level or one level up.`);a=o.slice(0,-2).concat(a).join("/");break;default:throw Error("Invariant: unexpected marker")}return{interceptingRoute:r,interceptedRoute:a}}(e).interceptedRoute),t)?p.test(e):f.test(e)}(n)&&(function(e,{includeSuffix:t=!1,includePrefix:r=!1,excludeOptionalTrailingSlash:n=!1}={}){let{parameterizedRoute:a,groups:o}=function(e,t,r){let n={},a=1,o=[];for(let i of(47===e.charCodeAt(e.length-1)&&e.length>1?e.slice(0,-1):e).slice(1).split("/")){let e=d.find(e=>i.startsWith(e)),s=i.match(x);if(e&&s&&s[2]){let{key:t,optional:r,repeat:i}=b(s[2]);n[t]={pos:a++,repeat:i,optional:r},o.push(`/${v(e)}([^/]+?)`)}else if(s&&s[2]){let{key:e,repeat:t,optional:i}=b(s[2]);n[e]={pos:a++,repeat:t,optional:i},r&&s[1]&&o.push(`/${v(s[1])}`);let l=t?i?"(?:/(.+?))?":"/(.+?)":"/([^/]+?)";r&&s[1]&&(l=l.substring(1)),o.push(l)}else o.push(`/${v(i)}`);t&&s&&s[3]&&o.push(v(s[3]))}return{parameterizedRoute:o.join(""),groups:n}}(e,t,r),i=a;return n||(i+="(?:/)?"),{re:RegExp(`^${i}$`),groups:o}})(n).re.test(r)});if(r.length===e.errors.length)return e;return{...e,errors:r}}case W:return{...e,requestInsights:t.snapshot.requests};case G:return{...e,hasVulnerabilityInsight:t.hasVulnerabilityInsight};case K:return{...e,requestInsights:function(e,t){let r,n=(0,s.v6)(t),a=e.findIndex(e=>(0,s.v6)(e)===n),o=e[a];if("spanOffset"in t){let{spanOffset:n,fetchOffset:a,...i}=t,s=o?.spans??[],l=o?.fetches??[];if(n>s.length||a>l.length)return[...e];let c=t.spans.slice(s.length-n),u=t.fetches.slice(l.length-a);r={...i,completedAt:o?.completedAt??t.completedAt,status:o?.status==="error"?"error":t.status,spans:c.length>0?[...s,...c]:s,fetches:u.length>0?[...l,...u]:l}}else r=t;let i=[...e];-1===a?i.push(r):void 0===o.completedAt&&void 0!==r.completedAt?(i.splice(a,1),i.push(r)):i[a]=r;let c=i.filter(e=>void 0!==e.completedAt),u=c.length-s.Wm;if(u<=0)return i;let d=(0,l.kj)(c);return i.filter(e=>!!(void 0===e.completedAt||u<=0||d.has((0,s.v6)(e)))||(u--,!1))}(e.requestInsights,t.insight)};default:return e}},Y[4]=Q,Y[5]=g):g=Y[5],Y[6]!==c||Y[7]!==e)y={...ei,isErrorOverlayOpen:"pages"===e,routerType:e,cacheIndicator:c?"ready":"disabled"},Y[6]=c,Y[7]=e,Y[8]=y;else y=Y[8];return(0,a.useReducer)(g,y)}},"./src/next-devtools/dev-overlay/utils/css.ts"(e,t,r){"use strict";function n(e,...t){let r=e.length-1;return(e.slice(0,r).reduce((e,r,n)=>e+r+t[n],"")+e[r]).replace(/\/\*[\s\S]*?\*\//g,"").replace(/\s+/g," ").replace(/\s*([:;,{}])\s*/g,"$1").replace(/;+}/g,"}").trim()}r.d(t,{A:()=>n})},"./src/next-devtools/dev-overlay/utils/cx.ts"(e,t,r){"use strict";function n(...e){return e.filter(Boolean).join(" ")}r.d(t,{cx:()=>n})},"./src/next-devtools/dev-overlay/utils/get-error-by-type.ts"(e,t,r){"use strict";r.d(t,{W:()=>l,s:()=>s});var n=r("./src/next-devtools/shared/stack-frame.ts"),a=r("./src/shared/lib/error-source.ts"),o=r("./src/server/lib/parse-stack.ts"),i=r("./dist/compiled/react/index.js");let s=e=>{if(!e)return[];let t=e.frames;return i.use(t())};function l(e,t){return e.error instanceof AggregateError?{id:e.id,runtime:!0,error:e.error,type:e.type,frames:d(async()=>await (0,n.w)(e.frames,(0,a.C)(e.error),t)),cause:c(e.error,t),aggregateErrors:u(e.error,t)}:{id:e.id,runtime:!0,error:e.error,type:e.type,frames:d(async()=>await (0,n.w)(e.frames,(0,a.C)(e.error),t)),cause:c(e.error,t)}}function c(e,t,r=0){if(r>=5)return;let i=e.cause;if(!(i instanceof Error))return;let s=(0,o.G)(i.stack||"");return i instanceof AggregateError?{error:i,frames:d(async()=>await (0,n.w)(s,(0,a.C)(i),t)),cause:c(i,t,r+1),aggregateErrors:u(i,t,r+1)}:{error:i,frames:d(async()=>await (0,n.w)(s,(0,a.C)(i),t)),cause:c(i,t,r+1)}}function u(e,t,r=0){if(r>=5||0===e.errors.length)return null;let i=[];for(let s=0;s<e.errors.length;s++){let l=e.errors[s];if(l instanceof AggregateError){let e=(0,o.G)(l.stack||"");i.push({error:l,frames:d(async()=>await (0,n.w)(e,(0,a.C)(l),t)),cause:c(l,t,r+1),aggregateErrors:u(l,t,r+1)})}else if(l instanceof Error){let e=(0,o.G)(l.stack||"");i.push({error:l,frames:d(async()=>await (0,n.w)(e,(0,a.C)(l),t)),cause:c(l,t,r+1)})}if(i.length>=5)break}return i}function d(e){let t=e();return function(){return t}}},"./src/next-devtools/dev-overlay/utils/use-open-in-editor.ts"(e,t,r){"use strict";r.d(t,{Y:()=>a});var n=r("./dist/compiled/react/compiler-runtime.js");function a(e){let t,r,a=(0,n.c)(6);a[0]!==e?(t=void 0===e?{}:e,a[0]=e,a[1]=t):t=a[1];let{file:i,line1:s,column1:l}=t;return a[2]!==l||a[3]!==i||a[4]!==s?(r=()=>{if(null==i||null==s||null==l)return;let e=new URLSearchParams;e.append("file",i),e.append("line1",String(s)),e.append("column1",String(l)),self.fetch(`${process.env.__NEXT_ROUTER_BASEPATH||""}/__nextjs_launch-editor?${e.toString()}`).then(o,e=>{console.error(`Failed to open file "${i} (${s}:${l})" in your editor. Cause:`,e)})},a[2]=l,a[3]=i,a[4]=s,a[5]=r):r=a[5],r}function o(){}},"./src/next-devtools/shared/react-19-hydration-error.ts"(e,t,r){"use strict";r.d(t,{Gg:()=>a,f5:()=>l,rJ:()=>i,rz:()=>n});let n="https://react.dev/link/hydration-mismatch",a="https://nextjs.org/docs/messages/react-hydration-error",o=[/^In HTML, (.+?) cannot be a child of <(.+?)>\.(.*)\nThis will cause a hydration error\.(.*)/,/^In HTML, (.+?) cannot be a descendant of <(.+?)>\.\nThis will cause a hydration error\.(.*)/,/^In HTML, text nodes cannot be a child of <(.+?)>\.\nThis will cause a hydration error\./,/^In HTML, whitespace text nodes cannot be a child of <(.+?)>\. Make sure you don't have any extra whitespace between tags on each line of your source code\.\nThis will cause a hydration error\./];function i(e){return s(e.message)||/Hydration failed because the server rendered (text|HTML) didn't match the client\./.test(e.message)||/A tree hydrated but some attributes of the server rendered HTML didn't match the client properties./.test(e.message)}function s(e){return o.some(t=>t.test(e))}function l(e){let t=e.message;if(s(t)){let[e,r=""]=t.split("\n\n"),n=r.trim();return{message:""===n?t.trim():e.trim(),diff:n,notes:null}}let[r,a]=t.split(`${n}`),o=r.trim();if(void 0!==a&&a.length>1){let e=[];a.split("\n").forEach(t=>{""!==t.trim()&&(t.trim().startsWith("at ")||e.push(t))});let[t,...r]=o.split("\n\n");return{message:t,diff:e.join("\n"),notes:r.join("\n\n")||null}}{let[e,...t]=o.split("\n\n");return{message:e,diff:null,notes:t.join("\n\n")}}}},"./src/next-devtools/shared/stack-frame.ts"(e,t,r){"use strict";r.d(t,{w:()=>s,Q:()=>l});let n=[/^webpack-internal:\/\/\/(\([\w-]+\)\/)?/,/^(webpack:\/\/\/|webpack:\/\/(_N_E\/)?)(\([\w-]+\)\/)?/];function a(e){for(let t of n){if(t.test(e))return!0;e=e.replace(t,"")}return!1}function o(e){for(let t of n)e=e.replace(t,"");return e}function i(e,t){async function r(){if("rejected"===t.status)throw Error(t.reason);let r=t.value;return{error:!1,reason:null,external:!1,sourceStackFrame:e,originalStackFrame:r.originalStackFrame,originalCodeFrame:r.originalCodeFrame||null,ignored:r.originalStackFrame?.ignored||!1}}return"file://"===e.file||e.file?.match(/https?:\/\//)?Promise.resolve({error:!1,reason:null,external:!0,sourceStackFrame:e,originalStackFrame:null,originalCodeFrame:null,ignored:!0}):r().catch(t=>({error:!0,reason:t?.message??t?.toString()??"Unknown Error",external:!1,sourceStackFrame:e,originalStackFrame:null,originalCodeFrame:null,ignored:!1}))}async function s(e,t,r){let n,a;try{n=await fetch("/__nextjs_original-stack-frames",{method:"POST",body:JSON.stringify({frames:e,isServer:"server"===t,isEdgeServer:"edge-server"===t,isAppDirectory:r})})}catch(e){a=e+""}if(n&&n.ok&&204!==n.status){let t=await n.json();return Promise.all(e.map((e,r)=>i(e,t[r])))}return n&&(a=await n.text()),Promise.all(e.map(e=>i(e,{status:"rejected",reason:`Failed to fetch the original stack frames ${a?`: ${a}`:""}`})))}function l(e){if(!e.file)return"";let t=a(e.file),r="";if(t)r=o(e.file);else try{let t=new URL(e.file),n="";globalThis.location?.origin!==t.origin&&("null"===t.origin?n+=t.protocol:n+=t.origin),n+=t.pathname,r=o(n)}catch{r=o(e.file)}return!a(e.file)&&null!=e.line1&&r&&"<anonymous>"!==e.file&&(null!=e.column1?r+=` (${e.line1}:${e.column1})`:r+=` (${e.line1})`),r}},"./src/server/lib/parse-stack.ts"(e,t,r){"use strict";r.d(t,{G:()=>o});var n=r("./dist/compiled/stacktrace-parser/stack-trace-parser.cjs.js");let a=/\/_next(\/static\/.+)/;function o(e,t=process.env.__NEXT_DIST_DIR){return e?(e=e.split("\n").map(e=>(e.includes("(eval ")&&(e=e.replace(/eval code/g,"eval").replace(/\(eval at [^()]* \(/,"(file://").replace(/\),.*$/g,")")),e)).join("\n"),(0,n.parse)(e).map(e=>{try{let r=new URL(e.file),n=a.exec(r.pathname);if(n){let a=t?.replace(/\\/g,"/")?.replace(/\/$/,"");a&&(e.file="file://"+a.concat(n.pop())+r.search)}}catch{}return{file:e.file,line1:e.lineNumber,column1:e.column,methodName:e.methodName,arguments:e.arguments}})):[]}},"./src/shared/lib/error-source.ts"(e,t,r){"use strict";r.d(t,{C:()=>a});let n=Symbol.for("NextjsError");function a(e){return e[n]||null}},"./src/shared/lib/request-insights-summary.ts"(e,t,r){"use strict";r.d(t,{$V:()=>l,E7:()=>i,eE:()=>c,h3:()=>o,kj:()=>s,vb:()=>a});var n=r("./src/shared/lib/request-insights.ts");let a=["source:page","source:api","source:image","source:asset","source:unknown","representation:html","representation:rsc","representation:unknown","activity:proxy","activity:instant-insights","status:error","status:http-4xx","status:http-5xx","fetches:present","fetches:none","cache:hit","cache:miss","cache:skip","cache:none"];function o(e){return u(e,"http.status_code",e=>"number"==typeof e)}function i(e){return u(e,"next.rsc",e=>"boolean"==typeof e)}function s(e){let t,r;for(let a=e.length-1;a>=0&&!(t&&r);a--){let o=e[a];if("page"!==o.source)continue;let s=i(o);!0===s?t??=(0,n.v6)(o):!1===s&&(r??=(0,n.v6)(o))}let a=new Set;return t&&a.add(t),r&&a.add(r),a}function l(e){let t=new Set,r=(0,n.hg)(e);switch(r){case"page":t.add("source:page");break;case"app-route":case"pages-api":t.add("source:api");break;case"image":t.add("source:image");break;case"asset":t.add("source:asset");break;case"unknown":t.add("source:unknown")}if("page"===r){let r=i(e);t.add(!0===r?"representation:rsc":!1===r?"representation:html":"representation:unknown")}else"unknown"===r&&t.add("representation:unknown");("proxy"===(0,n.hg)(e)||"matched"===e.proxyStatus||e.spans.some(e=>e.attributes?.["next.span_type"]===n.st))&&t.add("activity:proxy"),"instant-insights"===(0,n.oc)(e)&&t.add("activity:instant-insights"),("error"===e.status||e.spans.some(e=>"error"===e.status||e.error))&&t.add("status:error");let a=o(e);if(void 0!==a&&a>=400&&a<500?t.add("status:http-4xx"):void 0!==a&&a>=500&&a<600&&t.add("status:http-5xx"),0===e.fetches.length)t.add("fetches:none"),t.add("cache:none");else for(let r of(t.add("fetches:present"),e.fetches.flatMap(e=>e.cacheStatus?[e.cacheStatus]:[])))("hit"===r||"miss"===r||"skip"===r)&&t.add(`cache:${r}`);return t}function c(e,t){let r=l(e),n=new Map;for(let e of t){let t=e.slice(0,e.indexOf(":")),r=n.get(t);r?r.push(e):n.set(t,[e])}for(let e of n.values())if(!e.some(e=>r.has(e)))return!1;return!0}function u(e,t,r){let a,o;for(let t of e.spans)t.attributes?.["next.span_type"]===n.Rq&&((!a||t.startTime>=a.startTime)&&(a=t),e.route&&t.attributes?.["next.route"]===e.route&&(!o||t.startTime>=o.startTime)&&(o=t));let i=(o??a)?.attributes?.[t];if(r(i))return i;for(let n of e.spans){let e=n.attributes?.[t];if(r(e))return e}}},"./src/shared/lib/request-insights.ts"(e,t,r){"use strict";r.d(t,{Rq:()=>n,Wm:()=>o,hg:()=>s,oc:()=>i,st:()=>a,v6:()=>l});let n="BaseServer.handleRequest",a="Middleware.execute",o=500;function i(e){return e.kind??"request"}function s(e){return"instant-insights"===i(e)?"instant-insights":e.source??"unknown"}function l(e){return`${i(e)}:${e.requestId}`}},"./dist/compiled/zod/index.cjs"(e){(()=>{"use strict";var t={247:function(e,t,r){var n=this&&this.__createBinding||(Object.create?function(e,t,r,n){void 0===n&&(n=r);var a=Object.getOwnPropertyDescriptor(t,r);(!a||("get"in a?!t.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){return t[r]}}),Object.defineProperty(e,n,a)}:function(e,t,r,n){void 0===n&&(n=r),e[n]=t[r]}),a=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),o=this&&this.__importStar||function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)"default"!==r&&Object.prototype.hasOwnProperty.call(e,r)&&n(t,e,r);return a(t,e),t},i=this&&this.__exportStar||function(e,t){for(var r in e)"default"===r||Object.prototype.hasOwnProperty.call(t,r)||n(t,e,r)};Object.defineProperty(t,"__esModule",{value:!0}),t.z=void 0;let s=o(r(390));t.z=s,i(r(390),t),t.default=s},360:(e,t,r)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.ZodError=t.quotelessJson=t.ZodIssueCode=void 0;let n=r(361);t.ZodIssueCode=n.util.arrayToEnum(["invalid_type","invalid_literal","custom","invalid_union","invalid_union_discriminator","invalid_enum_value","unrecognized_keys","invalid_arguments","invalid_return_type","invalid_date","invalid_string","too_small","too_big","invalid_intersection_types","not_multiple_of","not_finite"]),t.quotelessJson=e=>JSON.stringify(e,null,2).replace(/"([^"]+)":/g,"$1:");class a extends Error{get errors(){return this.issues}constructor(e){super(),this.issues=[],this.addIssue=e=>{this.issues=[...this.issues,e]},this.addIssues=(e=[])=>{this.issues=[...this.issues,...e]};const t=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,t):this.__proto__=t,this.name="ZodError",this.issues=e}format(e){let t=e||function(e){return e.message},r={_errors:[]},n=e=>{for(let a of e.issues)if("invalid_union"===a.code)a.unionErrors.map(n);else if("invalid_return_type"===a.code)n(a.returnTypeError);else if("invalid_arguments"===a.code)n(a.argumentsError);else if(0===a.path.length)r._errors.push(t(a));else{let e=r,n=0;for(;n<a.path.length;){let r=a.path[n];n===a.path.length-1?(e[r]=e[r]||{_errors:[]},e[r]._errors.push(t(a))):e[r]=e[r]||{_errors:[]},e=e[r],n++}}};return n(this),r}static assert(e){if(!(e instanceof a))throw Error(`Not a ZodError: ${e}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,n.util.jsonStringifyReplacer,2)}get isEmpty(){return 0===this.issues.length}flatten(e=e=>e.message){let t={},r=[];for(let n of this.issues)if(n.path.length>0){let r=n.path[0];t[r]=t[r]||[],t[r].push(e(n))}else r.push(e(n));return{formErrors:r,fieldErrors:t}}get formErrors(){return this.flatten()}}t.ZodError=a,a.create=e=>new a(e)},890:function(e,t,r){var n=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.defaultErrorMap=void 0,t.setErrorMap=function(e){o=e},t.getErrorMap=function(){return o};let a=n(r(570));t.defaultErrorMap=a.default;let o=a.default},390:function(e,t,r){var n=this&&this.__createBinding||(Object.create?function(e,t,r,n){void 0===n&&(n=r);var a=Object.getOwnPropertyDescriptor(t,r);(!a||("get"in a?!t.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){return t[r]}}),Object.defineProperty(e,n,a)}:function(e,t,r,n){void 0===n&&(n=r),e[n]=t[r]}),a=this&&this.__exportStar||function(e,t){for(var r in e)"default"===r||Object.prototype.hasOwnProperty.call(t,r)||n(t,e,r)};Object.defineProperty(t,"__esModule",{value:!0}),a(r(890),t),a(r(650),t),a(r(95),t),a(r(361),t),a(r(734),t),a(r(360),t)},849:(e,t)=>{var r,n;Object.defineProperty(t,"__esModule",{value:!0}),t.errorUtil=void 0,(n=r||(t.errorUtil=r={})).errToObj=e=>"string"==typeof e?{message:e}:e||{},n.toString=e=>"string"==typeof e?e:e?.message},650:function(e,t,r){var n=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.isAsync=t.isValid=t.isDirty=t.isAborted=t.OK=t.DIRTY=t.INVALID=t.ParseStatus=t.EMPTY_PATH=t.makeIssue=void 0,t.addIssueToContext=function(e,r){let n=(0,a.getErrorMap)(),i=(0,t.makeIssue)({issueData:r,data:e.data,path:e.path,errorMaps:[e.common.contextualErrorMap,e.schemaErrorMap,n,n===o.default?void 0:o.default].filter(e=>!!e)});e.common.issues.push(i)};let a=r(890),o=n(r(570));t.makeIssue=e=>{let{data:t,path:r,errorMaps:n,issueData:a}=e,o=[...r,...a.path||[]],i={...a,path:o};if(void 0!==a.message)return{...a,path:o,message:a.message};let s="";for(let e of n.filter(e=>!!e).slice().reverse())s=e(i,{data:t,defaultError:s}).message;return{...a,path:o,message:s}},t.EMPTY_PATH=[];class i{constructor(){this.value="valid"}dirty(){"valid"===this.value&&(this.value="dirty")}abort(){"aborted"!==this.value&&(this.value="aborted")}static mergeArray(e,r){let n=[];for(let a of r){if("aborted"===a.status)return t.INVALID;"dirty"===a.status&&e.dirty(),n.push(a.value)}return{status:e.value,value:n}}static async mergeObjectAsync(e,t){let r=[];for(let e of t){let t=await e.key,n=await e.value;r.push({key:t,value:n})}return i.mergeObjectSync(e,r)}static mergeObjectSync(e,r){let n={};for(let a of r){let{key:r,value:o}=a;if("aborted"===r.status||"aborted"===o.status)return t.INVALID;"dirty"===r.status&&e.dirty(),"dirty"===o.status&&e.dirty(),"__proto__"!==r.value&&(void 0!==o.value||a.alwaysSet)&&(n[r.value]=o.value)}return{status:e.value,value:n}}}t.ParseStatus=i,t.INVALID=Object.freeze({status:"aborted"}),t.DIRTY=e=>({status:"dirty",value:e}),t.OK=e=>({status:"valid",value:e}),t.isAborted=e=>"aborted"===e.status,t.isDirty=e=>"dirty"===e.status,t.isValid=e=>"valid"===e.status,t.isAsync=e=>"undefined"!=typeof Promise&&e instanceof Promise},95:(e,t)=>{Object.defineProperty(t,"__esModule",{value:!0})},361:(e,t)=>{var r,n,a;Object.defineProperty(t,"__esModule",{value:!0}),t.getParsedType=t.ZodParsedType=t.objectUtil=t.util=void 0,(a=r||(t.util=r={})).assertEqual=e=>{},a.assertIs=function(e){},a.assertNever=function(e){throw Error()},a.arrayToEnum=e=>{let t={};for(let r of e)t[r]=r;return t},a.getValidEnumValues=e=>{let t=a.objectKeys(e).filter(t=>"number"!=typeof e[e[t]]),r={};for(let n of t)r[n]=e[n];return a.objectValues(r)},a.objectValues=e=>a.objectKeys(e).map(function(t){return e[t]}),a.objectKeys="function"==typeof Object.keys?e=>Object.keys(e):e=>{let t=[];for(let r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.push(r);return t},a.find=(e,t)=>{for(let r of e)if(t(r))return r},a.isInteger="function"==typeof Number.isInteger?e=>Number.isInteger(e):e=>"number"==typeof e&&Number.isFinite(e)&&Math.floor(e)===e,a.joinValues=function(e,t=" | "){return e.map(e=>"string"==typeof e?`'${e}'`:e).join(t)},a.jsonStringifyReplacer=(e,t)=>"bigint"==typeof t?t.toString():t,(n||(t.objectUtil=n={})).mergeShapes=(e,t)=>({...e,...t}),t.ZodParsedType=r.arrayToEnum(["string","nan","number","integer","float","boolean","date","bigint","symbol","function","undefined","null","array","object","unknown","promise","void","never","map","set"]),t.getParsedType=e=>{switch(typeof e){case"undefined":return t.ZodParsedType.undefined;case"string":return t.ZodParsedType.string;case"number":return Number.isNaN(e)?t.ZodParsedType.nan:t.ZodParsedType.number;case"boolean":return t.ZodParsedType.boolean;case"function":return t.ZodParsedType.function;case"bigint":return t.ZodParsedType.bigint;case"symbol":return t.ZodParsedType.symbol;case"object":if(Array.isArray(e))return t.ZodParsedType.array;if(null===e)return t.ZodParsedType.null;if(e.then&&"function"==typeof e.then&&e.catch&&"function"==typeof e.catch)return t.ZodParsedType.promise;if("undefined"!=typeof Map&&e instanceof Map)return t.ZodParsedType.map;if("undefined"!=typeof Set&&e instanceof Set)return t.ZodParsedType.set;if("undefined"!=typeof Date&&e instanceof Date)return t.ZodParsedType.date;return t.ZodParsedType.object;default:return t.ZodParsedType.unknown}}},570:(e,t,r)=>{Object.defineProperty(t,"__esModule",{value:!0});let n=r(360),a=r(361);t.default=(e,t)=>{let r;switch(e.code){case n.ZodIssueCode.invalid_type:r=e.received===a.ZodParsedType.undefined?"Required":`Expected ${e.expected}, received ${e.received}`;break;case n.ZodIssueCode.invalid_literal:r=`Invalid literal value, expected ${JSON.stringify(e.expected,a.util.jsonStringifyReplacer)}`;break;case n.ZodIssueCode.unrecognized_keys:r=`Unrecognized key(s) in object: ${a.util.joinValues(e.keys,", ")}`;break;case n.ZodIssueCode.invalid_union:r="Invalid input";break;case n.ZodIssueCode.invalid_union_discriminator:r=`Invalid discriminator value. Expected ${a.util.joinValues(e.options)}`;break;case n.ZodIssueCode.invalid_enum_value:r=`Invalid enum value. Expected ${a.util.joinValues(e.options)}, received '${e.received}'`;break;case n.ZodIssueCode.invalid_arguments:r="Invalid function arguments";break;case n.ZodIssueCode.invalid_return_type:r="Invalid function return type";break;case n.ZodIssueCode.invalid_date:r="Invalid date";break;case n.ZodIssueCode.invalid_string:"object"==typeof e.validation?"includes"in e.validation?(r=`Invalid input: must include "${e.validation.includes}"`,"number"==typeof e.validation.position&&(r=`${r} at one or more positions greater than or equal to ${e.validation.position}`)):"startsWith"in e.validation?r=`Invalid input: must start with "${e.validation.startsWith}"`:"endsWith"in e.validation?r=`Invalid input: must end with "${e.validation.endsWith}"`:a.util.assertNever(e.validation):r="regex"!==e.validation?`Invalid ${e.validation}`:"Invalid";break;case n.ZodIssueCode.too_small:r="array"===e.type?`Array must contain ${e.exact?"exactly":e.inclusive?"at least":"more than"} ${e.minimum} element(s)`:"string"===e.type?`String must contain ${e.exact?"exactly":e.inclusive?"at least":"over"} ${e.minimum} character(s)`:"number"===e.type||"bigint"===e.type?`Number must be ${e.exact?"exactly equal to ":e.inclusive?"greater than or equal to ":"greater than "}${e.minimum}`:"date"===e.type?`Date must be ${e.exact?"exactly equal to ":e.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(e.minimum))}`:"Invalid input";break;case n.ZodIssueCode.too_big:r="array"===e.type?`Array must contain ${e.exact?"exactly":e.inclusive?"at most":"less than"} ${e.maximum} element(s)`:"string"===e.type?`String must contain ${e.exact?"exactly":e.inclusive?"at most":"under"} ${e.maximum} character(s)`:"number"===e.type?`Number must be ${e.exact?"exactly":e.inclusive?"less than or equal to":"less than"} ${e.maximum}`:"bigint"===e.type?`BigInt must be ${e.exact?"exactly":e.inclusive?"less than or equal to":"less than"} ${e.maximum}`:"date"===e.type?`Date must be ${e.exact?"exactly":e.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(e.maximum))}`:"Invalid input";break;case n.ZodIssueCode.custom:r="Invalid input";break;case n.ZodIssueCode.invalid_intersection_types:r="Intersection results could not be merged";break;case n.ZodIssueCode.not_multiple_of:r=`Number must be a multiple of ${e.multipleOf}`;break;case n.ZodIssueCode.not_finite:r="Number must be finite";break;default:r=t.defaultError,a.util.assertNever(e)}return{message:r}}},734:(e,t,r)=>{var n,a;let o;Object.defineProperty(t,"__esModule",{value:!0}),t.discriminatedUnion=t.date=t.boolean=t.bigint=t.array=t.any=t.coerce=t.ZodFirstPartyTypeKind=t.late=t.ZodSchema=t.Schema=t.ZodReadonly=t.ZodPipeline=t.ZodBranded=t.BRAND=t.ZodNaN=t.ZodCatch=t.ZodDefault=t.ZodNullable=t.ZodOptional=t.ZodTransformer=t.ZodEffects=t.ZodPromise=t.ZodNativeEnum=t.ZodEnum=t.ZodLiteral=t.ZodLazy=t.ZodFunction=t.ZodSet=t.ZodMap=t.ZodRecord=t.ZodTuple=t.ZodIntersection=t.ZodDiscriminatedUnion=t.ZodUnion=t.ZodObject=t.ZodArray=t.ZodVoid=t.ZodNever=t.ZodUnknown=t.ZodAny=t.ZodNull=t.ZodUndefined=t.ZodSymbol=t.ZodDate=t.ZodBoolean=t.ZodBigInt=t.ZodNumber=t.ZodString=t.ZodType=void 0,t.NEVER=t.void=t.unknown=t.union=t.undefined=t.tuple=t.transformer=t.symbol=t.string=t.strictObject=t.set=t.record=t.promise=t.preprocess=t.pipeline=t.ostring=t.optional=t.onumber=t.oboolean=t.object=t.number=t.nullable=t.null=t.never=t.nativeEnum=t.nan=t.map=t.literal=t.lazy=t.intersection=t.instanceof=t.function=t.enum=t.effect=void 0,t.datetimeRegex=P,t.custom=ex;let i=r(360),s=r(890),l=r(849),c=r(650),u=r(361);class d{constructor(e,t,r,n){this._cachedPath=[],this.parent=e,this.data=t,this._path=r,this._key=n}get path(){return this._cachedPath.length||(Array.isArray(this._key)?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}}let f=(e,t)=>{if((0,c.isValid)(t))return{success:!0,data:t.value};if(!e.common.issues.length)throw Error("Validation failed but no issues detected.");return{success:!1,get error(){if(this._error)return this._error;let t=new i.ZodError(e.common.issues);return this._error=t,this._error}}};function p(e){if(!e)return{};let{errorMap:t,invalid_type_error:r,required_error:n,description:a}=e;if(t&&(r||n))throw Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');return t?{errorMap:t,description:a}:{errorMap:(t,a)=>{let{message:o}=e;return"invalid_enum_value"===t.code?{message:o??a.defaultError}:void 0===a.data?{message:o??n??a.defaultError}:"invalid_type"!==t.code?{message:a.defaultError}:{message:o??r??a.defaultError}},description:a}}class h{get description(){return this._def.description}_getType(e){return(0,u.getParsedType)(e.data)}_getOrReturnCtx(e,t){return t||{common:e.parent.common,data:e.data,parsedType:(0,u.getParsedType)(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}_processInputParams(e){return{status:new c.ParseStatus,ctx:{common:e.parent.common,data:e.data,parsedType:(0,u.getParsedType)(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}}_parseSync(e){let t=this._parse(e);if((0,c.isAsync)(t))throw Error("Synchronous parse encountered promise.");return t}_parseAsync(e){return Promise.resolve(this._parse(e))}parse(e,t){let r=this.safeParse(e,t);if(r.success)return r.data;throw r.error}safeParse(e,t){let r={common:{issues:[],async:t?.async??!1,contextualErrorMap:t?.errorMap},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:(0,u.getParsedType)(e)},n=this._parseSync({data:e,path:r.path,parent:r});return f(r,n)}"~validate"(e){let t={common:{issues:[],async:!!this["~standard"].async},path:[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:(0,u.getParsedType)(e)};if(!this["~standard"].async)try{let r=this._parseSync({data:e,path:[],parent:t});return(0,c.isValid)(r)?{value:r.value}:{issues:t.common.issues}}catch(e){e?.message?.toLowerCase()?.includes("encountered")&&(this["~standard"].async=!0),t.common={issues:[],async:!0}}return this._parseAsync({data:e,path:[],parent:t}).then(e=>(0,c.isValid)(e)?{value:e.value}:{issues:t.common.issues})}async parseAsync(e,t){let r=await this.safeParseAsync(e,t);if(r.success)return r.data;throw r.error}async safeParseAsync(e,t){let r={common:{issues:[],contextualErrorMap:t?.errorMap,async:!0},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:(0,u.getParsedType)(e)},n=this._parse({data:e,path:r.path,parent:r});return f(r,await ((0,c.isAsync)(n)?n:Promise.resolve(n)))}refine(e,t){return this._refinement((r,n)=>{let a=e(r),o=()=>n.addIssue({code:i.ZodIssueCode.custom,..."string"==typeof t||void 0===t?{message:t}:"function"==typeof t?t(r):t});return"undefined"!=typeof Promise&&a instanceof Promise?a.then(e=>!!e||(o(),!1)):!!a||(o(),!1)})}refinement(e,t){return this._refinement((r,n)=>!!e(r)||(n.addIssue("function"==typeof t?t(r,n):t),!1))}_refinement(e){return new el({schema:this,typeName:n.ZodEffects,effect:{type:"refinement",refinement:e}})}superRefine(e){return this._refinement(e)}constructor(e){this.spa=this.safeParseAsync,this._def=e,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this),this["~standard"]={version:1,vendor:"zod",validate:e=>this["~validate"](e)}}optional(){return ec.create(this,this._def)}nullable(){return eu.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return B.create(this)}promise(){return es.create(this,this._def)}or(e){return W.create([this,e],this._def)}and(e){return Y.create(this,e,this._def)}transform(e){return new el({...p(this._def),schema:this,typeName:n.ZodEffects,effect:{type:"transform",transform:e}})}default(e){return new ed({...p(this._def),innerType:this,defaultValue:"function"==typeof e?e:()=>e,typeName:n.ZodDefault})}brand(){return new eh({typeName:n.ZodBranded,type:this,...p(this._def)})}catch(e){return new ef({...p(this._def),innerType:this,catchValue:"function"==typeof e?e:()=>e,typeName:n.ZodCatch})}describe(e){return new this.constructor({...this._def,description:e})}pipe(e){return em.create(this,e)}readonly(){return eg.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}}t.ZodType=h,t.Schema=h,t.ZodSchema=h;let m=/^c[^\s-]{8,}$/i,g=/^[0-9a-z]+$/,v=/^[0-9A-HJKMNP-TV-Z]{26}$/i,x=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,b=/^[a-z0-9_-]{21}$/i,y=/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,w=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,k=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,_=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,j=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,S=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,C=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,E=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,T=/^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,N="((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",I=RegExp(`^${N}$`);function z(e){let t="[0-5]\\d";e.precision?t=`${t}\\.\\d{${e.precision}}`:null==e.precision&&(t=`${t}(\\.\\d+)?`);let r=e.precision?"+":"?";return`([01]\\d|2[0-3]):[0-5]\\d(:${t})${r}`}function P(e){let t=`${N}T${z(e)}`,r=[];return r.push(e.local?"Z?":"Z"),e.offset&&r.push("([+-]\\d{2}:?\\d{2})"),t=`${t}(${r.join("|")})`,RegExp(`^${t}$`)}class R extends h{_parse(e){var t,r,n,a;let s;if(this._def.coerce&&(e.data=String(e.data)),this._getType(e)!==u.ZodParsedType.string){let t=this._getOrReturnCtx(e);return(0,c.addIssueToContext)(t,{code:i.ZodIssueCode.invalid_type,expected:u.ZodParsedType.string,received:t.parsedType}),c.INVALID}let l=new c.ParseStatus;for(let d of this._def.checks)if("min"===d.kind)e.data.length<d.value&&(s=this._getOrReturnCtx(e,s),(0,c.addIssueToContext)(s,{code:i.ZodIssueCode.too_small,minimum:d.value,type:"string",inclusive:!0,exact:!1,message:d.message}),l.dirty());else if("max"===d.kind)e.data.length>d.value&&(s=this._getOrReturnCtx(e,s),(0,c.addIssueToContext)(s,{code:i.ZodIssueCode.too_big,maximum:d.value,type:"string",inclusive:!0,exact:!1,message:d.message}),l.dirty());else if("length"===d.kind){let t=e.data.length>d.value,r=e.data.length<d.value;(t||r)&&(s=this._getOrReturnCtx(e,s),t?(0,c.addIssueToContext)(s,{code:i.ZodIssueCode.too_big,maximum:d.value,type:"string",inclusive:!0,exact:!0,message:d.message}):r&&(0,c.addIssueToContext)(s,{code:i.ZodIssueCode.too_small,minimum:d.value,type:"string",inclusive:!0,exact:!0,message:d.message}),l.dirty())}else if("email"===d.kind)k.test(e.data)||(s=this._getOrReturnCtx(e,s),(0,c.addIssueToContext)(s,{validation:"email",code:i.ZodIssueCode.invalid_string,message:d.message}),l.dirty());else if("emoji"===d.kind)o||(o=RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$","u")),o.test(e.data)||(s=this._getOrReturnCtx(e,s),(0,c.addIssueToContext)(s,{validation:"emoji",code:i.ZodIssueCode.invalid_string,message:d.message}),l.dirty());else if("uuid"===d.kind)x.test(e.data)||(s=this._getOrReturnCtx(e,s),(0,c.addIssueToContext)(s,{validation:"uuid",code:i.ZodIssueCode.invalid_string,message:d.message}),l.dirty());else if("nanoid"===d.kind)b.test(e.data)||(s=this._getOrReturnCtx(e,s),(0,c.addIssueToContext)(s,{validation:"nanoid",code:i.ZodIssueCode.invalid_string,message:d.message}),l.dirty());else if("cuid"===d.kind)m.test(e.data)||(s=this._getOrReturnCtx(e,s),(0,c.addIssueToContext)(s,{validation:"cuid",code:i.ZodIssueCode.invalid_string,message:d.message}),l.dirty());else if("cuid2"===d.kind)g.test(e.data)||(s=this._getOrReturnCtx(e,s),(0,c.addIssueToContext)(s,{validation:"cuid2",code:i.ZodIssueCode.invalid_string,message:d.message}),l.dirty());else if("ulid"===d.kind)v.test(e.data)||(s=this._getOrReturnCtx(e,s),(0,c.addIssueToContext)(s,{validation:"ulid",code:i.ZodIssueCode.invalid_string,message:d.message}),l.dirty());else if("url"===d.kind)try{new URL(e.data)}catch{s=this._getOrReturnCtx(e,s),(0,c.addIssueToContext)(s,{validation:"url",code:i.ZodIssueCode.invalid_string,message:d.message}),l.dirty()}else"regex"===d.kind?(d.regex.lastIndex=0,d.regex.test(e.data)||(s=this._getOrReturnCtx(e,s),(0,c.addIssueToContext)(s,{validation:"regex",code:i.ZodIssueCode.invalid_string,message:d.message}),l.dirty())):"trim"===d.kind?e.data=e.data.trim():"includes"===d.kind?e.data.includes(d.value,d.position)||(s=this._getOrReturnCtx(e,s),(0,c.addIssueToContext)(s,{code:i.ZodIssueCode.invalid_string,validation:{includes:d.value,position:d.position},message:d.message}),l.dirty()):"toLowerCase"===d.kind?e.data=e.data.toLowerCase():"toUpperCase"===d.kind?e.data=e.data.toUpperCase():"startsWith"===d.kind?e.data.startsWith(d.value)||(s=this._getOrReturnCtx(e,s),(0,c.addIssueToContext)(s,{code:i.ZodIssueCode.invalid_string,validation:{startsWith:d.value},message:d.message}),l.dirty()):"endsWith"===d.kind?e.data.endsWith(d.value)||(s=this._getOrReturnCtx(e,s),(0,c.addIssueToContext)(s,{code:i.ZodIssueCode.invalid_string,validation:{endsWith:d.value},message:d.message}),l.dirty()):"datetime"===d.kind?P(d).test(e.data)||(s=this._getOrReturnCtx(e,s),(0,c.addIssueToContext)(s,{code:i.ZodIssueCode.invalid_string,validation:"datetime",message:d.message}),l.dirty()):"date"===d.kind?I.test(e.data)||(s=this._getOrReturnCtx(e,s),(0,c.addIssueToContext)(s,{code:i.ZodIssueCode.invalid_string,validation:"date",message:d.message}),l.dirty()):"time"===d.kind?RegExp(`^${z(d)}$`).test(e.data)||(s=this._getOrReturnCtx(e,s),(0,c.addIssueToContext)(s,{code:i.ZodIssueCode.invalid_string,validation:"time",message:d.message}),l.dirty()):"duration"===d.kind?w.test(e.data)||(s=this._getOrReturnCtx(e,s),(0,c.addIssueToContext)(s,{validation:"duration",code:i.ZodIssueCode.invalid_string,message:d.message}),l.dirty()):"ip"===d.kind?(t=e.data,!(("v4"===(r=d.version)||!r)&&_.test(t)||("v6"===r||!r)&&S.test(t))&&1&&(s=this._getOrReturnCtx(e,s),(0,c.addIssueToContext)(s,{validation:"ip",code:i.ZodIssueCode.invalid_string,message:d.message}),l.dirty())):"jwt"===d.kind?!function(e,t){if(!y.test(e))return!1;try{let[r]=e.split(".");if(!r)return!1;let n=r.replace(/-/g,"+").replace(/_/g,"/").padEnd(r.length+(4-r.length%4)%4,"="),a=JSON.parse(atob(n));if("object"!=typeof a||null===a||"typ"in a&&a?.typ!=="JWT"||!a.alg||t&&a.alg!==t)return!1;return!0}catch{return!1}}(e.data,d.alg)&&(s=this._getOrReturnCtx(e,s),(0,c.addIssueToContext)(s,{validation:"jwt",code:i.ZodIssueCode.invalid_string,message:d.message}),l.dirty()):"cidr"===d.kind?(n=e.data,!(("v4"===(a=d.version)||!a)&&j.test(n)||("v6"===a||!a)&&C.test(n))&&1&&(s=this._getOrReturnCtx(e,s),(0,c.addIssueToContext)(s,{validation:"cidr",code:i.ZodIssueCode.invalid_string,message:d.message}),l.dirty())):"base64"===d.kind?E.test(e.data)||(s=this._getOrReturnCtx(e,s),(0,c.addIssueToContext)(s,{validation:"base64",code:i.ZodIssueCode.invalid_string,message:d.message}),l.dirty()):"base64url"===d.kind?T.test(e.data)||(s=this._getOrReturnCtx(e,s),(0,c.addIssueToContext)(s,{validation:"base64url",code:i.ZodIssueCode.invalid_string,message:d.message}),l.dirty()):u.util.assertNever(d);return{status:l.value,value:e.data}}_regex(e,t,r){return this.refinement(t=>e.test(t),{validation:t,code:i.ZodIssueCode.invalid_string,...l.errorUtil.errToObj(r)})}_addCheck(e){return new R({...this._def,checks:[...this._def.checks,e]})}email(e){return this._addCheck({kind:"email",...l.errorUtil.errToObj(e)})}url(e){return this._addCheck({kind:"url",...l.errorUtil.errToObj(e)})}emoji(e){return this._addCheck({kind:"emoji",...l.errorUtil.errToObj(e)})}uuid(e){return this._addCheck({kind:"uuid",...l.errorUtil.errToObj(e)})}nanoid(e){return this._addCheck({kind:"nanoid",...l.errorUtil.errToObj(e)})}cuid(e){return this._addCheck({kind:"cuid",...l.errorUtil.errToObj(e)})}cuid2(e){return this._addCheck({kind:"cuid2",...l.errorUtil.errToObj(e)})}ulid(e){return this._addCheck({kind:"ulid",...l.errorUtil.errToObj(e)})}base64(e){return this._addCheck({kind:"base64",...l.errorUtil.errToObj(e)})}base64url(e){return this._addCheck({kind:"base64url",...l.errorUtil.errToObj(e)})}jwt(e){return this._addCheck({kind:"jwt",...l.errorUtil.errToObj(e)})}ip(e){return this._addCheck({kind:"ip",...l.errorUtil.errToObj(e)})}cidr(e){return this._addCheck({kind:"cidr",...l.errorUtil.errToObj(e)})}datetime(e){return"string"==typeof e?this._addCheck({kind:"datetime",precision:null,offset:!1,local:!1,message:e}):this._addCheck({kind:"datetime",precision:void 0===e?.precision?null:e?.precision,offset:e?.offset??!1,local:e?.local??!1,...l.errorUtil.errToObj(e?.message)})}date(e){return this._addCheck({kind:"date",message:e})}time(e){return"string"==typeof e?this._addCheck({kind:"time",precision:null,message:e}):this._addCheck({kind:"time",precision:void 0===e?.precision?null:e?.precision,...l.errorUtil.errToObj(e?.message)})}duration(e){return this._addCheck({kind:"duration",...l.errorUtil.errToObj(e)})}regex(e,t){return this._addCheck({kind:"regex",regex:e,...l.errorUtil.errToObj(t)})}includes(e,t){return this._addCheck({kind:"includes",value:e,position:t?.position,...l.errorUtil.errToObj(t?.message)})}startsWith(e,t){return this._addCheck({kind:"startsWith",value:e,...l.errorUtil.errToObj(t)})}endsWith(e,t){return this._addCheck({kind:"endsWith",value:e,...l.errorUtil.errToObj(t)})}min(e,t){return this._addCheck({kind:"min",value:e,...l.errorUtil.errToObj(t)})}max(e,t){return this._addCheck({kind:"max",value:e,...l.errorUtil.errToObj(t)})}length(e,t){return this._addCheck({kind:"length",value:e,...l.errorUtil.errToObj(t)})}nonempty(e){return this.min(1,l.errorUtil.errToObj(e))}trim(){return new R({...this._def,checks:[...this._def.checks,{kind:"trim"}]})}toLowerCase(){return new R({...this._def,checks:[...this._def.checks,{kind:"toLowerCase"}]})}toUpperCase(){return new R({...this._def,checks:[...this._def.checks,{kind:"toUpperCase"}]})}get isDatetime(){return!!this._def.checks.find(e=>"datetime"===e.kind)}get isDate(){return!!this._def.checks.find(e=>"date"===e.kind)}get isTime(){return!!this._def.checks.find(e=>"time"===e.kind)}get isDuration(){return!!this._def.checks.find(e=>"duration"===e.kind)}get isEmail(){return!!this._def.checks.find(e=>"email"===e.kind)}get isURL(){return!!this._def.checks.find(e=>"url"===e.kind)}get isEmoji(){return!!this._def.checks.find(e=>"emoji"===e.kind)}get isUUID(){return!!this._def.checks.find(e=>"uuid"===e.kind)}get isNANOID(){return!!this._def.checks.find(e=>"nanoid"===e.kind)}get isCUID(){return!!this._def.checks.find(e=>"cuid"===e.kind)}get isCUID2(){return!!this._def.checks.find(e=>"cuid2"===e.kind)}get isULID(){return!!this._def.checks.find(e=>"ulid"===e.kind)}get isIP(){return!!this._def.checks.find(e=>"ip"===e.kind)}get isCIDR(){return!!this._def.checks.find(e=>"cidr"===e.kind)}get isBase64(){return!!this._def.checks.find(e=>"base64"===e.kind)}get isBase64url(){return!!this._def.checks.find(e=>"base64url"===e.kind)}get minLength(){let e=null;for(let t of this._def.checks)"min"===t.kind&&(null===e||t.value>e)&&(e=t.value);return e}get maxLength(){let e=null;for(let t of this._def.checks)"max"===t.kind&&(null===e||t.value<e)&&(e=t.value);return e}}t.ZodString=R,R.create=e=>new R({checks:[],typeName:n.ZodString,coerce:e?.coerce??!1,...p(e)});class L extends h{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(e){let t;if(this._def.coerce&&(e.data=Number(e.data)),this._getType(e)!==u.ZodParsedType.number){let t=this._getOrReturnCtx(e);return(0,c.addIssueToContext)(t,{code:i.ZodIssueCode.invalid_type,expected:u.ZodParsedType.number,received:t.parsedType}),c.INVALID}let r=new c.ParseStatus;for(let n of this._def.checks)"int"===n.kind?u.util.isInteger(e.data)||(t=this._getOrReturnCtx(e,t),(0,c.addIssueToContext)(t,{code:i.ZodIssueCode.invalid_type,expected:"integer",received:"float",message:n.message}),r.dirty()):"min"===n.kind?(n.inclusive?e.data<n.value:e.data<=n.value)&&(t=this._getOrReturnCtx(e,t),(0,c.addIssueToContext)(t,{code:i.ZodIssueCode.too_small,minimum:n.value,type:"number",inclusive:n.inclusive,exact:!1,message:n.message}),r.dirty()):"max"===n.kind?(n.inclusive?e.data>n.value:e.data>=n.value)&&(t=this._getOrReturnCtx(e,t),(0,c.addIssueToContext)(t,{code:i.ZodIssueCode.too_big,maximum:n.value,type:"number",inclusive:n.inclusive,exact:!1,message:n.message}),r.dirty()):"multipleOf"===n.kind?0!==function(e,t){let r=(e.toString().split(".")[1]||"").length,n=(t.toString().split(".")[1]||"").length,a=r>n?r:n;return Number.parseInt(e.toFixed(a).replace(".",""))%Number.parseInt(t.toFixed(a).replace(".",""))/10**a}(e.data,n.value)&&(t=this._getOrReturnCtx(e,t),(0,c.addIssueToContext)(t,{code:i.ZodIssueCode.not_multiple_of,multipleOf:n.value,message:n.message}),r.dirty()):"finite"===n.kind?Number.isFinite(e.data)||(t=this._getOrReturnCtx(e,t),(0,c.addIssueToContext)(t,{code:i.ZodIssueCode.not_finite,message:n.message}),r.dirty()):u.util.assertNever(n);return{status:r.value,value:e.data}}gte(e,t){return this.setLimit("min",e,!0,l.errorUtil.toString(t))}gt(e,t){return this.setLimit("min",e,!1,l.errorUtil.toString(t))}lte(e,t){return this.setLimit("max",e,!0,l.errorUtil.toString(t))}lt(e,t){return this.setLimit("max",e,!1,l.errorUtil.toString(t))}setLimit(e,t,r,n){return new L({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:r,message:l.errorUtil.toString(n)}]})}_addCheck(e){return new L({...this._def,checks:[...this._def.checks,e]})}int(e){return this._addCheck({kind:"int",message:l.errorUtil.toString(e)})}positive(e){return this._addCheck({kind:"min",value:0,inclusive:!1,message:l.errorUtil.toString(e)})}negative(e){return this._addCheck({kind:"max",value:0,inclusive:!1,message:l.errorUtil.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:0,inclusive:!0,message:l.errorUtil.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:0,inclusive:!0,message:l.errorUtil.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:l.errorUtil.toString(t)})}finite(e){return this._addCheck({kind:"finite",message:l.errorUtil.toString(e)})}safe(e){return this._addCheck({kind:"min",inclusive:!0,value:Number.MIN_SAFE_INTEGER,message:l.errorUtil.toString(e)})._addCheck({kind:"max",inclusive:!0,value:Number.MAX_SAFE_INTEGER,message:l.errorUtil.toString(e)})}get minValue(){let e=null;for(let t of this._def.checks)"min"===t.kind&&(null===e||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(let t of this._def.checks)"max"===t.kind&&(null===e||t.value<e)&&(e=t.value);return e}get isInt(){return!!this._def.checks.find(e=>"int"===e.kind||"multipleOf"===e.kind&&u.util.isInteger(e.value))}get isFinite(){let e=null,t=null;for(let r of this._def.checks)if("finite"===r.kind||"int"===r.kind||"multipleOf"===r.kind)return!0;else"min"===r.kind?(null===t||r.value>t)&&(t=r.value):"max"===r.kind&&(null===e||r.value<e)&&(e=r.value);return Number.isFinite(t)&&Number.isFinite(e)}}t.ZodNumber=L,L.create=e=>new L({checks:[],typeName:n.ZodNumber,coerce:e?.coerce||!1,...p(e)});class O extends h{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(e){let t;if(this._def.coerce)try{e.data=BigInt(e.data)}catch{return this._getInvalidInput(e)}if(this._getType(e)!==u.ZodParsedType.bigint)return this._getInvalidInput(e);let r=new c.ParseStatus;for(let n of this._def.checks)"min"===n.kind?(n.inclusive?e.data<n.value:e.data<=n.value)&&(t=this._getOrReturnCtx(e,t),(0,c.addIssueToContext)(t,{code:i.ZodIssueCode.too_small,type:"bigint",minimum:n.value,inclusive:n.inclusive,message:n.message}),r.dirty()):"max"===n.kind?(n.inclusive?e.data>n.value:e.data>=n.value)&&(t=this._getOrReturnCtx(e,t),(0,c.addIssueToContext)(t,{code:i.ZodIssueCode.too_big,type:"bigint",maximum:n.value,inclusive:n.inclusive,message:n.message}),r.dirty()):"multipleOf"===n.kind?e.data%n.value!==BigInt(0)&&(t=this._getOrReturnCtx(e,t),(0,c.addIssueToContext)(t,{code:i.ZodIssueCode.not_multiple_of,multipleOf:n.value,message:n.message}),r.dirty()):u.util.assertNever(n);return{status:r.value,value:e.data}}_getInvalidInput(e){let t=this._getOrReturnCtx(e);return(0,c.addIssueToContext)(t,{code:i.ZodIssueCode.invalid_type,expected:u.ZodParsedType.bigint,received:t.parsedType}),c.INVALID}gte(e,t){return this.setLimit("min",e,!0,l.errorUtil.toString(t))}gt(e,t){return this.setLimit("min",e,!1,l.errorUtil.toString(t))}lte(e,t){return this.setLimit("max",e,!0,l.errorUtil.toString(t))}lt(e,t){return this.setLimit("max",e,!1,l.errorUtil.toString(t))}setLimit(e,t,r,n){return new O({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:r,message:l.errorUtil.toString(n)}]})}_addCheck(e){return new O({...this._def,checks:[...this._def.checks,e]})}positive(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!1,message:l.errorUtil.toString(e)})}negative(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!1,message:l.errorUtil.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!0,message:l.errorUtil.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!0,message:l.errorUtil.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:l.errorUtil.toString(t)})}get minValue(){let e=null;for(let t of this._def.checks)"min"===t.kind&&(null===e||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(let t of this._def.checks)"max"===t.kind&&(null===e||t.value<e)&&(e=t.value);return e}}t.ZodBigInt=O,O.create=e=>new O({checks:[],typeName:n.ZodBigInt,coerce:e?.coerce??!1,...p(e)});class M extends h{_parse(e){if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==u.ZodParsedType.boolean){let t=this._getOrReturnCtx(e);return(0,c.addIssueToContext)(t,{code:i.ZodIssueCode.invalid_type,expected:u.ZodParsedType.boolean,received:t.parsedType}),c.INVALID}return(0,c.OK)(e.data)}}t.ZodBoolean=M,M.create=e=>new M({typeName:n.ZodBoolean,coerce:e?.coerce||!1,...p(e)});class A extends h{_parse(e){let t;if(this._def.coerce&&(e.data=new Date(e.data)),this._getType(e)!==u.ZodParsedType.date){let t=this._getOrReturnCtx(e);return(0,c.addIssueToContext)(t,{code:i.ZodIssueCode.invalid_type,expected:u.ZodParsedType.date,received:t.parsedType}),c.INVALID}if(Number.isNaN(e.data.getTime())){let t=this._getOrReturnCtx(e);return(0,c.addIssueToContext)(t,{code:i.ZodIssueCode.invalid_date}),c.INVALID}let r=new c.ParseStatus;for(let n of this._def.checks)"min"===n.kind?e.data.getTime()<n.value&&(t=this._getOrReturnCtx(e,t),(0,c.addIssueToContext)(t,{code:i.ZodIssueCode.too_small,message:n.message,inclusive:!0,exact:!1,minimum:n.value,type:"date"}),r.dirty()):"max"===n.kind?e.data.getTime()>n.value&&(t=this._getOrReturnCtx(e,t),(0,c.addIssueToContext)(t,{code:i.ZodIssueCode.too_big,message:n.message,inclusive:!0,exact:!1,maximum:n.value,type:"date"}),r.dirty()):u.util.assertNever(n);return{status:r.value,value:new Date(e.data.getTime())}}_addCheck(e){return new A({...this._def,checks:[...this._def.checks,e]})}min(e,t){return this._addCheck({kind:"min",value:e.getTime(),message:l.errorUtil.toString(t)})}max(e,t){return this._addCheck({kind:"max",value:e.getTime(),message:l.errorUtil.toString(t)})}get minDate(){let e=null;for(let t of this._def.checks)"min"===t.kind&&(null===e||t.value>e)&&(e=t.value);return null!=e?new Date(e):null}get maxDate(){let e=null;for(let t of this._def.checks)"max"===t.kind&&(null===e||t.value<e)&&(e=t.value);return null!=e?new Date(e):null}}t.ZodDate=A,A.create=e=>new A({checks:[],coerce:e?.coerce||!1,typeName:n.ZodDate,...p(e)});class D extends h{_parse(e){if(this._getType(e)!==u.ZodParsedType.symbol){let t=this._getOrReturnCtx(e);return(0,c.addIssueToContext)(t,{code:i.ZodIssueCode.invalid_type,expected:u.ZodParsedType.symbol,received:t.parsedType}),c.INVALID}return(0,c.OK)(e.data)}}t.ZodSymbol=D,D.create=e=>new D({typeName:n.ZodSymbol,...p(e)});class q extends h{_parse(e){if(this._getType(e)!==u.ZodParsedType.undefined){let t=this._getOrReturnCtx(e);return(0,c.addIssueToContext)(t,{code:i.ZodIssueCode.invalid_type,expected:u.ZodParsedType.undefined,received:t.parsedType}),c.INVALID}return(0,c.OK)(e.data)}}t.ZodUndefined=q,q.create=e=>new q({typeName:n.ZodUndefined,...p(e)});class $ extends h{_parse(e){if(this._getType(e)!==u.ZodParsedType.null){let t=this._getOrReturnCtx(e);return(0,c.addIssueToContext)(t,{code:i.ZodIssueCode.invalid_type,expected:u.ZodParsedType.null,received:t.parsedType}),c.INVALID}return(0,c.OK)(e.data)}}t.ZodNull=$,$.create=e=>new $({typeName:n.ZodNull,...p(e)});class F extends h{constructor(){super(...arguments),this._any=!0}_parse(e){return(0,c.OK)(e.data)}}t.ZodAny=F,F.create=e=>new F({typeName:n.ZodAny,...p(e)});class U extends h{constructor(){super(...arguments),this._unknown=!0}_parse(e){return(0,c.OK)(e.data)}}t.ZodUnknown=U,U.create=e=>new U({typeName:n.ZodUnknown,...p(e)});class Z extends h{_parse(e){let t=this._getOrReturnCtx(e);return(0,c.addIssueToContext)(t,{code:i.ZodIssueCode.invalid_type,expected:u.ZodParsedType.never,received:t.parsedType}),c.INVALID}}t.ZodNever=Z,Z.create=e=>new Z({typeName:n.ZodNever,...p(e)});class V extends h{_parse(e){if(this._getType(e)!==u.ZodParsedType.undefined){let t=this._getOrReturnCtx(e);return(0,c.addIssueToContext)(t,{code:i.ZodIssueCode.invalid_type,expected:u.ZodParsedType.void,received:t.parsedType}),c.INVALID}return(0,c.OK)(e.data)}}t.ZodVoid=V,V.create=e=>new V({typeName:n.ZodVoid,...p(e)});class B extends h{_parse(e){let{ctx:t,status:r}=this._processInputParams(e),n=this._def;if(t.parsedType!==u.ZodParsedType.array)return(0,c.addIssueToContext)(t,{code:i.ZodIssueCode.invalid_type,expected:u.ZodParsedType.array,received:t.parsedType}),c.INVALID;if(null!==n.exactLength){let e=t.data.length>n.exactLength.value,a=t.data.length<n.exactLength.value;(e||a)&&((0,c.addIssueToContext)(t,{code:e?i.ZodIssueCode.too_big:i.ZodIssueCode.too_small,minimum:a?n.exactLength.value:void 0,maximum:e?n.exactLength.value:void 0,type:"array",inclusive:!0,exact:!0,message:n.exactLength.message}),r.dirty())}if(null!==n.minLength&&t.data.length<n.minLength.value&&((0,c.addIssueToContext)(t,{code:i.ZodIssueCode.too_small,minimum:n.minLength.value,type:"array",inclusive:!0,exact:!1,message:n.minLength.message}),r.dirty()),null!==n.maxLength&&t.data.length>n.maxLength.value&&((0,c.addIssueToContext)(t,{code:i.ZodIssueCode.too_big,maximum:n.maxLength.value,type:"array",inclusive:!0,exact:!1,message:n.maxLength.message}),r.dirty()),t.common.async)return Promise.all([...t.data].map((e,r)=>n.type._parseAsync(new d(t,e,t.path,r)))).then(e=>c.ParseStatus.mergeArray(r,e));let a=[...t.data].map((e,r)=>n.type._parseSync(new d(t,e,t.path,r)));return c.ParseStatus.mergeArray(r,a)}get element(){return this._def.type}min(e,t){return new B({...this._def,minLength:{value:e,message:l.errorUtil.toString(t)}})}max(e,t){return new B({...this._def,maxLength:{value:e,message:l.errorUtil.toString(t)}})}length(e,t){return new B({...this._def,exactLength:{value:e,message:l.errorUtil.toString(t)}})}nonempty(e){return this.min(1,e)}}t.ZodArray=B,B.create=(e,t)=>new B({type:e,minLength:null,maxLength:null,exactLength:null,typeName:n.ZodArray,...p(t)});class H extends h{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(null!==this._cached)return this._cached;let e=this._def.shape(),t=u.util.objectKeys(e);return this._cached={shape:e,keys:t},this._cached}_parse(e){if(this._getType(e)!==u.ZodParsedType.object){let t=this._getOrReturnCtx(e);return(0,c.addIssueToContext)(t,{code:i.ZodIssueCode.invalid_type,expected:u.ZodParsedType.object,received:t.parsedType}),c.INVALID}let{status:t,ctx:r}=this._processInputParams(e),{shape:n,keys:a}=this._getCached(),o=[];if(!(this._def.catchall instanceof Z&&"strip"===this._def.unknownKeys))for(let e in r.data)a.includes(e)||o.push(e);let s=[];for(let e of a){let t=n[e],a=r.data[e];s.push({key:{status:"valid",value:e},value:t._parse(new d(r,a,r.path,e)),alwaysSet:e in r.data})}if(this._def.catchall instanceof Z){let e=this._def.unknownKeys;if("passthrough"===e)for(let e of o)s.push({key:{status:"valid",value:e},value:{status:"valid",value:r.data[e]}});else if("strict"===e)o.length>0&&((0,c.addIssueToContext)(r,{code:i.ZodIssueCode.unrecognized_keys,keys:o}),t.dirty());else if("strip"===e);else throw Error("Internal ZodObject error: invalid unknownKeys value.")}else{let e=this._def.catchall;for(let t of o){let n=r.data[t];s.push({key:{status:"valid",value:t},value:e._parse(new d(r,n,r.path,t)),alwaysSet:t in r.data})}}return r.common.async?Promise.resolve().then(async()=>{let e=[];for(let t of s){let r=await t.key,n=await t.value;e.push({key:r,value:n,alwaysSet:t.alwaysSet})}return e}).then(e=>c.ParseStatus.mergeObjectSync(t,e)):c.ParseStatus.mergeObjectSync(t,s)}get shape(){return this._def.shape()}strict(e){return l.errorUtil.errToObj,new H({...this._def,unknownKeys:"strict",...void 0!==e?{errorMap:(t,r)=>{let n=this._def.errorMap?.(t,r).message??r.defaultError;return"unrecognized_keys"===t.code?{message:l.errorUtil.errToObj(e).message??n}:{message:n}}}:{}})}strip(){return new H({...this._def,unknownKeys:"strip"})}passthrough(){return new H({...this._def,unknownKeys:"passthrough"})}extend(e){return new H({...this._def,shape:()=>({...this._def.shape(),...e})})}merge(e){return new H({unknownKeys:e._def.unknownKeys,catchall:e._def.catchall,shape:()=>({...this._def.shape(),...e._def.shape()}),typeName:n.ZodObject})}setKey(e,t){return this.augment({[e]:t})}catchall(e){return new H({...this._def,catchall:e})}pick(e){let t={};for(let r of u.util.objectKeys(e))e[r]&&this.shape[r]&&(t[r]=this.shape[r]);return new H({...this._def,shape:()=>t})}omit(e){let t={};for(let r of u.util.objectKeys(this.shape))e[r]||(t[r]=this.shape[r]);return new H({...this._def,shape:()=>t})}deepPartial(){return function e(t){if(t instanceof H){let r={};for(let n in t.shape){let a=t.shape[n];r[n]=ec.create(e(a))}return new H({...t._def,shape:()=>r})}if(t instanceof B)return new B({...t._def,type:e(t.element)});if(t instanceof ec)return ec.create(e(t.unwrap()));if(t instanceof eu)return eu.create(e(t.unwrap()));if(t instanceof X)return X.create(t.items.map(t=>e(t)));else return t}(this)}partial(e){let t={};for(let r of u.util.objectKeys(this.shape)){let n=this.shape[r];e&&!e[r]?t[r]=n:t[r]=n.optional()}return new H({...this._def,shape:()=>t})}required(e){let t={};for(let r of u.util.objectKeys(this.shape))if(e&&!e[r])t[r]=this.shape[r];else{let e=this.shape[r];for(;e instanceof ec;)e=e._def.innerType;t[r]=e}return new H({...this._def,shape:()=>t})}keyof(){return ea(u.util.objectKeys(this.shape))}}t.ZodObject=H,H.create=(e,t)=>new H({shape:()=>e,unknownKeys:"strip",catchall:Z.create(),typeName:n.ZodObject,...p(t)}),H.strictCreate=(e,t)=>new H({shape:()=>e,unknownKeys:"strict",catchall:Z.create(),typeName:n.ZodObject,...p(t)}),H.lazycreate=(e,t)=>new H({shape:e,unknownKeys:"strip",catchall:Z.create(),typeName:n.ZodObject,...p(t)});class W extends h{_parse(e){let{ctx:t}=this._processInputParams(e),r=this._def.options;if(t.common.async)return Promise.all(r.map(async e=>{let r={...t,common:{...t.common,issues:[]},parent:null};return{result:await e._parseAsync({data:t.data,path:t.path,parent:r}),ctx:r}})).then(function(e){for(let t of e)if("valid"===t.result.status)return t.result;for(let r of e)if("dirty"===r.result.status)return t.common.issues.push(...r.ctx.common.issues),r.result;let r=e.map(e=>new i.ZodError(e.ctx.common.issues));return(0,c.addIssueToContext)(t,{code:i.ZodIssueCode.invalid_union,unionErrors:r}),c.INVALID});{let e,n=[];for(let a of r){let r={...t,common:{...t.common,issues:[]},parent:null},o=a._parseSync({data:t.data,path:t.path,parent:r});if("valid"===o.status)return o;"dirty"!==o.status||e||(e={result:o,ctx:r}),r.common.issues.length&&n.push(r.common.issues)}if(e)return t.common.issues.push(...e.ctx.common.issues),e.result;let a=n.map(e=>new i.ZodError(e));return(0,c.addIssueToContext)(t,{code:i.ZodIssueCode.invalid_union,unionErrors:a}),c.INVALID}}get options(){return this._def.options}}t.ZodUnion=W,W.create=(e,t)=>new W({options:e,typeName:n.ZodUnion,...p(t)});let K=e=>{if(e instanceof er)return K(e.schema);if(e instanceof el)return K(e.innerType());if(e instanceof en)return[e.value];if(e instanceof eo)return e.options;if(e instanceof ei)return u.util.objectValues(e.enum);else if(e instanceof ed)return K(e._def.innerType);else if(e instanceof q)return[void 0];else if(e instanceof $)return[null];else if(e instanceof ec)return[void 0,...K(e.unwrap())];else if(e instanceof eu)return[null,...K(e.unwrap())];else if(e instanceof eh)return K(e.unwrap());else if(e instanceof eg)return K(e.unwrap());else if(e instanceof ef)return K(e._def.innerType);else return[]};class G extends h{_parse(e){let{ctx:t}=this._processInputParams(e);if(t.parsedType!==u.ZodParsedType.object)return(0,c.addIssueToContext)(t,{code:i.ZodIssueCode.invalid_type,expected:u.ZodParsedType.object,received:t.parsedType}),c.INVALID;let r=this.discriminator,n=t.data[r],a=this.optionsMap.get(n);return a?t.common.async?a._parseAsync({data:t.data,path:t.path,parent:t}):a._parseSync({data:t.data,path:t.path,parent:t}):((0,c.addIssueToContext)(t,{code:i.ZodIssueCode.invalid_union_discriminator,options:Array.from(this.optionsMap.keys()),path:[r]}),c.INVALID)}get discriminator(){return this._def.discriminator}get options(){return this._def.options}get optionsMap(){return this._def.optionsMap}static create(e,t,r){let a=new Map;for(let r of t){let t=K(r.shape[e]);if(!t.length)throw Error(`A discriminator value for key \`${e}\` could not be extracted from all schema options`);for(let n of t){if(a.has(n))throw Error(`Discriminator property ${String(e)} has duplicate value ${String(n)}`);a.set(n,r)}}return new G({typeName:n.ZodDiscriminatedUnion,discriminator:e,options:t,optionsMap:a,...p(r)})}}t.ZodDiscriminatedUnion=G;class Y extends h{_parse(e){let{status:t,ctx:r}=this._processInputParams(e),n=(e,n)=>{if((0,c.isAborted)(e)||(0,c.isAborted)(n))return c.INVALID;let a=function e(t,r){let n=(0,u.getParsedType)(t),a=(0,u.getParsedType)(r);if(t===r)return{valid:!0,data:t};if(n===u.ZodParsedType.object&&a===u.ZodParsedType.object){let n=u.util.objectKeys(r),a=u.util.objectKeys(t).filter(e=>-1!==n.indexOf(e)),o={...t,...r};for(let n of a){let a=e(t[n],r[n]);if(!a.valid)return{valid:!1};o[n]=a.data}return{valid:!0,data:o}}if(n===u.ZodParsedType.array&&a===u.ZodParsedType.array){if(t.length!==r.length)return{valid:!1};let n=[];for(let a=0;a<t.length;a++){let o=e(t[a],r[a]);if(!o.valid)return{valid:!1};n.push(o.data)}return{valid:!0,data:n}}if(n===u.ZodParsedType.date&&a===u.ZodParsedType.date&&+t==+r)return{valid:!0,data:t};return{valid:!1}}(e.value,n.value);return a.valid?(((0,c.isDirty)(e)||(0,c.isDirty)(n))&&t.dirty(),{status:t.value,value:a.data}):((0,c.addIssueToContext)(r,{code:i.ZodIssueCode.invalid_intersection_types}),c.INVALID)};return r.common.async?Promise.all([this._def.left._parseAsync({data:r.data,path:r.path,parent:r}),this._def.right._parseAsync({data:r.data,path:r.path,parent:r})]).then(([e,t])=>n(e,t)):n(this._def.left._parseSync({data:r.data,path:r.path,parent:r}),this._def.right._parseSync({data:r.data,path:r.path,parent:r}))}}t.ZodIntersection=Y,Y.create=(e,t,r)=>new Y({left:e,right:t,typeName:n.ZodIntersection,...p(r)});class X extends h{_parse(e){let{status:t,ctx:r}=this._processInputParams(e);if(r.parsedType!==u.ZodParsedType.array)return(0,c.addIssueToContext)(r,{code:i.ZodIssueCode.invalid_type,expected:u.ZodParsedType.array,received:r.parsedType}),c.INVALID;if(r.data.length<this._def.items.length)return(0,c.addIssueToContext)(r,{code:i.ZodIssueCode.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),c.INVALID;!this._def.rest&&r.data.length>this._def.items.length&&((0,c.addIssueToContext)(r,{code:i.ZodIssueCode.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),t.dirty());let n=[...r.data].map((e,t)=>{let n=this._def.items[t]||this._def.rest;return n?n._parse(new d(r,e,r.path,t)):null}).filter(e=>!!e);return r.common.async?Promise.all(n).then(e=>c.ParseStatus.mergeArray(t,e)):c.ParseStatus.mergeArray(t,n)}get items(){return this._def.items}rest(e){return new X({...this._def,rest:e})}}t.ZodTuple=X,X.create=(e,t)=>{if(!Array.isArray(e))throw Error("You must pass an array of schemas to z.tuple([ ... ])");return new X({items:e,typeName:n.ZodTuple,rest:null,...p(t)})};class Q extends h{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){let{status:t,ctx:r}=this._processInputParams(e);if(r.parsedType!==u.ZodParsedType.object)return(0,c.addIssueToContext)(r,{code:i.ZodIssueCode.invalid_type,expected:u.ZodParsedType.object,received:r.parsedType}),c.INVALID;let n=[],a=this._def.keyType,o=this._def.valueType;for(let e in r.data)n.push({key:a._parse(new d(r,e,r.path,e)),value:o._parse(new d(r,r.data[e],r.path,e)),alwaysSet:e in r.data});return r.common.async?c.ParseStatus.mergeObjectAsync(t,n):c.ParseStatus.mergeObjectSync(t,n)}get element(){return this._def.valueType}static create(e,t,r){return new Q(t instanceof h?{keyType:e,valueType:t,typeName:n.ZodRecord,...p(r)}:{keyType:R.create(),valueType:e,typeName:n.ZodRecord,...p(t)})}}t.ZodRecord=Q;class J extends h{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){let{status:t,ctx:r}=this._processInputParams(e);if(r.parsedType!==u.ZodParsedType.map)return(0,c.addIssueToContext)(r,{code:i.ZodIssueCode.invalid_type,expected:u.ZodParsedType.map,received:r.parsedType}),c.INVALID;let n=this._def.keyType,a=this._def.valueType,o=[...r.data.entries()].map(([e,t],o)=>({key:n._parse(new d(r,e,r.path,[o,"key"])),value:a._parse(new d(r,t,r.path,[o,"value"]))}));if(r.common.async){let e=new Map;return Promise.resolve().then(async()=>{for(let r of o){let n=await r.key,a=await r.value;if("aborted"===n.status||"aborted"===a.status)return c.INVALID;("dirty"===n.status||"dirty"===a.status)&&t.dirty(),e.set(n.value,a.value)}return{status:t.value,value:e}})}{let e=new Map;for(let r of o){let n=r.key,a=r.value;if("aborted"===n.status||"aborted"===a.status)return c.INVALID;("dirty"===n.status||"dirty"===a.status)&&t.dirty(),e.set(n.value,a.value)}return{status:t.value,value:e}}}}t.ZodMap=J,J.create=(e,t,r)=>new J({valueType:t,keyType:e,typeName:n.ZodMap,...p(r)});class ee extends h{_parse(e){let{status:t,ctx:r}=this._processInputParams(e);if(r.parsedType!==u.ZodParsedType.set)return(0,c.addIssueToContext)(r,{code:i.ZodIssueCode.invalid_type,expected:u.ZodParsedType.set,received:r.parsedType}),c.INVALID;let n=this._def;null!==n.minSize&&r.data.size<n.minSize.value&&((0,c.addIssueToContext)(r,{code:i.ZodIssueCode.too_small,minimum:n.minSize.value,type:"set",inclusive:!0,exact:!1,message:n.minSize.message}),t.dirty()),null!==n.maxSize&&r.data.size>n.maxSize.value&&((0,c.addIssueToContext)(r,{code:i.ZodIssueCode.too_big,maximum:n.maxSize.value,type:"set",inclusive:!0,exact:!1,message:n.maxSize.message}),t.dirty());let a=this._def.valueType;function o(e){let r=new Set;for(let n of e){if("aborted"===n.status)return c.INVALID;"dirty"===n.status&&t.dirty(),r.add(n.value)}return{status:t.value,value:r}}let s=[...r.data.values()].map((e,t)=>a._parse(new d(r,e,r.path,t)));return r.common.async?Promise.all(s).then(e=>o(e)):o(s)}min(e,t){return new ee({...this._def,minSize:{value:e,message:l.errorUtil.toString(t)}})}max(e,t){return new ee({...this._def,maxSize:{value:e,message:l.errorUtil.toString(t)}})}size(e,t){return this.min(e,t).max(e,t)}nonempty(e){return this.min(1,e)}}t.ZodSet=ee,ee.create=(e,t)=>new ee({valueType:e,minSize:null,maxSize:null,typeName:n.ZodSet,...p(t)});class et extends h{constructor(){super(...arguments),this.validate=this.implement}_parse(e){let{ctx:t}=this._processInputParams(e);if(t.parsedType!==u.ZodParsedType.function)return(0,c.addIssueToContext)(t,{code:i.ZodIssueCode.invalid_type,expected:u.ZodParsedType.function,received:t.parsedType}),c.INVALID;function r(e,r){return(0,c.makeIssue)({data:e,path:t.path,errorMaps:[t.common.contextualErrorMap,t.schemaErrorMap,(0,s.getErrorMap)(),s.defaultErrorMap].filter(e=>!!e),issueData:{code:i.ZodIssueCode.invalid_arguments,argumentsError:r}})}function n(e,r){return(0,c.makeIssue)({data:e,path:t.path,errorMaps:[t.common.contextualErrorMap,t.schemaErrorMap,(0,s.getErrorMap)(),s.defaultErrorMap].filter(e=>!!e),issueData:{code:i.ZodIssueCode.invalid_return_type,returnTypeError:r}})}let a={errorMap:t.common.contextualErrorMap},o=t.data;if(this._def.returns instanceof es){let e=this;return(0,c.OK)(async function(...t){let s=new i.ZodError([]),l=await e._def.args.parseAsync(t,a).catch(e=>{throw s.addIssue(r(t,e)),s}),c=await Reflect.apply(o,this,l);return await e._def.returns._def.type.parseAsync(c,a).catch(e=>{throw s.addIssue(n(c,e)),s})})}{let e=this;return(0,c.OK)(function(...t){let s=e._def.args.safeParse(t,a);if(!s.success)throw new i.ZodError([r(t,s.error)]);let l=Reflect.apply(o,this,s.data),c=e._def.returns.safeParse(l,a);if(!c.success)throw new i.ZodError([n(l,c.error)]);return c.data})}}parameters(){return this._def.args}returnType(){return this._def.returns}args(...e){return new et({...this._def,args:X.create(e).rest(U.create())})}returns(e){return new et({...this._def,returns:e})}implement(e){return this.parse(e)}strictImplement(e){return this.parse(e)}static create(e,t,r){return new et({args:e||X.create([]).rest(U.create()),returns:t||U.create(),typeName:n.ZodFunction,...p(r)})}}t.ZodFunction=et;class er extends h{get schema(){return this._def.getter()}_parse(e){let{ctx:t}=this._processInputParams(e);return this._def.getter()._parse({data:t.data,path:t.path,parent:t})}}t.ZodLazy=er,er.create=(e,t)=>new er({getter:e,typeName:n.ZodLazy,...p(t)});class en extends h{_parse(e){if(e.data!==this._def.value){let t=this._getOrReturnCtx(e);return(0,c.addIssueToContext)(t,{received:t.data,code:i.ZodIssueCode.invalid_literal,expected:this._def.value}),c.INVALID}return{status:"valid",value:e.data}}get value(){return this._def.value}}function ea(e,t){return new eo({values:e,typeName:n.ZodEnum,...p(t)})}t.ZodLiteral=en,en.create=(e,t)=>new en({value:e,typeName:n.ZodLiteral,...p(t)});class eo extends h{_parse(e){if("string"!=typeof e.data){let t=this._getOrReturnCtx(e),r=this._def.values;return(0,c.addIssueToContext)(t,{expected:u.util.joinValues(r),received:t.parsedType,code:i.ZodIssueCode.invalid_type}),c.INVALID}if(this._cache||(this._cache=new Set(this._def.values)),!this._cache.has(e.data)){let t=this._getOrReturnCtx(e),r=this._def.values;return(0,c.addIssueToContext)(t,{received:t.data,code:i.ZodIssueCode.invalid_enum_value,options:r}),c.INVALID}return(0,c.OK)(e.data)}get options(){return this._def.values}get enum(){let e={};for(let t of this._def.values)e[t]=t;return e}get Values(){let e={};for(let t of this._def.values)e[t]=t;return e}get Enum(){let e={};for(let t of this._def.values)e[t]=t;return e}extract(e,t=this._def){return eo.create(e,{...this._def,...t})}exclude(e,t=this._def){return eo.create(this.options.filter(t=>!e.includes(t)),{...this._def,...t})}}t.ZodEnum=eo,eo.create=ea;class ei extends h{_parse(e){let t=u.util.getValidEnumValues(this._def.values),r=this._getOrReturnCtx(e);if(r.parsedType!==u.ZodParsedType.string&&r.parsedType!==u.ZodParsedType.number){let e=u.util.objectValues(t);return(0,c.addIssueToContext)(r,{expected:u.util.joinValues(e),received:r.parsedType,code:i.ZodIssueCode.invalid_type}),c.INVALID}if(this._cache||(this._cache=new Set(u.util.getValidEnumValues(this._def.values))),!this._cache.has(e.data)){let e=u.util.objectValues(t);return(0,c.addIssueToContext)(r,{received:r.data,code:i.ZodIssueCode.invalid_enum_value,options:e}),c.INVALID}return(0,c.OK)(e.data)}get enum(){return this._def.values}}t.ZodNativeEnum=ei,ei.create=(e,t)=>new ei({values:e,typeName:n.ZodNativeEnum,...p(t)});class es extends h{unwrap(){return this._def.type}_parse(e){let{ctx:t}=this._processInputParams(e);if(t.parsedType!==u.ZodParsedType.promise&&!1===t.common.async)return(0,c.addIssueToContext)(t,{code:i.ZodIssueCode.invalid_type,expected:u.ZodParsedType.promise,received:t.parsedType}),c.INVALID;let r=t.parsedType===u.ZodParsedType.promise?t.data:Promise.resolve(t.data);return(0,c.OK)(r.then(e=>this._def.type.parseAsync(e,{path:t.path,errorMap:t.common.contextualErrorMap})))}}t.ZodPromise=es,es.create=(e,t)=>new es({type:e,typeName:n.ZodPromise,...p(t)});class el extends h{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===n.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(e){let{status:t,ctx:r}=this._processInputParams(e),n=this._def.effect||null,a={addIssue:e=>{(0,c.addIssueToContext)(r,e),e.fatal?t.abort():t.dirty()},get path(){return r.path}};if(a.addIssue=a.addIssue.bind(a),"preprocess"===n.type){let e=n.transform(r.data,a);if(r.common.async)return Promise.resolve(e).then(async e=>{if("aborted"===t.value)return c.INVALID;let n=await this._def.schema._parseAsync({data:e,path:r.path,parent:r});return"aborted"===n.status?c.INVALID:"dirty"===n.status||"dirty"===t.value?(0,c.DIRTY)(n.value):n});{if("aborted"===t.value)return c.INVALID;let n=this._def.schema._parseSync({data:e,path:r.path,parent:r});return"aborted"===n.status?c.INVALID:"dirty"===n.status||"dirty"===t.value?(0,c.DIRTY)(n.value):n}}if("refinement"===n.type){let e=e=>{let t=n.refinement(e,a);if(r.common.async)return Promise.resolve(t);if(t instanceof Promise)throw Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");return e};if(!1!==r.common.async)return this._def.schema._parseAsync({data:r.data,path:r.path,parent:r}).then(r=>"aborted"===r.status?c.INVALID:("dirty"===r.status&&t.dirty(),e(r.value).then(()=>({status:t.value,value:r.value}))));{let n=this._def.schema._parseSync({data:r.data,path:r.path,parent:r});return"aborted"===n.status?c.INVALID:("dirty"===n.status&&t.dirty(),e(n.value),{status:t.value,value:n.value})}}if("transform"===n.type)if(!1!==r.common.async)return this._def.schema._parseAsync({data:r.data,path:r.path,parent:r}).then(e=>(0,c.isValid)(e)?Promise.resolve(n.transform(e.value,a)).then(e=>({status:t.value,value:e})):c.INVALID);else{let e=this._def.schema._parseSync({data:r.data,path:r.path,parent:r});if(!(0,c.isValid)(e))return c.INVALID;let o=n.transform(e.value,a);if(o instanceof Promise)throw Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");return{status:t.value,value:o}}u.util.assertNever(n)}}t.ZodEffects=el,t.ZodTransformer=el,el.create=(e,t,r)=>new el({schema:e,typeName:n.ZodEffects,effect:t,...p(r)}),el.createWithPreprocess=(e,t,r)=>new el({schema:t,effect:{type:"preprocess",transform:e},typeName:n.ZodEffects,...p(r)});class ec extends h{_parse(e){return this._getType(e)===u.ZodParsedType.undefined?(0,c.OK)(void 0):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}t.ZodOptional=ec,ec.create=(e,t)=>new ec({innerType:e,typeName:n.ZodOptional,...p(t)});class eu extends h{_parse(e){return this._getType(e)===u.ZodParsedType.null?(0,c.OK)(null):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}t.ZodNullable=eu,eu.create=(e,t)=>new eu({innerType:e,typeName:n.ZodNullable,...p(t)});class ed extends h{_parse(e){let{ctx:t}=this._processInputParams(e),r=t.data;return t.parsedType===u.ZodParsedType.undefined&&(r=this._def.defaultValue()),this._def.innerType._parse({data:r,path:t.path,parent:t})}removeDefault(){return this._def.innerType}}t.ZodDefault=ed,ed.create=(e,t)=>new ed({innerType:e,typeName:n.ZodDefault,defaultValue:"function"==typeof t.default?t.default:()=>t.default,...p(t)});class ef extends h{_parse(e){let{ctx:t}=this._processInputParams(e),r={...t,common:{...t.common,issues:[]}},n=this._def.innerType._parse({data:r.data,path:r.path,parent:{...r}});return(0,c.isAsync)(n)?n.then(e=>({status:"valid",value:"valid"===e.status?e.value:this._def.catchValue({get error(){return new i.ZodError(r.common.issues)},input:r.data})})):{status:"valid",value:"valid"===n.status?n.value:this._def.catchValue({get error(){return new i.ZodError(r.common.issues)},input:r.data})}}removeCatch(){return this._def.innerType}}t.ZodCatch=ef,ef.create=(e,t)=>new ef({innerType:e,typeName:n.ZodCatch,catchValue:"function"==typeof t.catch?t.catch:()=>t.catch,...p(t)});class ep extends h{_parse(e){if(this._getType(e)!==u.ZodParsedType.nan){let t=this._getOrReturnCtx(e);return(0,c.addIssueToContext)(t,{code:i.ZodIssueCode.invalid_type,expected:u.ZodParsedType.nan,received:t.parsedType}),c.INVALID}return{status:"valid",value:e.data}}}t.ZodNaN=ep,ep.create=e=>new ep({typeName:n.ZodNaN,...p(e)}),t.BRAND=Symbol("zod_brand");class eh extends h{_parse(e){let{ctx:t}=this._processInputParams(e),r=t.data;return this._def.type._parse({data:r,path:t.path,parent:t})}unwrap(){return this._def.type}}t.ZodBranded=eh;class em extends h{_parse(e){let{status:t,ctx:r}=this._processInputParams(e);if(r.common.async)return(async()=>{let e=await this._def.in._parseAsync({data:r.data,path:r.path,parent:r});return"aborted"===e.status?c.INVALID:"dirty"===e.status?(t.dirty(),(0,c.DIRTY)(e.value)):this._def.out._parseAsync({data:e.value,path:r.path,parent:r})})();{let e=this._def.in._parseSync({data:r.data,path:r.path,parent:r});return"aborted"===e.status?c.INVALID:"dirty"===e.status?(t.dirty(),{status:"dirty",value:e.value}):this._def.out._parseSync({data:e.value,path:r.path,parent:r})}}static create(e,t){return new em({in:e,out:t,typeName:n.ZodPipeline})}}t.ZodPipeline=em;class eg extends h{_parse(e){let t=this._def.innerType._parse(e),r=e=>((0,c.isValid)(e)&&(e.value=Object.freeze(e.value)),e);return(0,c.isAsync)(t)?t.then(e=>r(e)):r(t)}unwrap(){return this._def.innerType}}function ev(e,t){let r="function"==typeof e?e(t):"string"==typeof e?{message:e}:e;return"string"==typeof r?{message:r}:r}function ex(e,t={},r){return e?F.create().superRefine((n,a)=>{let o=e(n);if(o instanceof Promise)return o.then(e=>{if(!e){let e=ev(t,n),o=e.fatal??r??!0;a.addIssue({code:"custom",...e,fatal:o})}});if(!o){let e=ev(t,n),o=e.fatal??r??!0;a.addIssue({code:"custom",...e,fatal:o})}}):F.create()}t.ZodReadonly=eg,eg.create=(e,t)=>new eg({innerType:e,typeName:n.ZodReadonly,...p(t)}),t.late={object:H.lazycreate},(a=n||(t.ZodFirstPartyTypeKind=n={})).ZodString="ZodString",a.ZodNumber="ZodNumber",a.ZodNaN="ZodNaN",a.ZodBigInt="ZodBigInt",a.ZodBoolean="ZodBoolean",a.ZodDate="ZodDate",a.ZodSymbol="ZodSymbol",a.ZodUndefined="ZodUndefined",a.ZodNull="ZodNull",a.ZodAny="ZodAny",a.ZodUnknown="ZodUnknown",a.ZodNever="ZodNever",a.ZodVoid="ZodVoid",a.ZodArray="ZodArray",a.ZodObject="ZodObject",a.ZodUnion="ZodUnion",a.ZodDiscriminatedUnion="ZodDiscriminatedUnion",a.ZodIntersection="ZodIntersection",a.ZodTuple="ZodTuple",a.ZodRecord="ZodRecord",a.ZodMap="ZodMap",a.ZodSet="ZodSet",a.ZodFunction="ZodFunction",a.ZodLazy="ZodLazy",a.ZodLiteral="ZodLiteral",a.ZodEnum="ZodEnum",a.ZodEffects="ZodEffects",a.ZodNativeEnum="ZodNativeEnum",a.ZodOptional="ZodOptional",a.ZodNullable="ZodNullable",a.ZodDefault="ZodDefault",a.ZodCatch="ZodCatch",a.ZodPromise="ZodPromise",a.ZodBranded="ZodBranded",a.ZodPipeline="ZodPipeline",a.ZodReadonly="ZodReadonly",t.instanceof=(e,t={message:`Input not instance of ${e.name}`})=>ex(t=>t instanceof e,t);let eb=R.create;t.string=eb;let ey=L.create;t.number=ey,t.nan=ep.create,t.bigint=O.create;let ew=M.create;t.boolean=ew,t.date=A.create,t.symbol=D.create,t.undefined=q.create,t.null=$.create,t.any=F.create,t.unknown=U.create,t.never=Z.create,t.void=V.create,t.array=B.create,t.object=H.create,t.strictObject=H.strictCreate,t.union=W.create,t.discriminatedUnion=G.create,t.intersection=Y.create,t.tuple=X.create,t.record=Q.create,t.map=J.create,t.set=ee.create,t.function=et.create,t.lazy=er.create,t.literal=en.create,t.enum=eo.create,t.nativeEnum=ei.create,t.promise=es.create;let ek=el.create;t.effect=ek,t.transformer=ek,t.optional=ec.create,t.nullable=eu.create,t.preprocess=el.createWithPreprocess,t.pipeline=em.create,t.ostring=()=>eb().optional(),t.onumber=()=>ey().optional(),t.oboolean=()=>ew().optional(),t.coerce={string:e=>R.create({...e,coerce:!0}),number:e=>L.create({...e,coerce:!0}),boolean:e=>M.create({...e,coerce:!0}),bigint:e=>O.create({...e,coerce:!0}),date:e=>A.create({...e,coerce:!0})},t.NEVER=c.INVALID}},r={};function n(e){var a=r[e];if(void 0!==a)return a.exports;var o=r[e]={exports:{}},i=!0;try{t[e].call(o.exports,o,o.exports,n),i=!1}finally{i&&delete r[e]}return o.exports}n.ab="//",e.exports=n(247)})()}},__webpack_module_cache__={};function __webpack_require__(e){var t=__webpack_module_cache__[e];if(void 0!==t)return t.exports;var r=__webpack_module_cache__[e]={id:e,exports:{}};return __webpack_modules__[e](r,r.exports,__webpack_require__),r.exports}__webpack_require__.n=e=>{var t=e&&e.__esModule?()=>e.default:()=>e;return __webpack_require__.d(t,{a:t}),t},(()=>{var e,t=Object.getPrototypeOf?e=>Object.getPrototypeOf(e):e=>e.__proto__;__webpack_require__.t=function(r,n){if(1&n&&(r=this(r)),8&n||"object"==typeof r&&r&&(4&n&&r.__esModule||16&n&&"function"==typeof r.then))return r;var a=Object.create(null);__webpack_require__.r(a);var o={};e=e||[null,t({}),t([]),t(t)];for(var i=2&n&&r;("object"==typeof i||"function"==typeof i)&&!~e.indexOf(i);i=t(i))Object.getOwnPropertyNames(i).forEach(e=>{o[e]=()=>r[e]});return o.default=()=>r,__webpack_require__.d(a,o),a}})(),__webpack_require__.d=(e,t)=>{for(var r in t)__webpack_require__.o(t,r)&&!__webpack_require__.o(e,r)&&Object.defineProperty(e,r,{enumerable:!0,get:t[r]})},__webpack_require__.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),__webpack_require__.r=e=>{"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},__webpack_require__.nc=void 0;var __webpack_exports__={};for(var __rspack_i in(()=>{"use strict";__webpack_require__.r(__webpack_exports__),__webpack_require__.d(__webpack_exports__,{DevOverlayContext:()=>e.pj,dispatcher:()=>e.oh,getSegmentTrieData:()=>e.ac,getSerializedOverlayState:()=>e.qs,getSerializedRuntimeErrorState:()=>e.iw,renderAppDevOverlay:()=>e.Z8,renderPagesDevOverlay:()=>e.yl,subscribeToRuntimeErrorState:()=>e.hu,useDevOverlayContext:()=>e.OS});var e=__webpack_require__("./src/next-devtools/dev-overlay.browser.tsx")})(),exports.DevOverlayContext=__webpack_exports__.DevOverlayContext,exports.dispatcher=__webpack_exports__.dispatcher,exports.getSegmentTrieData=__webpack_exports__.getSegmentTrieData,exports.getSerializedOverlayState=__webpack_exports__.getSerializedOverlayState,exports.getSerializedRuntimeErrorState=__webpack_exports__.getSerializedRuntimeErrorState,exports.renderAppDevOverlay=__webpack_exports__.renderAppDevOverlay,exports.renderPagesDevOverlay=__webpack_exports__.renderPagesDevOverlay,exports.subscribeToRuntimeErrorState=__webpack_exports__.subscribeToRuntimeErrorState,exports.useDevOverlayContext=__webpack_exports__.useDevOverlayContext,__webpack_exports__)-1===["DevOverlayContext","dispatcher","getSegmentTrieData","getSerializedOverlayState","getSerializedRuntimeErrorState","renderAppDevOverlay","renderPagesDevOverlay","subscribeToRuntimeErrorState","useDevOverlayContext"].indexOf(__rspack_i)&&(exports[__rspack_i]=__webpack_exports__[__rspack_i]);Object.defineProperty(exports,"__esModule",{value:!0});
//# sourceMappingURL=index.js.map
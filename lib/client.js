window.__ModuleLoader__.load({
	id: "dsh-ocgo-usage",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let react_dom = require("react-dom");
		let react_jsx_runtime = require("react/jsx-runtime");
		//#region src/provider.ts
		/**
		* Provider matching for dsh-ocgo-usage: decide when the chip should show.
		* Pure and shared so the client logic is unit-testable without a browser.
		* @module dsh-ocgo-usage/provider
		*/
		/** Stable name retained for consumers that import the primary Go route. */
		const OCGO_PROVIDER = "opencode-go";
		/**
		* True when a provider/model belongs to any OpenCode route. Matching is
		* intentionally case-insensitive and unbounded after `opencode`, so newly
		* added OpenCode routes automatically show this subscription's usage chip.
		*/
		function isOpenCodeGo(provider) {
			return provider?.toLowerCase().includes("opencode") === true;
		}
		//#endregion
		//#region src/client/composerCard.ts
		/**
		* Locate the composer input card the dock chip is pinned to. DSH stamps the
		* card with the `data-composer-card` attribute; hosts that predate the marker
		* fall back to the card's geometry signature. The card is a SIBLING of the
		* chip's dock container, never one of its ancestors, so detection walks up the
		* ancestor chain and scans each level's children.
		* @module dsh-ocgo-usage/client/composerCard
		*/
		/** Marker DSH stamps on the composer input card element. */
		const CARD_ATTR = "data-composer-card";
		/** Ancestor levels searched for the card before giving up. */
		const MAX_CARD_LEVELS = 6;
		/** Smallest border radius (px) the geometry fallback accepts as a card. */
		const MIN_CARD_RADIUS_PX = 16;
		/**
		* Geometry fallback for hosts without the `data-composer-card` marker: a
		* positioned box with a bounded width and a panel-sized radius.
		*
		* The radius is compared as a LOWER BOUND, never for equality: DSH themes the
		* card through `--dsw-radius-panel` (28px on 0.2.x, 22px on older builds), so
		* an exact `=== '22px'` test silently stops matching the moment the theme
		* token changes — which is what made the chip undraggable, because a chip
		* without a card has no position to drag from.
		* @param geometry - computed style fields of a candidate element.
		* @returns true when the element looks like the composer input card.
		*/
		function looksLikeComposerCard(geometry) {
			if (geometry.position !== "relative" && geometry.position !== "absolute") return false;
			if (geometry.maxWidth === "" || geometry.maxWidth === "none") return false;
			const radius = Number.parseFloat(geometry.borderRadius);
			return Number.isFinite(radius) && radius >= MIN_CARD_RADIUS_PX;
		}
		/**
		* Find the composer input card for a chip wrapper: the nearest ancestor level
		* that holds a `[data-composer-card]` child, else the nearest level that holds
		* a geometry match. Returns null when the host exposes neither, so callers can
		* degrade instead of mispositioning the chip.
		* @param wrap - the chip's wrapper element (inside the composer dock).
		* @returns the card element, or null when it cannot be identified.
		*/
		function findCard(wrap) {
			let level = wrap.parentElement;
			let branch = wrap;
			for (let i = 0; level !== null && level !== document.body && i < MAX_CARD_LEVELS; i++) {
				const children = Array.from(level.children).filter((child) => child !== branch);
				const marked = children.find((child) => child.hasAttribute(CARD_ATTR));
				if (marked !== void 0) return marked;
				for (const child of children) if (looksLikeComposerCard(window.getComputedStyle(child))) return child;
				branch = level;
				level = level.parentElement;
			}
			return null;
		}
		//#endregion
		//#region \0dsh-css:C:\Users\leyang809\.dsh\assets\repos\dsh-ocgo-usage\src\client\ocgo.module.css.mjs
		const css = ".IGTYwG_wrap{--dsh-composer-accessory-bg:transparent;--dsh-composer-accessory-border:none;--dsh-composer-accessory-shadow:none;--dsh-composer-accessory-blur:0px;--dsh-composer-accessory-radius:0;--dsh-composer-accessory-color:inherit;--dsh-composer-accessory-gap:0px;z-index:50;user-select:none;display:inline-flex;position:absolute;bottom:calc(100% - 1px);left:-9px}.IGTYwG_segOk{color:var(--dsh-color-success,#3fb950)}.IGTYwG_chip{height:22px;color:var(--dsh-color-text,inherit);cursor:grab;white-space:nowrap;user-select:none;background:0 0;border:0;border-radius:999px;align-items:center;gap:6px;padding:0 8px;font-size:12px;line-height:1;display:inline-flex}.IGTYwG_chip:hover,.IGTYwG_chipOpen{background:0 0}.IGTYwG_lockBtn{cursor:pointer;color:var(--dsh-color-accent,#50a0ffe6);white-space:nowrap;background:0 0;border:0;align-items:center;margin-left:4px;padding:0 2px;font-size:11px;line-height:1;display:inline-flex}.IGTYwG_iconBtns{align-items:center;gap:2px;display:inline-flex}.IGTYwG_iconBtns .IGTYwG_lockBtn{margin-left:0}.IGTYwG_chipCol{border-radius:10px;flex-direction:column;align-items:flex-start;gap:3px;height:auto;padding:5px 8px}.IGTYwG_colHead{align-items:center;gap:8px;display:flex}.IGTYwG_colFoot{justify-content:space-between;align-items:center;gap:8px;width:100%;display:flex}.IGTYwG_colFoot .IGTYwG_iconBtns{margin-left:auto}.IGTYwG_seg{align-items:baseline;gap:3px;display:inline-flex}.IGTYwG_segSep{opacity:.45}.IGTYwG_segWarn{color:var(--dsh-color-warning,#d29922)}.IGTYwG_segErr{color:var(--dsh-color-danger,#e5534b)}.IGTYwG_details{z-index:40;min-width:220px;color:var(--dsh-color-text,inherit);box-shadow:none;background:0 0;border:0;border-radius:8px;flex-direction:column;gap:6px;padding:8px 10px;font-size:12px;display:flex;position:absolute;bottom:calc(100% + 6px);left:50%;transform:translate(-50%)}.IGTYwG_window{justify-content:space-between;align-items:center;gap:12px;display:flex}.IGTYwG_windowLabel{color:var(--dsh-color-text-secondary,inherit);opacity:.9;align-items:center;gap:6px;display:inline-flex}.IGTYwG_windowValue{font-variant-numeric:tabular-nums;align-items:baseline;gap:6px;display:inline-flex}.IGTYwG_windowReset{opacity:.65;font-variant-numeric:tabular-nums;font-size:11px}.IGTYwG_foot{border-top:0;justify-content:space-between;align-items:center;gap:8px;padding-top:6px;font-size:11px;display:flex}.IGTYwG_footRight{align-items:center;gap:8px;margin-left:auto;display:inline-flex}.IGTYwG_setBtn{color:var(--dsh-color-accent,#50a0ffe6);cursor:pointer;text-transform:lowercase;background:0 0;border:0;padding:0;font-size:11px}.IGTYwG_setBtn:hover{text-decoration:underline}.IGTYwG_fetchedAt{opacity:.6}.IGTYwG_refreshBtn{color:var(--dsh-color-accent,#50a0ffe6);cursor:pointer;background:0 0;border:0;padding:0;font-size:11px}.IGTYwG_refreshBtn:hover{text-decoration:underline}.IGTYwG_setPanel{flex-direction:column;gap:8px;min-width:260px;display:flex}.IGTYwG_field{flex-direction:column;gap:3px;display:flex}.IGTYwG_fieldLabel{color:var(--dsh-color-text-secondary,inherit);opacity:.75;font-variant-numeric:tabular-nums;font-size:11px}.IGTYwG_fieldInput{box-sizing:border-box;border:1px solid var(--dsh-color-border,#80808059);background:var(--dsh-color-surface,transparent);width:100%;color:var(--dsh-color-text,inherit);font-variant-numeric:tabular-nums;border-radius:6px;outline:none;height:26px;padding:0 8px;font-size:12px}.IGTYwG_fieldInput:focus{border-color:var(--dsh-color-accent,#50a0ffb3)}.IGTYwG_setHint{opacity:.55;font-size:11px}.IGTYwG_errorText{color:var(--dsh-color-danger,#e5534b);white-space:normal;max-width:240px;font-size:11px}";
		const tagId = "dsh-ocgo-usage/ocgo.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-ocgo-usage";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		var ocgo_module_css_default = {
			"chip": "IGTYwG_chip",
			"chipCol": "IGTYwG_chipCol",
			"chipOpen": "IGTYwG_chipOpen",
			"colFoot": "IGTYwG_colFoot",
			"colHead": "IGTYwG_colHead",
			"details": "IGTYwG_details",
			"errorText": "IGTYwG_errorText",
			"fetchedAt": "IGTYwG_fetchedAt",
			"field": "IGTYwG_field",
			"fieldInput": "IGTYwG_fieldInput",
			"fieldLabel": "IGTYwG_fieldLabel",
			"foot": "IGTYwG_foot",
			"footRight": "IGTYwG_footRight",
			"iconBtns": "IGTYwG_iconBtns",
			"lockBtn": "IGTYwG_lockBtn",
			"refreshBtn": "IGTYwG_refreshBtn",
			"seg": "IGTYwG_seg",
			"segErr": "IGTYwG_segErr",
			"segOk": "IGTYwG_segOk",
			"segSep": "IGTYwG_segSep",
			"segWarn": "IGTYwG_segWarn",
			"setBtn": "IGTYwG_setBtn",
			"setHint": "IGTYwG_setHint",
			"setPanel": "IGTYwG_setPanel",
			"window": "IGTYwG_window",
			"windowLabel": "IGTYwG_windowLabel",
			"windowReset": "IGTYwG_windowReset",
			"windowValue": "IGTYwG_windowValue",
			"wrap": "IGTYwG_wrap"
		};
		//#endregion
		//#region src/client/OcgoDockEntry.tsx
		/**
		* The composer dock entry: the OpenCode Go usage readout, mounted in the
		* composer dock band (`conversation.composer.dock`) beside the conversation
		* stats line. The chip polls the host `/api/ocgo-usage` endpoint for the
		* three usage windows (rolling 5h / weekly / monthly); clicking reveals
		* per-window reset countdowns, a Set editor (masked workspace/cookie) and a
		* manual refresh. In the error state, clicking the chip opens the Set editor
		* directly so a stale credential can be replaced in place.
		* @module dsh-ocgo-usage/client/OcgoDockEntry
		*/
		/** Poll interval for the host snapshot and the live model provider. */
		const POLL_MS = 1e4;
		/** The masked-prefix shown before the last-4 tail of a secret. */
		const MASK = "••••";
		/**
		* First-run resting anchor, in card-relative pixels: the chip's left edge on
		* the card's left edge, its bottom `gap` px above the card's top. The visible
		* chip is portalled to <body>, so its pre-measurement DOM box carries no usable
		* card-relative position (`bottom: 100%` of the viewport sits off-screen); the
		* stylesheet resting offset cannot be measured any more and is stated here.
		*/
		const DEFAULT_ANCHOR = {
			x: 0,
			gap: 2
		};
		/** Same-origin JSON fetch helper. */
		async function ocgoFetch(path, init) {
			const response = await fetch(path, init);
			if (!response.ok) throw new Error(`ocgo-usage ${path} failed: ${response.status}`);
			return await response.json();
		}
		/** The host usage API as the browser sees it (same-origin JSON endpoints). */
		const ocgoApi = {
			view: () => ocgoFetch("/api/ocgo-usage"),
			refresh: () => ocgoFetch("/api/ocgo-usage/refresh"),
			config: () => ocgoFetch("/api/ocgo-usage/config"),
			writeConfig: (partial) => ocgoFetch("/api/ocgo-usage/config", {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify(partial)
			})
		};
		/** Short window label: 5h / wk / mo (iconized). */
		const WINDOW_LABELS = {
			rolling: "🕔",
			weekly: "7️⃣",
			monthly: "🈷️"
		};
		/** Full window label key for the detail panel. */
		const WINDOW_TITLE_KEYS = {
			rolling: "ocgo.rolling",
			weekly: "ocgo.weekly",
			monthly: "ocgo.monthly"
		};
		/**
		* Format a duration (seconds) compactly: 45s / 23m / 5h 23m / 4d 6h.
		*/
		function formatDuration(totalSec) {
			if (totalSec < 60) return `${Math.max(0, Math.floor(totalSec))}s`;
			if (totalSec < 3600) return `${Math.floor(totalSec / 60)}m`;
			if (totalSec < 86400) {
				const h = Math.floor(totalSec / 3600);
				const m = Math.floor(totalSec % 3600 / 60);
				return m > 0 ? `${h}h ${m}m` : `${h}h`;
			}
			const d = Math.floor(totalSec / 86400);
			const h = Math.floor(totalSec % 86400 / 3600);
			return h > 0 ? `${d}d ${h}h` : `${d}d`;
		}
		/** Format an epoch-ms time as HH:MM. */
		function formatClock(epochMs) {
			const d = new Date(epochMs);
			return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
		}
		/** The severity class of one window (muted → warn → err). */
		function severityClass(window) {
			if (window.status === "rate-limited" || window.percent >= 90) return ocgo_module_css_default.segErr;
			if (window.percent >= 80) return ocgo_module_css_default.segWarn;
		}
		/**
		* Render one window segment: inline `· 🕔 23% (3h 25m)`, or a bare
		* `🕔 23% (3h 25m)` line in the stacked layout (no separator).
		* @param props - the window plus the inline separator (omit for stacked).
		*/
		function WindowSegment(props) {
			const { window, sep } = props;
			const cls = severityClass(window);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: ocgo_module_css_default.seg,
				children: [sep !== void 0 && sep !== "" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: ocgo_module_css_default.segSep,
					children: sep
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: cls ?? void 0,
					children: [
						WINDOW_LABELS[window.kind],
						" ",
						window.percent,
						"% (",
						formatDuration(window.resetInSec),
						")"
					]
				})]
			});
		}
		/** The masked display text for one secret field: `••••abcd`. */
		function maskedText(secret) {
			if (secret === void 0 || !secret.set || secret.tail.length === 0) return "";
			return `${MASK}${secret.tail}`;
		}
		/** Daily remaining average from the monthly window:
		* (100 - used%) / days-left. Returns null when unusable. */
		function dailyRemaining(window) {
			if (window === void 0 || window.resetInSec <= 0) return null;
			const days = window.resetInSec / 86400;
			if (days < .01) return null;
			return Math.max(0, 100 - window.percent) / days;
		}
		/** Severity of the daily remaining average: <3% err, <5% warn, ok green. */
		function dailySeverityClass(daily) {
			if (daily < 3) return ocgo_module_css_default.segErr;
			if (daily < 5) return ocgo_module_css_default.segWarn;
			return ocgo_module_css_default.segOk;
		}
		/**
		* The OpenCode Go usage chip: polls the host snapshot, renders the three
		* windows inline, and expands into a detail panel on click.
		* @param props - the composed dock entry props.
		*/
		function OcgoDockEntry(props) {
			const [view, setView] = (0, react.useState)(null);
			const [open, setOpen] = (0, react.useState)(false);
			const [visible, setVisible] = (0, react.useState)(true);
			const [mode, setMode] = (0, react.useState)("view");
			const [config, setConfig] = (0, react.useState)(null);
			const [wsDraft, setWsDraft] = (0, react.useState)("");
			const [cookieDraft, setCookieDraft] = (0, react.useState)("");
			const wrapRef = (0, react.useRef)(null);
			/** Hidden node kept where the dock slot mounts: card discovery walks the
			* composer's own DOM from here, while the visible chip lives on <body> so its
			* `position: fixed` resolves against the viewport, not the composer seat. */
			const dockAnchorRef = (0, react.useRef)(null);
			const [pos, setPos] = (0, react.useState)(() => {
				try {
					const raw = window.localStorage.getItem("dsh.ocgoChip.pos");
					if (raw !== null) {
						const p = JSON.parse(raw);
						if (typeof p.x === "number" && typeof p.y === "number") return {
							x: p.x,
							y: p.y
						};
					}
				} catch {}
				return null;
			});
			const [locked, setLocked] = (0, react.useState)(() => window.localStorage.getItem("dsh.ocgoChip.locked") === "1");
			/** Chip layout: one inline line ("row", the default) or one metric per line
			* ("col"). Toggled from the chip, persisted under "dsh.ocgoChip.layout". */
			const [layout, setLayout] = (0, react.useState)(() => window.localStorage.getItem("dsh.ocgoChip.layout") === "col" ? "col" : "row");
			const toggleLayout = (0, react.useCallback)(() => {
				setLayout((prev) => {
					const next = prev === "row" ? "col" : "row";
					try {
						window.localStorage.setItem("dsh.ocgoChip.layout", next);
					} catch {}
					return next;
				});
			}, []);
			/** Live drag state; `baseLeft`/`baseTop` are the chip's viewport box at
			* mousedown, so a drag is a pure pixel delta that stays correct even when
			* the composer card cannot be identified. */
			const dragRef = (0, react.useRef)({
				active: false,
				moved: false,
				startX: 0,
				startY: 0,
				baseLeft: 0,
				baseTop: 0
			});
			const posRef = (0, react.useRef)(pos);
			posRef.current = pos;
			/** Anchor of the chip on the input card, in height-independent terms:
			* `x` = chip left - card left, `gap` = card top - chip bottom. Storing the
			* gap (instead of a pixel y) keeps the resting place identical no matter how
			* tall the chip's own content is, so a remount, a session switch or a
			* layout toggle can no longer leave the chip floating in the wrong spot.
			* DOM-controlled (no re-render per frame); persisted under
			* "dsh.ocgoChip.anchor". */
			const anchorRef = (0, react.useRef)(null);
			if (anchorRef.current === null) try {
				const raw = window.localStorage.getItem("dsh.ocgoChip.anchor");
				if (raw !== null) {
					const p = JSON.parse(raw);
					if (typeof p.x === "number" && typeof p.gap === "number") anchorRef.current = {
						x: p.x,
						gap: p.gap
					};
				}
			} catch {}
			/** Horizontal offset carried over from the pre-anchor model, used only until
			* the first measurement can derive the real gap. */
			const legacyLeftRef = (0, react.useRef)(null);
			if (anchorRef.current === null && legacyLeftRef.current === null) try {
				const raw = window.localStorage.getItem("dsh.ocgoChip.offset");
				if (raw !== null) {
					const p = JSON.parse(raw);
					if (typeof p.x === "number") legacyLeftRef.current = p.x;
				}
			} catch {}
			/** Last DOM-applied viewport position (avoids redundant writes). */
			const chipStyleRef = (0, react.useRef)(null);
			/** Cached input-card element (re-found when detached). */
			const cardRef = (0, react.useRef)(null);
			const saveAnchor = () => {
				try {
					window.localStorage.setItem("dsh.ocgoChip.anchor", JSON.stringify(anchorRef.current));
				} catch {}
			};
			/** Express the chip's current on-screen position as an anchor. */
			const captureAnchor = (card) => {
				const wrap = wrapRef.current;
				if (wrap === null) return;
				const wrapRect = wrap.getBoundingClientRect();
				const cardRect = card.getBoundingClientRect();
				anchorRef.current = {
					x: Math.round(wrapRect.left - cardRect.left),
					gap: Math.round(cardRect.top - wrapRect.bottom)
				};
				saveAnchor();
			};
			/** Resolve the chip's target viewport position and write it to the DOM.
			* The vertical anchor is the chip's BOTTOM edge against the card's TOP, so
			* the resting place survives the chip growing or shrinking (stacked layout,
			* the daily line appearing, an error state) and survives a remount. */
			const applyPosition = (wrap) => {
				const drag = dragRef.current;
				if (drag.active && drag.moved) return;
				let card = cardRef.current;
				if (card === null || !document.body.contains(card)) {
					card = findCard(dockAnchorRef.current ?? wrap);
					cardRef.current = card;
					if (card === null) return;
				}
				const cardRect = card.getBoundingClientRect();
				if (anchorRef.current === null) {
					anchorRef.current = {
						x: legacyLeftRef.current ?? DEFAULT_ANCHOR.x,
						gap: DEFAULT_ANCHOR.gap
					};
					saveAnchor();
				}
				const anchor = anchorRef.current;
				const x = Math.round(cardRect.left + anchor.x);
				const y = Math.round(cardRect.top - anchor.gap - wrap.offsetHeight);
				const prev = chipStyleRef.current;
				if (prev !== null && prev.x === x && prev.y === y) return;
				wrap.style.position = "fixed";
				wrap.style.left = `${x}px`;
				wrap.style.top = `${y}px`;
				wrap.style.bottom = "auto";
				chipStyleRef.current = {
					x,
					y
				};
			};
			/** Calibrate once per mount: express the chip's current position as an
			* offset relative to the input card (migrates the legacy pos key), then
			* hand position control over to the rAF follower below. */
			(0, react.useLayoutEffect)(() => {
				const wrap = wrapRef.current;
				if (wrap === null) return;
				const card = findCard(dockAnchorRef.current ?? wrap);
				if (card === null) return;
				cardRef.current = card;
				if (anchorRef.current === null) {
					anchorRef.current = {
						x: legacyLeftRef.current ?? DEFAULT_ANCHOR.x,
						gap: DEFAULT_ANCHOR.gap
					};
					saveAnchor();
				}
				legacyLeftRef.current = null;
				try {
					window.localStorage.removeItem("dsh.ocgoChip.pos");
					window.localStorage.removeItem("dsh.ocgoChip.offset");
				} catch {}
				if (posRef.current !== null) setPos(null);
				chipStyleRef.current = null;
				applyPosition(wrap);
			}, [visible]);
			/** Follow the input card every frame: the chip keeps the same horizontal
			* offset and the same gap above the card while the sidebar width changes,
			* the composer grows, or the page scrolls. Writes are skipped while the
			* position is unchanged. */
			(0, react.useEffect)(() => {
				let raf = 0;
				const loop = () => {
					raf = window.requestAnimationFrame(loop);
					const wrap = wrapRef.current;
					if (wrap === null) return;
					applyPosition(wrap);
				};
				raf = window.requestAnimationFrame(loop);
				return () => {
					window.cancelAnimationFrame(raf);
					chipStyleRef.current = null;
				};
			}, [visible]);
			const modeRef = (0, react.useRef)("view");
			modeRef.current = mode;
			const draftsRef = (0, react.useRef)({
				ws: "",
				cookie: ""
			});
			draftsRef.current = {
				ws: wsDraft,
				cookie: cookieDraft
			};
			const configRef = (0, react.useRef)(null);
			configRef.current = config;
			const pollNow = (0, react.useCallback)(() => {
				let live = true;
				const provider = props.provider;
				(provider !== void 0 ? Promise.resolve(provider()).then((p) => p ?? void 0, () => void 0) : Promise.resolve(void 0)).then((p) => {
					if (!live) return;
					const shown = p === void 0 ? true : isOpenCodeGo(p);
					setVisible(shown);
					if (!shown) setOpen(false);
					if (shown) ocgoApi.view().then((snapshot) => {
						if (live) setView(snapshot);
					}, () => {
						if (live) setView(null);
					});
				}, () => {
					if (live) setVisible(false);
				});
				return () => {
					live = false;
				};
			}, [props.provider]);
			(0, react.useEffect)(() => {
				const cleanup = pollNow();
				const timer = window.setInterval(pollNow, POLL_MS);
				const onVisibility = () => {
					if (document.visibilityState === "visible") pollNow();
				};
				document.addEventListener("visibilitychange", onVisibility);
				return () => {
					cleanup();
					window.clearInterval(timer);
					document.removeEventListener("visibilitychange", onVisibility);
				};
			}, [pollNow]);
			/** Load the masked config into the editor drafts. */
			const loadConfig = (0, react.useCallback)(() => {
				ocgoApi.config().then((snapshot) => {
					setConfig(snapshot);
					setWsDraft(maskedText(snapshot.workspaceID));
					setCookieDraft(maskedText(snapshot.cookie));
				}, () => {
					setConfig(null);
					setWsDraft("");
					setCookieDraft("");
				});
			}, []);
			/** Submit any edited field; returns the write promise (fire-and-forget on blur). */
			const saveConfig = (0, react.useCallback)(() => {
				const current = configRef.current;
				const partial = {};
				if (current !== null) {
					const ws = draftsRef.current.ws.trim();
					if (ws.length > 0 && ws !== maskedText(current.workspaceID)) partial.workspaceID = ws;
					const cookie = draftsRef.current.cookie.trim();
					if (cookie.length > 0 && cookie !== maskedText(current.cookie)) partial.cookie = cookie;
				} else {
					if (draftsRef.current.ws.trim().length > 0) partial.workspaceID = draftsRef.current.ws.trim();
					if (draftsRef.current.cookie.trim().length > 0) partial.cookie = draftsRef.current.cookie.trim();
				}
				if (Object.keys(partial).length === 0) return;
				ocgoApi.writeConfig(partial).then((snapshot) => {
					setConfig(snapshot);
					setWsDraft(maskedText(snapshot.workspaceID));
					setCookieDraft(maskedText(snapshot.cookie));
					pollNow();
				}, () => {});
			}, [pollNow]);
			/** Close the panel; in set mode a blur/close acts as confirm (save). */
			const closePanel = (0, react.useCallback)(() => {
				if (modeRef.current === "set") saveConfig();
				setOpen(false);
				setMode("view");
			}, [saveConfig]);
			/** Open the editor (used by the Set button and the error chip). */
			const openSet = (0, react.useCallback)(() => {
				setMode("set");
				setOpen(true);
				loadConfig();
			}, [loadConfig]);
			/** Drag start: freeze the chip's current on-screen box, resolve the card it
			* belongs to, and record the pointer origin. The box is captured in viewport
			* pixels (not card-relative ones) so a drag keeps working even when the card
			* cannot be identified. Locked chips are not draggable. */
			const onWrapMouseDown = (event) => {
				if (locked) return;
				const wrap = wrapRef.current;
				if (wrap === null) return;
				event.preventDefault();
				let card = cardRef.current;
				if (card === null || !document.body.contains(card)) {
					card = findCard(dockAnchorRef.current ?? wrap);
					cardRef.current = card;
				}
				const wrapRect = wrap.getBoundingClientRect();
				const baseLeft = Math.round(wrapRect.left);
				const baseTop = Math.round(wrapRect.top);
				wrap.style.position = "fixed";
				wrap.style.left = `${baseLeft}px`;
				wrap.style.top = `${baseTop}px`;
				wrap.style.bottom = "auto";
				dragRef.current = {
					active: true,
					moved: false,
					startX: event.clientX,
					startY: event.clientY,
					baseLeft,
					baseTop
				};
			};
			/** Toggle the drag lock (persisted under "dsh.ocgoChip.locked"). */
			const toggleLock = () => {
				setLocked((prev) => {
					const next = !prev;
					try {
						window.localStorage.setItem("dsh.ocgoChip.locked", next ? "1" : "0");
					} catch {}
					return next;
				});
			};
			/** Drag move/end listeners (window-scoped so the drag survives the pointer
			* leaving the chip). Positions are written straight to the DOM as viewport
			* pixels; the drop position is re-expressed as the card-relative anchor the
			* follower below re-applies. */
			(0, react.useEffect)(() => {
				const onMove = (event) => {
					const d = dragRef.current;
					if (!d.active) return;
					const dx = event.clientX - d.startX;
					const dy = event.clientY - d.startY;
					if (!d.moved && Math.abs(dx) + Math.abs(dy) > 3) d.moved = true;
					if (!d.moved) return;
					const wrap = wrapRef.current;
					if (wrap === null) return;
					wrap.style.left = `${Math.round(d.baseLeft + dx)}px`;
					wrap.style.top = `${Math.round(d.baseTop + dy)}px`;
					document.body.style.cursor = "grabbing";
				};
				const onUp = () => {
					const d = dragRef.current;
					if (!d.active) return;
					d.active = false;
					document.body.style.cursor = "";
					if (!d.moved) return;
					const card = cardRef.current;
					if (card !== null && document.body.contains(card)) {
						chipStyleRef.current = null;
						captureAnchor(card);
					}
					window.setTimeout(() => {
						d.moved = false;
					}, 0);
				};
				window.addEventListener("mousemove", onMove);
				window.addEventListener("mouseup", onUp);
				return () => {
					window.removeEventListener("mousemove", onMove);
					window.removeEventListener("mouseup", onUp);
				};
			}, []);
			(0, react.useEffect)(() => {
				if (!open) return;
				const onPointerDown = (event) => {
					const target = event.target;
					if (target !== null && wrapRef.current !== null && !wrapRef.current.contains(target)) closePanel();
				};
				const onKeyDown = (event) => {
					if (event.key === "Escape") closePanel();
				};
				document.addEventListener("pointerdown", onPointerDown);
				document.addEventListener("keydown", onKeyDown);
				return () => {
					document.removeEventListener("pointerdown", onPointerDown);
					document.removeEventListener("keydown", onKeyDown);
				};
			}, [open, closePanel]);
			const refresh = () => {
				ocgoApi.refresh().then((snapshot) => {
					setView(snapshot);
				}, () => {});
			};
			const t = props.t;
			const sep = ` ${t("ocgo.sep")} `;
			/**
			* Mount the dock chip on <body> rather than inline in the dock slot.
			*
			* DSH 0.2.2 paints `will-change: transform` on the sticky composer seat, and
			* a transform-creating property makes that seat the containing block for
			* every `position: fixed` descendant. An inline fixed chip is therefore
			* resolved against the seat instead of the viewport: it lands outside the
			* seat, its out-of-flow box stretches the conversation scroller (so the
			* composer card jitters and can be scrolled up), and the follower loop feeds
			* that geometry back into itself every frame. A body-level portal has no
			* such ancestor, so fixed keeps meaning "viewport".
			*
			* The hidden anchor stays behind in the dock: `findCard` walks the
			* composer's own subtree, which the portalled chip is no longer part of.
			* @param chip - the positioned chip wrapper to mount.
			*/
			const mountChip = (chip) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				ref: dockAnchorRef,
				hidden: true,
				"aria-hidden": "true",
				"data-ocgo-dock-anchor": ""
			}), (0, react_dom.createPortal)(chip, document.body)] });
			if (!visible) return null;
			const error = view === null ? {
				code: "fetch",
				message: t("ocgo.error", { code: "fetch" })
			} : view.error !== void 0 ? {
				code: view.error,
				message: view.message ?? t("ocgo.error", { code: view.error })
			} : null;
			if (error !== null) return mountChip(/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: ocgo_module_css_default.wrap,
				ref: wrapRef,
				"data-testid": "ocgo-chip-error",
				style: pos === null ? void 0 : {
					left: `${pos.x}px`,
					top: `${pos.y}px`,
					bottom: "auto"
				},
				onMouseDown: onWrapMouseDown,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
					type: "button",
					className: open ? `${ocgo_module_css_default.chip} ${ocgo_module_css_default.chipOpen}` : ocgo_module_css_default.chip,
					onClick: () => {
						if (open) closePanel();
						else openSet();
					},
					title: `${error.message}\n${t("ocgo.set")}`,
					children: [
						t("ocgo.label"),
						": <err:",
						error.code,
						">"
					]
				}), open && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: ocgo_module_css_default.details,
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: ocgo_module_css_default.setPanel,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
								className: ocgo_module_css_default.field,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: ocgo_module_css_default.fieldLabel,
									children: t("ocgo.workspaceID")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									className: ocgo_module_css_default.fieldInput,
									value: wsDraft,
									placeholder: "wrk_…",
									spellCheck: false,
									autoComplete: "off",
									onChange: (e) => {
										setWsDraft(e.target.value);
									},
									onFocus: (e) => {
										if (e.target.value === maskedText(config?.workspaceID)) e.target.select();
									}
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
								className: ocgo_module_css_default.field,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: ocgo_module_css_default.fieldLabel,
									children: t("ocgo.cookie")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									className: ocgo_module_css_default.fieldInput,
									value: cookieDraft,
									placeholder: "auth=…",
									spellCheck: false,
									autoComplete: "off",
									onChange: (e) => {
										setCookieDraft(e.target.value);
									},
									onFocus: (e) => {
										if (e.target.value === maskedText(config?.cookie)) e.target.select();
									}
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: ocgo_module_css_default.foot,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: ocgo_module_css_default.setHint,
									children: t("ocgo.setHint")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: ocgo_module_css_default.refreshBtn,
									onClick: closePanel,
									children: t("ocgo.save")
								})]
							})
						]
					})
				})]
			}));
			const snapshot = view;
			const windows = [
				snapshot.rolling,
				snapshot.weekly,
				snapshot.monthly
			].filter((w) => w !== void 0);
			const daily = dailyRemaining(snapshot.monthly);
			const dailyCls = daily === null ? void 0 : dailySeverityClass(daily);
			const col = layout === "col";
			/** The trailing icon cluster (layout toggle + lock pin): the inline chip
			* renders it last, the stacked chip on its last line. */
			const iconButtons = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: ocgo_module_css_default.iconBtns,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: ocgo_module_css_default.lockBtn,
					role: "button",
					title: col ? t("ocgo.layoutToRow") : t("ocgo.layoutToCol"),
					"data-testid": "ocgo-layout-toggle",
					onClick: (e) => {
						e.stopPropagation();
						toggleLayout();
					},
					children: col ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
						viewBox: "0 0 24 24",
						width: "12",
						height: "12",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						strokeLinecap: "round",
						strokeLinejoin: "round",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
							x: "3",
							y: "8.5",
							width: "18",
							height: "7",
							rx: "3.5"
						})
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
						viewBox: "0 0 24 24",
						width: "12",
						height: "12",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						strokeLinecap: "round",
						strokeLinejoin: "round",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M4 6h16M4 12h16M4 18h16" })
					})
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: ocgo_module_css_default.lockBtn,
					role: "button",
					title: locked ? t("ocgo.unlock") : t("ocgo.lock"),
					onClick: (e) => {
						e.stopPropagation();
						toggleLock();
					},
					children: locked ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
						viewBox: "0 0 24 24",
						width: "12",
						height: "12",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2.5",
						strokeLinecap: "round",
						strokeLinejoin: "round",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M18 6 6 18M6 6l12 12" })
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
						viewBox: "0 0 24 24",
						width: "12",
						height: "12",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						strokeLinecap: "round",
						strokeLinejoin: "round",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1z" })
					})
				})]
			});
			if (windows.length === 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
				type: "button",
				className: ocgo_module_css_default.chip,
				onClick: refresh,
				title: t("ocgo.refresh"),
				"data-testid": "ocgo-chip-empty",
				children: [
					t("ocgo.label"),
					": ",
					t("ocgo.unavailable")
				]
			});
			return mountChip(/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: ocgo_module_css_default.wrap,
				ref: wrapRef,
				"data-testid": "ocgo-chip",
				style: pos === null ? void 0 : {
					left: `${pos.x}px`,
					top: `${pos.y}px`,
					bottom: "auto"
				},
				onMouseDown: onWrapMouseDown,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: [
						ocgo_module_css_default.chip,
						col ? ocgo_module_css_default.chipCol : "",
						open ? ocgo_module_css_default.chipOpen : ""
					].filter((c) => c !== "").join(" "),
					onClick: () => {
						if (dragRef.current.moved) {
							dragRef.current.moved = false;
							return;
						}
						if (open) closePanel();
						else setOpen(true);
					},
					title: open ? t("ocgo.collapse") : t("ocgo.expand"),
					children: col ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: ocgo_module_css_default.colHead,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [t("ocgo.labelShort"), ":"] }), snapshot.updatedAt !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: ocgo_module_css_default.segSep,
								children: t("ocgo.fetchedAt", { time: formatClock(snapshot.updatedAt) })
							})]
						}),
						windows.map((w) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WindowSegment, { window: w }, w.kind)),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: ocgo_module_css_default.colFoot,
							children: [daily !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: ocgo_module_css_default.seg,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: dailyCls ?? void 0,
									children: [
										"⏳ ",
										daily.toFixed(1),
										"%/天"
									]
								})
							}), iconButtons]
						})
					] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [t("ocgo.label"), ":"] }),
						windows.map((w) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WindowSegment, {
							window: w,
							sep
						}, w.kind)),
						daily !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: ocgo_module_css_default.seg,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: ocgo_module_css_default.segSep,
								children: sep
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: dailyCls ?? void 0,
								children: [
									"⏳ ",
									daily.toFixed(1),
									"%/天"
								]
							})]
						}),
						snapshot.updatedAt !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: ocgo_module_css_default.segSep,
							children: [sep, t("ocgo.fetchedAt", { time: formatClock(snapshot.updatedAt) })]
						}),
						iconButtons
					] })
				}), open && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: ocgo_module_css_default.details,
					children: mode === "set" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: ocgo_module_css_default.setPanel,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
								className: ocgo_module_css_default.field,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: ocgo_module_css_default.fieldLabel,
									children: t("ocgo.workspaceID")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									className: ocgo_module_css_default.fieldInput,
									value: wsDraft,
									placeholder: "wrk_…",
									spellCheck: false,
									autoComplete: "off",
									onChange: (e) => {
										setWsDraft(e.target.value);
									},
									onFocus: (e) => {
										if (e.target.value === maskedText(config?.workspaceID)) e.target.select();
									}
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
								className: ocgo_module_css_default.field,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: ocgo_module_css_default.fieldLabel,
									children: t("ocgo.cookie")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									className: ocgo_module_css_default.fieldInput,
									value: cookieDraft,
									placeholder: "auth=…",
									spellCheck: false,
									autoComplete: "off",
									onChange: (e) => {
										setCookieDraft(e.target.value);
									},
									onFocus: (e) => {
										if (e.target.value === maskedText(config?.cookie)) e.target.select();
									}
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: ocgo_module_css_default.foot,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: ocgo_module_css_default.setHint,
									children: t("ocgo.setHint")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: ocgo_module_css_default.refreshBtn,
									onClick: closePanel,
									children: t("ocgo.save")
								})]
							})
						]
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [windows.map((w) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: ocgo_module_css_default.window,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: ocgo_module_css_default.windowLabel,
							children: w.status === "rate-limited" ? t("ocgo.rateLimited") : t(WINDOW_TITLE_KEYS[w.kind])
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: ocgo_module_css_default.windowValue,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: severityClass(w) ?? void 0,
								children: [w.percent, "%"]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: ocgo_module_css_default.windowReset,
								children: t("ocgo.resetsIn", { duration: formatDuration(w.resetInSec) })
							})]
						})]
					}, w.kind)), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: ocgo_module_css_default.foot,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: ocgo_module_css_default.setBtn,
							onClick: openSet,
							children: t("ocgo.set")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: ocgo_module_css_default.footRight,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: ocgo_module_css_default.refreshBtn,
								onClick: refresh,
								children: t("ocgo.refresh")
							}), snapshot.updatedAt !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: ocgo_module_css_default.fetchedAt,
								children: t("ocgo.fetchedAt", { time: formatClock(snapshot.updatedAt) })
							})]
						})]
					})] })
				})]
			}));
		}
		//#endregion
		//#region src/client/locales.ts
		/** Chinese copy. */
		const zh = {
			"ocgo.label": "OpenCode Go",
			"ocgo.labelShort": "⚡ Go",
			"ocgo.unavailable": "用量不可用",
			"ocgo.error": "查询失败：{code}",
			"ocgo.noconfig": "未配置：请设置 OPENCODE_GO_COOKIE 与 OPENCODE_GO_WORKSPACE_ID（或 $DSH_HOME/ocgo-usage.json）",
			"ocgo.refresh": "刷新",
			"ocgo.fetchedAt": "upd {time}",
			"ocgo.rolling": "5h 滚动",
			"ocgo.weekly": "每周",
			"ocgo.monthly": "每月",
			"ocgo.rateLimited": "已限流",
			"ocgo.resetsIn": "剩余 {duration}",
			"ocgo.expand": "展开用量详情",
			"ocgo.collapse": "收起",
			"ocgo.layoutToCol": "切换为竖排",
			"ocgo.layoutToRow": "切换为横排",
			"ocgo.lock": "固定",
			"ocgo.unlock": "取消固定",
			"ocgo.sep": "·",
			"ocgo.set": "设置",
			"ocgo.save": "保存",
			"ocgo.workspaceID": "workspace id",
			"ocgo.cookie": "cookie",
			"ocgo.setHint": "点击外部或按 Esc 保存"
		};
		/** English copy. */
		const en = {
			"ocgo.label": "OpenCode Go",
			"ocgo.labelShort": "⚡ Go",
			"ocgo.unavailable": "usage unavailable",
			"ocgo.error": "Query failed: {code}",
			"ocgo.noconfig": "Not configured: set OPENCODE_GO_COOKIE and OPENCODE_GO_WORKSPACE_ID (or $DSH_HOME/ocgo-usage.json)",
			"ocgo.refresh": "Refresh",
			"ocgo.fetchedAt": "upd {time}",
			"ocgo.rolling": "5h Rolling",
			"ocgo.weekly": "Weekly",
			"ocgo.monthly": "Monthly",
			"ocgo.rateLimited": "rate-limited",
			"ocgo.resetsIn": "resets in {duration}",
			"ocgo.expand": "Show usage details",
			"ocgo.collapse": "Collapse",
			"ocgo.layoutToCol": "Switch to stacked layout",
			"ocgo.layoutToRow": "Switch to inline layout",
			"ocgo.lock": "Pin",
			"ocgo.unlock": "Unpin",
			"ocgo.sep": "·",
			"ocgo.set": "Set",
			"ocgo.save": "Save",
			"ocgo.workspaceID": "workspace id",
			"ocgo.cookie": "cookie",
			"ocgo.setHint": "click outside or press Esc to save"
		};
		//#endregion
		//#region src/client/index.ts
		/** Dictionary namespace owned by this plugin. */
		const NS = "ocgo";
		/** Required services: slots for the composer-dock entry, locale for the copy. */
		const inject = ["slots", "locale"];
		/**
		* Read one session's CURRENT model selection from the `modelSelection` session
		* projection, which is where DSH carries it now (`next` already falls back to
		* `lastUsed`). The pre-0.1.2 `connection.api.sessions.models` RPC this plugin
		* used is gone from DSH, and its failure was silent: `provider()` returned
		* undefined, the dock entry read that as "not an OpenCode route", and rendered
		* nothing at all.
		*
		* The service is read structurally instead of through the typed service map
		* because this package's build-time devDependencies predate the client
		* `sessions` service, so naming it in the typed `inject` list would not
		* compile — while DSH runtime resolves it normally.
		* @param scope - the client scope owning the slot registration.
		* @param sessionId - the session the dock entry renders for.
		* @returns the projected selection, or undefined while it is unreadable.
		*/
		function modelSelectionOf(scope, sessionId) {
			if (sessionId === void 0) return void 0;
			return (scope.get("sessions")?.binding?.(sessionId)?.session?.projections?.faceOf?.("modelSelection"))?.getSnapshot?.();
		}
		/**
		* Register the usage chip into the composer dock band.
		* @param ctx - client root context.
		*/
		function apply(ctx) {
			ctx.effect(() => ctx.locale.register(NS, {
				zh,
				en
			}), "dsh-ocgo-usage: dictionaries");
			ctx.inject([
				"slots",
				"conversation",
				"connection"
			], (scope) => {
				scope.effect(() => scope.slots.register({
					name: "conversation.composer.dock",
					id: "ocgo-usage",
					order: 110,
					locale: NS,
					inject: (sessionId) => ({
						dockSessionId: sessionId,
						provider: async () => {
							const selection = modelSelectionOf(scope, sessionId);
							return selection?.next?.provider ?? selection?.lastUsed?.provider ?? void 0;
						}
					})
				}, OcgoDockEntry), "dsh-ocgo-usage: chip registration");
			});
		}
		//#endregion
		exports.OCGO_PROVIDER = OCGO_PROVIDER;
		exports.OcgoDockEntry = OcgoDockEntry;
		exports.apply = apply;
		exports.formatDuration = formatDuration;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map
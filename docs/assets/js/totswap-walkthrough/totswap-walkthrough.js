/*!
 * TotSwap walkthrough player
 * A black iPhone that plays the TotSwap key journey screen by screen, with tap dots.
 * Transparent background, soft shadow, no dependencies.
 *
 * Embed:
 *   <script src="walkthrough/totswap-walkthrough.js" defer></script>
 *   <totswap-walkthrough></totswap-walkthrough>
 *
 * Attributes (all optional):
 *   max-width="420px"   largest width it grows to (default 440px; it always shrinks to fit its column)
 *   screens="path/"     folder with the screen JPGs (default: screens/ next to this script)
 *   no-shadow           drop the shadow under the phone
 *   paused              start paused (click/tap the phone to play)
 *
 * It pauses itself when scrolled out of view or when the tab is hidden, and a click/tap
 * on the phone pauses or resumes it. With "reduce motion" switched on it uses plain fades.
 */
(() => {
  const SCRIPT_BASE = (() => {
    const s = document.currentScript;
    return s && s.src ? s.src.replace(/[^/]*$/, '') : '';
  })();

  // Screen is 393 x 852 points (iPhone 16 / 17). Coordinates below are in those points.
  const W = 393, H = 852, STATUS = 54, HOME_BAR = 818;

  // The journey. Each step shows a screen, waits, plays its gesture, then moves on with `go`.
  const STEPS = [
    { s: '01-splash', hold: 1700, go: 'fade' },
    { s: '02-welcome', hold: 2300, tap: [196, 731], go: 'push' },
    { s: '03-child-details', hold: 2300, tap: [196, 778], go: 'fade' },
    { s: '04-home', hold: 2700, tap: [119, 791], go: 'tab' },
    { s: '05-shop', hold: 2000, tap: [335, 310], go: 'sheet', split: 272 },
    { s: '06-filters', hold: 2400, tap: [236, 788], go: 'unsheet', split: 272 },
    { s: '05-shop', hold: 1100, tap: [104, 440], go: 'push' },
    { s: '07-product', hold: 2200, swipe: [[196, 640], [196, 340]], go: 'scroll' },
    { s: '08-product-details', hold: 2500, tap: [288, 788], go: 'push' },
    { s: '09-checkout', hold: 2500, tap: [277, 788], go: 'rise' },
    { s: '10-order-placed', hold: 2100, tap: [196, 716], go: 'push' },
    { s: '11-order-tracking', hold: 2300, tap: [23, 77], go: 'pop' },
    { s: '04-home', hold: 1000, tap: [196, 791], go: 'tab' },
    { s: '12-sell', hold: 2200, tap: [111, 331], go: 'push' },
    { s: '13-sell-photos', hold: 2100, tap: [196, 788], go: 'push' },
    { s: '14-sell-details', hold: 2100, tap: [196, 788], go: 'push' },
    { s: '15-sell-price', hold: 2300, tap: [196, 788], go: 'rise' },
    { s: '16-sell-live', hold: 2800, go: 'end' }
  ];

  const EASE_IOS = 'cubic-bezier(.32,.72,0,1)';
  const EASE_OUT = 'cubic-bezier(.2,.8,.2,1)';

  const CSS = `
  :host{display:block;width:100%;max-width:var(--tw-max,440px);margin-inline:auto;aspect-ratio:561/1010;position:relative;
    -webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;cursor:pointer;background:transparent}
  :host([hidden]){display:none}
  .stage{position:absolute;left:0;top:0;width:561px;height:1010px;transform-origin:0 0}
  .ground{position:absolute;left:96px;width:369px;top:880px;height:70px;border-radius:50%;
    background:radial-gradient(closest-side,rgba(0,0,0,.42),rgba(0,0,0,.18) 55%,rgba(0,0,0,0));filter:blur(14px)}
  .cast{position:absolute;left:70px;top:40px;width:421px;height:880px;border-radius:70px;
    box-shadow:0 60px 90px -36px rgba(0,0,0,.55),0 30px 50px -26px rgba(0,0,0,.45),0 8px 18px -8px rgba(0,0,0,.30)}
  :host([no-shadow]) .ground,:host([no-shadow]) .cast{display:none}
  .btn{position:absolute;width:5px;border-radius:2px;background:linear-gradient(90deg,#3a3a3f,#141416 60%,#2a2a2e)}
  .btn.l{left:66.5px;border-radius:2px 0 0 2px}.btn.r{left:489.5px;border-radius:0 2px 2px 0}
  .phone{position:absolute;left:70px;top:40px;width:421px;height:880px;border-radius:70px;
    background:linear-gradient(135deg,#4a4a50 0%,#1d1d20 9%,#111113 45%,#1a1a1d 88%,#45454a 100%);
    box-shadow:inset 0 0 0 1px rgba(255,255,255,.16),inset 0 0 0 2.5px #08080a,inset 0 0 0 3.5px rgba(255,255,255,.07)}
  .bezel{position:absolute;inset:4px;border-radius:66px;background:#020203;box-shadow:inset 0 0 0 1px rgba(255,255,255,.05)}
  .screen{position:absolute;left:14px;top:14px;width:${W}px;height:${H}px;border-radius:56px;overflow:hidden;background:#050506;
    clip-path:inset(0 round 56px);-webkit-mask-image:-webkit-radial-gradient(white,black);isolation:isolate}
  .layer{position:absolute;inset:0;z-index:0}
  .part{position:absolute;left:0;width:${W}px;background-repeat:no-repeat;background-size:${W}px ${H}px;backface-visibility:hidden}
  .dim{position:absolute;inset:0;background:rgb(20,10,16);opacity:0;pointer-events:none;z-index:2}
  .island{position:absolute;left:50%;top:11px;width:124px;height:36px;margin-left:-62px;border-radius:20px;background:#000;z-index:8}
  .glare{position:absolute;inset:0;z-index:9;pointer-events:none;border-radius:56px;
    background:linear-gradient(115deg,rgba(255,255,255,.10) 0%,rgba(255,255,255,0) 28%,rgba(255,255,255,0) 72%,rgba(255,255,255,.04) 100%)}
  .touch{position:absolute;z-index:10;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;pointer-events:none;opacity:0;
    background:rgba(40,40,46,.28);box-shadow:0 0 0 2px rgba(255,255,255,.95),0 3px 12px rgba(0,0,0,.25)}
  .ripple{position:absolute;z-index:10;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;pointer-events:none;opacity:0;
    border:2px solid rgba(255,255,255,.9);box-shadow:0 0 10px rgba(0,0,0,.18)}
  .state{position:absolute;z-index:11;left:50%;top:50%;width:76px;height:76px;margin:-38px 0 0 -38px;border-radius:50%;
    background:rgba(20,20,24,.55);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);display:grid;place-items:center;opacity:0;pointer-events:none}
  .state svg{width:30px;height:30px;fill:#fff}
  .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
  `;

  const ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>';
  const ICON_PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/></svg>';

  class TotSwapWalkthrough extends HTMLElement {
    connectedCallback() {
      if (this._root) return;
      const max = this.getAttribute('max-width');
      if (max) this.style.setProperty('--tw-max', max);
      this.setAttribute('role', 'img');
      if (!this.hasAttribute('aria-label')) this.setAttribute('aria-label', 'Animated walkthrough of the TotSwap iPhone app: sign up, browse, filter, view a product, check out with UPI, track the order, then list an item for sale in three steps.');
      const base = this.getAttribute('screens') || SCRIPT_BASE + 'screens/';
      this._urls = Object.fromEntries([...new Set(STEPS.map(s => s.s))].map(n => [n, base + n + '.jpg']));

      const root = this._root = this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}</style>
        <div class="stage">
          <div class="ground"></div><div class="cast"></div>
          <div class="btn l" style="top:178px;height:34px"></div>
          <div class="btn l" style="top:240px;height:62px"></div>
          <div class="btn l" style="top:316px;height:62px"></div>
          <div class="btn r" style="top:262px;height:100px"></div>
          <div class="phone"><div class="bezel"></div>
            <div class="screen"><div class="island"></div><div class="glare"></div>
              <div class="touch"></div><div class="ripple"></div><div class="state"></div></div>
          </div>
        </div>`;
      this._stage = root.querySelector('.stage');
      this._screen = root.querySelector('.screen');
      this._touch = root.querySelector('.touch');
      this._ripple = root.querySelector('.ripple');
      this._stateEl = root.querySelector('.state');

      this._ro = new ResizeObserver(() => this._fit());
      this._ro.observe(this);
      this._fit();

      this._visible = false;
      this._userPaused = this.hasAttribute('paused');
      this._io = new IntersectionObserver(es => { this._visible = es[es.length - 1].isIntersecting; this._wake(); }, { threshold: 0.25 });
      this._io.observe(this);
      this._onVis = () => this._wake();
      document.addEventListener('visibilitychange', this._onVis);
      this.addEventListener('click', () => this._toggle());
      this.tabIndex = 0;
      this.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); this._toggle(); } });

      this._reduce = matchMedia('(prefers-reduced-motion: reduce)');
      this._waiters = [];
      this._images = {};
      this._run();
    }

    disconnectedCallback() {
      this._dead = true;
      this._ro && this._ro.disconnect();
      this._io && this._io.disconnect();
      document.removeEventListener('visibilitychange', this._onVis);
    }

    _fit() {
      const w = this.getBoundingClientRect().width || 561;
      this._stage.style.transform = `scale(${w / 561})`;
    }

    get _playing() { return !this._dead && !this._userPaused && this._visible && !document.hidden; }
    _wake() { if (this._playing) { const w = this._waiters; this._waiters = []; w.forEach(f => f()); } }
    _gate() { return this._playing ? Promise.resolve() : new Promise(r => this._waiters.push(r)); }

    // Pause-aware wait: only counts time while playing.
    async _wait(ms) {
      let left = ms;
      while (left > 0) {
        await this._gate();
        const t0 = performance.now();
        await new Promise(r => setTimeout(r, Math.min(left, 100)));
        if (this._playing) left -= performance.now() - t0;
      }
    }

    _toggle() {
      this._userPaused = !this._userPaused;
      this._stateEl.innerHTML = this._userPaused ? ICON_PAUSE : ICON_PLAY;
      this._stateEl.animate([{ opacity: 0, transform: 'scale(.8)' }, { opacity: 1, transform: 'scale(1)', offset: .25 }, { opacity: 1, offset: .7 }, { opacity: 0, transform: 'scale(1.05)' }], { duration: 900, easing: 'ease-out' });
      this._wake();
    }

    _load(name) {
      if (!this._images[name]) {
        const img = new Image();
        img.decoding = 'async';
        img.src = this._urls[name];
        this._images[name] = (img.decode ? img.decode() : new Promise(r => { img.onload = r; })).catch(() => {});
      }
      return this._images[name];
    }

    // A screen as three strips: top [0,a], middle [a,b], bottom [b,H]. Strips let the status bar
    // and home indicator stay put while the content slides, the way iOS does it.
    _layer(name, a = STATUS, b = HOME_BAR) {
      const el = document.createElement('div');
      el.className = 'layer';
      const url = `url("${this._urls[name]}")`;
      const part = (y0, y1) => {
        const p = document.createElement('div');
        p.className = 'part';
        p.style.cssText = `top:${y0}px;height:${y1 - y0}px;background-image:${url};background-position:0 ${-y0}px`;
        el.append(p);
        return p;
      };
      const L = { el, top: part(0, a), mid: part(a, b), bot: part(b, H) };
      L.dim = document.createElement('div'); L.dim.className = 'dim'; el.append(L.dim);
      return L;
    }

    _mount(L, below) {
      const island = this._screen.querySelector('.island');
      below ? this._screen.insertBefore(L.el, this._cur ? this._cur.el : island) : this._screen.insertBefore(L.el, island);
    }

    _anim(el, frames, dur, easing = EASE_IOS, delay = 0) {
      return el.animate(frames, { duration: dur, easing, delay, fill: 'both' }).finished.catch(() => {});
    }

    async _tap([x, y]) {
      const t = this._touch, r = this._ripple;
      for (const el of [t, r]) { el.style.left = x + 'px'; el.style.top = y + 'px'; }
      await this._anim(t, [{ opacity: 0, transform: 'scale(1.5)' }, { opacity: 1, transform: 'scale(1)' }], 260, EASE_OUT);
      await this._wait(140);
      await this._anim(t, [{ transform: 'scale(1)', background: 'rgba(40,40,46,.28)' }, { transform: 'scale(.8)', background: 'rgba(40,40,46,.42)' }], 110, 'ease-in');
      this._anim(r, [{ opacity: .9, transform: 'scale(.8)' }, { opacity: 0, transform: 'scale(2)' }], 420, EASE_OUT);
      this._anim(t, [{ opacity: 1, transform: 'scale(.8)' }, { opacity: 0, transform: 'scale(1)' }], 260, EASE_OUT);
      await this._wait(70);
    }

    async _swipe([[x0, y0], [x1, y1]], during) {
      const t = this._touch;
      t.style.left = x0 + 'px'; t.style.top = y0 + 'px';
      await this._anim(t, [{ opacity: 0, transform: 'scale(1.5)' }, { opacity: 1, transform: 'scale(.9)' }], 240, EASE_OUT);
      await this._wait(120);
      const move = this._anim(t, [{ transform: 'translate(0,0) scale(.9)', opacity: 1 }, { transform: `translate(${x1 - x0}px,${y1 - y0}px) scale(.9)`, opacity: 1, offset: .8 }, { transform: `translate(${x1 - x0}px,${y1 - y0}px) scale(1.1)`, opacity: 0 }], 620, 'cubic-bezier(.4,0,.2,1)');
      await this._wait(120);
      await Promise.all([move, during()]);
      t.getAnimations().forEach(a => a.cancel());
    }

    async _go(kind, name, split) {
      await this._load(name);
      const old = this._cur;
      const reduce = this._reduce.matches;
      const sheetish = kind === 'sheet' || kind === 'unsheet';
      // For sheets the split is the sheet's top edge: the backdrop fades, the sheet slides.
      const next = kind === 'sheet' ? this._layer(name, split, H) : this._layer(name);
      const all = [];

      if (!old || reduce || kind === 'fade' || kind === 'end') {
        this._mount(next);
        all.push(this._anim(next.el, [{ opacity: 0 }, { opacity: 1 }], old ? (reduce ? 300 : 450) : 1, 'ease'));
      } else if (kind === 'tab') {
        this._mount(next);
        all.push(this._anim(next.el, [{ opacity: 0 }, { opacity: 1 }], 200, 'ease-out'));
      } else if (kind === 'push' || kind === 'pop') {
        const fwd = kind === 'push';
        this._mount(next, !fwd);
        const top = fwd ? next : old, under = fwd ? old : next;
        all.push(this._anim(top.mid, fwd ? [{ transform: 'translateX(100%)' }, { transform: 'none' }] : [{ transform: 'none' }, { transform: 'translateX(100%)' }], 520));
        all.push(this._anim(under.mid, fwd ? [{ transform: 'none' }, { transform: 'translateX(-30%)' }] : [{ transform: 'translateX(-30%)' }, { transform: 'none' }], 520));
        all.push(this._anim(under.dim, fwd ? [{ opacity: 0 }, { opacity: .08 }] : [{ opacity: .08 }, { opacity: 0 }], 520));
        if (fwd) {
          all.push(this._anim(next.top, [{ opacity: 0 }, { opacity: 1 }], 300, 'ease', 80));
          all.push(this._anim(next.bot, [{ opacity: 0 }, { opacity: 1 }], 300, 'ease', 80));
          top.mid.style.boxShadow = '-8px 0 24px rgba(0,0,0,.10)';
        } else {
          all.push(this._anim(old.top, [{ opacity: 1 }, { opacity: 0 }], 300, 'ease', 80));
          all.push(this._anim(old.bot, [{ opacity: 1 }, { opacity: 0 }], 300, 'ease', 80));
          old.mid.style.boxShadow = '-8px 0 24px rgba(0,0,0,.10)';
        }
      } else if (kind === 'sheet') {
        this._mount(next);
        // Same scrim as the prototype (rgba(20,10,16,.32)) over the old screen, so the backdrop has no seam.
        all.push(this._anim(old.dim, [{ opacity: 0 }, { opacity: .32 }], 380, 'ease'));
        all.push(this._anim(next.top, [{ opacity: 0 }, { opacity: 1 }], 380, 'ease', 300));
        all.push(this._anim(next.mid, [{ transform: `translateY(${H - split}px)` }, { transform: 'none' }], 560));
      } else if (kind === 'unsheet') {
        // Old layer is the open sheet: re-cut it at the sheet's edge, then slide the sheet away.
        const cut = this._layer(old.name, split, H);
        this._mount(next, true);
        this._mount(cut); old.el.remove();
        cut.top.style.opacity = '0';
        all.push(this._anim(next.dim, [{ opacity: .32 }, { opacity: 0 }], 420, 'ease', 60));
        all.push(this._anim(cut.mid, [{ transform: 'none' }, { transform: `translateY(${H - split}px)` }], 480, 'cubic-bezier(.4,0,.6,1)'));
        await Promise.all(all);
        cut.el.remove();
        next.dim.getAnimations().forEach(a => a.cancel());
        next.name = name; this._cur = next;
        return;
      } else if (kind === 'scroll') {
        this._mount(next);
        all.push(this._anim(old.mid, [{ transform: 'none', opacity: 1 }, { transform: 'translateY(-160px)', opacity: 0 }], 560, 'cubic-bezier(.3,.6,.2,1)'));
        all.push(this._anim(next.mid, [{ transform: 'translateY(160px)', opacity: 0 }, { transform: 'none', opacity: 1 }], 560, 'cubic-bezier(.3,.6,.2,1)'));
        all.push(this._anim(next.top, [{ opacity: 0 }, { opacity: 1 }], 400, 'ease', 120));
        next.bot.style.opacity = '1';
      } else if (kind === 'rise') {
        this._mount(next);
        all.push(this._anim(next.el, [{ opacity: 0 }, { opacity: 1 }], 380, 'ease'));
        all.push(this._anim(next.mid, [{ transform: 'translateY(28px) scale(.985)' }, { transform: 'none' }], 520, EASE_OUT));
      }

      await Promise.all(all);
      if (old && old.el.isConnected) old.el.remove();
      // Settle: drop finished animations so the layer sits in its plain state.
      for (const p of [next.top, next.mid, next.bot, next.dim, next.el]) { p.getAnimations().forEach(a => a.cancel()); p.style.boxShadow = ''; }
      next.name = name;
      this._cur = next;
    }

    async _run() {
      // Load the first screens before showing anything, the rest in the background.
      await Promise.all([this._load(STEPS[0].s), this._load(STEPS[1].s)]);
      STEPS.forEach(s => this._load(s.s));
      await this._gate();
      await this._go('fade', STEPS[0].s);
      let i = 0;
      while (!this._dead) {
        const step = STEPS[i];
        const nextStep = STEPS[(i + 1) % STEPS.length];
        await this._wait(step.hold);
        await this._gate();
        this._load(nextStep.s);
        if (step.tap) await this._tap(step.tap);
        if (step.swipe) {
          await this._swipe(step.swipe, () => this._go(step.go, nextStep.s, step.split));
        } else {
          await this._go(step.go, nextStep.s, step.split);
        }
        i = (i + 1) % STEPS.length;
      }
    }
  }

  if (!customElements.get('totswap-walkthrough')) customElements.define('totswap-walkthrough', TotSwapWalkthrough);
})();

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const read = (name) => fs.readFileSync(new URL("../"+name,import.meta.url),"utf8");
const html = read("index.html");
const css = read("styles.css");
const cheersCss = read("cheers-hero-v1.css");
const jointArt = read("assets/cheers-joint.svg");
const arcadeCss = read("sesh-signal-v3.css");
const client = read("script.js");
const renderer = read("visual-engine.js");
const leaf = read("assets/approved-leaf.svg");
const icon = read("favicon.svg");
const smokeLogo = read("assets/approved-smoke-420.svg");
const arcadePage=read("arcade-classic.html");
const brandCss=read("brand-header.css");
const cheersArt = read("assets/approved-smoke-cheers.svg");
const game = read("sesh-signal.js");
const gear = read("assets/sesh-gear.svg");

test("hero communicates a 420-friendly gaming community, not haunted house branding", () => {
  for(const text of ["AFTER","CHEERS,","WE PLAY","420 FRIENDLY","Discord","sesh","THE 420 LOBBY"]) {
    assert.ok(html.toLowerCase().includes(text.toLowerCase()),"missing "+text);
  }
  assert.match(html,/id="hero-heading"/);
  assert.doesNotMatch(html,/haunted-lounge\.svg|lounge-xbox-controller|smoke-foreground|hero-smoke-trail/,
    "drawn hero-scene leftovers from the old site must stay removed");
  assert.doesNotMatch(html,/Minecraft|JAVA \+ BEDROCK/, "the Minecraft server no longer exists and must not be advertised");
  assert.match(html,/class="hero-nug" src="\/assets\/nug-hero\.webp"/);
  assert.match(html,/src="\/assets\/lobby-smoke-420-still\.webp\?v=20261017-smoke-flow4"/);
  assert.match(smokeLogo,/viewBox="0 0 245 116"/);
  assert.match(smokeLogo,/id="smoke-zero"/);
  assert.match(smokeLogo,/id="complete-numerals"/);
  assert.match(smokeLogo,/filter="url\(#complete-420-haze\)"/);
  const textOnly=html.replace(/<(?:img|meta|link)[^>]*>/g,"");
  assert.doesNotMatch(textOnly,/haunted|haunt|ghost towns|spooky/i);
  assert.doesNotMatch(html,/UNREAL VIBES|PICK YOUR REALITY|ON ANOTHER FREQUENCY/i);
});

test("CHEERS and the realistic lit blunt have anchored motion within photographed smoke frames",()=>{
  assert.match(html, /<h1[^>]*aria-label="After cheers, we play\."/);
  assert.match(html, /class="cheers-word">CHEERS,/);
  assert.match(html, /class="cheers-art" src="\/assets\/cheers-real-smoke-blunt\.webp\?v=20261017-smoke-flow4"/);
  assert.match(html, /data-smoke-motion="\/assets\/cheers-real-smoke-blunt-loop\.webp\?v=20261017-smoke-flow4"/);
  assert.doesNotMatch(html,/class="cheers-roll"/);
  assert.doesNotMatch(html,/class="cheers-leaf"/);
  assert.doesNotMatch(html,/src="\/assets\/approved-smoke-cheers\.svg"/);
  assert.match(cheersCss,/\.hero-heading-cheers \.headline-cheers/);
  assert.match(cheersCss,/aspect-ratio:1100\/367/);
  assert.match(cheersCss,/width:min\(5\.85em,100%\)/);
  assert.match(cheersCss,/object-fit:contain/);
  assert.match(cheersCss,/transform:none;translate:none;animation:none/);
  assert.doesNotMatch(cheersCss,/@keyframes cheers-smoke-hover|@keyframes cheers-ember-pulse|translateY\(/);
  assert.match(cheersCss,/prefers-reduced-motion:reduce/);
  assert.match(cheersCss,/html\.fx-off/);
  assert.doesNotMatch(html,/class="cheers-vapor"/);
  for(const width of ["max-width:760px","max-width:420px","max-width:360px"]) assert.ok(cheersCss.includes(width),width);
  const motion=fs.readFileSync(new URL("../assets/cheers-real-smoke-blunt-loop.webp",import.meta.url));
  assert.equal(motion.toString("ascii",8,12),"WEBP");
  assert.ok((motion.toString("latin1").match(/ANMF/g)||[]).length>=20,
    "CHEERS must have many distinct smoke-animation frames instead of CSS pulsing");
});

test("homepage pictures are real, aligned photos; leaf art and old-site leftovers stay removed (owner rulings 2026-12-17)", () => {
  const nug=fs.readFileSync(new URL("../assets/nug-hero.webp",import.meta.url));
  assert.equal(nug.toString("ascii",0,4),"RIFF");
  assert.equal(nug.toString("ascii",8,12),"WEBP");
  assert.ok(nug.length<200000,"nug art must be optimized");
  assert.match(html, /class="hero-nug" src="\/assets\/nug-hero\.webp"/);
  // One approved nug only: the same generated nug must not be reused as filler in other sections.
  assert.equal((html.match(/nug-hero\.webp/g)||[]).length,1,"hero nug must not be reused in the Vibe seal or Hangout card");
  // Vibe seal: a real macro photograph of a bud (Dank Nug Xyren, CC0), not the generated nug.
  assert.match(html, /class="seal-bud-photo" src="\/assets\/photo-bud-macro\.webp"/);
  // Cards: real photographs that depict what each card showcases.
  assert.match(html, /class="hangout-photo" src="\/assets\/photo-hangout-gamescom\.webp"/);
  assert.match(html, /class="dank-shield-photo" src="\/assets\/photo-shield-servers\.webp"/);
  assert.match(html, /class="cinema-photo" src="\/assets\/photo-cinema-drivein\.webp"/);
  assert.doesNotMatch(html, /dank-shield-weedtech-card\.webp/, "generated weed-tech leaf art must stay removed");
  // Dank Cinema is being revived and is not live yet: the card must say so.
  assert.match(html, /COMING BACK SOON \/\/ MOVIE NIGHT/);
  assert.match(html, /class="reality-smoke" src="\/assets\/approved-smoke-420\.svg"/);
  assert.doesNotMatch(html, /approved-leaf\.svg|botanical-leaf\.svg|Potleaf\.jpg|Cannabis-leaf-hemp\.jpg/);
  assert.doesNotMatch(html, /leaf-seal|seal-cannabis-photo|card-foliage-photo|reality-leaf|botanical-foreground/);
  assert.match(css, /\.nug-seal img\.seal-bud-photo\{position:absolute;/);
  const motionCss=read("motion-layer.css");
  assert.match(motionCss, /\.seal-bud-photo\{/);
  assert.doesNotMatch(motionCss, /card-nug-photo|card-smoke-photo/, "Motion layer must not style removed card filler");
  assert.match(motionCss, /\.hero-nug\{[^}]*width:168px;height:168px;object-fit:contain/);
  assert.match(icon, /haunted|ghost|\/svg>/i);
});

test("Motion layer is pinned, gated by existing switches, and fails static", () => {
  const layer = read("motion-layer.js");
  const layerCss = read("motion-layer.css");
  assert.match(html, /src="\/motion-vendor\.js\?v=20261217-motion1"/);
  assert.doesNotMatch(html, /cdn\.jsdelivr\.net\/npm\/motion/);
  const vendor = read("motion-vendor.js");
  assert.ok(vendor.includes("11.18.2"), "vendored Motion must be the pinned 11.18.2 build");
  assert.ok(vendor.includes("Motion"), "vendored Motion UMD global missing");
  assert.match(html, /src="\/motion-layer\.js\?v=20261217-motion2"/);
  assert.match(html, /href="\/motion-layer\.css\?v=20261217-motion2"/);
  for (const token of ["window.Motion", "prefers-reduced-motion", "saveData", "fx-off", "MutationObserver", "inView", "stagger"]) {
    assert.ok(layer.includes(token), "motion-layer.js missing " + token);
  }
  assert.doesNotMatch(layerCss, /\.reveal\{[^}]*opacity:0|\.entrance\{[^}]*opacity:0/,
    "motion layer CSS must never hide content by default");
});

test("Motion effects polish: photo treatment, upgraded reveals, row draw, CTA shine", () => {
  const layer = read("motion-layer.js");
  const layerCss = read("motion-layer.css");
  for (const token of ["kenBurns", "startKb", "stopKb", "repeatType: \"mirror\"",
    "blur(6px)", "section-kicker", "--row-line", "borderTopColor", "card-visual img"]) {
    assert.ok(layer.includes(token), "motion-layer.js missing effects token " + token);
  }
  assert.ok(layer.includes(".lobby-brand-banner img"), "Ken Burns must target the banner photograph");
  assert.ok(layer.includes("#lounge-scene-photo"), "Ken Burns must target the lounge photograph");
  assert.ok(layer.includes("min-width: 1101px"), "lounge Ken Burns must stay inside its clipped desktop frame");
  assert.match(layerCss, /html\.motion-on \.proof-rows span::before\{[^}]*scaleY\(var\(--row-line,1\)\)/,
    "manifesto row border draw must be driven by --row-line and gated on motion-on");
  assert.match(layerCss, /html\.motion-on \.cta-primary::after\{[^}]*translateX\(-130%\)/,
    "CTA shine must start off-canvas and be gated on motion-on");
  assert.match(layerCss, /@media \(hover:hover\) and \(pointer:fine\)\{[^}]*\.cta-primary:hover::after\{[^}]*translateX\(130%\)/,
    "CTA shine sweep must only run for hover-capable fine pointers");
  assert.match(layerCss, /html\.fx-off \.cta-primary::after\{display:none\}/,
    "CTA shine must disappear when effects are off");
});

test("photo-real smoke moves in raster frames, with a clean text header and preserved lower banner", () => {
  assert.match(html,/class="logo brand-lockup"/);
  assert.match(html,/class="[^"]*brand-lockup__the">THE<\/span>/);
  assert.match(html,/class="[^"]*brand-lockup__lobby">LOBBY<\/span>/);
  assert.match(html,/class="brand-smoke-image" src="\/assets\/lobby-smoke-420-still\.webp\?v=20261017-smoke-flow4"/);
  assert.match(html,/data-smoke-motion="\/assets\/lobby-smoke-420-loop\.webp\?v=20261017-smoke-flow4"/);
  assert.match(html,/src="\/smoke-brand\.js"/);
  assert.match(arcadePage,/class="brand brand-lockup brand-lockup--arcade"/);
  assert.match(arcadePage,/data-smoke-motion="\/assets\/lobby-smoke-420-loop\.webp\?v=20261017-smoke-flow4"/);
  assert.doesNotMatch(html,/class="brand-wordmark-image"/);
  assert.doesNotMatch(arcadePage,/class="brand brand-image"/);
  assert.match(brandCss,/\.brand-lockup__smoke/);
  assert.match(brandCss,/@media\s*\(max-width:760px\)/);
  assert.match(html,/class="lobby-brand-banner"/);
  assert.match(html,/src="\/assets\/photo-banner-lan\.webp"/, "homepage banner is a real LAN-party photograph now");
  assert.doesNotMatch(html,/lobby-brand-banner[\s\S]{0,400}the420lobby-neon-lounge/, "generated neon-lounge banner must not return to the homepage");
  assert.match(html,/aria-label="The 420 Lobby home"/);
  assert.match(html,/ENTER THE LOBBY<\/span>/);
  assert.match(html,/class="hero-wisp wisp-a" src="\/assets\/approved-left-smoke\.svg"/, "the Motion layer smoke wisps are the one hero smoke treatment");
  assert.doesNotMatch(html,/hero-smoke-trail|smoke-foreground/, "old-site duplicate smoke layers stay removed");
  assert.match(html,/class="fx-switch"/);
  const animated=fs.readFileSync(new URL("../assets/lobby-smoke-420-loop.webp",import.meta.url));
  const poster=fs.readFileSync(new URL("../assets/lobby-smoke-420-still.webp",import.meta.url));
  for(const asset of [animated,poster]){
    assert.equal(asset.toString("ascii",0,4),"RIFF");
    assert.equal(asset.toString("ascii",8,12),"WEBP");
  }
  assert.ok(animated.includes(Buffer.from("ANIM")) && (animated.toString("latin1").match(/ANMF/g)||[]).length>=30,"must have many real smoke-flow frames, not a bobbing sprite");
  assert.ok(animated.length>100000 && animated.length<2000000,"real animation should be mobile-friendly");
  assert.ok(poster.length<100000,"reduced-motion still must be lightweight");
  assert.match(smokeLogo,/Smoke-formed 420 lettering/); // legacy source is retained, never used in header
  assert.doesNotMatch(brandCss,/translateY\(|animation:[^;]*bounce/);
  assert.match(brandCss,/width:clamp\(110px,37vw,148px\)/);
});

test("Dank Shield is semantic responsive content, not a stretched poster", () => {
  const redesign=read("lobby-redesign.css");
  assert.ok(html.includes('class="dank-shield-photo" src="/assets/photo-shield-servers.webp"'),"Shield card uses the real server-room photograph");
  assert.ok(!html.includes('dank-shield-logo.avif'),"old uploaded Shield image must not be displayed");
  assert.ok(!html.includes('dank-shield-weedtech-card.webp'),"generated weed-tech leaf art must not be displayed");
  const art=fs.readFileSync(new URL("../assets/photo-shield-servers.webp",import.meta.url));
  assert.ok(art.length>4000&&art.length<400000,"optimized Shield card photo must be present and lightweight");
  assert.equal(art.toString("ascii",0,4),"RIFF");
  assert.equal(art.toString("ascii",8,12),"WEBP");
  assert.ok(!html.includes('file_00000000b25c822f94a1d2b422440108.png'));
  assert.ok(html.includes('class="shield-feature-art"'));
  assert.ok(html.includes('class="shield-feature-copy"'));
  assert.ok(html.includes('id="shield-title"'));
  assert.ok(html.includes("02 // PROTECTION · VERIFICATION · MODERATION"));
  assert.ok(html.includes("PROTECT THE LOBBY"));
  assert.ok(html.includes('class="card-link shield-card-link" href="https://discord.gg/the420lobby"'));
  assert.ok(html.includes('href="/lobby-redesign.css?v=20261022-home-audit1"'));
  for (const rule of [".experience-grid>.shield-card{display:flex!important",
    ".hero-content", ".arcade-layout", ".community-proof .proof-grid",
    "@media(max-width:1100px)", "@media(max-width:760px)", "@media(max-width:460px)"])
    assert.ok(redesign.includes(rule), "missing responsive rule: " + rule);
});

test("experience cards use real licensed media and a unified design",()=>{
  const redesign=read("lobby-redesign.css");
  assert.match(html,/class="cinema-photo" src="\/assets\/photo-cinema-drivein\.webp"/);
  assert.doesNotMatch(html,/Empty_Movie_Theater|Minecraft_Beta/, "hotlinked mismatched photos stay removed");
  assert.doesNotMatch(html,/wikimedia\.org/, "homepage pictures are self-hosted, not hotlinked");
  assert.doesNotMatch(html,/class="film-reel"|class="voxel-scape"|class="cinema-beam"/);
  assert.match(redesign,/\.experience-card \.card-visual,\.experience-grid>\.shield-card \.shield-feature-art\{/);
  assert.match(redesign,/\.experience-card \.card-body h3,\.shield-feature-copy h3\{/);
  for(const text of ["GET MOVIE-NIGHT UPDATES","PROTECT THE LOBBY"])assert.ok(html.includes(text));
  assert.doesNotMatch(css,/Approved Dank Shield poster/);
});

test("all advertised community experiences remain present", () => {
  for(const id of ["main","vibe","experiences","after-dark","join"])assert.match(html,new RegExp('id="'+id+'"'));
  for(const term of ["DANK","SHIELD","CINEMA","VOICE"])assert.ok(html.toUpperCase().includes(term),term);
  for(const term of ["MINECRAFT","BEDROCK"])assert.ok(!html.toUpperCase().includes(term),"retired server must not be advertised: "+term);
  assert.equal((html.match(/<article class="experience-card/g)||[]).length,3);
  assert.equal((html.match(/class="card-body"/g)||[]).length,2, "Other cards retain HTML content");
  assert.equal((html.match(/class="shield-feature-copy"/g)||[]).length,1,"Shield has readable text, not text baked into an image");
});

test("internal anchors resolve and IDs are unique", () => {
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
  assert.equal(ids.length,new Set(ids).size,"duplicate id");
  for(const [,id] of html.matchAll(/\bhref="#([^"]+)"/g)) assert.ok(ids.includes(id),"missing #"+id);
});

test("website outbound links go only to Discord and the owned arcade hostname", () => {
  const outgoing=[...html.matchAll(/<a\b[^>]*\bhref="(https?:[^"]+)"[^>]*>/g)];
  const urls=outgoing.map(([,url])=>url);
  const discord="https://discord.gg/the420lobby", arcade="https://arcade.the420lobby.com/";
  assert.equal(urls.filter(url=>url===discord).length,7);
  assert.ok(urls.includes(arcade),"main navigation must reach the arcade hostname");
  assert.doesNotMatch(html,/https:\/\/github\.com\//i,"source repository must not appear on public website");
  for(const [tag,url] of outgoing){
    assert.ok([discord,arcade,arcade+"#leaderboard"].includes(url),"unexpected external destination: "+url);
    if(url===discord){
      assert.match(tag,/target="_blank"/);
      assert.match(tag,/rel="noopener noreferrer"/);
    }
  }
});

test("does not invent server stats, Minecraft addresses, or Discord API credentials", () => {
  assert.doesNotMatch(html,/212\.192\.28\.160|25571|25845|minecraft:\/\/|bedrock:\/\//);
  assert.doesNotMatch(html,/live member count|online members: \d+|discord bot token|api token/i);
  assert.doesNotMatch(html,/Minecraft/, "no Minecraft server exists to publish details for");
});

test("WebGL renders custom atmospheric shader and degrades gracefully", () => {
  assert.doesNotThrow(()=>new vm.Script(renderer));
  for(const token of ["webglcontextlost","webglcontextrestored","getContext(\"webgl\"","createShader","createProgram","fbm(","requestAnimationFrame","cancelAnimationFrame","visibilitychange","prefers-reduced-motion","saveData","setEnabled"]) {
    assert.ok(renderer.includes(token), "missing "+token);
  }
  assert.doesNotMatch(renderer,/smoothstep\(1\.6,\.2/);
  assert.match(html,/id="depth-canvas"/);
  assert.equal((html.match(/id="depth-canvas"/g)||[]).length,1);
});

test("interaction controller preserves useful controls and reduced motion", () => {
  assert.doesNotThrow(()=>new vm.Script(client));
  for(const token of ["aria-expanded","menu-toggle","scroll-progress","LobbyAtmosphere","reduced-motion","saveData","IntersectionObserver","interactive-card"]) {
    assert.ok(client.includes(token), "missing "+token);
  }
  assert.match(html,/id="menu-toggle"[^>]*aria-controls="primary-nav"/);
  assert.match(html,/id="fx-toggle"[^>]*aria-pressed="true"/);
  assert.match(html,/class="skip-link"/);
});

test("CSS has original experience layout and mobile/performance fallbacks",()=>{
  for(const item of [".hero-scene",".reality-smoke",".scene-cobweb",".experience-card",".reality-section",".reality-prism",".reality-slit",".logo-smoke",".join",".fx-off","prefers-reduced-motion","@media(max-width:760px)","@media(hover:none)"])assert.ok(css.includes(item),item);
  assert.doesNotMatch(css,/\.portal-ring|--magenta:/);
  assert.match(css,/grid-template-columns:repeat\(12,minmax\(0,1fr\)\)/);
  assert.match(css,/experience-card:nth-child\(4n\+1\)/);
  assert.match(css,/experience-card:nth-child\(n\)\{grid-column:1/);
  assert.match(css,/\.entrance,\.reveal\{opacity:1;/);
  const noComments=css.replace(/\/\*[\s\S]*?\*\//g,"").replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,"");
  let depth=0;
  for(const c of noComments){if(c==="{")depth++;if(c==="}")depth--;assert.ok(depth>=0,"extra CSS brace");}
  assert.equal(depth,0);
});

test("the homepage remains a build-free static shell", () => {
  assert.match(html,/<link rel="stylesheet" href="\/styles\.css\?v=20261016-shieldmobile29">/);
  assert.match(html,/<link rel="stylesheet" href="\/sesh-signal-v3\.css">/);
  assert.match(html,/<link rel="stylesheet" href="\/cheers-hero-v1\.css\?v=[^"]+">/);
  assert.match(html,/<script defer src="\/script\.js\?v=20261018-tablet-nav3"><\/script>/);
  assert.match(html,/<script defer src="\/visual-engine\.js"><\/script>/);
  assert.doesNotMatch(html,/https?:\/\/cdn\..*\/.*\.js/);
});
test("Sesh Signal is an actual arcade game section, not a placeholder", () => {
  assert.match(html,/id="sesh-signal"/);
  assert.match(html,/id="sesh-stage"/);
  assert.match(html, /class="arcade-machine" aria-label="Sesh Signal mini-game"/);
  assert.doesNotMatch(html,/class="arcade-machine reveal"/);
  assert.match(html,/id="sesh-start"/);
  assert.match(html,/id="sesh-pause"[^>]*disabled/);
  assert.match(html,/id="sesh-boost"[^>]*disabled/);
  assert.match(html,/id="sesh-share"[^>]*disabled/);
  assert.match(html,/id="sesh-sound"/);
  assert.match(html,/id="sesh-target-layer"/);
  assert.match(html,/id="sesh-overlay"/);
  assert.match(html,/id="sesh-best"/);
  assert.match(html,/id="sesh-score"/);
  assert.match(html,/id="sesh-announcement"[^>]*role="status"/);
  assert.match(html,/href="https:\/\/arcade\.the420lobby\.com\/"/);
  assert.match(html,/src="\/sesh-loader.js"/);
  assert.doesNotMatch(html, /<script[^>]*src="\/sesh-signal\.js"/);
  assert.match(html,/No real-world prizes or Discord roles/);
  assert.doesNotMatch(html,/Your best score stays on your device|No account required/);
  assert.match(html,/Discord/i);
  assert.match(html, /id="sesh-start"[^>]*disabled/);
  assert.doesNotMatch(html,/online members:\s*\d+|discord bot token|25571|25845/i);
});

test("Sesh Signal requires an authenticated server run and records input rather than trusting client scores", () => {
  const api = read("arcade-api.js");
  const loader = read("sesh-loader.js");
  for (const feature of ["/api/session", "/api/runs", "X-CSRF-Token", "csrfToken", "elapsedMs", "events"]) {
    assert.ok(api.includes(feature), "missing secure game API feature: " + feature);
  }
  for (const feature of ["createEngine", "startAuthenticatedRun", "saveAuthenticatedRun"]) {
    assert.ok(game.includes(feature), "missing verified game feature: " + feature);
  }
  assert.doesNotMatch(game, /localStorage|DISCORD_CLIENT_SECRET|client_secret/);
  assert.match(loader, /if \(!session\.user\)/);
  assert.match(loader, /start\.disabled = true/);
  assert.match(loader, /script\.src = '\/sesh-signal\.js'/);
  assert.match(game, /visibilitychange|document\.hidden/);
});

test("custom arcade styling supports touch, keyboard, and phones", () => {
  for(const selector of [
    ".sesh-arcade", ".arcade-layout", ".arcade-machine",
    ".sesh-target-layer", ".sesh-overlay[hidden]", ".sesh-item",
    ".sesh-item--clean-glass", ".sesh-item--hazard", ".sesh-item-art", ".sesh-stage.chill-mode",
    "@media(max-width:350px)", "prefers-reduced-motion"
  ]) assert.ok(arcadeCss.includes(selector), "missing arcade style "+selector);
  assert.match(arcadeCss,/touch-action:manipulation/);
  assert.match(arcadeCss,/\.arcade-screenreader/);
});


test("arcade CSS is independently versioned and not hidden in stale global styles", () => {
  assert.match(html, /href="\/styles\.css\?v=20261016-shieldmobile29">[\s\S]*href="\/sesh-signal-v3\.css">/);
  assert.match(arcadeCss,/\.sesh-arcade\{/);
  assert.match(arcadeCss,/\.sesh-stage\{/);
  assert.match(arcadeCss,/\.arcade-machine\{/);
  assert.doesNotMatch(css,/\.sesh-arcade\{/);
  const allLinks = [...html.matchAll(/<link\b[^>]*\brel="stylesheet"[^>]*>/g)];
  assert.ok(allLinks.some(m=>m[0].includes("/sesh-signal-v3.css")),"independent arcade stylesheet not linked");
  let depth = 0;
  for (const ch of arcadeCss.replace(/\/\*[\s\S]*?\*\//g,"").replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,"")) {
    if(ch === "{") depth++;
    if(ch === "}") depth--;
    assert.ok(depth >= 0,"arcade CSS has unmatched closing brace");
  }
  assert.equal(depth,0,"arcade CSS has unmatched opening brace");
});


test("all Arcade game accessories are represented by photographs, not SVG props", () => {
  const media=read("shared/arcade-media.mjs");
  const mini=read("arcade-games.js");
  const arcade=read("arcade-classic.html");
  const polish=read("arcade-premium.css");
  for(const id of ["lighter","grinder","papers","clean-glass","broken-bong","broken-pipe","leaf","bong"]){
    assert.ok(media.includes(id+":" )||media.includes('"'+id+'":'),"missing photograph: "+id);
  }
  assert.match(media,/createPhoto/);
  assert.match(game,/media\?\.createPhoto/);
  assert.match(game,/sesh-item-caption/);
  assert.doesNotMatch(game,/createElementNS\("http:\/\/www\.w3\.org\/2000\/svg","svg"\)/);
  assert.doesNotMatch(mini,/createElementNS|sesh-gear\.svg/);
  assert.match(mini,/createPhoto\(kind/);
  assert.match(arcade,/src="\/assets\/photo-hangout-gamescom\.webp"/);
  assert.doesNotMatch(arcade,/the420lobby-neon-lounge/,"generated neon-lounge artwork must not return to the arcade");
  assert.match(polish,/photo-hangout-gamescom\.webp/,"game-card and mini-board backgrounds are the real Gamescom photograph");
  assert.match(polish,/photo-lounge-arcade\.webp/,"arcade Sesh stage background is the real gaming-room photograph");
  assert.doesNotMatch(polish,/the420lobby-neon-lounge/,"generated neon-lounge artwork must not return to arcade styling");
  const seshPhoto=read("sesh-photo.css");
  assert.match(seshPhoto,/photo-lounge-arcade\.webp/,"homepage Sesh stage background is the real gaming-room photograph");
  assert.doesNotMatch(seshPhoto,/the420lobby-neon-lounge/,"generated neon-lounge artwork must not return to the homepage Sesh stage");
  assert.doesNotMatch(arcade,/class="gear-collage"|class="memory-collage"|class="timing-orbit"|src="\/assets\/arcade-night\.svg"/);
  assert.equal((arcade.match(/class="game-card-photo"/g)||[]).length,3);
  assert.match(polish,/\.sesh-item-photo/);
  assert.match(polish,/\.mini-art-photo/);
  assert.match(polish,/prefers-reduced-motion/);
  assert.match(html,/COLLECT USEFUL GEAR/);
  assert.match(html,/AVOID BROKEN GLASS/);
  assert.match(html,/<details class="arcade-help">/);
  for(const name of ["lighter","grinder","papers"])assert.match(html,new RegExp('data-kit="'+name+'"'));
  assert.match(game,/querySelectorAll\("\.sesh-kit-tracker \[data-kit\]"\)/);
});

test("shared verified rules preserve Sesh Signal kit bonuses and glass hazards", () => {
  const rules = read("shared/arcade-rules.mjs");
  for (const term of ["sesh-signal", "green-room-match", "bong-blitz", "lighter", "grinder", "papers", "clean-glass", "broken-bong", "broken-pipe"]) {
    assert.ok(rules.includes(term), "missing shared rules: " + term);
  }
  for (const selector of [".sesh-item--hazard::after", ".arcade-controls{display:grid", ".arcade-play"]) {
    assert.ok(arcadeCss.includes(selector), "missing accessible game style: " + selector);
  }
});

test("the full arcade preserves community links and provides accessible Discord gates", () => {
  const page = read("arcade-classic.html");
  for (const feature of ["THE", "LOBBY", "Discord", "Sesh Signal", "Green Room", "Bong Blitz", "Minecraft", "Cinema"]) {
    assert.ok(page.toLowerCase().includes(feature.toLowerCase()), "arcade missing " + feature);
  }
  for (const id of ["login-dialog", "game-dialog", "game-stage", "leaderboard-rows", "profile-content"]) {
    assert.match(page, new RegExp('id="' + id + '"'));
  }
  const ids = [...page.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(ids.length, new Set(ids).size, "arcade IDs must remain unique");
  for (const [,id] of page.matchAll(/\bhref="#([^"]+)"/g)) assert.ok(ids.includes(id), "missing arcade #" + id);
  assert.match(page, /class="skip-link"/);
  assert.match(page, /<dialog/);
  assert.match(page, /href="\/auth\/discord/);
  assert.match(page, /src="\/arcade-app\.js\?v=20261018-arcade-upgrade2"/);
  assert.match(html, /href="https:\/\/arcade\.the420lobby\.com\/"/);
});

test("frontend code never contains Discord secrets or stores authentication tokens", () => {
  for (const path of ["index.html", "arcade.html", "arcade-classic.html", "arcade-app.js", "arcade-api.js", "arcade-games.js", "sesh-signal.js", "sesh-loader.js", "script.js"]) {
    const source = read(path);
    assert.doesNotMatch(source, /DISCORD_CLIENT_SECRET|client_secret\s*[:=]|discordAccessToken|access_token\s*[:=]|refresh_token\s*[:=]/i, path + " exposes an OAuth secret or token");
    assert.doesNotMatch(source, /(?:localStorage|sessionStorage)\.(?:setItem|getItem)\([^)]*(?:token|session|auth)/i, path + " stores browser-readable authentication state");
  }
});

test("arcade styles support keyboard focus, reduced motion and narrow screens", () => {
  const styles = read("arcade.css") + read("arcade-games.css");
  assert.match(styles, /focus-visible/);
  assert.match(styles, /prefers-reduced-motion/);
  assert.match(styles, /@media/);
  assert.match(styles, /touch-action/);
  let depth = 0;
  for (const character of styles.replace(/\/\*[\s\S]*?\*\//g, "").replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, "")) {
    if (character === "{") depth++;
    if (character === "}") depth--;
    assert.ok(depth >= 0, "unmatched arcade CSS closing brace");
  }
  assert.equal(depth, 0, "unmatched arcade CSS opening brace");
});


test("lounge room buttons switch between four real scenes, not one fixed background",()=>{
  const lounge=read("lounge.js"),styles=read("lounge.css");
  const buttons=[...html.matchAll(/<button\b[^>]*class="lounge-hotspot lounge-hotspot--[^"]+"[^>]*>/g)].map(m=>m[0]);
  assert.equal(buttons.length,4,"there must be exactly four selectable scenes");
  const sceneImages=buttons.map(button=>button.match(/data-room-image="([^"]+)"/)?.[1]);
  assert.ok(sceneImages.every(Boolean),"every scene must have a real image");
  assert.equal(new Set(sceneImages).size,4,"the four scenes must not all use the same photograph");
  for(const button of buttons){
    assert.match(button,/data-room-key="[^"]+"/);
    assert.match(button,/data-room-alt="[^"]+"/);
  }
  assert.match(html,/<img\b[^>]*id="lounge-scene-photo"/);
  assert.match(lounge,/sceneImage\.setAttribute\("src",nextImage\)/);
  assert.match(lounge,/sceneImage\.alt=button\.dataset\.roomAlt/);
  assert.match(lounge,/sceneImage\.addEventListener\("error"/);
  assert.doesNotMatch(styles,/\.lounge-scene-photo\{[^}]*background:[^}]*url\(/,
    "do not render the same hardcoded photo over every selection");
  const credits=read("credits.html");
  for(const source of ["The best gaming room","Autokino in Tübingen kurz vor Filmbeginn","Cs gamer","Cuz We All Love To Play Video Games","Blizzard Overwatch Gamescom gaming","PartyLAN","NOIRLab HQ Server Racks","Dank Nug Xyren"])
    assert.ok(credits.includes(source),"missing attribution: "+source);
});

test("tablet nav cannot appear open by CSS alone or remain open on browser restoration",()=>{
  const reset=read("script.js");
  const design=read("lobby-redesign.css");
  assert.match(design, /@media \(min-width:761px\) and \(max-width:1050px\)/);
  assert.match(design,/\.site-header \.header-shell \.desktop-nav:not\(\.open\)\{display:none\}/);
  assert.match(design,/\.site-header \.header-shell \.desktop-nav\.open\{/);
  assert.match(reset,/window\.addEventListener\("pageshow", closeMenu\)/);
  assert.match(reset,/document\.addEventListener\("pointerdown"/);
  assert.match(html,/src="\/script\.js\?v=20261018-tablet-nav3"/);
  assert.match(html,/lobby-redesign\.css\?v=20261022-home-audit1/);
});

test("Green Room's six pair photos are visually unique, including glass pipe vs bong",async()=>{
  const {ITEM_PHOTOS}=await import("../shared/arcade-media.mjs");
  const kinds=["lighter","grinder","papers","clean-glass","leaf","bong"];
  for(const kind of kinds)assert.ok(ITEM_PHOTOS[kind]?.startsWith("https://"),kind+" missing real photo");
  assert.equal(new Set(kinds.map(kind=>ITEM_PHOTOS[kind])).size,6,
    "Memory pairs must never share the same visual asset");
  assert.match(ITEM_PHOTOS["clean-glass"],/Small_blown_glass_pipe/);
  assert.match(ITEM_PHOTOS.bong,/Glassbonggreen/);
  const mini=read("arcade-games.js"),css=read("arcade-premium.css");
  assert.match(mini,/Blue glass hand pipe/);
  assert.match(mini,/Green glass bong/);
  for(const id of ["mini-progress","mini-action-strip","mini-sound"])assert.ok(mini.includes(id));
  assert.match(css,/mini-card\[data-kind="clean-glass"\]/);
  assert.match(css,/mini-card\[data-kind="bong"\]/);
  assert.match(read("sesh-photo.css"),/sesh-pickup-feedback/);
  assert.match(read("sesh-signal.js"),/displayPickup/);
});


test("Arcade artwork preserves complete source proportions on every device",()=>{
  const page=read("arcade-classic.html"),visual=read("arcade-premium.css");
  assert.match(page,/href="\/arcade-premium\.css\?v=20261018-full-artwork3"/);
  assert.match(visual,/\.hero-art img\{[^}]*height:auto;[^}]*object-fit:contain/);
  assert.match(visual,/\.arcade-hero \.hero-art img\{[^}]*height:auto;object-fit:contain/);
  assert.match(visual,/\.game-art \.game-card-photo\{[^}]*object-fit:contain/);
  const mobileCss=visual.split("@media(max-width:560px)")[1]?.split("@media(prefers-reduced-motion")[0];
  assert.match(mobileCss,/\.hero-art\{[^}]*aspect-ratio:auto/);
  const tabletCss=visual.split("@media(min-width:561px) and (max-width:950px)")[1]?.split("@media(min-width:951px)")[0];
  assert.match(tabletCss,/\.arcade-hero \.hero-art\{[^}]*aspect-ratio:auto/);
  assert.doesNotMatch(visual,/\.hero-art(?: img)?\{[^}]*aspect-ratio:1\.(?:33|65|7)/);
  assert.doesNotMatch(visual,/\.game-art \.game-card-photo\{[^}]*object-fit:cover/);
});


test("CHEERS Spark Relay replaces passive countdown with playable ten-beat co-op stage",()=>{
  const html=read("index.html"),client=read("lounge.js"),styles=read("lounge.css"),app=read("functions/_lib/app.mjs");
  for(const id of ["spark-relay","spark-arena","lounge-spark-button","spark-target-countdown","spark-score","spark-combo",
    "spark-record","spark-captured","spark-round-track","lounge-cheers-join","lounge-cheers-participants","lounge-cheers-clock"])
    assert.match(html,new RegExp('id="'+id+'"'),"Missing Spark Relay widget: "+id);
  assert.equal((html.match(/class="spark-step" data-beat="/g)||[]).length,10);
  assert.match(html,/SPARK RELAY/);
  assert.match(html,/cheers-real-smoke-blunt-loop\.webp/);
  assert.match(client,/\/api\/cheers\/spark/);
  assert.match(client,/csrfToken:auth\.csrfToken/);
  assert.match(client,/sessionStorage/);
  assert.match(styles,/prefers-reduced-motion:reduce/);
  assert.match(styles,/html\.fx-off \.spark-ember/);
  assert.doesNotMatch(html.slice(html.indexOf('id="spark-relay"'),html.indexOf('id="spark-relay"')+6000),/<svg\b/i);
  assert.match(app,/path === "\/api\/cheers\/spark"/);
  assert.doesNotMatch(client,/Math\.random\(\).*score|fakeMembers|fakeCount/);
});


test("CHEERS game has its own discoverable section and a usable first-time guide",()=>{
  const page=read("index.html"),css=read("lounge.css"),js=read("lounge.js");
  const loungeEnd=page.indexOf('</section>',page.indexOf('id="interactive-lounge"'));
  const gameStart=page.indexOf('id="cheers-game"'),arcadeStart=page.indexOf('id="sesh-signal"');
  assert.ok(loungeEnd>0&&gameStart>loungeEnd&&arcadeStart>gameStart,
    "Spark Relay belongs between the room lounge and the regular Arcade");
  assert.equal((page.match(/id="spark-relay"/g)||[]).length,1);
  assert.equal((page.match(/class="lounge-cheers-art"/g)||[]).length,1,
    "Keep one copy of approved CHEERS photography");
  assert.ok(page.indexOf('id="lounge-cheers-join"')<page.indexOf('id="spark-arena"'),
    "Start/Join must be visible above the playfield");
  assert.match(page,/id="cheers-how-title"/);
  assert.equal((page.match(/class="cheers-step-number"/g)||[]).length,3);
  assert.match(page,/id="spark-presence-leave"/);
  assert.match(page,/href="#spark-relay">OPEN THE CHEERS GAME/);
  assert.match(page,/class="spark-quick-rules"/);
  assert.match(page,/CALL THE CREW/);
  assert.match(page,/LOOK FOR PLAYERS/);
  assert.match(css,/\.cheers-feature-grid\{display:grid/);
  assert.match(css,/@media\(max-width:760px\)/);
  assert.match(css,/\.cheers-feature \.spark-relay\{order:0\}/);
  assert.match(js,/offlineButton\.addEventListener\("click"/);
  assert.match(js,/await publishPresence\(true,!looking\)/);
  assert.match(js,/await publishPresence\(false,false\)/);
  assert.doesNotMatch(page,/href="https:\/\/discord\.gg\/the420lobby"[^>]*>[^<]*CALL THE CREW/i,
    "Do not imply the website directly invokes the Discord role ping");
});

test("homepage navigation contrast and account-linked score copy stay consistent",()=>{
  const homeCss=read("lobby-redesign.css");
  assert.match(html,/href="\/lobby-redesign\.css\?v=20261022-home-audit1"/);
  assert.ok(html.indexOf("/lobby-redesign.css")>html.indexOf("/styles.css"),
    "authoritative redesign sheet should load after the legacy base");
  assert.match(homeCss,/\.desktop-nav \.nav-join\{/);
  assert.match(homeCss,/color:#0a1b0e/);
  assert.match(homeCss,/background:var\(--lime\)/);
  assert.match(homeCss,/:focus-visible/);
  assert.match(homeCss,/max-height:min\(75svh,540px\)/);
  assert.doesNotMatch(html,/Three quick games, real verified high scores/);
  assert.match(html,/Three quick games, Discord-linked community scores/);
});

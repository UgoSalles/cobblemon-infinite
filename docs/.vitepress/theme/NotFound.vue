<script setup lang="ts">
import { withBase } from 'vitepress'
const art = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png'
const leaves = Array.from({ length: 14 }, (_, i) => ({
  l: (i * 37 + 8) % 100, d: 6 + (i % 5) * 1.6, s: 0.6 + (i % 4) * 0.25, w: -((i * 1.3) % 9)
}))
</script>

<template>
  <div class="nf">
    <span v-for="(f, i) in leaves" :key="i" class="nf-leaf"
      :style="{ left: f.l + '%', animationDuration: f.d + 's', animationDelay: f.w + 's', '--s': f.s }" />
    <div class="nf-stage">
      <div class="nf-num" aria-hidden="true">
        <span>4</span>
        <span class="nf-zero"><i /></span>
        <span>4</span>
      </div>
      <div class="nf-mon">
        <img :src="art" alt="Bulbizarre" width="220" height="220" />
        <span class="nf-shadow" />
      </div>
      <div class="nf-grass" aria-hidden="true">
        <b v-for="n in 9" :key="n" :style="{ '--i': n }" />
      </div>
    </div>
    <h1 class="nf-title">Page introuvable</h1>
    <p class="nf-text">Bulbizarre a cherché partout, mais cette page n'existe pas (ou plus).<br>Retournez à l'accueil ou lancez la recherche.</p>
    <div class="nf-actions">
      <a class="nf-btn nf-main" :href="withBase('/')">Retour à l'accueil</a>
      <a class="nf-btn" :href="withBase('/Premiers-pas')">Premiers pas</a>
      <a class="nf-btn" :href="withBase('/Pokemon')">Où trouver un Pokémon</a>
    </div>
  </div>
</template>

<style>
.nf { position: relative; overflow: hidden; min-height: calc(100vh - var(--vp-nav-height)); padding: 64px 24px 80px; text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: center;
  background: radial-gradient(ellipse at 50% 30%, rgba(95, 190, 110, .20), transparent 60%), var(--vp-c-bg); }
.nf-stage { position: relative; width: min(520px, 92vw); height: 270px; margin-bottom: 8px; }
.nf-num { position: absolute; inset: 0; display: flex; justify-content: center; align-items: center; gap: 6px;
  font-size: clamp(120px, 26vw, 210px); font-weight: 900; line-height: 1; letter-spacing: -.04em; color: var(--vp-c-brand-1); }
.nf-num span { display: inline-block; opacity: 0; transform: translateY(40px) scale(.6) rotate(-8deg); animation: nf-pop .7s cubic-bezier(.2, 1.4, .4, 1) forwards; }
.nf-num span:first-child { animation-delay: 1.15s; }
.nf-num span:last-child { animation-delay: 1.35s; transform: translateY(40px) scale(.6) rotate(8deg); }
.nf-zero { width: 1em; height: 1em; position: relative; animation-delay: 1.25s !important; }
.nf-zero i { position: absolute; inset: .14em .1em; border-radius: 50%; border: .13em solid #5fbe6e; border-top-color: var(--vp-c-brand-1); animation: nf-spin 6s linear 2s infinite; }
.nf-mon { position: absolute; left: 50%; bottom: 14px; width: 190px; margin-left: -95px; z-index: 2; animation: nf-rise 1.1s cubic-bezier(.2, 1.3, .35, 1) .1s both; }
.nf-mon img { width: 100%; height: auto; display: block; filter: drop-shadow(0 12px 14px rgba(0, 0, 0, .25)); transform-origin: 50% 100%; animation: nf-bob 3.2s ease-in-out 1.3s infinite; }
.nf-shadow { position: absolute; left: 15%; right: 15%; bottom: -6px; height: 14px; border-radius: 50%; background: rgba(0, 0, 0, .25); filter: blur(5px); animation: nf-shad 3.2s ease-in-out 1.3s infinite; }
.nf-grass { position: absolute; left: 0; right: 0; bottom: 0; height: 56px; z-index: 3; display: flex; justify-content: center; align-items: flex-end; }
.nf-grass b { width: 14px; height: calc(24px + (var(--i) % 4) * 9px); margin: 0 -2px; background: linear-gradient(#7ad37f, #3e9c52); border-radius: 100% 0 0 0; transform-origin: 50% 100%; transform: rotate(calc((var(--i) - 5) * 7deg)); animation: nf-sway 2.6s ease-in-out calc(var(--i) * -.3s) infinite; }
.nf-title { margin: 6px 0 0; font-size: clamp(28px, 5vw, 40px); border: 0; letter-spacing: -.02em; animation: nf-fade .8s ease 1.7s both; }
.nf-text { max-width: 480px; margin: 12px auto 0; color: var(--vp-c-text-2); line-height: 1.7; animation: nf-fade .8s ease 1.9s both; }
.nf-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 26px; animation: nf-fade .8s ease 2.1s both; }
.nf-btn { padding: 10px 20px; border-radius: 999px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg-soft); color: var(--vp-c-text-1); font-weight: 600; text-decoration: none; transition: transform .2s, box-shadow .2s, border-color .2s; }
.nf-btn:hover { transform: translateY(-3px); border-color: var(--vp-c-brand-1); box-shadow: 0 8px 18px rgba(0, 0, 0, .14); }
.nf-main { background: var(--vp-c-brand-1); border-color: var(--vp-c-brand-1); color: #fff; }
.nf-leaf { position: absolute; top: -30px; width: 16px; height: 22px; border-radius: 100% 0 100% 0; background: linear-gradient(135deg, #8be08f, #3e9c52); opacity: .55; transform: scale(var(--s)); animation: nf-fall linear infinite; pointer-events: none; }
@keyframes nf-pop { to { opacity: 1; transform: none; } }
@keyframes nf-rise { from { transform: translateY(150px) scale(.4); opacity: 0; } to { transform: none; opacity: 1; } }
@keyframes nf-bob { 0%, 100% { transform: translateY(0) scale(1, 1); } 45% { transform: translateY(-14px) scale(.98, 1.03); } 60% { transform: translateY(0) scale(1.04, .96); } }
@keyframes nf-shad { 0%, 100% { transform: scaleX(1); opacity: .9; } 45% { transform: scaleX(.8); opacity: .5; } }
@keyframes nf-sway { 0%, 100% { transform: rotate(calc((var(--i) - 5) * 7deg - 4deg)); } 50% { transform: rotate(calc((var(--i) - 5) * 7deg + 5deg)); } }
@keyframes nf-spin { to { transform: rotate(360deg); } }
@keyframes nf-fade { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@keyframes nf-fall { 0% { transform: translateY(0) rotate(0) scale(var(--s)); } 50% { transform: translateY(55vh) translateX(26px) rotate(180deg) scale(var(--s)); } 100% { transform: translateY(115vh) translateX(-18px) rotate(360deg) scale(var(--s)); } }
@media (prefers-reduced-motion: reduce) { .nf *, .nf { animation-duration: .01s !important; animation-delay: 0s !important; animation-iteration-count: 1 !important; } }
</style>

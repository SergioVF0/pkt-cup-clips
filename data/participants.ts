import { Participant } from './types';

// --- IMPORTACIÓN DE CLIPS (Separación de Intereses) ---
// Usamos 'as' para renombrar la variable 'clips' genérica de cada archivo
import { clips as illojuanClips } from './clips/illojuan';
import { clips as barbeClips } from './clips/barbe';
import { clips as ibaiClips } from './clips/ibai';
import { clips as zelingClips } from './clips/zeling';
import { clips as elbokeronClips } from './clips/elbokeron';
import { clips as folagorClips } from './clips/folagor';
import { clips as guanyarClips } from './clips/guanyar';
import { clips as revenClips } from './clips/reven';
import { clips as pandarinaClips } from './clips/pandarina';
import { clips as papigaviClips } from './clips/papigavi';
import { clips as silithurClips } from './clips/silithur';
import { clips as abbyClips } from './clips/abby';
import { clips as anderClips } from './clips/ander';
import { clips as maylenClips } from './clips/maylen';
import { clips as skainClips } from './clips/skain';
import { clips as felipezClips } from './clips/felipez';
import { clips as paracetamorClips } from './clips/paracetamor';
import { clips as axozerClips } from './clips/axozer';
import { clips as baityClips } from './clips/baity';
import { clips as suzyroxxClips } from './clips/suzyroxx';
import { clips as dazClips } from './clips/daz';
import { clips as sh4rinClips } from './clips/sh4rin';
import { clips as sugussusanaClips } from './clips/sugussusana';
import { clips as karchezClips } from './clips/karchez';
import { clips as xokasClips } from './clips/xokas';
import { clips as martaClips } from './clips/marta';
import { clips as sergioClips } from './clips/sergio';
import { clips as th3antonioClips } from './clips/th3antonio';
import { clips as cristininiClips } from './clips/cristinini';
import { clips as peereiraClips } from './clips/peereira';
// data/constants.ts

export const VOD_MOMENTS = {
  BOX: 'Apertura de caja',
  SELECTION: 'Reacción a selección de personajes',
  STARTER: 'Starter',
  FIRST_DEATH: 'Primera muerte',
  SHINY: 'Primer shini',
} as const;

export const participants: Participant[] = [
  { 
    id: 'illojuan-knekro', 
    name: 'IlloJuan', 
    partner: 'Knekro', 
    avatarUrl: '/images/trainers/illojuan-knekro.webp', 
    themeColor: '#ef4444', 
    clips: illojuanClips,
    vods: [
      { title: VOD_MOMENTS.BOX, url: 'https://www.twitch.tv/videos/2637822094?t=00h34m02s' },
      { title: VOD_MOMENTS.STARTER, url: 'https://www.twitch.tv/videos/2637822094?t=1h51m' },
      { title: VOD_MOMENTS.SHINY, url: 'https://www.twitch.tv/videos/2637808509?t=4h32m20s' },
    ]
  },
  { 
    id: 'barbe-xamork', 
    name: 'Barbe', 
    partner: 'Xamork', 
    avatarUrl: '/images/trainers/barbe.webp', 
    themeColor: '#3b82f6', 
    clips: barbeClips ,
    vods: [
      { title: VOD_MOMENTS.BOX, url: 'https://www.twitch.tv/videos/2636834631?t=00h26m19s' },
      { title: VOD_MOMENTS.STARTER, url: 'https://www.twitch.tv/videos/2637669010?t=01h09m12s' },
    ]
  },
  { 
    id: 'ibai-sekiam', 
    name: 'Ibai', 
    partner: 'Sekiam', 
    avatarUrl: '/images/trainers/ibai.webp', 
    themeColor: '#a855f7', 
    clips: ibaiClips
  },
  { 
    id: 'zeling-capitan', 
    name: 'Zeling', 
    partner: 'Capitán Pokémon', 
    avatarUrl: '/images/trainers/zeling.webp', 
    themeColor: '#ec4899', 
    clips: zelingClips 
  },
  { 
    id: 'elbokeron-frigoadri', 
    name: 'ElBokerón', 
    partner: 'FrigoAdri', 
    avatarUrl: '/images/trainers/elbokeron.webp', 
    themeColor: '#f59e0b', 
    clips: elbokeronClips,
    vods: [
      { title: VOD_MOMENTS.BOX, url: 'https://www.twitch.tv/videos/2637656422?t=00h48m48s' },
      { title: VOD_MOMENTS.STARTER, url: 'https://www.twitch.tv/videos/2637656422?t=02h09m18s' },
    ] 
  },
  { 
    id: 'folagor', 
    name: 'Folagor', 
    partner: null, 
    avatarUrl: '/images/trainers/folagor.webp', 
    themeColor: '#10b981', 
    clips: folagorClips,
    vods: [
      { title: VOD_MOMENTS.BOX, url: 'https://www.twitch.tv/videos/2637811191?t=1h36m47s' },
      { title: VOD_MOMENTS.STARTER, url: 'https://www.twitch.tv/videos/2637811191?t=2h52m15s' },
    ] 
  },
  { 
    id: 'guanyar-kurbito', 
    name: 'Guanyar', 
    partner: 'Kurbito', 
    avatarUrl: '/images/trainers/guanyar.webp', 
    themeColor: '#6366f1', 
    clips: guanyarClips 
  },
  { 
    id: 'reven', 
    name: 'Reven', 
    partner: null, 
    avatarUrl: '/images/trainers/reven.webp', 
    themeColor: '#8b5cf6', 
    clips: revenClips,
    vods: [
      { title: VOD_MOMENTS.STARTER, url: 'https://www.twitch.tv/videos/2638514689?t=1h02m50s' },
    ]  
  },
  { 
    id: 'pandarina-scept', 
    name: 'Pandarina', 
    partner: 'Scept', 
    avatarUrl: '/images/trainers/pandarina.webp', 
    themeColor: '#f472b6', 
    clips: pandarinaClips 
  },
  { 
    id: 'papigavi-vitu', 
    name: 'PapiGavi', 
    partner: 'Vitu', 
    avatarUrl: '/images/trainers/papigavi.webp', 
    themeColor: '#ef4444', 
    clips: papigaviClips,
    vods: [
      { title: VOD_MOMENTS.BOX, url: 'https://www.twitch.tv/videos/2637774355?t=00h18m08s' },
      { title: VOD_MOMENTS.STARTER, url: 'https://www.twitch.tv/videos/2637774355?t=00h49m37s' },
    ] 
  },
  { 
    id: 'silithur', 
    name: 'Silithur', 
    partner: null, 
    avatarUrl: '/images/trainers/silithur.webp', 
    themeColor: '#14b8a6', 
    clips: silithurClips,
    vods: [
      { title: VOD_MOMENTS.BOX, url: 'https://www.twitch.tv/videos/2637096984?t=00h28m10s' },
      { title: VOD_MOMENTS.STARTER, url: 'https://www.twitch.tv/videos/2637983228?t=00h52m30s' },
    ] 
  },
  { 
    id: 'abby-oscarbrock', 
    name: 'Abby', 
    partner: 'OscarBrock', 
    avatarUrl: '/images/trainers/abby.webp', 
    themeColor: '#db2777', 
    clips: abbyClips,
    vods: [
      { title: VOD_MOMENTS.BOX, url: 'https://www.twitch.tv/videos/2637810508?t=01h37m46s' },
      { title: VOD_MOMENTS.STARTER, url: 'https://www.twitch.tv/videos/2637929118?t=00h19m35s' },
    ] 
  },
  { 
    id: 'ander-torviv', 
    name: 'Ander', 
    partner: 'Torviv', 
    avatarUrl: '/images/trainers/ander.webp', 
    themeColor: '#06b6d4', 
    clips: anderClips ,
    vods: [
      { title: VOD_MOMENTS.BOX, url: 'https://www.twitch.tv/videos/2638116303?t=00h5m30s' },
      { title: VOD_MOMENTS.STARTER, url: 'https://www.twitch.tv/videos/2637929118?t=00h57m30s' },
    ] 
  },
  { 
    id: 'maylen-kera', 
    name: 'Maylen', 
    partner: 'Kera', 
    avatarUrl: '/images/trainers/maylen.webp', 
    themeColor: '#d946ef', 
    clips: maylenClips 
  },
  { 
    id: 'skain-trosko', 
    name: 'Skain', 
    partner: 'Trosko', 
    avatarUrl: '/images/trainers/skain.webp', 
    themeColor: '#84cc16', 
    clips: skainClips,
    vods: [
      { title: VOD_MOMENTS.BOX, url: 'https://www.twitch.tv/videos/2636778583?t=00h18m35s' },
      { title: VOD_MOMENTS.STARTER, url: 'https://www.twitch.tv/videos/2637654952?t=01h40m47s' },
    ] 
  },
  { 
    id: 'felipez-brii', 
    name: 'Felipez', 
    partner: 'Brii', 
    avatarUrl: '/images/trainers/felipez.webp', 
    themeColor: '#f97316', 
    clips: felipezClips,
    vods: [
      { title: VOD_MOMENTS.BOX, url: 'https://www.twitch.tv/videos/2637000922?t=0h10m14s' },
      { title: VOD_MOMENTS.STARTER, url: 'https://www.twitch.tv/videos/2637667392?t=1h34m21s' },
    ] 
  },
  { 
    id: 'paracetamor-koffing', 
    name: 'Paracetamor', 
    partner: 'Koffing Sonriente', 
    avatarUrl: '/images/trainers/paracetamor.webp', 
    themeColor: '#a855f7', 
    clips: paracetamorClips 
  },
  { 
    id: 'axozer-ericlostie', 
    name: 'Axozer', 
    partner: 'EricLostie', 
    avatarUrl: '/images/trainers/axozer.webp', 
    themeColor: '#ef4444', 
    clips: axozerClips,
    vods: [
      { title: VOD_MOMENTS.BOX, url: 'https://www.twitch.tv/videos/2637890161?t=00h16m29s' },
      { title: VOD_MOMENTS.STARTER, url: 'https://www.twitch.tv/videos/2637890161?t=01h26m39s' },
    ] 
  },
  { 
    id: 'baity-jorge', 
    name: 'Baity', 
    partner: 'Jorge Jurado', 
    avatarUrl: '/images/trainers/baity.webp', 
    themeColor: '#3b82f6', 
    clips: baityClips,
    vods: [
      { title: VOD_MOMENTS.BOX, url: 'https://www.twitch.tv/videos/2637067645?t=00h37m44s' },
      { title: VOD_MOMENTS.STARTER, url: 'https://www.twitch.tv/videos/2637828111?t=01h06m03s' },
    ] 
  },
  { 
    id: 'suzyroxx-carlengues', 
    name: 'Suzyroxx', 
    partner: 'Carlengues', 
    avatarUrl: '/images/trainers/suzyroxx.webp', 
    themeColor: '#ec4899', 
    clips: suzyroxxClips,
    vods: [
      { title: VOD_MOMENTS.BOX, url: 'https://www.twitch.tv/videos/2636872274?t=00h29m' },
      { title: VOD_MOMENTS.STARTER, url: 'https://www.twitch.tv/videos/2637774761?t=01h41m20s' },
    ] 
  },
  { 
    id: 'daz', 
    name: 'Daz', 
    partner: null, 
    avatarUrl: '/images/trainers/daz.webp', 
    themeColor: '#64748b', 
    clips: dazClips,
    vods: [
      { title: VOD_MOMENTS.BOX, url: 'https://x.com/Dazrbn/status/1997312401935335700' },
      { title: VOD_MOMENTS.STARTER, url: 'https://www.twitch.tv/videos/2637669599?t=01h30m20s' },
    ] 
  },
  { 
    id: 'sh4rin-riopaser', 
    name: 'Sh4rin', 
    partner: 'Riopaser', 
    avatarUrl: '/images/trainers/sharin.webp', 
    themeColor: '#eab308', 
    clips: sh4rinClips,
    vods: [
      { title: VOD_MOMENTS.BOX, url: 'https://www.twitch.tv/videos/2636995803?t=00h29m00s' },
      { title: VOD_MOMENTS.STARTER, url: 'https://www.twitch.tv/videos/2637809293?t=00h51m26s' },
    ] 
  },
  { 
    id: 'sugussusana-mrgolden', 
    name: 'SugusSusana', 
    partner: 'MrGolden', 
    avatarUrl: '/images/trainers/sugussusana.webp', 
    themeColor: '#fbbf24', 
    clips: sugussusanaClips,
    vods: [
      { title: VOD_MOMENTS.BOX, url: 'https://www.twitch.tv/videos/2636749383?t=00h30m43s' },
      { title: VOD_MOMENTS.STARTER, url: 'https://www.twitch.tv/videos/2637664036?t=02h07m33s' },
    ] 
  },
  { 
    id: 'karchez-pokeraf', 
    name: 'Karchez', 
    partner: 'PokeRaf', 
    avatarUrl: '/images/trainers/karchez.webp', 
    themeColor: '#dc2626', 
    clips: karchezClips,
    vods: [
      { title: VOD_MOMENTS.BOX, url: 'https://www.twitch.tv/videos/2637715888?t=2h33m50s' },
      { title: VOD_MOMENTS.STARTER, url: 'https://www.twitch.tv/videos/2637715888?t=3h23m38s' },
    ] 
  },
  { 
    id: 'xokas', 
    name: 'Xokas', 
    partner: null, 
    avatarUrl: '/images/trainers/elxokas.webp', 
    themeColor: '#1e293b', 
    clips: xokasClips 
  },
  { 
    id: 'marta-alainboss', 
    name: 'Marta Ródenas', 
    partner: 'Alainboss', 
    avatarUrl: '/images/trainers/rodenasink.webp', 
    themeColor: '#be185d', 
    clips: martaClips,
    vods: [
      { title: VOD_MOMENTS.BOX, url: 'https://www.twitch.tv/videos/2637651674?t=00h27m' },
      { title: VOD_MOMENTS.STARTER, url: 'https://www.twitch.tv/videos/2637651674?t=2h1m30s' },
    ] 
  },
  { 
    id: 'sergio-antoniored', 
    name: 'Sergio Ferra', 
    partner: 'AntonioRed', 
    avatarUrl: '/images/trainers/sergio-ferra.webp', 
    themeColor: '#0ea5e9', 
    clips: sergioClips 
  },
  { 
    id: 'th3antonio-yosu', 
    name: 'Th3Antonio', 
    partner: 'Yosu', 
    avatarUrl: '/images/trainers/TheAntonio.webp', 
    themeColor: '#6366f1', 
    clips: th3antonioClips,
    vods: [
      { title: VOD_MOMENTS.BOX, url: 'https://www.twitch.tv/videos/2636749986?t=06h12m26s' },
      { title: VOD_MOMENTS.STARTER, url: 'https://www.twitch.tv/videos/2637705077?t=00h46m18s' },
      { title: VOD_MOMENTS.SHINY, url: 'https://www.twitch.tv/th3antonio/clip/LittleTardyOpossumTakeNRG-rjZ6VGkmg9e9x4En?filter=clips&range=24hr&sort=time' },
    ] 
  },
  { 
    id: 'cristinini', 
    name: 'Cristinini', 
    partner: null, 
    avatarUrl: '/images/trainers/cristinini.webp', 
    themeColor: '#ec4899', 
    clips: cristininiClips,
    vods: [
      { title: VOD_MOMENTS.STARTER, url: 'https://www.twitch.tv/videos/2637940686?t=01h34m37s'},
      { title: VOD_MOMENTS.SHINY, url: 'https://www.twitch.tv/sekiam/clip/OptimisticScrumptiousNikudonPeoplesChamp-1Hqtmv2blWfEdvW3'}
    ]
  },
  { 
    id: 'peereira-pokealex', 
    name: 'Peereira', 
    partner: 'PokeAlex', 
    avatarUrl: '/images/trainers/pereira.webp', 
    themeColor: '#22c55e', 
    clips: peereiraClips,
    vods: [
      { title: VOD_MOMENTS.BOX, url: 'https://www.twitch.tv/videos/2637809709?t=51m30s' },
      { title: VOD_MOMENTS.STARTER, url: 'https://www.twitch.tv/videos/2637809709?t=1h16m47s' },
    ] 
  },
];
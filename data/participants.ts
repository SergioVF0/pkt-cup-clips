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

export const participants: Participant[] = [
  { 
    id: 'illojuan-knekro', 
    name: 'IlloJuan', 
    partner: 'Knekro', 
    avatarUrl: '/images/trainers/illojuan-knekro.webp', 
    themeColor: '#ef4444', 
    clips: illojuanClips 
  },
  { 
    id: 'barbe-xamork', 
    name: 'Barbe', 
    partner: 'Xamork', 
    avatarUrl: '/images/trainers/barbe.webp', 
    themeColor: '#3b82f6', 
    clips: barbeClips 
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
    clips: elbokeronClips 
  },
  { 
    id: 'folagor', 
    name: 'Folagor', 
    partner: null, 
    avatarUrl: '/images/trainers/folagor.webp', 
    themeColor: '#10b981', 
    clips: folagorClips 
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
    clips: revenClips 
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
    clips: papigaviClips 
  },
  { 
    id: 'silithur', 
    name: 'Silithur', 
    partner: null, 
    avatarUrl: '/images/trainers/silithur.webp', 
    themeColor: '#14b8a6', 
    clips: silithurClips 
  },
  { 
    id: 'abby-oscarbrock', 
    name: 'Abby', 
    partner: 'OscarBrock', 
    avatarUrl: '/images/trainers/abby.webp', 
    themeColor: '#db2777', 
    clips: abbyClips 
  },
  { 
    id: 'ander-torviv', 
    name: 'Ander', 
    partner: 'Torviv', 
    avatarUrl: '/images/trainers/ander.webp', 
    themeColor: '#06b6d4', 
    clips: anderClips 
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
    clips: skainClips 
  },
  { 
    id: 'felipez-brii', 
    name: 'Felipez', 
    partner: 'Brii', 
    avatarUrl: '/images/trainers/felipez.webp', 
    themeColor: '#f97316', 
    clips: felipezClips 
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
    clips: axozerClips 
  },
  { 
    id: 'baity-jorge', 
    name: 'Baity', 
    partner: 'Jorge Jurado', 
    avatarUrl: '/images/trainers/baity.webp', 
    themeColor: '#3b82f6', 
    clips: baityClips 
  },
  { 
    id: 'suzyroxx-carlengues', 
    name: 'Suzyroxx', 
    partner: 'Carlengues', 
    avatarUrl: '/images/trainers/suzyroxx.webp', 
    themeColor: '#ec4899', 
    clips: suzyroxxClips 
  },
  { 
    id: 'daz', 
    name: 'Daz', 
    partner: null, 
    avatarUrl: '/images/trainers/daz.webp', 
    themeColor: '#64748b', 
    clips: dazClips 
  },
  { 
    id: 'sh4rin-riopaser', 
    name: 'Sh4rin', 
    partner: 'Riopaser', 
    avatarUrl: '/images/trainers/sharin.webp', 
    themeColor: '#eab308', 
    clips: sh4rinClips 
  },
  { 
    id: 'sugussusana-mrgolden', 
    name: 'SugusSusana', 
    partner: 'MrGolden', 
    avatarUrl: '/images/trainers/sugussusana.webp', 
    themeColor: '#fbbf24', 
    clips: sugussusanaClips 
  },
  { 
    id: 'karchez-pokeraf', 
    name: 'Karchez', 
    partner: 'PokeRaf', 
    avatarUrl: '/images/trainers/karchez.webp', 
    themeColor: '#dc2626', 
    clips: karchezClips 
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
    clips: martaClips 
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
    clips: th3antonioClips 
  },
  { 
    id: 'cristinini', 
    name: 'Cristinini', 
    partner: null, 
    avatarUrl: '/images/trainers/cristinini.webp', 
    themeColor: '#ec4899', 
    clips: cristininiClips 
  },
  { 
    id: 'peereira-pokealex', 
    name: 'Peereira', 
    partner: 'PokeAlex', 
    avatarUrl: '/images/trainers/pereira.webp', 
    themeColor: '#22c55e', 
    clips: peereiraClips 
  },
];
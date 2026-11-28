import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { useT } from 'lib/i18n'

// Treino de mira 3D do RankLog.
// Sala, armas, robôs e sons são criações próprias (nada da Riot).

export type WeaponId = 'rifle' | 'pistola' | 'revolver'
export type ModeId = 'bolinhas' | 'robos'
export type Difficulty = 'facil' | 'medio' | 'dificil'

export type TrainerResult = {
  mode: ModeId
  difficulty: Difficulty
  weapon: WeaponId
  hits: number
  misses: number
  expired: number
  kills: number
  shots: number
  avgReaction: number
}

export type LiveStats = {
  timeLeft: number
  hits: number
  misses: number
  expired: number
  kills: number
  shots: number
}

type Props = {
  seconds: number
  sens: number
  accent: string
  mode: ModeId
  difficulty: Difficulty
  weapon: WeaponId
  volume: number
  ballSize?: number // raio personalizado da bolinha
  onEnd: (r: TrainerResult) => void
  onTick: (s: LiveStats) => void
}

// Graus por "count" do mouse com sensibilidade 1 (valor usado pela comunidade).
const YAW_DEG_PER_COUNT = 0.07
const HFOV = 103

type WeaponSpec = {
  auto: boolean
  fireDelay: number
  damage: number
  kick: number
  climb: number
}
export const WEAPONS: Record<WeaponId, WeaponSpec> = {
  rifle: { auto: true, fireDelay: 100, damage: 1, kick: 0.45, climb: 0.15 },
  pistola: { auto: false, fireDelay: 150, damage: 1, kick: 0.45, climb: 0.1 },
  revolver: { auto: false, fireDelay: 420, damage: 2, kick: 1.3, climb: 0.45 }
}

// Bolinhas: tamanho, tempo até sumir e espera para reaparecer (ms)
const BALL_LEVEL: Record<
  Difficulty,
  { radius: number; life: number; delay: number }
> = {
  facil: { radius: 0.4, life: 3200, delay: 450 },
  medio: { radius: 0.27, life: 1900, delay: 200 },
  dificil: { radius: 0.15, life: 950, delay: 0 }
}

// Robôs: velocidade, quantidade e vida (cabeça sempre mata com 1 tiro)
const BOT_LEVEL: Record<
  Difficulty,
  { speed: number; count: number; hp: number; jitter: boolean; respawn: number }
> = {
  facil: { speed: 1.1, count: 2, hp: 2, jitter: false, respawn: 800 },
  medio: { speed: 2.2, count: 3, hp: 2, jitter: false, respawn: 500 },
  dificil: { speed: 3.4, count: 3, hp: 3, jitter: true, respawn: 250 }
}

const rbox = (w: number, h: number, d: number, r: number) =>
  new RoundedBoxGeometry(
    w,
    h,
    d,
    3,
    Math.max(
      0.0005,
      Math.min(r, w / 2 - 0.0005, h / 2 - 0.0005, d / 2 - 0.0005)
    )
  )

// ---------- Sons gerados (Web Audio) ----------
class Sfx {
  ctx: AudioContext | null = null
  volume = 0.6
  noise: AudioBuffer | null = null

  init() {
    if (this.ctx) return
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext
    this.ctx = new Ctx()
    const len = this.ctx.sampleRate
    this.noise = this.ctx.createBuffer(1, len, this.ctx.sampleRate)
    const d = this.noise.getChannelData(0)
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1
  }

  private out(gain: number) {
    const ctx = this.ctx!
    const g = ctx.createGain()
    g.gain.value = gain * this.volume
    g.connect(ctx.destination)
    return g
  }

  // Tiro: estalo de ruído + "soco" grave + clique mecânico
  shot(kind: WeaponId) {
    const ctx = this.ctx
    if (!ctx || !this.noise || this.volume <= 0) return
    if (ctx.state === 'suspended') ctx.resume()
    const t = ctx.currentTime
    const cfg =
      kind === 'revolver'
        ? { len: 0.45, cut: 2600, boom: 95, vol: 1.0 }
        : kind === 'rifle'
        ? { len: 0.16, cut: 3800, boom: 140, vol: 0.7 }
        : { len: 0.22, cut: 3200, boom: 120, vol: 0.75 }

    const src = ctx.createBufferSource()
    src.buffer = this.noise
    src.playbackRate.value = 0.9 + Math.random() * 0.2
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(cfg.cut, t)
    filter.frequency.exponentialRampToValueAtTime(400, t + cfg.len)
    const env = ctx.createGain()
    env.gain.setValueAtTime(0.0001, t)
    env.gain.exponentialRampToValueAtTime(1, t + 0.004)
    env.gain.exponentialRampToValueAtTime(0.001, t + cfg.len)
    src.connect(filter).connect(env).connect(this.out(cfg.vol))
    src.start(t)
    src.stop(t + cfg.len + 0.05)

    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(cfg.boom, t)
    osc.frequency.exponentialRampToValueAtTime(35, t + cfg.len * 0.8)
    const oenv = ctx.createGain()
    oenv.gain.setValueAtTime(0.9, t)
    oenv.gain.exponentialRampToValueAtTime(0.001, t + cfg.len * 0.8)
    osc.connect(oenv).connect(this.out(cfg.vol))
    osc.start(t)
    osc.stop(t + cfg.len)

    const click = ctx.createOscillator()
    click.type = 'square'
    click.frequency.value = 1800
    const cenv = ctx.createGain()
    cenv.gain.setValueAtTime(0.0001, t)
    cenv.gain.setValueAtTime(0.15, t + 0.03)
    cenv.gain.exponentialRampToValueAtTime(0.001, t + 0.06)
    click.connect(cenv).connect(this.out(0.3))
    click.start(t)
    click.stop(t + 0.07)
  }

  tone(
    freq: number,
    dur: number,
    type: OscillatorType,
    gain: number,
    endFreq?: number
  ) {
    const ctx = this.ctx
    if (!ctx || this.volume <= 0) return
    const t = ctx.currentTime
    const o = ctx.createOscillator()
    o.type = type
    o.frequency.setValueAtTime(freq, t)
    if (endFreq) o.frequency.exponentialRampToValueAtTime(endFreq, t + dur)
    const e = ctx.createGain()
    e.gain.setValueAtTime(gain, t)
    e.gain.exponentialRampToValueAtTime(0.001, t + dur)
    o.connect(e).connect(this.out(1))
    o.start(t)
    o.stop(t + dur + 0.02)
  }

  hit() {
    this.tone(1250, 0.08, 'triangle', 0.35)
  }

  headshot() {
    this.tone(1600, 0.06, 'triangle', 0.35)
    setTimeout(() => this.tone(2200, 0.09, 'triangle', 0.3), 50)
  }

  kill() {
    this.tone(700, 0.12, 'sine', 0.35, 1400)
  }

  expire() {
    this.tone(320, 0.18, 'sine', 0.25, 160)
  }

  swap() {
    this.tone(500, 0.05, 'square', 0.08)
    setTimeout(() => this.tone(700, 0.05, 'square', 0.08), 60)
  }

  dispose() {
    this.ctx?.close()
    this.ctx = null
  }
}

// ---------- Armas (modelos próprios) ----------
function gunMaterials(accent: string) {
  return {
    steel: new THREE.MeshStandardMaterial({
      color: 0x9aa3ab,
      roughness: 0.28,
      metalness: 0.75
    }),
    darkSteel: new THREE.MeshStandardMaterial({
      color: 0x5c646b,
      roughness: 0.35,
      metalness: 0.7
    }),
    polymer: new THREE.MeshStandardMaterial({
      color: 0x5d646a,
      roughness: 0.6,
      metalness: 0.05
    }),
    wood: new THREE.MeshStandardMaterial({ color: 0x9a6a42, roughness: 0.55 }),
    accent: new THREE.MeshStandardMaterial({
      color: new THREE.Color(accent),
      roughness: 0.4,
      metalness: 0.3
    }),
    glove: new THREE.MeshStandardMaterial({ color: 0x4a4f54, roughness: 0.9 }),
    sleeve: new THREE.MeshStandardMaterial({ color: 0x6d7a86, roughness: 0.85 })
  }
}
type GunMats = ReturnType<typeof gunMaterials>

const add = (
  g: THREE.Object3D,
  geo: THREE.BufferGeometry,
  mat: THREE.Material,
  p: number[],
  r: number[] = [0, 0, 0]
) => {
  const m = new THREE.Mesh(geo, mat)
  m.position.set(p[0], p[1], p[2])
  m.rotation.set(r[0], r[1], r[2])
  g.add(m)
  return m
}
const cyl = (r1: number, r2: number, h: number, seg = 20) =>
  new THREE.CylinderGeometry(r1, r2, h, seg)
const X90: number[] = [Math.PI / 2, 0, 0]

function hands(g: THREE.Group, m: GunMats, grip: number[], support?: number[]) {
  add(
    g,
    new THREE.CapsuleGeometry(0.032, 0.05, 6, 12),
    m.glove,
    [grip[0] + 0.012, grip[1], grip[2]],
    [0.3, 0, 0]
  )
  add(
    g,
    new THREE.CapsuleGeometry(0.02, 0.05, 6, 10),
    m.glove,
    [grip[0] - 0.022, grip[1] + 0.02, grip[2] - 0.02],
    [0.3, 0, 0]
  )
  add(
    g,
    new THREE.CapsuleGeometry(0.04, 0.3, 6, 14),
    m.sleeve,
    [grip[0] + 0.05, grip[1] - 0.1, grip[2] + 0.2],
    [1.15, 0, 0.1]
  )
  if (support) {
    add(g, new THREE.CapsuleGeometry(0.032, 0.06, 6, 12), m.glove, support, [
      0,
      0,
      Math.PI / 2
    ])
    add(
      g,
      new THREE.CapsuleGeometry(0.04, 0.32, 6, 14),
      m.sleeve,
      [support[0] - 0.12, support[1] - 0.1, support[2] + 0.18],
      [1.0, 0, -0.5]
    )
  }
}

function buildRifle(m: GunMats) {
  const g = new THREE.Group()
  add(g, rbox(0.05, 0.075, 0.3, 0.008), m.steel, [0, 0, 0]) // receptor
  add(g, rbox(0.052, 0.03, 0.12, 0.006), m.darkSteel, [0, -0.045, 0.01])
  add(g, rbox(0.012, 0.02, 0.06, 0.003), m.darkSteel, [0.026, 0.012, -0.02]) // janela de ejeção
  add(g, rbox(0.056, 0.06, 0.26, 0.012), m.polymer, [0, 0.002, -0.27]) // guarda-mão
  for (let i = 0; i < 5; i++)
    add(g, rbox(0.058, 0.012, 0.025, 0.004), m.darkSteel, [
      0,
      0.002,
      -0.18 - i * 0.045
    ])
  add(g, cyl(0.011, 0.011, 0.24), m.darkSteel, [0, 0.005, -0.5], X90) // cano
  add(g, cyl(0.017, 0.017, 0.06, 6), m.steel, [0, 0.005, -0.63], X90) // quebra-chamas
  add(g, rbox(0.03, 0.012, 0.5, 0.003), m.darkSteel, [0, 0.045, -0.13]) // trilho
  for (let i = 0; i < 14; i++)
    add(g, new THREE.BoxGeometry(0.032, 0.006, 0.012), m.darkSteel, [
      0,
      0.054,
      0.1 - i * 0.034
    ])
  add(g, rbox(0.034, 0.04, 0.05, 0.008), m.steel, [0, 0.075, 0.04]) // mira traseira
  add(g, rbox(0.012, 0.035, 0.015, 0.003), m.steel, [0, 0.07, -0.36]) // massa de mira
  add(
    g,
    rbox(0.035, 0.09, 0.06, 0.006),
    m.polymer,
    [0, -0.09, -0.06],
    [0.12, 0, 0]
  ) // carregador
  add(
    g,
    rbox(0.034, 0.09, 0.058, 0.006),
    m.polymer,
    [0, -0.17, -0.04],
    [0.35, 0, 0]
  )
  add(
    g,
    rbox(0.038, 0.11, 0.045, 0.01),
    m.polymer,
    [0, -0.09, 0.09],
    [-0.3, 0, 0]
  ) // empunhadura
  add(
    g,
    new THREE.TorusGeometry(0.025, 0.004, 6, 16, Math.PI),
    m.darkSteel,
    [0, -0.05, 0.035],
    [Math.PI, Math.PI / 2, 0]
  )
  add(g, rbox(0.03, 0.04, 0.12, 0.006), m.darkSteel, [0, -0.005, 0.2]) // tubo da coronha
  add(g, rbox(0.045, 0.085, 0.14, 0.015), m.polymer, [0, -0.015, 0.31]) // coronha
  add(g, rbox(0.046, 0.012, 0.1, 0.004), m.accent, [0, 0.03, -0.27]) // detalhe de cor
  hands(g, m, [0, -0.1, 0.1], [-0.01, -0.04, -0.28])
  return g
}

function buildPistol(m: GunMats) {
  const g = new THREE.Group()
  add(g, rbox(0.034, 0.042, 0.2, 0.006), m.steel, [0, 0.022, -0.05]) // ferrolho
  for (let i = 0; i < 7; i++)
    add(g, new THREE.BoxGeometry(0.036, 0.03, 0.004), m.darkSteel, [
      0,
      0.02,
      0.025 + i * 0.008
    ])
  add(g, rbox(0.012, 0.018, 0.03, 0.003), m.darkSteel, [0.017, 0.028, -0.06]) // janela
  add(g, cyl(0.008, 0.008, 0.02), m.darkSteel, [0, 0.02, -0.155], X90) // ponta do cano
  add(g, rbox(0.03, 0.026, 0.17, 0.005), m.polymer, [0, -0.01, -0.04]) // armação
  add(g, rbox(0.028, 0.008, 0.06, 0.002), m.darkSteel, [0, -0.026, -0.08]) // trilho
  add(
    g,
    rbox(0.033, 0.11, 0.05, 0.01),
    m.polymer,
    [0, -0.07, 0.04],
    [-0.25, 0, 0]
  ) // cabo
  for (let i = 0; i < 5; i++)
    add(
      g,
      new THREE.BoxGeometry(0.035, 0.004, 0.035),
      m.darkSteel,
      [0, -0.05 - i * 0.017, 0.035 - i * 0.004],
      [-0.25, 0, 0]
    )
  add(
    g,
    new THREE.TorusGeometry(0.018, 0.0035, 6, 16, Math.PI),
    m.polymer,
    [0, -0.025, -0.005],
    [Math.PI, Math.PI / 2, 0]
  )
  add(g, rbox(0.008, 0.012, 0.008, 0.002), m.steel, [0, 0.048, -0.14]) // mira frente
  add(g, rbox(0.022, 0.012, 0.01, 0.002), m.steel, [0, 0.048, 0.04]) // mira trás
  add(g, rbox(0.036, 0.006, 0.05, 0.002), m.accent, [0, 0.045, -0.06])
  hands(g, m, [0, -0.075, 0.05])
  return g
}

function buildRevolver(m: GunMats) {
  const g = new THREE.Group()
  add(g, cyl(0.012, 0.013, 0.2), m.steel, [0, 0.03, -0.14], X90) // cano
  add(g, rbox(0.016, 0.014, 0.2, 0.004), m.steel, [0, 0.046, -0.14]) // costela
  add(g, rbox(0.012, 0.022, 0.012, 0.003), m.steel, [0, 0.06, -0.23]) // massa
  add(g, rbox(0.014, 0.012, 0.18, 0.004), m.steel, [0, 0.012, -0.12]) // haste
  add(g, cyl(0.032, 0.032, 0.065, 24), m.darkSteel, [0, 0.025, 0], X90) // tambor
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2
    add(
      g,
      rbox(0.008, 0.008, 0.06, 0.003),
      m.steel,
      [Math.cos(a) * 0.032, 0.025 + Math.sin(a) * 0.032, 0],
      [0, 0, a]
    )
  }
  add(g, rbox(0.03, 0.07, 0.08, 0.008), m.steel, [0, 0.01, 0.05]) // armação
  add(
    g,
    rbox(0.01, 0.025, 0.012, 0.003),
    m.darkSteel,
    [0, 0.055, 0.085],
    [-0.6, 0, 0]
  ) // cão
  add(
    g,
    new THREE.TorusGeometry(0.018, 0.0035, 6, 16, Math.PI),
    m.steel,
    [0, -0.03, 0.035],
    [Math.PI, Math.PI / 2, 0]
  )
  add(
    g,
    rbox(0.032, 0.11, 0.045, 0.014),
    m.wood,
    [0, -0.06, 0.1],
    [-0.45, 0, 0]
  ) // cabo de madeira
  add(
    g,
    cyl(0.004, 0.004, 0.034, 8),
    m.steel,
    [0, -0.05, 0.095],
    [0, 0, Math.PI / 2]
  )
  hands(g, m, [0, -0.07, 0.1])
  return g
}

// ---------- Robô humanoide (modelo próprio) ----------
function buildBot(accent: string) {
  const g = new THREE.Group()
  const shell = new THREE.MeshStandardMaterial({
    color: 0xe8ecef,
    roughness: 0.45,
    metalness: 0.2
  })
  const joint = new THREE.MeshStandardMaterial({
    color: 0x3a4148,
    roughness: 0.6,
    metalness: 0.5
  })
  const glow = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: new THREE.Color(accent),
    emissiveIntensity: 1.2
  })
  const mats = [shell, joint]

  const part = (
    geo: THREE.BufferGeometry,
    mat: THREE.Material,
    p: number[],
    parent: THREE.Object3D = g,
    head = false
  ) => {
    const m = new THREE.Mesh(geo, mat)
    m.position.set(p[0], p[1], p[2])
    m.castShadow = true
    m.userData.isHead = head
    parent.add(m)
    return m
  }

  part(rbox(0.34, 0.14, 0.2, 0.05), joint, [0, 0.95, 0]) // quadril
  part(rbox(0.44, 0.5, 0.26, 0.08), shell, [0, 1.3, 0]) // tronco
  part(rbox(0.2, 0.08, 0.02, 0.009), glow, [0, 1.38, 0.135]) // luz no peito
  part(new THREE.CylinderGeometry(0.06, 0.07, 0.08, 12), joint, [0, 1.6, 0]) // pescoço
  part(rbox(0.26, 0.24, 0.24, 0.08), shell, [0, 1.76, 0], g, true) // cabeça
  part(rbox(0.2, 0.06, 0.03, 0.012), glow, [0, 1.78, 0.12], g, true) // viseira

  const arms: THREE.Group[] = []
  ;[-1, 1].forEach(s => {
    const shoulder = new THREE.Group()
    shoulder.position.set(s * 0.29, 1.5, 0)
    g.add(shoulder)
    part(new THREE.SphereGeometry(0.07, 14, 10), joint, [0, 0, 0], shoulder)
    part(
      new THREE.CapsuleGeometry(0.055, 0.26, 6, 12),
      shell,
      [0, -0.2, 0],
      shoulder
    )
    part(
      new THREE.CapsuleGeometry(0.05, 0.22, 6, 12),
      joint,
      [0, -0.46, 0],
      shoulder
    )
    arms.push(shoulder)
  })

  const legs: THREE.Group[] = []
  ;[-1, 1].forEach(s => {
    const hip = new THREE.Group()
    hip.position.set(s * 0.11, 0.92, 0)
    g.add(hip)
    part(
      new THREE.CapsuleGeometry(0.07, 0.32, 6, 12),
      shell,
      [0, -0.22, 0],
      hip
    )
    part(new THREE.SphereGeometry(0.06, 12, 10), joint, [0, -0.44, 0], hip)
    part(new THREE.CapsuleGeometry(0.06, 0.3, 6, 12), joint, [0, -0.64, 0], hip)
    part(rbox(0.1, 0.05, 0.18, 0.02), shell, [0, -0.87, 0.03], hip)
    legs.push(hip)
  })

  return { g, arms, legs, mats }
}

export default function AimTrainer3D(props: Props) {
  const { seconds, sens, accent, mode, difficulty, onEnd, onTick } = props
  const mountRef = useRef<HTMLDivElement>(null)
  const weaponRef = useRef<WeaponId>(props.weapon)
  const sfxRef = useRef<Sfx | null>(null)
  const t = useT()
  const [locked, setLocked] = useState(false)
  const [full, setFull] = useState(false)
  const [hud, setHud] = useState<LiveStats>({
    timeLeft: seconds,
    hits: 0,
    misses: 0,
    expired: 0,
    kills: 0,
    shots: 0
  })
  const [started, setStarted] = useState(false)
  const [marker, setMarker] = useState<{
    n: number
    kind: 'hit' | 'head' | 'kill'
  }>({ n: 0, kind: 'hit' })

  useEffect(() => {
    weaponRef.current = props.weapon
  }, [props.weapon])
  useEffect(() => {
    if (sfxRef.current) sfxRef.current.volume = props.volume
  }, [props.volume])

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return
    const sfx = new Sfx()
    sfx.volume = props.volume
    sfxRef.current = sfx

    // ---------- Render ----------
    const width = mount.clientWidth
    const height = mount.clientHeight
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height)
    renderer.autoClear = false
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.outputColorSpace = THREE.SRGBColorSpace
    mount.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x20272d)

    const vfov = (aspect: number) =>
      (2 * Math.atan(Math.tan((HFOV * Math.PI) / 360) / aspect) * 180) / Math.PI
    const camera = new THREE.PerspectiveCamera(
      vfov(width / height),
      width / height,
      0.05,
      100
    )
    camera.position.set(0, 1.6, 0)
    camera.rotation.order = 'YXZ'

    // ---------- Sala fechada (caixa com teto) ----------
    const W = 16
    const H = mode === 'bolinhas' ? 11 : 6 // parede alta no modo bolinhas
    const D = 20
    const Z0 = 3
    const room = new THREE.Mesh(
      new THREE.BoxGeometry(W, H, D),
      new THREE.MeshStandardMaterial({
        color: 0xd5dde3,
        roughness: 0.9,
        side: THREE.BackSide
      })
    )
    room.position.set(0, H / 2, Z0 - D / 2)
    room.receiveShadow = true
    scene.add(room)
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(W, D),
      new THREE.MeshStandardMaterial({ color: 0x8e9aa3, roughness: 0.95 })
    )
    floor.rotation.x = -Math.PI / 2
    floor.position.set(0, 0.002, Z0 - D / 2)
    floor.receiveShadow = true
    scene.add(floor)
    ;[5, 10, 15].forEach(d => {
      const line = new THREE.Mesh(
        new THREE.PlaneGeometry(W, 0.05),
        new THREE.MeshBasicMaterial({ color: 0x6f7c86 })
      )
      line.rotation.x = -Math.PI / 2
      line.position.set(0, 0.004, -d)
      scene.add(line)
    })
    const trim = new THREE.MeshStandardMaterial({
      color: new THREE.Color(accent),
      roughness: 0.5
    })
    ;[-1, 1].forEach(s => {
      const t = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.12, D), trim)
      t.position.set(s * (W / 2 - 0.01), 0.06, Z0 - D / 2)
      scene.add(t)
    })
    const backTrim = new THREE.Mesh(new THREE.BoxGeometry(W, 0.12, 0.02), trim)
    backTrim.position.set(0, 0.06, Z0 - D + 0.01)
    scene.add(backTrim)

    scene.add(new THREE.HemisphereLight(0xffffff, 0x6d7780, 1.1))
    const panelMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 1.5
    })
    ;[-4, -10].forEach(z => {
      const p = new THREE.Mesh(new THREE.BoxGeometry(5, 0.05, 1), panelMat)
      p.position.set(0, H - 0.03, z)
      scene.add(p)
    })
    const key = new THREE.SpotLight(0xffffff, 120, 30, Math.PI / 3, 0.6, 1.5)
    key.position.set(0, H - 0.2, -3)
    key.target.position.set(0, 0, -11)
    key.castShadow = true
    key.shadow.mapSize.set(1024, 1024)
    scene.add(key, key.target)

    // ---------- Arma (cena própria, desenhada por cima) ----------
    const vmScene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(renderer)
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    vmScene.environment = envTex
    const vmCam = new THREE.PerspectiveCamera(55, width / height, 0.005, 10)
    vmScene.add(new THREE.HemisphereLight(0xffffff, 0x7d868e, 1.4))
    const vmKey = new THREE.DirectionalLight(0xffffff, 2.2)
    vmKey.position.set(1, 2, 1.5)
    vmScene.add(vmKey)
    const vmRim = new THREE.DirectionalLight(0xbfd9ff, 1.2)
    vmRim.position.set(-2, 1, -1)
    vmScene.add(vmRim)
    const flashLight = new THREE.PointLight(0xffb060, 0, 2)
    vmScene.add(flashLight)
    const flashSprite = new THREE.Mesh(
      new THREE.SphereGeometry(0.025, 10, 10),
      new THREE.MeshBasicMaterial({
        color: 0xffd9a0,
        transparent: true,
        opacity: 0
      })
    )
    vmScene.add(flashSprite)

    const gunMats = gunMaterials(accent)
    const holder = new THREE.Group()
    vmScene.add(holder)
    const HOLD: Record<WeaponId, { pos: number[]; muzzle: number[] }> = {
      rifle: { pos: [0.16, -0.17, -0.38], muzzle: [0.16, -0.165, -1.04] },
      pistola: { pos: [0.15, -0.15, -0.36], muzzle: [0.15, -0.13, -0.53] },
      revolver: { pos: [0.15, -0.15, -0.36], muzzle: [0.15, -0.12, -0.6] }
    }
    let gun: THREE.Group | null = null
    let currentId: WeaponId = weaponRef.current
    const setGun = (id: WeaponId) => {
      if (gun) holder.remove(gun)
      gun =
        id === 'rifle'
          ? buildRifle(gunMats)
          : id === 'pistola'
          ? buildPistol(gunMats)
          : buildRevolver(gunMats)
      holder.add(gun)
      currentId = id
    }
    setGun(currentId)

    // ---------- Estado ----------
    let running = false
    let yaw = 0
    let pitch = 0
    let climb = 0
    let shots = 0
    let hits = 0
    let misses = 0
    let expired = 0
    let kills = 0
    const reactions: number[] = []
    let timeLeft = seconds
    let lastSecond = 0
    let firing = false
    let lastShot = 0
    let recoil = 0
    let recoilVel = 0
    let swayX = 0
    let swayY = 0
    let tSwayX = 0
    let tSwayY = 0
    let bob = 0
    let swapAnim = 0
    let pausedAt = 0

    const tick = () => {
      const st = { timeLeft, hits, misses, expired, kills, shots }
      onTick(st)
      setHud(st)
    }
    tick()

    // ---------- Modo bolinhas ----------
    const ballLv = BALL_LEVEL[difficulty]
    const ball = new THREE.Mesh(
      new THREE.SphereGeometry(props.ballSize ?? ballLv.radius, 32, 24),
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(accent),
        roughness: 0.25,
        emissive: new THREE.Color(accent),
        emissiveIntensity: 0.5
      })
    )
    ball.castShadow = true
    ball.visible = false
    scene.add(ball)
    let ballState: 'wait' | 'in' | 'live' | 'out' = 'wait'
    let ballAt = 0
    let ballNext = 0
    let ballScale = 0
    let lastSpot = new THREE.Vector3()

    const placeBall = () => {
      // pula para um ponto longe do anterior (de um canto a outro)
      const p = new THREE.Vector3()
      for (let i = 0; i < 20; i++) {
        p.set(
          (Math.random() * 2 - 1) * 5.5,
          0.8 + Math.random() * (H - 2.3),
          -11 - Math.random() * 3
        )
        if (p.distanceTo(lastSpot) > 3.5) break
      }
      lastSpot = p.clone()
      ball.position.copy(p)
      ballScale = 0.001
      ballState = 'in'
      ballAt = performance.now()
      ball.visible = true
    }

    // ---------- Modo robôs ----------
    const botLv = BOT_LEVEL[difficulty]
    type Bot = {
      g: THREE.Group
      arms: THREE.Group[]
      legs: THREE.Group[]
      mats: THREE.MeshStandardMaterial[]
      hp: number
      dir: number
      x: number
      z: number
      phase: number
      state: 'live' | 'dying' | 'wait'
      t: number
      spawnedAt: number
      flash: number
      nextTurn: number
    }
    const bots: Bot[] = []

    const spawnBot = (b: Bot) => {
      b.z = -7 - Math.random() * 7
      b.x = (Math.random() * 2 - 1) * 5
      b.dir = Math.random() < 0.5 ? -1 : 1
      b.hp = botLv.hp
      b.state = 'live'
      b.spawnedAt = performance.now()
      b.flash = 0
      b.nextTurn = performance.now() + 600 + Math.random() * 1500
      b.g.visible = true
      b.g.rotation.set(0, 0, 0)
    }

    if (mode === 'robos') {
      for (let i = 0; i < botLv.count; i++) {
        const built = buildBot(accent)
        built.g.traverse(o => {
          if ((o as THREE.Mesh).isMesh) o.userData.botIndex = i
        })
        scene.add(built.g)
        const b: Bot = {
          ...built,
          hp: 0,
          dir: 1,
          x: 0,
          z: 0,
          phase: Math.random() * 6,
          state: 'live',
          t: 0,
          spawnedAt: 0,
          flash: 0,
          nextTurn: 0
        }
        bots.push(b)
        spawnBot(b)
      }
    }

    // ---------- Faíscas ----------
    const sparkGeo = new THREE.SphereGeometry(0.03, 6, 6)
    type Spark = { mesh: THREE.Mesh; vel: THREE.Vector3; life: number }
    const sparks: Spark[] = []
    const burst = (
      at: THREE.Vector3,
      n: number,
      color: THREE.ColorRepresentation
    ) => {
      for (let i = 0; i < n; i++) {
        const mesh = new THREE.Mesh(
          sparkGeo,
          new THREE.MeshBasicMaterial({ color, transparent: true })
        )
        mesh.position.copy(at)
        scene.add(mesh)
        sparks.push({
          mesh,
          vel: new THREE.Vector3(
            (Math.random() - 0.5) * 5,
            Math.random() * 4,
            (Math.random() - 0.2) * 3
          ),
          life: 1
        })
      }
    }

    // ---------- Tiro ----------
    const raycaster = new THREE.Raycaster()
    const dir = new THREE.Vector3()
    const camPos = new THREE.Vector3()

    const shoot = (now: number) => {
      const spec = WEAPONS[currentId]
      shots++
      lastShot = now
      recoilVel += spec.kick * 7
      climb = Math.min(climb + spec.climb, 3)
      flashLight.intensity = 3
      ;(flashSprite.material as THREE.MeshBasicMaterial).opacity = 1
      sfx.shot(currentId)

      camera.getWorldDirection(dir)
      camera.getWorldPosition(camPos)
      raycaster.set(camPos, dir)

      if (mode === 'bolinhas') {
        const canHit = ballState === 'live' || ballState === 'in'
        const hit = canHit
          ? raycaster.intersectObject(ball, false)[0]
          : undefined
        if (hit) {
          hits++
          kills++
          reactions.push(now - ballAt)
          burst(hit.point, 14, accent)
          sfx.hit()
          setMarker(m => ({ n: m.n + 1, kind: 'kill' }))
          ballState = 'out'
          ballNext = now + ballLv.delay
        } else {
          misses++
        }
      } else {
        const meshes = bots.filter(b => b.state === 'live').map(b => b.g)
        const hit = raycaster.intersectObjects(meshes, true)[0]
        const b = hit ? bots[hit.object.userData.botIndex as number] : undefined
        if (hit && b) {
          hits++
          const isHead = !!hit.object.userData.isHead
          b.hp -= isHead ? 99 : spec.damage
          b.flash = 1
          if (b.hp <= 0) {
            kills++
            reactions.push(now - b.spawnedAt)
            b.state = 'dying'
            b.t = 0
            burst(hit.point, 16, isHead ? 0xffd27a : 0xffffff)
            if (isHead) sfx.headshot()
            else sfx.kill()
            setMarker(m => ({ n: m.n + 1, kind: isHead ? 'head' : 'kill' }))
          } else {
            burst(hit.point, 5, 0xffffff)
            sfx.hit()
            setMarker(m => ({ n: m.n + 1, kind: 'hit' }))
          }
        } else {
          misses++
        }
      }
      tick()
    }

    const finish = () => {
      running = false
      firing = false
      document.exitPointerLock?.()
      onEnd({
        mode,
        difficulty,
        weapon: currentId,
        hits,
        misses,
        expired,
        kills,
        shots,
        avgReaction: reactions.length
          ? Math.round(reactions.reduce((a, b) => a + b, 0) / reactions.length)
          : 0
      })
    }

    // ---------- Entrada ----------
    const degPerCount = sens * YAW_DEG_PER_COUNT
    // Movimento "cru" do mouse (sem aceleração do sistema), igual ao jogo.
    const lockPointer = () => {
      const el = renderer.domElement as unknown as {
        requestPointerLock: (o?: {
          unadjustedMovement?: boolean
        }) => Promise<void> | void
      }
      try {
        const r = el.requestPointerLock({ unadjustedMovement: true })
        if (r && typeof (r as Promise<void>).catch === 'function') {
          ;(r as Promise<void>).catch(() => el.requestPointerLock())
        }
      } catch {
        el.requestPointerLock()
      }
    }
    const onMove = (e: MouseEvent) => {
      if (document.pointerLockElement !== renderer.domElement) return
      yaw -= (e.movementX * degPerCount * Math.PI) / 180
      pitch -= (e.movementY * degPerCount * Math.PI) / 180
      pitch = Math.max(-1.4, Math.min(1.4, pitch))
      tSwayX = Math.max(-0.02, Math.min(0.02, -e.movementX * 0.0008))
      tSwayY = Math.max(-0.02, Math.min(0.02, e.movementY * 0.0008))
    }
    const onDown = (e: MouseEvent) => {
      if (e.button !== 0) return
      sfx.init()
      if (document.pointerLockElement !== renderer.domElement) {
        lockPointer()
        return
      }
      const now = performance.now()
      if (!running) {
        running = true
        setStarted(true)
        if (pausedAt) {
          // a pausa não conta no tempo
          const gap = now - pausedAt
          lastSecond += gap
          ballAt += gap
          ballNext += gap
          bots.forEach(b => (b.spawnedAt += gap))
          pausedAt = 0
        } else {
          lastSecond = now
          if (mode === 'bolinhas') placeBall()
        }
        return
      }
      firing = true
      if (now - lastShot >= WEAPONS[currentId].fireDelay) shoot(now)
    }
    const onUp = (e: MouseEvent) => {
      if (e.button === 0) firing = false
    }
    const onLockChange = () => {
      const isLocked = document.pointerLockElement === renderer.domElement
      setLocked(isLocked)
      if (!isLocked && running) {
        running = false
        firing = false
        pausedAt = performance.now()
      }
    }
    renderer.domElement.addEventListener('mousedown', onDown)
    document.addEventListener('mouseup', onUp)
    document.addEventListener('mousemove', onMove)
    document.addEventListener('pointerlockchange', onLockChange)

    // ---------- Loop ----------
    let raf = 0
    let last = performance.now()
    const loop = () => {
      raf = requestAnimationFrame(loop)
      const now = performance.now()
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now

      if (weaponRef.current !== currentId) {
        setGun(weaponRef.current)
        swapAnim = 1
        sfx.swap()
      }

      if (running) {
        if (now - lastSecond >= 1000) {
          lastSecond += 1000
          timeLeft--
          tick()
          if (timeLeft <= 0) finish()
        }
        const spec = WEAPONS[currentId]
        if (firing && spec.auto && now - lastShot >= spec.fireDelay) shoot(now)
      }

      // Mira e arma
      climb += (0 - climb) * Math.min(1, dt * (firing ? 2 : 8))
      camera.rotation.set(pitch + (climb * Math.PI) / 180, yaw, 0)
      recoilVel += (-recoil * 170 - recoilVel * 17) * dt
      recoil += recoilVel * dt
      swayX += (tSwayX - swayX) * Math.min(1, dt * 8)
      swayY += (tSwayY - swayY) * Math.min(1, dt * 8)
      tSwayX *= 0.85
      tSwayY *= 0.85
      bob += dt * 1.6
      swapAnim = Math.max(0, swapAnim - dt * 4)
      const hold = HOLD[currentId]
      holder.position.set(
        hold.pos[0] + swayX,
        hold.pos[1] + swayY + Math.sin(bob) * 0.003 - swapAnim * 0.25,
        hold.pos[2] + recoil * 0.06
      )
      holder.rotation.set(recoil * 0.22 - swapAnim * 0.5, swayX * 3, 0)
      flashLight.position.set(hold.muzzle[0], hold.muzzle[1], hold.muzzle[2])
      flashSprite.position.copy(flashLight.position)
      flashLight.intensity = Math.max(0, flashLight.intensity - dt * 60)
      const fm = flashSprite.material as THREE.MeshBasicMaterial
      fm.opacity = Math.max(0, fm.opacity - dt * 25)

      // Bolinha
      if (mode === 'bolinhas' && running) {
        if (ballState === 'wait' && now >= ballNext) placeBall()
        if (ballState === 'in') {
          ballScale += (1 - ballScale) * Math.min(1, dt * 20)
          if (ballScale > 0.97) {
            ballScale = 1
            ballState = 'live'
          }
        }
        if (ballState === 'live') {
          const age = now - ballAt
          // encolhe no fim do tempo, avisando que vai sumir
          const left = 1 - age / ballLv.life
          ballScale = left < 0.3 ? Math.max(0.35, left / 0.3) : 1
          if (age >= ballLv.life) {
            expired++
            sfx.expire()
            ballState = 'out'
            ballNext = now + ballLv.delay
            tick()
          }
        }
        if (ballState === 'out') {
          ballScale += (0 - ballScale) * Math.min(1, dt * 30)
          if (ballScale < 0.05) {
            ball.visible = false
            ballState = 'wait'
          }
        }
        ball.scale.setScalar(Math.max(0.001, ballScale))
      }

      // Robôs andando
      bots.forEach(b => {
        if (b.state === 'live') {
          if (running) {
            if (botLv.jitter && now > b.nextTurn) {
              b.dir *= -1
              b.nextTurn = now + 400 + Math.random() * 1200
            }
            b.x += b.dir * botLv.speed * dt
            if (b.x > 5.5) b.dir = -1
            if (b.x < -5.5) b.dir = 1
            b.phase += dt * botLv.speed * 4.5
          }
          const swing = Math.sin(b.phase) * 0.6
          b.legs[0].rotation.x = swing
          b.legs[1].rotation.x = -swing
          b.arms[0].rotation.x = -swing * 0.7
          b.arms[1].rotation.x = swing * 0.7
          b.g.position.set(b.x, Math.abs(Math.cos(b.phase)) * 0.04, b.z)
          b.g.rotation.y = Math.atan2(-b.x, -b.z) * 0.6 + b.dir * 0.5
          b.flash = Math.max(0, b.flash - dt * 8)
          b.mats.forEach(m =>
            m.emissive.setRGB(b.flash * 0.8, b.flash * 0.8, b.flash * 0.8)
          )
        } else if (b.state === 'dying') {
          b.t += dt
          b.g.rotation.x = -Math.min(Math.PI / 2, b.t * 6)
          b.g.position.y = -Math.min(0.2, b.t * 0.4)
          if (b.t > 0.7) {
            b.g.visible = false
            b.state = 'wait'
            b.t = 0
          }
        } else if (b.state === 'wait' && running) {
          b.t += dt * 1000
          if (b.t >= botLv.respawn) spawnBot(b)
        }
      })

      // Faíscas
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]
        s.life -= dt * 2.4
        s.vel.y -= 10 * dt
        s.mesh.position.addScaledVector(s.vel, dt)
        ;(s.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(
          0,
          s.life
        )
        if (s.life <= 0) {
          scene.remove(s.mesh)
          ;(s.mesh.material as THREE.Material).dispose()
          sparks.splice(i, 1)
        }
      }

      renderer.clear()
      renderer.render(scene, camera)
      renderer.clearDepth()
      renderer.render(vmScene, vmCam)
    }
    loop()

    const onResize = () => {
      const w = mount.clientWidth
      const h = mount.clientHeight
      renderer.setSize(w, h)
      camera.aspect = w / h
      camera.fov = vfov(w / h)
      camera.updateProjectionMatrix()
      vmCam.aspect = w / h
      vmCam.updateProjectionMatrix()
    }
    window.addEventListener('resize', onResize)
    const onFull = () => {
      setFull(document.fullscreenElement === mount)
      setTimeout(onResize, 60)
    }
    document.addEventListener('fullscreenchange', onFull)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('fullscreenchange', onFull)
      envTex.dispose()
      pmrem.dispose()
      renderer.domElement.removeEventListener('mousedown', onDown)
      document.removeEventListener('mouseup', onUp)
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('pointerlockchange', onLockChange)
      if (document.pointerLockElement) document.exitPointerLock()
      sfx.dispose()
      ;[scene, vmScene].forEach(sc =>
        sc.traverse(o => {
          const m = o as THREE.Mesh
          if (m.isMesh) {
            m.geometry.dispose()
            const mat = m.material as THREE.Material | THREE.Material[]
            if (Array.isArray(mat)) mat.forEach(x => x.dispose())
            else mat.dispose()
          }
        })
      )
      renderer.dispose()
      mount.removeChild(renderer.domElement)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seconds, sens, mode, difficulty])

  const markerColor =
    marker.kind === 'head'
      ? '#ffd27a'
      : marker.kind === 'kill'
      ? accent
      : '#ffffff'

  return (
    <div
      ref={mountRef}
      style={{
        position: 'relative',
        width: '100%',
        height: full ? '100vh' : 560,
        background: '#20272d',
        borderRadius: full ? 0 : 20,
        overflow: 'hidden',
        border: '1px solid var(--border)',
        cursor: 'pointer'
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: 20,
          height: 20,
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none'
        }}
      >
        {[
          { left: 9, top: 0, width: 2, height: 6 },
          { left: 9, bottom: 0, width: 2, height: 6 },
          { top: 9, left: 0, height: 2, width: 6 },
          { top: 9, right: 0, height: 2, width: 6 }
        ].map((s, i) => (
          <span
            key={i}
            style={{
              position: 'absolute',
              borderRadius: 2,
              background: '#fff',
              boxShadow: '0 0 2px #000',
              ...s
            }}
          />
        ))}
        {marker.n > 0 && (
          <span
            key={marker.n}
            className="hitmarker"
            style={{
              position: 'absolute',
              inset: marker.kind === 'hit' ? -4 : -9,
              borderRadius: '50%',
              border: `${marker.kind === 'hit' ? 2 : 3}px solid ${markerColor}`
            }}
          />
        )}
      </div>

      {/* Placar dentro do jogo */}
      <div
        style={{
          position: 'absolute',
          top: 12,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: 18,
          padding: '8px 16px',
          borderRadius: 999,
          background: 'rgba(15,20,24,0.6)',
          color: '#fff',
          font: '600 14px var(--font-body)',
          pointerEvents: 'none'
        }}
      >
        <span>{hud.timeLeft}s</span>
        <span style={{ color: accent }}>✓ {hud.hits}</span>
        <span style={{ color: '#ffb199' }}>✗ {hud.misses}</span>
        {mode === 'bolinhas' ? (
          <span style={{ color: '#ff8a8a' }}>⌛ {hud.expired}</span>
        ) : (
          <span>☠ {hud.kills}</span>
        )}
      </div>

      <button
        type="button"
        onClick={() => {
          const el = mountRef.current
          if (!el) return
          if (document.fullscreenElement) document.exitFullscreen()
          else el.requestFullscreen?.()
        }}
        aria-label={t(full ? 'Sair da tela cheia' : 'Tela cheia')}
        style={{
          position: 'absolute',
          top: 10,
          right: 10,
          minHeight: 40,
          padding: '0 14px',
          borderRadius: 999,
          background: 'rgba(15,20,24,0.7)',
          color: '#fff',
          font: '600 13px var(--font-body)',
          zIndex: 2
        }}
      >
        {full ? t('Sair da tela cheia') : '⛶ ' + t('Tela cheia')}
      </button>

      {!locked && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(15, 20, 24, 0.25)',
            color: '#fff',
            textAlign: 'center',
            padding: 24,
            pointerEvents: 'none'
          }}
        >
          <div
            style={{
              background: 'rgba(15,20,24,0.78)',
              borderRadius: 16,
              padding: '20px 28px'
            }}
          >
            <div style={{ font: '700 22px var(--font-head)' }}>
              {t(started ? 'Pausado' : 'Clique para travar o mouse')}
            </div>
            <div style={{ marginTop: 8, color: 'var(--text-2)', fontSize: 14 }}>
              {t(
                started
                  ? 'Depois clique de novo para continuar.'
                  : 'Depois clique de novo para começar.'
              )}{' '}
              {t('Teclas 1, 2 e 3 trocam a arma. ESC pausa.')}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

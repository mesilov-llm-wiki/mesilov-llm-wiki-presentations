<script setup lang="ts">
// <x-connector x1 y1 x2 y2 route="straight|hv|vh|elbow" head="end|both|none">
// Координаты — в px относительно родительского <div>. Цвет — CSS color, толщина — border-width.
import { computed, onMounted, ref } from 'vue'

const props = withDefaults(defineProps<{
  x1: string | number
  y1: string | number
  x2: string | number
  y2: string | number
  route?: string
  head?: string
  headStart?: string
  headEnd?: string
}>(), { route: 'straight', head: 'end' })

const el = ref<HTMLElement>()
const stroke = ref(2)
const dashed = ref<string | undefined>()

onMounted(() => {
  if (!el.value) return
  const cs = getComputedStyle(el.value)
  const w = Number.parseFloat(cs.borderTopWidth)
  if (w > 0) stroke.value = w
  if (cs.borderTopStyle === 'dashed') dashed.value = `${stroke.value * 3} ${stroke.value * 2.5}`
  else if (cs.borderTopStyle === 'dotted') dashed.value = `0 ${stroke.value * 2}`
})

type P = [number, number]

const points = computed<P[]>(() => {
  const a: P = [Number(props.x1), Number(props.y1)]
  const b: P = [Number(props.x2), Number(props.y2)]
  switch (props.route) {
    case 'vh': return [a, [a[0], b[1]], b]
    case 'hv': return [a, [b[0], a[1]], b]
    case 'elbow': {
      const dx = Math.abs(b[0] - a[0])
      const dy = Math.abs(b[1] - a[1])
      if (dx >= dy) {
        const mx = (a[0] + b[0]) / 2
        return [a, [mx, a[1]], [mx, b[1]], b]
      }
      const my = (a[1] + b[1]) / 2
      return [a, [a[0], my], [b[0], my], b]
    }
    default: return [a, b]
  }
})

const wantStart = computed(() => (props.headStart ?? (props.head === 'both' ? 'filled' : 'none')) !== 'none')
const wantEnd = computed(() => (props.headEnd ?? (props.head === 'none' ? 'none' : 'filled')) !== 'none')

// Голова — треугольник длиной ~4 толщины линии; линию укорачиваем, чтобы скруглённый конец не торчал из острия
function arrowHead(from: P, to: P) {
  const len = stroke.value * 4
  const half = stroke.value * 2
  const dx = to[0] - from[0]
  const dy = to[1] - from[1]
  const d = Math.hypot(dx, dy) || 1
  const ux = dx / d
  const uy = dy / d
  const base: P = [to[0] - ux * len, to[1] - uy * len]
  const poly = [to, [base[0] - uy * half, base[1] + ux * half], [base[0] + uy * half, base[1] - ux * half]]
  return { poly: poly.map(p => p.join(',')).join(' '), base }
}

const geometry = computed(() => {
  const pts = points.value.map(p => [...p] as P)
  const heads: string[] = []
  if (wantEnd.value) {
    const n = pts.length
    const h = arrowHead(pts[n - 2], pts[n - 1])
    heads.push(h.poly)
    pts[n - 1] = h.base
  }
  if (wantStart.value) {
    const h = arrowHead(pts[1], pts[0])
    heads.push(h.poly)
    pts[0] = h.base
  }
  return { line: pts.map(p => p.join(',')).join(' '), heads }
})
</script>

<template>
  <span ref="el" class="x-connector" aria-hidden="true">
    <svg width="1" height="1">
      <polyline
        :points="geometry.line"
        fill="none"
        stroke="currentColor"
        :stroke-width="stroke"
        :stroke-dasharray="dashed"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <polygon v-for="(h, i) in geometry.heads" :key="i" :points="h" fill="currentColor" stroke="currentColor" :stroke-width="stroke / 2" stroke-linejoin="round" />
    </svg>
  </span>
</template>

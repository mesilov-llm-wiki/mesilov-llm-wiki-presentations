<script setup lang="ts">
// <x-icon name="Check"> — набор имён просмотрщика Slides, нарисованный иконками Phosphor.
// Размер и цвет — CSS width/height/color.
import Activity from '~icons/ph/activity'
import Book from '~icons/ph/book'
import Chart from '~icons/ph/chart-bar'
import Chat from '~icons/ph/chat-circle'
import Check from '~icons/ph/check'
import CheckCircle from '~icons/ph/check-circle'
import Clock from '~icons/ph/clock'
import Cloud from '~icons/ph/cloud'
import Code from '~icons/ph/code'
import Database from '~icons/ph/database'
import Globe from '~icons/ph/globe'
import GraduationCap from '~icons/ph/graduation-cap'
import Home from '~icons/ph/house'
import Key from '~icons/ph/key'
import Lightbulb from '~icons/ph/lightbulb'
import Lightning from '~icons/ph/lightning'
import Link from '~icons/ph/link'
import Lock from '~icons/ph/lock'
import PaperPlane from '~icons/ph/paper-plane-tilt'
import Play from '~icons/ph/play'
import Search from '~icons/ph/magnifying-glass'
import Settings from '~icons/ph/gear'
import Star from '~icons/ph/star'
import ThumbsUp from '~icons/ph/thumbs-up'
import Tool from '~icons/ph/hammer'
import Trust from '~icons/ph/handshake'
import Users from '~icons/ph/users'
import Verified from '~icons/ph/seal-check'
import Warning from '~icons/ph/warning'
import Wrench from '~icons/ph/wrench'

const props = defineProps<{ name: string }>()

const icons = {
  Activity, Book, Chart, Chat, Check, CheckCircle, Clock, Cloud, Code, Database, Globe, GraduationCap, Home, Key,
  Lightbulb, Lightning, Link, Lock, PaperPlane, Play, Search, Settings, Star, ThumbsUp, Tool, Trust, Users, Verified,
  Warning, Wrench,
} as Record<string, unknown>

const icon = icons[props.name]
if (!icon) console.warn(`[x-icon] неизвестная иконка: ${props.name}`)
</script>

<template>
  <span class="x-icon" aria-hidden="true"><component :is="icon" v-if="icon" /></span>
</template>

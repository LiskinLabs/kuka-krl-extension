<template>
  <figure class="ll-arch-diagram">
    <svg viewBox="0 0 920 340" role="img" :aria-label="isRu ? 'Архитектура KRL Engineering Toolkit' : 'KRL Engineering Toolkit Architecture'">
      <defs>
        <marker id="ll-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ll-orange)" />
        </marker>
      </defs>

      <!-- Left: VS Code Core -->
      <rect x="20" y="34" width="240" height="272" rx="12" class="ll-svg-box-accent" />
      <text x="140" y="64" text-anchor="middle" class="ll-svg-title">VS Code Engineering IDE</text>
      <text x="140" y="84" text-anchor="middle" class="ll-svg-sub">140 Commands · 6 Locales</text>
      <rect x="38" y="104" width="204" height="44" rx="8" class="ll-svg-inner" />
      <text x="140" y="130" text-anchor="middle" class="ll-svg-label">KRL LSP + AST + Error Lens</text>
      <rect x="38" y="160" width="204" height="44" rx="8" class="ll-svg-inner" />
      <text x="140" y="186" text-anchor="middle" class="ll-svg-label">Safety Linter + PB15142 ILF</text>
      <rect x="38" y="216" width="204" height="44" rx="8" class="ll-svg-inner" />
      <text x="140" y="242" text-anchor="middle" class="ll-svg-label">DiffPreviewService + Write Guard</text>
      <text x="140" y="286" text-anchor="middle" class="ll-svg-chip">Read-Only Default · Air-Gap Ready</text>

      <!-- Center Top: Offline Parsers -->
      <rect x="340" y="34" width="240" height="122" rx="12" class="ll-svg-box" />
      <text x="460" y="62" text-anchor="middle" class="ll-svg-title">Offline Archive &amp; CAD Parsers</text>
      <text x="460" y="86" text-anchor="middle" class="ll-svg-label">.ZIP / .IBZ · Completeness Score</text>
      <text x="460" y="108" text-anchor="middle" class="ll-svg-label">.WVS (21 KOP) · .VCMX (VCMX001–4)</text>
      <text x="460" y="130" text-anchor="middle" class="ll-svg-label">SS9705 Migration · FK/IK · SVD</text>

      <!-- Center Bottom: MCP Bridge -->
      <rect x="340" y="184" width="240" height="122" rx="12" class="ll-svg-box" />
      <text x="460" y="212" text-anchor="middle" class="ll-svg-title">MCP AI Bridge (localhost)</text>
      <text x="460" y="236" text-anchor="middle" class="ll-svg-label">Antigravity · Cursor · Claude</text>
      <text x="460" y="258" text-anchor="middle" class="ll-svg-label">/api/v1/safety/deep_audit</text>
      <text x="460" y="280" text-anchor="middle" class="ll-svg-label">/control_flow · /live/telemetry</text>

      <!-- Right: Live Controller Bridge -->
      <rect x="660" y="34" width="240" height="272" rx="12" class="ll-svg-box-accent" />
      <text x="780" y="64" text-anchor="middle" class="ll-svg-title">Live Controller Bridge</text>
      <text x="780" y="84" text-anchor="middle" class="ll-svg-sub">KR C2/C4/C5 · VRC · iiQKA.OS2</text>
      <rect x="678" y="104" width="204" height="44" rx="8" class="ll-svg-inner" />
      <text x="780" y="130" text-anchor="middle" class="ll-svg-label">iiQKA.OS2 gRPC (443 / 5018)</text>
      <rect x="678" y="160" width="204" height="44" rx="8" class="ll-svg-inner" />
      <text x="780" y="186" text-anchor="middle" class="ll-svg-label">OfficeLite WCF (49002) · KVP</text>
      <rect x="678" y="216" width="204" height="44" rx="8" class="ll-svg-inner" />
      <text x="780" y="242" text-anchor="middle" class="ll-svg-label">SPOC + SHA-256 + Compile Gate</text>
      <text x="780" y="286" text-anchor="middle" class="ll-svg-chip">#T1/#T2 · Drives OFF · 1-Click Rollback</text>

      <!-- Arrows -->
      <line x1="260" y1="95" x2="334" y2="95" class="ll-svg-edge" marker-start="url(#ll-arrow)" marker-end="url(#ll-arrow)" />
      <line x1="260" y1="245" x2="334" y2="245" class="ll-svg-edge" marker-start="url(#ll-arrow)" marker-end="url(#ll-arrow)" />
      <line x1="580" y1="95" x2="654" y2="95" class="ll-svg-edge" marker-start="url(#ll-arrow)" marker-end="url(#ll-arrow)" />
      <line x1="580" y1="245" x2="654" y2="245" class="ll-svg-edge" marker-start="url(#ll-arrow)" marker-end="url(#ll-arrow)" />
    </svg>
    <figcaption class="ll-arch-caption">
      {{ isRu
        ? 'Архитектура KRL Engineering Toolkit v1.10.3: редактор и LSP ↔ офлайн-парсеры архивов/CAD ↔ локальный MCP-мост ↔ живой мост к контроллеру с Compile Gate.'
        : 'KRL Engineering Toolkit v1.10.3 architecture: Editor & LSP ↔ Offline Archive/CAD Parsers ↔ Local MCP Bridge ↔ Live Controller Bridge with KSS Compile Gate.'
      }}
    </figcaption>
  </figure>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'

const { lang } = useData()
const isRu = computed(() => (lang.value || '').toLowerCase().startsWith('ru'))
</script>

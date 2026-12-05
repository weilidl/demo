<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = defineProps({
  config: { type: Object, required: true },
  data: { type: Object, required: true },
  originalData: { type: Object, required: true },
  expanded: { type: Boolean, default: false },
})
const emit = defineEmits(['toggle-expanded'])

const panelRef = ref(null)
const scale = ref(0.72)
const paperStyle = computed(() => ({ width: `${props.config.preview.width}px`, height: `${props.config.preview.height}px` }))

function changed(fieldId) {
  return String(props.data[fieldId] ?? '') !== String(props.originalData[fieldId] ?? '')
}

function numeric(value) {
  if (value === null || value === undefined || String(value).trim() === '') return false
  return !Number.isNaN(Number(String(value).replaceAll(',', '').trim()))
}

function purposeText() {
  const data = props.data
  const lines = []
  if (data.insurancePurpose) lines.push(data.insurancePurpose)
  if (data.purposeAttachmentYesFlg) {
    const hasAccidentAmount = Boolean(data.insuredAmountPerAccident && String(data.insuredAmountPerAccident).trim())
    if (hasAccidentAmount) {
      let value = String(data.insuredAmountPerAccident).trim()
      if (numeric(value)) value += '円'
      lines.push(`（支払限度額）　　　　１事故につき　${value}`)
    }
    if (data.insuredAmountInPeriod && String(data.insuredAmountInPeriod).trim()) {
      let value = String(data.insuredAmountInPeriod).trim()
      if (numeric(value)) value += '円'
      lines.push(`${hasAccidentAmount ? '　　　　　　　　　　　保険期間中　　' : '（支払限度額）　　　　保険期間中　　'}${value}`)
    }
    if (data.deductiblePerAccident && String(data.deductiblePerAccident).trim()) {
      let value = String(data.deductiblePerAccident).trim()
      if (numeric(value)) value += '千円'
      lines.push(`（免責金額）　　　　　１事故につき　${value}`)
    }
    if (data.coveredRisks) lines.push(`（担保する危険・事故）${String(data.coveredRisks).trim()}`)
    if (data.coveredDamages) lines.push(`（担保する損害）　　　${String(data.coveredDamages).trim()}`)
  } else {
    for (const index of [1, 2]) {
      const parts = []
      if (data[`coveredItem${index}`]) parts.push(String(data[`coveredItem${index}`]).trim())
      if (data[`coveredItem${index}Amount`]) parts.push(`保険金額　${String(data[`coveredItem${index}Amount`]).trim()}円`)
      if (data[`coveredItem${index}Deductible`]) parts.push(`免責金額　${String(data[`coveredItem${index}Deductible`]).trim()}千円`)
      if (parts.length) lines.push(parts.join('　'))
    }
    if (data.insuredAmountManual) lines.push(`保険金額　${String(data.insuredAmountManual).trim()}`)
  }
  return lines.join('\n')
}

function fieldText(item) {
  const binding = item.binding
  if (binding.kind === 'computed' && binding.ruleId === 'formattedPurposeText') return purposeText()
  if (binding.kind === 'computed' && binding.ruleId === 'insuredPersonDisplay') {
    return props.data.insuredPersonAttachmentFlg ? '付属別紙のとおり' : (props.data.insuredPersonName || '')
  }
  if (!binding.fieldId) return ''
  const value = props.data[binding.fieldId]
  return typeof value === 'boolean' ? '' : (value ?? '')
}

function placementChanged(item) {
  const binding = item.binding
  const sourceIds = binding.sourceFieldIds || (binding.fieldId ? [binding.fieldId] : [])
  return sourceIds.some(changed)
}

function zoomIn() { scale.value = Math.min(2, Number((scale.value + 0.05).toFixed(2))) }
function zoomOut() { scale.value = Math.max(0.3, Number((scale.value - 0.05).toFixed(2))) }
function resetZoom() { scale.value = 1 }
function fitToWindow() {
  if (!panelRef.value) return
  const availableWidth = panelRef.value.clientWidth - 48
  const availableHeight = panelRef.value.clientHeight - 108
  const fit = Math.min(availableWidth / props.config.preview.width, availableHeight / props.config.preview.height)
  scale.value = Math.min(1.2, Math.max(0.3, Number(fit.toFixed(2))))
}
function handleWheel(event) {
  if (!event.ctrlKey && !event.metaKey) return
  event.preventDefault()
  event.deltaY < 0 ? zoomIn() : zoomOut()
}

let resizeObserver
onMounted(async () => {
  await nextTick()
  resizeObserver = new ResizeObserver(fitToWindow)
  if (panelRef.value) resizeObserver.observe(panelRef.value)
  fitToWindow()
})
onBeforeUnmount(() => resizeObserver?.disconnect())
watch(() => props.config, async () => { await nextTick(); fitToWindow() })
</script>

<template>
  <section ref="panelRef" class="policy-preview" @wheel="handleWheel">
    <div class="preview-toolbar">
      <span>票面プレビュー</span>
      <div class="zoom-controls">
        <button type="button" aria-label="縮小" @click="zoomOut">−</button>
        <strong>{{ Math.round(scale * 100) }}%</strong>
        <button type="button" aria-label="拡大" @click="zoomIn">＋</button>
        <button type="button" @click="resetZoom">100%</button>
        <button type="button" @click="fitToWindow">画面に合わせる</button>
        <button type="button" :aria-pressed="expanded" @click="emit('toggle-expanded')">{{ expanded ? '戻る' : '全画面表示' }}</button>
      </div>
    </div>
    <div class="preview-stage">
      <div class="paper-scaler" :style="{ transform: `scale(${scale})` }">
        <div class="policy-paper" :style="paperStyle">
          <template v-for="(layer, index) in config.preview.layers" :key="`${layer.src}-${index}`">
            <img v-if="layer.type === 'svg'" class="paper-layer" :class="[`paper-layer-${layer.role || index}`, { 'print-hidden-layer': layer.print === false }]" :src="layer.src" :alt="layer.role === 'stationery' ? '証券台紙' : layer.role === 'layout' ? '証券固定レイアウト' : index === 0 ? '証券票面背景' : ''" />
            <div v-else class="unsupported-layer" :class="{ 'print-hidden-layer': layer.print === false }">SVG 形式の票面を設定してください</div>
          </template>
          <div class="dynamic-text-layer">
            <div
              v-for="(item, index) in config.preview.fields"
              :key="`${item.binding.fieldId || item.binding.ruleId || 'field'}-${index}`"
              v-show="item.visible"
              class="preview-field"
              :class="{ 'is-changed': placementChanged(item) }"
              :style="{ left: `${item.x}px`, top: `${item.y}px`, width: `${item.width}px`, height: item.height ? `${item.height}px` : undefined, fontSize: `${item.fontSize}px`, fontWeight: item.fontWeight, whiteSpace: item.whiteSpace, overflow: item.overflow }"
            >{{ fieldText(item) }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.policy-preview { display: flex; min-width: 0; min-height: 0; flex-direction: column; overflow: hidden; color: #17243a; background: #e8edf2; }
.preview-toolbar { display: flex; min-height: 54px; flex: 0 0 auto; align-items: center; justify-content: space-between; gap: 12px; padding: 8px 14px; border-bottom: 1px solid #d6dfe8; background: #fff; font-size: 13px; font-weight: 700; }
.zoom-controls { display: flex; align-items: center; gap: 6px; }
.zoom-controls button { min-height: 30px; padding: 0 9px; border: 1px solid #d0d9e3; border-radius: 5px; color: #34465b; background: #f8fafc; font-size: 12px; }
.zoom-controls strong { min-width: 42px; text-align: center; font-size: 12px; }
.preview-stage { display: flex; min-height: 0; flex: 1; justify-content: center; overflow: auto; padding: 24px; }
.paper-scaler { transform-origin: top center; transition: transform .12s ease-out; }
.policy-paper { position: relative; overflow: hidden; flex: 0 0 auto; color: #111; background: #fff; box-shadow: 0 5px 22px rgba(24,38,54,.28); }
.paper-layer { position: absolute; inset: 0; display: block; width: 100%; height: 100%; object-fit: fill; }
.paper-layer-stationery, .paper-layer-background { z-index: 1; }
.paper-layer-layout { z-index: 2; }
.dynamic-text-layer { position: absolute; inset: 0; z-index: 3; pointer-events: none; }
.preview-field { position: absolute; display: flex; align-items: flex-start; word-break: break-all; line-height: 1.25; pointer-events: none; }
.preview-field.is-changed { padding: 0 2px; border-radius: 2px; color: #c52f2f !important; background: rgba(255,220,215,.85); font-weight: 700 !important; }
.unsupported-layer { position: absolute; inset: 0; z-index: 1; display: grid; place-items: center; color: #8b4a23; background: #fff7ed; font-size: 18px; }
@media (max-width: 960px) { .preview-toolbar { align-items: flex-start; flex-direction: column; } .preview-stage { padding: 16px; } }
@media print { .print-hidden-layer { display: none !important; } }
</style>

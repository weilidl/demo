<script setup>
import { computed, onMounted, reactive, ref, watch } from 'vue'
import DynamicForm from '../components/security-editor/DynamicForm.vue'
import PolicyPreview from '../components/security-editor/PolicyPreview.vue'

const configModules = import.meta.glob('../config/securities/*.json', { import: 'default' })
const previewAssets = import.meta.glob('../assets/{policy-stationery,policy-layouts}/**/*.svg', { eager: true, query: '?url', import: 'default' })

const props = defineProps({ security: { type: Object, required: true } })
const emit = defineEmits(['back'])
const config = ref(null)
const loadError = ref('')
const isLoading = ref(true)
const isPreviewOpen = ref(true)
const isPreviewExpanded = ref(false)
const isResetDialogOpen = ref(false)
const formData = reactive({})
const originalData = ref({})

const changedCount = computed(() => Object.keys(formData).filter((id) => String(formData[id] ?? '') !== String(originalData.value[id] ?? '')).length)

function cloneJson(value) {
  return JSON.parse(JSON.stringify(value))
}

function allFields() {
  if (!config.value) return []
  const fields = []
  for (const tab of config.value.form.tabs || []) for (const section of tab.sections || []) fields.push(...(section.fields || []))
  for (const section of config.value.form.commonSections || []) fields.push(...(section.fields || []))
  return fields
}

function initializeBlankData() {
  for (const key of Object.keys(formData)) delete formData[key]
  for (const field of allFields()) formData[field.id] = field.type === 'checkbox' ? false : ''
  originalData.value = cloneJson(formData)
}

onMounted(async () => {
  try {
    const typeCode = String(props.security.typeCode || '')
    if (!typeCode) throw new Error('証券種目コードを取得できません。')
    const configPath = `../config/securities/${typeCode}.json`
    const loadConfig = configModules[configPath]
    if (!loadConfig) throw new Error(`種目コード ${typeCode} の画面設定がありません。`)
    const loaded = cloneJson(await loadConfig())
    if (!loaded?.form?.tabs || !loaded?.preview?.fields) throw new Error('画面設定の形式が正しくありません。')
    for (const layer of loaded.preview.layers || []) {
      if (layer.type !== 'svg' || !layer.src?.startsWith('/policy-')) continue
      const assetPath = `../assets${layer.src}`
      const bundledAsset = previewAssets[assetPath]
      if (!bundledAsset) throw new Error(`票面 SVG ファイルが見つかりません: ${layer.src}`)
      layer.src = bundledAsset
    }
    config.value = loaded
    initializeBlankData()
  } catch (error) {
    loadError.value = error instanceof Error ? error.message : '画面設定を読み込めませんでした。'
  } finally {
    isLoading.value = false
  }
})

watch(() => formData.purposeAttachmentYesFlg, (enabled) => {
  if (!enabled) return
  for (const id of ['insuredAmountPerAccident', 'insuredAmountInPeriod', 'deductiblePerAccident', 'coveredRisks', 'coveredDamages']) {
    if (id in formData) formData[id] = '別紙のとおり'
  }
})

watch(() => [
  formData.installmentLargeFlg,
  formData.installmentGeneralFlg,
  formData.directDebitFirstFlg,
  formData.creditCardPayFlg,
  formData.coinsuranceFlg,
  formData.eventCancellationClause,
], () => {
  if (!('clausePrint' in formData)) return
  const parts = [
    formData.installmentLargeFlg ? '保険料分割払（大口）' : '',
    formData.installmentGeneralFlg ? '保険料分割払（一般）' : '',
    formData.directDebitFirstFlg ? '初回口振' : '',
    formData.creditCardPayFlg ? 'クレジットカード保険料支払' : '',
    formData.coinsuranceFlg ? '共同保険特約' : '',
    formData.eventCancellationClause || '',
  ]
  formData.clausePrint = parts.filter(Boolean).join(' ')
})

function openResetDialog() { isResetDialogOpen.value = true }
function cancelResetDialog() { isResetDialogOpen.value = false }
function resetForm() {
  Object.assign(formData, cloneJson(originalData.value))
  isResetDialogOpen.value = false
}

function printDocument() { window.print() }
</script>

<template>
  <section class="security-editor-page">
    <header class="security-editor-header">
      <div class="editor-backbar">
        <button class="editor-back-button" type="button" @click="emit('back')">← 検索結果へ戻る</button>
      </div>
      <div class="editor-title-block">
        <h1>{{ config?.titleJa || '証券編集' }}</h1>
        <div class="editor-actions">
          <span v-if="config && changedCount" class="change-count">変更項目 {{ changedCount }} 件</span>
          <button type="button" class="editor-secondary" @click="isPreviewOpen = !isPreviewOpen">{{ isPreviewOpen ? 'プレビューを閉じる' : 'プレビューを表示' }}</button>
          <button type="button" class="editor-primary" @click="printDocument" :disabled="!config">印刷</button>
          <button type="button" class="editor-save-disabled" disabled title="PDF生成機能は未接続です">PDF生成</button>
        </div>
      </div>
    </header>

    <div v-if="isLoading" class="editor-message">画面設定を読み込んでいます…</div>
    <div v-else-if="loadError" class="editor-message editor-error" role="alert">
      <strong>画面を表示できません</strong>
      <span>{{ loadError }}</span>
      <span>現在は設定済みの「費用・利益」証券（種目コード 86）のみ表示できます。</span>
      <button type="button" class="editor-secondary" @click="emit('back')">検索結果へ戻る</button>
    </div>

    <div v-else class="security-editor-content" :class="{ 'preview-closed': !isPreviewOpen, 'preview-expanded': isPreviewExpanded }">
      <section v-show="!isPreviewExpanded" class="security-editor-form-panel" aria-label="証券情報入力">
        <div class="form-scroll-area">
          <DynamicForm
            v-model="formData"
            :tabs="config.form.tabs"
            :common-sections="config.form.commonSections || []"
            :original-data="originalData"
            @reset="openResetDialog"
          />
        </div>
      </section>
      <PolicyPreview
        v-if="isPreviewOpen"
        :config="config"
        :data="formData"
        :original-data="originalData"
        :expanded="isPreviewExpanded"
        @toggle-expanded="isPreviewExpanded = !isPreviewExpanded"
      />
    </div>

    <div v-if="isResetDialogOpen" class="dialog-backdrop" @click.self="cancelResetDialog">
      <section
        class="validation-dialog reset-confirm-dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="reset-dialog-title"
        aria-describedby="reset-dialog-message"
        tabindex="-1"
        @keydown.esc.prevent="cancelResetDialog"
      >
        <div class="reset-confirm-icon" aria-hidden="true">↺</div>
        <h2 id="reset-dialog-title">入力内容をリセットしますか？</h2>
        <p id="reset-dialog-message">入力内容は編集画面を開いたときの状態に戻ります。</p>
        <div class="reset-dialog-actions">
          <button class="validation-dialog-button reset-confirm-button" type="button" @click="resetForm">リセット</button>
          <button class="validation-dialog-button reset-cancel-button" type="button" autofocus @click="cancelResetDialog">キャンセル</button>
        </div>
      </section>
    </div>
  </section>
</template>

<style scoped>
.security-editor-page { display: flex; width: 100%; height: 100vh; min-height: 0; flex-direction: column; overflow: hidden; background: #f4f6f9; }
.security-editor-header { flex: 0 0 auto; padding: 0; border-bottom: 1px solid #dce3ea; background: #fff; }
.editor-backbar { display: flex; min-height: 34px; align-items: center; padding: 0 14px; background: var(--navy, #172943); }
.editor-back-button { flex: 0 0 auto; padding: 0; border: 0; color: #fff; background: transparent; font-size: 11px; font-weight: 600; }
.editor-back-button:hover { color: #e0bb7b; }
.editor-title-block { display: flex; min-height: 48px; align-items: center; justify-content: space-between; gap: 12px; padding: 6px 14px; }
.editor-title-block h1 { margin: 0; color: #1b2e45; font-size: 22px; }
.editor-actions { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 7px; }
.editor-actions button, .editor-message button { min-height: 33px; padding: 0 11px; border: 1px solid #cbd5df; border-radius: 6px; color: #34485c; background: #fff; font-size: 11px; font-weight: 600; }
.editor-actions .editor-primary { border-color: #1b647f; color: #fff; background: #1b647f; }
.editor-actions .editor-save-disabled { color: #8995a3; background: #edf0f3; }
.editor-actions button:disabled { cursor: not-allowed; opacity: .75; }
.change-count { color: #b84040; font-size: 11px; font-weight: 700; }
.security-editor-content { display: grid; min-height: 0; flex: 1; grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); }
.security-editor-content.preview-closed { grid-template-columns: minmax(0, 1fr); }
.security-editor-content.preview-expanded { grid-template-columns: minmax(0, 1fr); }
.security-editor-form-panel { display: flex; min-width: 0; min-height: 0; flex-direction: column; border-right: 1px solid #dce3ea; background: #fff; }
.form-scroll-area { min-height: 0; flex: 1; overflow-y: auto; overflow-x: hidden; padding: 0 18px 18px; scrollbar-width: none !important; -ms-overflow-style: none; }
.form-scroll-area::-webkit-scrollbar { display: none !important; width: 0 !important; height: 0 !important; }
.reset-confirm-icon { display: grid; width: 42px; height: 42px; place-items: center; margin: 0 auto 15px; border: 1px solid #c9dce8; border-radius: 50%; color: #286781; background: #eff6fa; font-size: 22px; font-weight: 700; }
.reset-dialog-actions { display: flex; justify-content: center; gap: 10px; }
.reset-dialog-actions .reset-cancel-button { border-color: #cbd5df; color: #34485c; background: #fff; box-shadow: none; }
.reset-dialog-actions .reset-confirm-button { border-color: #1b647f; color: #fff; background: #1b647f; box-shadow: 0 3px 8px rgba(23,73,101,.16); }
.editor-message { display: flex; min-height: 260px; flex: 1; flex-direction: column; align-items: center; justify-content: center; gap: 12px; padding: 32px; color: #64748b; font-size: 13px; text-align: center; }
.editor-error strong { color: #a53939; font-size: 18px; }
.editor-error span { max-width: 600px; }
@media (max-width: 1100px) { .editor-title-block { align-items: flex-start; flex-direction: column; } .editor-actions { justify-content: flex-start; } }
@media (max-width: 760px) { .security-editor-page { height: auto; min-height: 100vh; overflow: visible; } .editor-backbar { padding: 0 12px; } .security-editor-content { display: flex; flex-direction: column; } .security-editor-form-panel { min-height: 65vh; border-right: 0; } .policy-preview { min-height: 70vh; } }
</style>

<style>
@media print {
  @page { size: 216mm 203mm; margin: 0; }
  html, body, #app { width: 216mm !important; height: 203mm !important; min-height: 0 !important; margin: 0 !important; overflow: visible !important; background: #fff !important; }
  .workspace-sidebar, .security-editor-header, .security-editor-form-panel, .preview-toolbar, .floating-menu-toggle { display: none !important; }
  .workspace-layout, .workspace-main { display: block !important; width: 216mm !important; height: 203mm !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; overflow: visible !important; }
  .security-editor-page, .security-editor-content, .policy-preview, .preview-stage { display: block !important; width: 216mm !important; height: 203mm !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; overflow: visible !important; background: #fff !important; }
  .paper-scaler { transform: none !important; width: 216mm !important; height: 203mm !important; margin: 0 !important; padding: 0 !important; }
  .policy-paper { position: absolute !important; top: 0 !important; left: 0 !important; width: 216mm !important; height: 203mm !important; margin: 0 !important; overflow: hidden !important; box-shadow: none !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  .preview-field.is-changed { color: #000 !important; background: transparent !important; }
}
</style>

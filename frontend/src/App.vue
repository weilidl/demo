<script setup>
import { onMounted, ref } from 'vue'
import SecurityEditorPage from './views/SecurityEditorPage.vue'

const username = ref('')
const password = ref('')
const errorMessage = ref('')
const isSubmitting = ref(false)
const isLoggedIn = ref(false)
const activeMenu = ref('create')
const isSidebarOpen = ref(true)
const isSecurityCreationOpen = ref(false)
const selectedSecurity = ref(null)
const selectedType = ref('')
const selectedProduct = ref('')
const selectedKubun = ref('')
const securityNumberInput = ref('')
const branchNumberInput = ref('')
const startDateInput = ref('')
const accountingDateFromInput = ref('')
const accountingDateToInput = ref('')
const selectedCreationDocumentType = ref('')
const createMessage = ref('')
const securityTypes = ref([])
const productOptions = ref([])
const kubunOptions = ref([])
const securityDisplayLabels = ref({})
const isLoadingSecurityTypes = ref(true)
const isLoadingProducts = ref(false)
const isLoadingKubuns = ref(false)
const securityTypesError = ref('')
const securityResults = ref([])
const hasSearched = ref(false)
const isSearching = ref(false)
const searchError = ref('')
const validationMessage = ref('')

const menuItems = [
  { key: 'create', label: '証券作成', icon: '＋' },
  { key: 'history', label: '過去証券印刷', icon: '↻' },
  { key: 'maintenance', label: 'メンテナンス', icon: '⚙' },
  { key: 'users', label: 'ユーザー管理', icon: '♙' },
]

function closeValidationDialog() {
  validationMessage.value = ''
}

function closeSidebar() {
  isSidebarOpen.value = false
}

function openSecurityCreation(security) {
  selectedSecurity.value = {
    ...security,
  }
  isSecurityCreationOpen.value = true
  closeSidebar()
  createMessage.value = ''
}

function returnToSecuritySearch() {
  isSecurityCreationOpen.value = false
  closeSidebar()
}


onMounted(async () => {
  try {
    const response = await fetch('/api/securities/syumoku-options')
    if (!response.ok) throw new Error('種目一覧を取得できませんでした。')
    const data = await response.json()
    if (!Array.isArray(data) || data.length === 0) throw new Error('種目設定がありません。')
    securityTypes.value = data
      .map((name) => String(name || '').trim())
      .filter(Boolean)
  } catch {
    securityTypesError.value = '種目一覧を読み込めませんでした。'
  }

  try {
    const response = await fetch('/data/security-display-labels.json')
    if (!response.ok) throw new Error('表示ラベルを取得できませんでした。')
    const data = await response.json()
    securityDisplayLabels.value = {
      sinkiIdoKubun: data.sinkiIdoKubun || {},
      hokenType: data.hokenType || {},
    }
  } catch {
    securityDisplayLabels.value = {}
  } finally {
    isLoadingSecurityTypes.value = false
  }
})

async function handleSyumokuChange() {
  selectedProduct.value = ''
  productOptions.value = []
  selectedKubun.value = ''
  kubunOptions.value = []

  const syumoku = selectedType.value.trim()
  if (!syumoku) return

  isLoadingProducts.value = true
  try {
    const params = new URLSearchParams({ syumokuName: syumoku })
    const response = await fetch(`/api/securities/product-options?${params.toString()}`)
    if (!response.ok) throw new Error('商品一覧を取得できませんでした。')
    const data = await response.json()
    if (selectedType.value.trim() !== syumoku) return
    productOptions.value = Array.isArray(data)
      ? data.map((name) => String(name || '').trim()).filter(Boolean)
      : []
  } catch {
    if (selectedType.value.trim() === syumoku) {
      productOptions.value = []
    }
  } finally {
    if (selectedType.value.trim() === syumoku) {
      isLoadingProducts.value = false
    }
  }
}

async function handleProductChange() {
  selectedKubun.value = ''
  kubunOptions.value = []

  const syumoku = selectedType.value.trim()
  const product = selectedProduct.value.trim()
  if (!syumoku || !product) return

  isLoadingKubuns.value = true
  try {
    const params = new URLSearchParams({ syumokuName: syumoku, productName: product })
    const response = await fetch(`/api/securities/kubun-options?${params.toString()}`)
    if (!response.ok) throw new Error('区分一覧を取得できませんでした。')
    const data = await response.json()
    if (selectedType.value.trim() !== syumoku || selectedProduct.value.trim() !== product) return
    kubunOptions.value = Array.isArray(data)
      ? data.map((name) => String(name || '').trim()).filter(Boolean)
      : []
  } catch {
    if (selectedType.value.trim() === syumoku && selectedProduct.value.trim() === product) {
      kubunOptions.value = []
    }
  } finally {
    if (selectedType.value.trim() === syumoku && selectedProduct.value.trim() === product) {
      isLoadingKubuns.value = false
    }
  }
}

async function searchSecurities() {
  const syumoku = selectedType.value.trim()
  const product = selectedProduct.value.trim()
  const kubun = selectedKubun.value.trim()
  const securityNumber = securityNumberInput.value.trim()
  const branchNumber = branchNumberInput.value.trim()
  const startDate = startDateInput.value.trim()
  const accountingDateFrom = accountingDateFromInput.value.trim()
  const accountingDateTo = accountingDateToInput.value.trim()
  const hasAccountingDate = Boolean(accountingDateFrom || accountingDateTo)

  if (!syumoku && !securityNumber && !startDate && !hasAccountingDate) {
    validationMessage.value = '種目、証券番号、保険始期、計上完了日のいずれか1つ以上を入力してください。'
    return
  }

  closeSidebar()
  isSearching.value = true
  hasSearched.value = true
  searchError.value = ''
  securityResults.value = []
  createMessage.value = ''

  const params = new URLSearchParams()
  if (syumoku) params.set('syumokuName', syumoku)
  if (product) params.set('productName', product)
  if (kubun) params.set('kubun', kubun)
  if (securityNumber) params.set('securityNumber', securityNumber)
  if (branchNumber) params.set('branchNumber', branchNumber)
  if (startDate) params.set('startDate', startDate)
  if (accountingDateFrom) params.set('accountingDateFrom', accountingDateFrom)
  if (accountingDateTo) params.set('accountingDateTo', accountingDateTo)

  try {
    const response = await fetch(`/api/securities/search?${params.toString()}`)
    if (!response.ok) throw new Error('証券情報を検索できませんでした。')

    const data = await response.json()
    if (!Array.isArray(data)) throw new Error('検索結果の形式が正しくありません。')
    securityResults.value = data
  } catch {
    searchError.value = '検索に失敗しました。サーバーの状態をご確認ください。'
  } finally {
    isSearching.value = false
  }
}

function clearSearch() {
  selectedType.value = ''
  selectedProduct.value = ''
  selectedKubun.value = ''
  productOptions.value = []
  kubunOptions.value = []
  isLoadingProducts.value = false
  isLoadingKubuns.value = false
  securityNumberInput.value = ''
  branchNumberInput.value = ''
  startDateInput.value = ''
  accountingDateFromInput.value = ''
  accountingDateToInput.value = ''
  selectedCreationDocumentType.value = ''
  securityResults.value = []
  hasSearched.value = false
  searchError.value = ''
  createMessage.value = ''
}

function displayCodeLabel(field, code) {
  if (code === null || code === undefined || code === '') return code ?? ''
  return securityDisplayLabels.value[field]?.[String(code)] ?? code
}

function formatDateKey(dateKey) {
  const digits = String(dateKey ?? '')
  if (!/^\d{8}$/.test(digits)) return ''

  const month = Number(digits.slice(4, 6))
  const day = Number(digits.slice(6, 8))
  if (month < 1 || month > 12 || day < 1 || day > 31) return ''

  return `${digits.slice(0, 4)}/${digits.slice(4, 6)}/${digits.slice(6, 8)}`
}

function showCreateNotice(security) {
  if (!security && !selectedCreationDocumentType.value) {
    validationMessage.value = '証券・承認書の種類をご選択ください。'
    return
  }

  createMessage.value = security
    ? `証券番号 ${security.securityNumber} の作成機能は準備中です。`
    : '新規証券の作成機能は準備中です。'
}

async function login() {
  errorMessage.value = ''

  if (!username.value.trim() || !password.value) {
    errorMessage.value = 'ユーザー名とパスワードを入力してください。'
    return
  }

  isSubmitting.value = true

  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: username.value.trim(),
        password: password.value,
      }),
    })
    const result = await response.json()

    if (!response.ok) {
      errorMessage.value = result.message || 'ログインに失敗しました。入力内容をご確認ください。'
      return
    }

    isLoggedIn.value = true
  } catch {
    errorMessage.value = 'サーバーに接続できません。Spring Boot が起動しているかご確認ください。'
  } finally {
    isSubmitting.value = false
  }
}

function logout() {
  isLoggedIn.value = false
  password.value = ''
  errorMessage.value = ''
}
</script>

<template>
  <main v-if="!isLoggedIn" class="login-layout">
    <section class="login-card" aria-labelledby="login-title">
      <div class="login-brand brand-lockup">
        <div class="brand-mark brand-mark-light" aria-hidden="true"><span></span><span></span><span></span></div>
        <div>
          <p class="brand-name">証券印刷管理システム</p>
          <p class="brand-caption">SECURITIES PRINT DESK</p>
        </div>
      </div>

      <div class="form-heading">
        <p class="eyebrow">保険業務ポータル</p>
        <h1 id="login-title">ログイン</h1>
        <p>ユーザー名とパスワードを入力してください。</p>
      </div>

      <form class="login-form" @submit.prevent="login">
        <label for="username">ユーザー名</label>
        <input
          id="username"
          v-model.trim="username"
          name="username"
          type="text"
          placeholder="ユーザー名を入力"
          autocomplete="username"
          required
        />

        <div class="password-label-row">
          <label for="password">パスワード</label>
        </div>
        <input
          id="password"
          v-model="password"
          name="password"
          type="password"
          placeholder="パスワードを入力"
          autocomplete="current-password"
          required
        />

        <p v-if="errorMessage" class="error-message" role="alert">
          <span aria-hidden="true">!</span>{{ errorMessage }}
        </p>

        <button class="submit-button" type="submit" :disabled="isSubmitting">
          <span>{{ isSubmitting ? '確認中…' : 'ログイン' }}</span>
          <span class="button-arrow" aria-hidden="true">→</span>
        </button>
      </form>

      <div class="demo-note">
        <span class="demo-dot" aria-hidden="true"></span>
        <p>デモアカウント <strong>admin</strong><span class="note-divider">/</span>パスワード <strong>1</strong></p>
      </div>

      <p class="form-footnote">学習用デモ画面です。実際の業務アカウントは使用しないでください。</p>
    </section>
  </main>

  <main v-else class="workspace-layout" :class="{ 'sidebar-collapsed': !isSidebarOpen, 'security-creation-active': isSecurityCreationOpen }">
    <aside id="main-sidebar" class="workspace-sidebar" aria-label="メインメニュー">
      <div class="sidebar-heading">
        <div class="sidebar-brand brand-lockup">
          <div class="brand-mark" aria-hidden="true"><span></span><span></span><span></span></div>
          <div>
            <p class="brand-name">証券印刷管理システム</p>
            <p class="brand-caption">SECURITIES PRINT DESK</p>
          </div>
        </div>
        <button
          class="menu-toggle sidebar-toggle"
          type="button"
          aria-label="メニューを閉じる"
          aria-controls="main-sidebar"
          :aria-expanded="isSidebarOpen"
          @click="closeSidebar"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
      </div>
      <p class="sidebar-section-label">メニュー</p>
      <nav class="sidebar-nav">
        <button
          v-for="item in menuItems"
          :key="item.key"
          class="sidebar-item"
          :class="{ 'is-active': activeMenu === item.key }"
          type="button"
          :aria-current="activeMenu === item.key ? 'page' : undefined"
          @click="activeMenu = item.key"
        >
          <span class="sidebar-icon" aria-hidden="true">{{ item.icon }}</span>
          <span>{{ item.label }}</span>
          <span v-if="activeMenu === item.key" class="sidebar-active-mark" aria-hidden="true"></span>
        </button>
      </nav>
      <button class="sidebar-logout" type="button" @click="logout">
        <span class="sidebar-logout-icon" aria-hidden="true">↪</span>
        <span>ログアウト</span>
      </button>
      <p class="sidebar-footnote">保険業務ポータル</p>
    </aside>

    <div class="workspace-main">
      <button
        v-if="!isSidebarOpen && !isSecurityCreationOpen"
        class="menu-toggle floating-menu-toggle"
        type="button"
        aria-label="メニューを開く"
        aria-controls="main-sidebar"
        :aria-expanded="isSidebarOpen"
        @click="isSidebarOpen = true"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
      </button>

      <section v-if="activeMenu === 'create' && !isSecurityCreationOpen" class="security-page" aria-labelledby="page-title">
        <div class="page-heading">
          <h1 id="page-title"><span>証券</span>作成</h1>
        </div>

        <form class="search-card surface-card" @submit.prevent="searchSecurities">
          <div class="search-fields">
            <div class="search-row search-row-top">
              <div class="field-group syumoku-field">
                <label for="security-type">種目：</label>
                <select id="security-type" v-model="selectedType" @change="handleSyumokuChange">
                  <option value="">{{ isLoadingSecurityTypes ? '読み込み中…' : 'ーー種目ーー' }}</option>
                  <option v-for="syumoku in securityTypes" :key="syumoku" :value="syumoku">{{ syumoku }}</option>
                </select>
                <span v-if="securityTypesError" class="field-error" role="alert">{{ securityTypesError }}</span>
              </div>
              <div class="field-group product-field">
                <label for="security-product">商品：</label>
                <select
                  id="security-product"
                  v-model="selectedProduct"
                  :disabled="!selectedType || isLoadingProducts"
                  @change="handleProductChange"
                >
                  <option value="">{{ !selectedType ? '先に種目を選択' : (isLoadingProducts ? '読み込み中…' : 'ーー商品ーー') }}</option>
                  <option v-for="product in productOptions" :key="product" :value="product">{{ product }}</option>
                </select>
              </div>
              <div class="field-group kubun-field">
                <label for="security-kubun">区分：</label>
                <select
                  id="security-kubun"
                  v-model="selectedKubun"
                  :disabled="!selectedProduct || isLoadingKubuns"
                >
                  <option value="">{{ !selectedProduct ? '先に商品を選択' : (isLoadingKubuns ? '読み込み中…' : 'ーー区分ーー') }}</option>
                  <option v-for="kubun in kubunOptions" :key="kubun" :value="kubun">{{ kubun }}</option>
                </select>
              </div>
            </div>
            <div class="search-row search-row-bottom">
              <div class="field-group number-field">
                <label for="security-number">証券番号：</label>
                <input
                  id="security-number"
                  v-model="securityNumberInput"
                  type="search"
                  maxlength="15"
                  placeholder="例：AB123456789"
                />
              </div>
              <div class="field-group branch-number-field">
                <label for="branch-number">枝番：</label>
                <input
                  id="branch-number"
                  v-model="branchNumberInput"
                  type="text"
                  maxlength="3"
                  inputmode="numeric"
                  placeholder="任意"
                />
              </div>
              <div class="field-group start-date-field">
                <label for="security-start-date">保険始期：</label>
                <input
                  id="security-start-date"
                  v-model="startDateInput"
                  type="text"
                  maxlength="10"
                  inputmode="numeric"
                  placeholder="例：20261214"
                />
              </div>
              <div class="field-group accounting-date-field">
                <label for="accounting-date-from">計上完了日：</label>
                <div class="date-range-inputs">
                  <input
                    id="accounting-date-from"
                    v-model="accountingDateFromInput"
                    type="text"
                    maxlength="10"
                    inputmode="numeric"
                    placeholder="開始日"
                    aria-label="計上完了日（開始）"
                  />
                  <span class="range-tilde" aria-hidden="true">～</span>
                  <input
                    id="accounting-date-to"
                    v-model="accountingDateToInput"
                    type="text"
                    maxlength="10"
                    inputmode="numeric"
                    placeholder="終了日"
                    aria-label="計上完了日（終了）"
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="search-actions">
            <button class="search-button" type="submit" :disabled="isSearching">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.3" /><path d="m15.5 15.5 4.2 4.2" /></svg>
              {{ isSearching ? '検索中…' : '検索' }}
            </button>
            <button class="clear-button" type="button" :disabled="isSearching" @click="clearSearch">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3m3 0-.8 13H6.8L6 7m4 4v5m4-5v5" /></svg>
              クリア
            </button>
          </div>
        </form>

        <section class="results-card surface-card" aria-labelledby="results-title">
          <div class="results-heading">
            <div>
              <h2 id="results-title">検索結果一覧</h2>
              <p v-if="hasSearched && !searchError">該当件数: {{ securityResults.length }}件</p>
              <p v-else-if="!hasSearched">条件を指定して検索してください。</p>
            </div>
          </div>

          <p v-if="searchError" class="search-error" role="alert">{{ searchError }}</p>
          <p v-if="createMessage" class="create-notice" role="status">{{ createMessage }}</p>

          <div v-if="hasSearched && !searchError && securityResults.length === 0" class="no-results">
            <p class="no-results-message">該当するレコードはありません。作成する場合は証券・承認書の種類を選択して新規作成ボタンをクリックしてください。</p>
            <div class="no-results-create-options">
              <select v-model="selectedCreationDocumentType" aria-label="証券・承認書の選択">
                <option value="">--証券・承認書を選択してください--</option>
                <option value="証券">証券</option>
                <option value="承認書">承認書</option>
              </select>
              <p class="create-search-criteria">
                <span v-if="selectedType">種目： <strong>{{ selectedType }}</strong></span>
                <span v-if="selectedProduct">商品： <strong>{{ selectedProduct }}</strong></span>
                <span v-if="selectedKubun">区分： <strong>{{ selectedKubun }}</strong></span>
                <span v-if="securityNumberInput.trim()">証券番号： <strong>{{ securityNumberInput.trim() }}</strong></span>
                <span v-if="branchNumberInput.trim()">枝番： <strong>{{ branchNumberInput.trim() }}</strong></span>
                <span v-if="startDateInput.trim()">保険始期： <strong>{{ startDateInput.trim() }}</strong></span>
                <span v-if="accountingDateFromInput.trim() || accountingDateToInput.trim()">計上完了日： <strong>{{ accountingDateFromInput.trim() }} ～ {{ accountingDateToInput.trim() }}</strong></span>
              </p>
            </div>
            <button class="create-button new-create-button" type="button" @click="showCreateNotice()">新規作成</button>
          </div>

          <div v-if="securityResults.length > 0 && !searchError" class="table-scroll">
            <table class="security-table">
              <thead>
                <tr>
                  <th>区分</th>
                  <th>種目</th>
                  <th>証券番号</th>
                  <th>枝番</th>
                  <th>商品名称</th>
                  <th>保険始期</th>
                  <th>扱日</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="security in securityResults" :key="security.id">
                  <td>{{ security.kubun || displayCodeLabel('sinkiIdoKubun', security.sinkiIdoKubun) }}</td>
                  <td>{{ security.syumokuName }}</td>
                  <td class="security-number">{{ security.securityNumber }}</td>
                  <td>{{ security.branchNumber }}</td>
                  <td>{{ security.productName }}</td>
                  <td>{{ formatDateKey(security.insuranceStartDate) }}</td>
                  <td>{{ formatDateKey(security.accountingDate) }}</td>
                  <td><button class="create-button" type="button" @click="openSecurityCreation(security)">作成</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </section>

      <SecurityEditorPage
        v-else-if="isSecurityCreationOpen && selectedSecurity"
        :security="selectedSecurity"
        @back="returnToSecuritySearch"
      />
    </div>

    <div v-if="validationMessage" class="dialog-backdrop" tabindex="-1" @click.self="closeValidationDialog" @keydown.esc="closeValidationDialog">
      <section
        class="validation-dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="validation-dialog-title"
        aria-describedby="validation-dialog-message"
      >
        <div class="validation-dialog-icon" aria-hidden="true">!</div>
        <h2 id="validation-dialog-title">入力内容をご確認ください</h2>
        <p id="validation-dialog-message">{{ validationMessage }}</p>
        <button class="validation-dialog-button" type="button" autofocus @click="closeValidationDialog">確認</button>
      </section>
    </div>
  </main>
</template>

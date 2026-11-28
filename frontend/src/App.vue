<script setup>
import { computed, ref } from 'vue'

const username = ref('')
const password = ref('')
const errorMessage = ref('')
const isSubmitting = ref(false)
const isLoggedIn = ref(false)
const activeMenu = ref('create')
const isSidebarOpen = ref(true)
const selectedType = ref('')
const policyNumberInput = ref('')
const appliedType = ref('')
const appliedPolicyNumber = ref('')
const selectedPolicyIds = ref([])
const createMessage = ref('')

const menuItems = [
  { key: 'create', label: '証券作成', icon: '＋' },
  { key: 'history', label: '過去証券印刷', icon: '↻' },
  { key: 'maintenance', label: 'メンテナンス', icon: '⚙' },
  { key: 'users', label: 'ユーザー管理', icon: '♙' },
]

const policies = [
  { id: 1, policyNumber: 'AP-987654321', type: '自動車保険', contractHolder: '山田 太郎', period: '2026/04/01 ～ 2027/03/31', status: 'データ連携あり' },
  { id: 2, policyNumber: 'FIR-11223344', type: '火災保険', contractHolder: '株式会社タナカ', period: '2026/05/15 ～ 2027/05/14', status: 'データ連携あり' },
]

const filteredPolicies = computed(() => policies.filter((policy) => {
  const matchesType = !appliedType.value || policy.type === appliedType.value
  const matchesNumber = !appliedPolicyNumber.value
    || policy.policyNumber.toLowerCase().includes(appliedPolicyNumber.value.toLowerCase())
  return matchesType && matchesNumber
}))

function searchPolicies() {
  appliedType.value = selectedType.value
  appliedPolicyNumber.value = policyNumberInput.value.trim()
  selectedPolicyIds.value = []
  createMessage.value = ''
}

function clearSearch() {
  selectedType.value = ''
  policyNumberInput.value = ''
  appliedType.value = ''
  appliedPolicyNumber.value = ''
  selectedPolicyIds.value = []
  createMessage.value = ''
}

function showCreateNotice(policy) {
  createMessage.value = `証券番号 ${policy.policyNumber} の作成機能は準備中です。`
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
        <p>デモアカウント <strong>admin</strong><span class="note-divider">/</span>パスワード <strong>123456</strong></p>
      </div>

      <p class="form-footnote">学習用デモ画面です。実際の業務アカウントは使用しないでください。</p>
    </section>
  </main>

  <main v-else class="workspace-layout" :class="{ 'sidebar-collapsed': !isSidebarOpen }">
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
          @click="isSidebarOpen = false"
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
        v-if="!isSidebarOpen"
        class="menu-toggle floating-menu-toggle"
        type="button"
        aria-label="メニューを開く"
        aria-controls="main-sidebar"
        :aria-expanded="isSidebarOpen"
        @click="isSidebarOpen = true"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
      </button>

      <section v-if="activeMenu === 'create'" class="policy-page" aria-labelledby="page-title">
        <div class="page-heading">
          <h1 id="page-title"><span>証券</span>作成</h1>
        </div>

        <form class="search-card surface-card" @submit.prevent="searchPolicies">
          <h2>検索条件</h2>
          <div class="search-fields">
            <div class="field-group">
              <label for="policy-type">種目：</label>
              <select id="policy-type" v-model="selectedType">
                <option value="">ーー種目ーー</option>
                <option value="自動車保険">自動車保険</option>
                <option value="火災保険">火災保険</option>
              </select>
            </div>
            <div class="field-group number-field">
              <label for="policy-number">証券番号：</label>
              <input
                id="policy-number"
                v-model="policyNumberInput"
                type="search"
                placeholder="例：AB123456789"
              />
            </div>
          </div>
          <div class="search-actions">
            <button class="search-button" type="submit">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.3" /><path d="m15.5 15.5 4.2 4.2" /></svg>
              検索
            </button>
            <button class="clear-button" type="button" @click="clearSearch">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3m3 0-.8 13H6.8L6 7m4 4v5m4-5v5" /></svg>
              クリア
            </button>
          </div>
        </form>

        <section class="results-card surface-card" aria-labelledby="results-title">
          <div class="results-heading">
            <div>
              <h2 id="results-title">検索結果一覧</h2>
              <p>該当件数: {{ filteredPolicies.length }}件</p>
            </div>
            <p v-if="selectedPolicyIds.length" class="selection-count">{{ selectedPolicyIds.length }}件選択中</p>
          </div>

          <p v-if="createMessage" class="create-notice" role="status">{{ createMessage }}</p>

          <div class="table-scroll">
            <table class="policy-table">
              <thead>
                <tr>
                  <th class="checkbox-column">選択</th>
                  <th>証券番号</th>
                  <th>種目</th>
                  <th>契約者名</th>
                  <th>保険期間</th>
                  <th>ステータス</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="policy in filteredPolicies" :key="policy.id">
                  <td class="checkbox-column"><input v-model="selectedPolicyIds" :value="policy.id" type="checkbox" :aria-label="`${policy.policyNumber}を選択`" /></td>
                  <td class="policy-number">{{ policy.policyNumber }}</td>
                  <td>{{ policy.type }}</td>
                  <td>{{ policy.contractHolder }}</td>
                  <td class="policy-period">{{ policy.period }}</td>
                  <td><span class="status-badge">{{ policy.status }}</span></td>
                  <td><button class="create-button" type="button" @click="showCreateNotice(policy)">作成</button></td>
                </tr>
                <tr v-if="filteredPolicies.length === 0">
                  <td class="empty-results" colspan="7">該当する証券はありません。</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </section>
    </div>
  </main>
</template>

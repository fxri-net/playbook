<script setup lang="ts">
// 首页右侧卡片：一句用户话触发技能加载，展示按需加载与 requires 连带
</script>

<template>
  <div class="fx-hero-card fx-trigger">
    <div class="fx-trigger-ask">
      <span class="fx-trigger-label">你说</span>
      <p>给这个 Vue 组件补注释</p>
    </div>
    <div class="fx-trigger-load">
      <span class="fx-trigger-arrow" aria-hidden="true">→</span>
      <div>
        <span class="fx-trigger-label">加载</span>
        <code>fxri-code-profile-vue</code>
      </div>
    </div>
    <div class="fx-trigger-load">
      <span class="fx-trigger-arrow" aria-hidden="true">→</span>
      <div>
        <span class="fx-trigger-label">连带</span>
        <code>fxri-code-profile-core</code>
      </div>
    </div>
    <p class="fx-trigger-note">触发才加载正文，不常驻上下文</p>
  </div>
</template>

<style scoped>
.fx-hero-card {
  width: 100%;
  padding: 16px;
  border: 1px solid var(--fx-border, var(--vp-c-divider));
  border-radius: 16px;
  background: var(--fx-bg, var(--vp-c-bg));
  box-shadow: 0 10px 30px var(--fx-shadow, rgba(29, 33, 41, 0.08));
  color: var(--fx-text-1, var(--vp-c-text-1));
  font-size: 13px;
  line-height: 1.5;
}

.fx-trigger-ask {
  padding: 12px;
  border: 1px solid var(--fx-border, var(--vp-c-divider));
  border-radius: 10px;
  background: var(--fx-bg-alt, var(--vp-c-bg-alt));
}

.fx-trigger-label {
  display: inline-block;
  margin-bottom: 4px;
  font-size: 11px;
  font-weight: 600;
  color: var(--fx-text-3, var(--vp-c-text-3));
}

.fx-trigger-ask p {
  margin: 0;
  font-size: 13px;
  color: var(--fx-text-1, var(--vp-c-text-1));
}

.fx-trigger-load {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-top: 10px;
  padding-left: 4px;
}

.fx-trigger-arrow {
  color: var(--fx-accent, var(--vp-c-brand-1));
  font-weight: 600;
}

.fx-trigger-load code {
  display: inline-block;
  margin-top: 2px;
  padding: 2px 8px;
  border-radius: 6px;
  background: var(--fx-accent-soft, var(--vp-c-brand-soft));
  color: var(--fx-accent, var(--vp-c-brand-1));
  font-family: var(--vp-font-family-mono, ui-monospace, monospace);
  font-size: 12px;
}

.fx-trigger-note {
  margin: 12px 0 0;
  font-size: 12px;
  color: var(--fx-text-3, var(--vp-c-text-3));
}
</style>

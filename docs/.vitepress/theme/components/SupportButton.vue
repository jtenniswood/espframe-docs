<template>
  <a
    class="sp-support-btn"
    href="https://www.buymeacoffee.com/jtenniswood"
    target="_blank"
    rel="noopener"
  >
    Buy Me A Coffee
  </a>
</template>

<style scoped>
.sp-support-btn {
  position: fixed;
  right: 28px;
  bottom: 28px;
  z-index: 150;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 217px;
  height: 60px;
  overflow: hidden;
  border-radius: 999px;
  background: #ffdd00;
  color: #000;
  font-family: Arial, sans-serif;
  font-size: 18px;
  font-weight: 700;
  line-height: 1;
  text-decoration: none;
  box-shadow: 0 2px 5px rgba(0, 0, 0, .15);
}

.sp-support-btn::after {
  content: '';
  position: absolute;
  inset: 0;
  background: url('https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png') center / contain no-repeat;
}

/* Below the VitePress aside breakpoint, the button would cover guide content. */
@media (max-width: 1279px) {
  .sp-support-btn {
    display: flex;
    position: relative;
    inset: auto;
    z-index: auto;
    margin: 0 auto 2rem;
  }
}
</style>

<template>
<div class="ticker">
  <div class="ticker__track">
    <span>ТОПОВЫЕ ТОВАРЫ</span>
    <span>ТОПОВЫЕ ТОВАРЫ</span>
    <span>ТОПОВЫЕ ТОВАРЫ</span>
    <span>ТОПОВЫЕ ТОВАРЫ</span>

    <!-- дублируем для бесшовности -->
    <span>ТОПОВЫЕ ТОВАРЫ</span>
    <span>ТОПОВЫЕ ТОВАРЫ</span>
    <span>ТОПОВЫЕ ТОВАРЫ</span>
    <span>ТОПОВЫЕ ТОВАРЫ</span>
  </div>
</div>

</template>


<style scoped>
.ticker {
  overflow: hidden;
  background: #FDA3C4; /* розовый */
  border-top: 4px solid #ff0000;
  border-bottom: 4px solid #ff0000;
}

.ticker__track {
  display: flex;
  width: max-content;
  animation: scroll 15s linear infinite;
}

.ticker__track span {
  padding: 10px 60px;
  font-weight: 700;
  color: #ff0000;
  text-transform: uppercase;
  font-size: 25px;
  letter-spacing: 1px;
  white-space: nowrap;
}

@keyframes scroll {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}
</style>
<template>
  <section class="max-w-layout relative mx-auto px-4 sm:px-6 mt-4 max-w-screen-2xl">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">

      <!-- LEFT BANNER -->
      <div class="grid gap-3 grid-rows-[1.2fr_1fr]">
        <!-- TOP IMAGE -->
        <div class=" aspect-[16/9]">
          <img
            src="/футболки.png"
            class="w-full h-full object-cover"
          />
        </div>

        <!-- BOTTOM IMAGES -->
        <div class="grid grid-cols-2 gap-3">
          <div class="w-full aspect-[1/1]">
            <img
              src="/низ.png"
              class="w-full h-full object-cover"
            />
          </div>
          <div class="w-full aspect-[1/1]">
            <img
              src="/верх.png"
              class="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <!-- RIGHT BANNER -->
      <div class="grid gap-3 grid-rows-[1fr_1.2fr]">
        <!-- TOP IMAGES -->
        <div class="grid grid-cols-2 gap-3">
          <div class="w-full aspect-[1/1]">
            <img
              src="/платья.png"
              class="w-full h-full object-cover"
            />
          </div>
          <div class="w-full aspect-[1/1]">
            <img
              src="/костюмы.png"
              class="w-full h-full object-cover"
            />
          </div>
        </div>

        <!-- BOTTOM IMAGE -->
        <div class="w-full aspect-[16/9]">
          <img
            src="/худи.png"
            class="w-full h-full object-cover"
          />
        </div>
      </div>

    </div>
  </section>
</template>
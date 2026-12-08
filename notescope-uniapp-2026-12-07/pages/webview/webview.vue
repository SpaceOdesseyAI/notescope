<template>
  <web-view :src="url"></web-view>
</template>

<script>
export default {
  data() {
    return { url: "" };
  },
  onLoad(options) {
    // Callers encodeURIComponent the params; App/小程序 do not decode them back.
    this.url = options && options.url ? decodeURIComponent(options.url) : "";
    if (options && options.title) {
      uni.setNavigationBarTitle({ title: decodeURIComponent(options.title) });
    }
  },
};
</script>

<style></style>

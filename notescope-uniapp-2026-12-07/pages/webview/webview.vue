<template>
  <web-view :src="url"></web-view>
</template>

<script>
export default {
  data() {
    return { url: "" };
  },
  onLoad(options) {
    this.url = (options && options.url) || "";
    if (options && options.title) {
      uni.setNavigationBarTitle({ title: options.title });
    }
  },
};
</script>

<style></style>

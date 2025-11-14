<!--
  创建时间: 2025-11-13 15:27:19
  作者: Shanpu
  功能: CodingBad 不好的编码
-->

<script setup>
import { ref, reactive, computed, watch } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const menuData = [
  { id: "bad_menu_v1", name: "基础版", path: "/bad/v1" },
  { id: "bad_menu_v2", name: "周月切换", path: "/bad/v2" },
  { id: "bad_menu_v3", name: "分页签", path: "/bad/v3" },
]

const currMenu = ref(menuData[0].id);

/**
 * 事件: 点击菜单
 */
function onClickMenu(item) {
  if (currMenu.value == item.id) return;

  console.log("pathname:", window.location.pathname);
  currMenu.value = item.id;
  router.push({ path: item.path });
}
</script> 

<template>
  <div class="page-codeing-bad">
    <div class="page-side-wrap">
      <div class="side-menu">
        <div 
          class="menu-item" 
          v-for="(item, index) in menuData" 
          :class="{'active': item.id == currMenu}"
          @click="onClickMenu(item)"
        >{{ item.name }}</div>
      </div>
    </div>
    <div class="page-container-wrap">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </div>
  </div>
</template>

<style lang='less' scoped>
.page-codeing-bad {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: row;
}
.page-container-wrap {
  flex: auto 1 0;
}
// 菜单
.page-side-wrap {
  flex: 180px 0 0;
  position: sticky;
  top: 0px;
  height: 100%;
  overflow-y: auto;
  background-color: #fff;
  border-right: 1px solid #e5ecf0;
}

.menu-item {
  width: 100%;
  padding: 12px 16px;
  display: flex;
  justify-content: left;
  align-items: center;
  font-size: 16px;
  color: #515657;
  background-color: #fff;
  cursor: pointer;
}
.menu-item.active {
  color: #1e80ff;
  background-color: #eaf2ff;
}
</style>
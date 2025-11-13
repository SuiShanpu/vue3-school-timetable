<!--
  创建时间: 2025-11-13 10:56:34
  作者: Shanpu
  功能: Layout 布局页面
-->

<script setup>
import { ref, reactive, computed, watch } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const navData = [
  { id: "navItem_bad", name: "坏编码", path: "/bad/v1" },
  { id: "navItem_good", name: "好编码", path: "/good/v1" },
  { id: "navItem_other", name: "其他", path: "/timetable/v3" },
]

const currNav = ref("");

/**
 * 事件: 回到首页
 */
function toHome() {
  currNav.value = "";
  router.push({ path: "/" });
}

/**
 * 事件: 点击导航项
 */
function onClickNav(item) {
  if (currNav.value == item.id) return;

  currNav.value = item.id;
  router.push({ path: item.path });
}
</script>

<template>
  <div class="layout">
    <header class="layout-header">
      <div class="trademark" @click="toHome">
        <img class="logo" src="@/assets/shanLogo.png" alt="shan" />
        <span class="name">山课堂</span>
      </div>
      <div class="nav">
        <ul class="list">
          <li 
            v-for="(item, index) in navData" 
            class="item"
            :class="{'active': item.id == currNav}"
            @click="onClickNav(item)"
          >{{ item.name }}</li>
        </ul>
        <div class="profile">
          <img class="photo" src="@/assets/profile.png" alt="shan" />
        </div>
      </div>
    </header>
    <main class="layout-main">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
  </div>
</template>

<style lang='less' scoped>
.layout {
  width: 100%;
  height: 100%;
  display: flex;
  flex-flow: column nowrap;
  align-items: stretch;
}
.layout-header {
  flex-shrink: 0;
  width: 100%;
  height: 60px;
  background-color: #fff;
  box-shadow: inset 0 -1px 0 0 #e5ecf0;

  display: flex;
  align-items: center;

  // 商标
  .trademark {
    width: 180px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    column-gap: 4px;
    border-right: 1px solid #e5ecf0;
    cursor: pointer;

    .logo {
      width: 28px;
    }
    .name {
      font-size: 22px;
      color: rgb(0, 166, 255);
    }
  }
  // 导航
  .nav {
    flex-grow: 1;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  // 菜单
  .list {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;

    .item {
      height: 100%;
      margin: 0 12px;
      display: flex;
      justify-content: center;
      align-items: center;
      color: #515657;
      font-size: 14px;
      cursor: pointer;
    }
    .item.active {
      color: #1e80ff;
    }
    .item:hover {
      opacity: 0.8;
    }
  }
  // 个人信息
  .profile {
    margin-right: 24px;

    .photo {
      width: 36px;
      border-radius: 50%;
    }
  }
}
.layout-main {
  position: relative;
  flex-grow: 1;
  width: 100%;
  overflow: hidden;
}
</style>
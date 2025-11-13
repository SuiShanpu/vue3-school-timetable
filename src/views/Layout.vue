<!--
  创建时间: 2025-11-13 10:56:34
  作者: Shanpu
  功能: Layout 布局页面
-->

<script setup>
import { ref, reactive, computed, watch } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const listData = [
  { id: "listItem_1", name: "基础版", path: "/timetable/v1" },
  { id: "listItem_2", name: "周月切换", path: "/timetable/v2" },
  { id: "listItem_3", name: "分页签", path: "/timetable/v3" },
]

const currItem = ref("");

/**
 * 事件: 点击菜单
 */
function onClickMenu(item) {
  currItem.value = item.id;
  router.push({ path: item.path });
}
</script>

<template>
  <div class="layout">
    <header class="layout-header">
      <div class="trademark">
        <img class="logo" src="@/assets/shanLogo.png" alt="shan" />
        <span class="name">山课堂</span>
      </div>
      <div class="nav">
        <ul class="list">
          <li 
            v-for="(item, index) in listData" 
            class="item"
            :class="{'active': item.id == currItem}"
            @click="onClickMenu(item)"
          >{{ item.name }}</li>
        </ul>
        <div class="profile">
          <img class="photo" src="@/assets/profile.png" alt="shan" />
        </div>
      </div>
    </header>
    <mian class="layout-main">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </mian>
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
    width: 204px;
    display: flex;
    align-items: center;
    justify-content: center;
    column-gap: 4px;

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
  flex-grow: 1;
  width: 100%;
  overflow-y: auto;
}
</style>
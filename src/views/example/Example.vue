<!--
  创建时间: 2025-11-14 14:17:19
  作者: Shanpu
  功能: Example 代码示例
-->

<script setup>
import { ref, h, onMounted } from "vue";
import { useRouter } from "vue-router";
import { HomeOutlined, AppstoreOutlined, SettingOutlined } from '@ant-design/icons-vue';

const router = useRouter();

const menuData = [
  { key: "home", path: "/example/home", label: "首页", icon: () => h(HomeOutlined) },
  { key: "bad", label: "坏编码", icon: () => h(SettingOutlined), children: [
    { key: "bad_v1", path: "/example/bad/v1", label: "基础版" },
    { key: "bad_v2", path: "/example/bad/v2", label: "周月切换" },
    { key: "bad_v3", path: "/example/bad/v3", label: "分页签" },
  ] },
  { key: "good", label: "好编码", icon: () => h(AppstoreOutlined), children: [
    { key: "good_v1", path: "/example/good/v1", label: "基础版" },
    { key: "good_v2", path: "/example/good/v2", label: "周月切换" },
    { key: "good_v3", path: "/example/good/v3", label: "分页签" },
  ] },
]


const openKeys = ref([]);
const selectedKeys = ref([]);
setMenuHigtlight();

/**
 * 生命周期
 */
onMounted(() => {
});


/**
 * 描述: 设置菜单项高亮
 */
function setMenuHigtlight() {
  const pathArr = window.location.pathname.split("/");

  // 打开的菜单项
  openKeys.value = pathArr[2] ? [pathArr[2]] : [];

  // 激活的菜单项
  let selectedPath = pathArr[2];
  if (pathArr[3]) {
    selectedPath = selectedPath + "_" + pathArr[3];
  }
  selectedKeys.value = selectedPath ? [selectedPath] : "";
}

/**
 * 事件: 点击菜单
 */
function onClickMenu(menu) {
  if (selectedKeys.value.includes(menu.key)) return;

  router.push({ path: menu.item.path });
}
</script> 

<template>
  <div class="page-manage">
    <div class="page-side-wrap">
      <div class="side-menu">
        <a-menu
          v-model:openKeys="openKeys"
          v-model:selectedKeys="selectedKeys"
          mode="inline"
          :items="menuData"
          @click="onClickMenu"
        ></a-menu>
      </div>
    </div>
    <div class="page-container-wrap">
      <router-view v-slot="{ Component }">
        <transition name="fade">
          <component :is="Component" />
        </transition>
      </router-view>
    </div>
  </div>
</template>

<style lang='less' scoped>
@sideWidth: 180px;

.page-manage {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: row;
}
.page-container-wrap {
  width: calc(100% - @sideWidth);
  height: 100%;
}
// 菜单
.page-side-wrap {
  width: @sideWidth;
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
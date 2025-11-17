<!--
  创建时间: 2025-11-13 14:53:32
  作者: Shanpu
  功能: 坏编码 -> 课程表第三版
  说明：此时是第三个版本，增加了课程类型的切换。
       周月切换会影响 所有tab。
-->

<script setup>
import { ref } from "vue";
import CourseWeb from "../courses/CourseWeb.vue";
import CourseApp from "../courses/CourseApp.vue";

/******************      课程类型      ******************/

// 课程类型
const courseTypeData = [
  {value: "web", title: "Web课表" },
  {value: "app", title: "App课表" },
]
const currCourseType = ref(courseTypeData[0].value);

/**
 * 事件: 课程类型切换
 */
function onChangeCourseType(selected) {
  const curr = courseTypeData.find(item => item.value == selected)
  currCourseType.value = curr.value;
}

/******************      时间粒度      ******************/

// 周月切换
const dateTypeData = [
  {id: "week", text: "周" },
  {id: "month", text: "月" },
]
const currDateType = ref(dateTypeData[0]);

/**
 * 事件: 时间粒度切换
 */
function onClickDateType(selected) {
  const curr = dateTypeData.find(item => item.id == selected.key)
  currDateType.value = curr;
}
</script>

<template>
  <div class="codeing-bad-timetable">
    <div class="header">
      <div class="header-left">
        <a-segmented v-model:value="currCourseType" :options="courseTypeData" @change="onChangeCourseType">
          <template #label="{title}">{{ title }}</template>
        </a-segmented>
      </div>
      <div class="header-right">
        <a-dropdown>
      <template #overlay>
        <a-menu @click="onClickDateType">
          <a-menu-item 
            v-for="item in dateTypeData"
            :key="item.id"
          >{{ item.text }}</a-menu-item>
        </a-menu>
      </template>
      <a-button>
        {{ currDateType.text }}
        <DownOutlined />
      </a-button>
    </a-dropdown>
      </div>
    </div>
    <div class="content">
      <CourseWeb v-show="currCourseType === 'web'" :date-type="currDateType.id"></CourseWeb>
      <CourseApp v-show="currCourseType === 'app'" :date-type="currDateType.id"></CourseApp>
    </div>
    <div class="footer">
      <span class="page-size">1</span>
      <span class="page-size">2</span>
      <span class="page-size">3</span>
    </div>
  </div>
</template>

<style lang='less' scoped>
.codeing-bad-timetable {
  width: 100%;
  height: 100%;
  padding: var(--g-middle-gap);
  display: flex;
  flex-direction: column;
  row-gap: var(--g-block-gap);

  .header {
    display: flex;
    justify-content: space-between;

    .header-left {
      display: flex;
      justify-content: start;
      column-gap: var(--g-inline-gap);
    }
    .header-right {
      display: flex;
      flex-wrap: wrap;
      justify-content: end;
      row-gap: var(--g-inline-gap);
      column-gap: var(--g-inline-gap);
    }
  }
  .content {
    overflow: hidden;
    background-color: #fff;
  }
  .footer {
    text-align: end;
    flex-wrap: wrap;
  }
}

.header-btn {
  display: inline-block;
  width: 150px;
  height: 30px;
  padding: 0 20px;
  text-align: center;
  background: #fff;
  border-radius: 4px;
  font-size: 14px;
  color: #333;
  cursor: pointer;
}

.page-size {
  display: inline-block;
  min-width: 32px;
  height: 32px;
  line-height: 32px;
  margin-left: 8px;
  text-align: center;
  color: #333;
  background-color: #ffffff;
  border: 1px solid #d9d9d9;
}
</style>

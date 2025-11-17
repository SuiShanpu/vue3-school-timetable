<!--
  创建时间: 2025-11-13 14:42:02
  作者: Shanpu
  功能: 坏编码 -> 课程表第一版
  说明：此时是第一个版本，只有一个课程表、固定的周粒度。
       周粒度时，内容区宽度是自适应伸缩，是没有滚动的。
-->

<script setup>
import CourseWeb from "../courses/CourseWeb.vue";

</script> 

<template>
  <div class="codeing-bad-timetable">
    <div class="header">
      <div class="header-left">
        <span class="header-btn">Web课表</span>
      </div>
      <div class="header-right">
        <span class="header-btn">按钮</span>
      </div>
    </div>
    <div class="content">
      <CourseWeb></CourseWeb>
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

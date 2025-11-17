<!--
  创建时间: 2025-11-17 11:33:51
  作者: Shanpu
  功能: CourseWeb Web课程
-->

<script setup>
const schoolHours = [
  {id: "am1", text: "8:00 - 9:50"},
  {id: "am2", text: "10:10 - 12:00"},
  {id: "pm1", text: "14:00 - 15:50"},
  {id: "pm2", text: "16:10 - 18:00"},
]

const weekDays = [
  {id: "mon", text: "周一"},
  {id: "tue", text: "周二"},
  {id: "wed", text: "周三"},
  {id: "thu", text: "周四"},
  {id: "fri", text: "周五"},
  {id: "sat", text: "周六"},
  {id: "sun", text: "周日"},
]

const dataSource = {
  "am1": {
    "mon": "周一上午第一课", "tue": "周二上午第一课", "wed": "周三上午第一课", "thu": "自习", "fri": "周五上午第一课", "sat": "", "sun": "",
  },
  "am2": {
    "mon": "周一上午第2课", "tue": "周二上午第2课", "wed": "自习", "thu": "周四上午第2课", "fri": "周五上午第2课", "sat": "", "sun": "",
  },
  "pm1": {
    "mon": "周一pm第1课", "tue": "自习", "wed": "周三pm第1课", "thu": "周四pm第1课", "fri": "周五pm第1课", "sat": "", "sun": "",
  },
  "pm2": {
    "mon": "周一下午第two课", "tue": "周二下午第two课", "wed": "周三下午第two课", "thu": "周四下午第two课", "fri": "自习", "sat": "", "sun": "",
  }
}
</script> 

<template>
  <div class="course-web">
    <!-- 表头 -->
    <div class="table-top">
      <div class="top left">
        <div class="top-left-cell">上课时间</div>
      </div>
      <div class="top right">
        <div class="right-row">
          <div class="top-right-cell" v-for="day in weekDays">{{ day.text }}</div>
        </div>
      </div>
    </div>

    <!-- 表格内容 -->
    <div class="table-bottom">
      <!-- 课程时间 -->
      <div class="bottom left">
        <div class="bottom-left-cell" v-for="hour in schoolHours">{{ hour.text }}</div>
      </div>

      <!-- 数据 -->
      <div class="bottom right">
        <div class="right-row" v-for="hour in schoolHours">
          <div class="bottom-right-cell" v-for="day in weekDays">{{ dataSource[hour.id][day.id] }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang='less' scoped>
.course-web {
  width: 100%;
  height: 100%;
}

// 内容
@borderColor: #e5e5e5;
@topHeight: 55px;
@leftWidth: 140px;
@cellHeight: 100px;
@cellWidth: 180px;

.table-top,
.table-bottom {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  justify-content: flex-start;
  align-items: flex-start;

  width: 100%;
  overflow: hidden;

  > div {
    display: flex;
    flex-direction: column;
    height: 100%;
  }
}

// 高度
.table-top {
  height: @topHeight;
}
.table-bottom {
  height: calc(100% - @topHeight);
}
// 宽度
.left {
  width: @leftWidth;
}
.right {
  width: calc(100% - @leftWidth);
}

// 上右
.top.right {
  overflow-x: scroll;
  overflow-y: hidden;
}
// 下左
.bottom.left {
  overflow-x: hidden;
  overflow-y: scroll;
}
// 下右
.bottom.right {
  overflow-x: scroll;
  overflow-y: scroll;
}

.right-row {
  height: 100%;
  display: flex;
  flex-direction: row;
}


// 单元格
.top-left-cell, .bottom-left-cell,
.top-right-cell, .bottom-right-cell {
  flex-shrink: 0;
  width: 100%;
  padding: 8px 12px;
  border-right: 1px solid @borderColor;
  border-bottom: 1px solid @borderColor;

  display: flex;
  flex-direction: column;
  align-items: start;
  justify-content: center;
}
// 单元格宽度
.top-left-cell {
  height: 100%;
  width: @leftWidth;
}
.top-right-cell {
  height: 100%;
  width: calc(100% / 7);
}
.bottom-left-cell {
  height: @cellHeight;
  width: @leftWidth;
}
.bottom-right-cell {
  height: @cellHeight;
  width: calc(100% / 7);
}
</style>
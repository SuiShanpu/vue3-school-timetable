<!--
  创建时间: 2025-11-13 14:42:02
  作者: Shanpu
  功能: 坏编码 -> 课程表第一版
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
  <div class="codeing-bad-timetable">
    <div class="header">
      <div class="header-title">Web课表</div>
    </div>
    <div class="content">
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
          <div class="bottom-left-cell" v-for="hour in schoolHours">{{ hour.text }}</div>
        </div>

        <!-- 数据 -->
        <div class="bottom right">
          <div class="right-row" v-for="hour in schoolHours">
            <div class="bottom-right-cell" v-for="day in weekDays">{{ dataSource[hour.id][day.id] }}</div>
          </div>
          <div class="right-row" v-for="hour in schoolHours">
            <div class="bottom-right-cell" v-for="day in weekDays">{{ dataSource[hour.id][day.id] }}</div>
          </div>
        </div>
      </div>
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
  height: 100%;
  overflow: hidden;
  padding: var(--g-middle-gap);
  display: flex;
  flex-direction: column;
  row-gap: var(--g-block-gap);

  .header {
    flex: auto 0 0;
    line-height: 30px;
    display: flex;
    flex-wrap: wrap;
  }
  .content {
    width: 800px;
    height: 400px;
    // width: 100%;
    // height: 100%;
    flex: auto 1 0;
    background-color: #fff;
  }
  .footer {
    flex: auto 0 0;
    text-align: end;
  }
}
.header-title {
  display: inline-block;
  width: 150px;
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


// 内容
@topHeight: 55px;
@leftWidth: 140px;
@borderColor: #e5e5e5;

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
  flex: @leftWidth 0 0; 
}
.right {
  flex: calc(100% - @leftWidth) 1 0;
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
  width: 200px;
}
.bottom-left-cell {
  min-height: 100px;
  width: @leftWidth;
}
.bottom-right-cell {
  min-height: 100px;
  width: 200px;
}
</style>

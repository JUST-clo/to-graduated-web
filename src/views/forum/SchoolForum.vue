<template>
  <div class="school-forum-container">
    <!-- 左侧个人信息区域 -->
    <div class="user-profile-section pixel-card">
      <div class="profile-header">
        <img :src="userInfo.avatar" alt="用户头像" class="user-avatar pixel-avatar" />
        <div class="user-info">
          <h3 class="username">{{ userInfo.username }}</h3>
          <p class="school-info">{{ userInfo.schoolName }}</p>
          <p class="user-level">Lv.5 校园达人</p>
        </div>
      </div>
      <div class="profile-stats">
        <div class="stat-item">
          <span class="stat-value">42</span>
          <span class="stat-label">发帖</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">128</span>
          <span class="stat-label">获赞</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">18</span>
          <span class="stat-label">收藏</span>
        </div>
      </div>
      <div class="quick-actions">
        <button class="action-btn pixel-button">发布新帖</button>
        <button class="action-btn pixel-button">我的收藏</button>
      </div>
    </div>

    <!-- 中间高热度消息区域 -->
    <div class="hot-messages-section">
      <div class="message-list">
        <div class="message-card pixel-card" v-for="message in hotMessages" :key="message.id">
          <div class="message-header">
            <img
              :src="message.author.avatar"
              :alt="message.author.username"
              class="author-avatar pixel-avatar"
            />
            <div class="author-info">
              <div class="author-username">{{ message.author.username }}</div>
              <div class="author-school">{{ message.author.school }}</div>
            </div>
            <div class="message-time">{{ message.time }}</div>
          </div>
          <div class="message-content">
            <p>{{ message.content }}</p>
          </div>
          <div class="message-footer">
            <div class="message-stat">
              <span class="stat-icon">👍</span>
              <span class="stat-count">{{ message.likes }}</span>
            </div>
            <div class="message-stat">
              <span class="stat-icon">💬</span>
              <span class="stat-count">{{ message.comments }}</span>
            </div>
            <div class="message-stat">
              <span class="stat-icon">↗️</span>
              <span class="stat-count">{{ message.shares }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 右侧导航栏 -->
    <div class="navigation-section pixel-card">
      <h3 class="nav-title">校园墙</h3>
      <ul class="nav-list">
        <li
          class="nav-item"
          v-for="item in navItems"
          :key="item.id"
          :class="{ active: item.active }"
          @click="selectNavItem(item)"
        >
          <span class="nav-icon">{{ item.icon }}</span>
          <span class="nav-text">{{ item.text }}</span>
        </li>
      </ul>
      <div class="trending-topics">
        <h4 class="trending-title">热门话题</h4>
        <div class="topic-item" v-for="topic in trendingTopics" :key="topic.id">
          <span class="topic-tag">#{{ topic.tag }}</span>
          <span class="topic-count">{{ topic.count }}人参与</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { getUserInfoService } from '@/service/user'
import { defineComponent } from 'vue'
import type { AxiosResponse } from 'axios'
import type { ApiResponse } from '@/utils/request.ts'
import router from '@/router'

export default defineComponent({
  name: 'SchoolForum',
  data() {
    return {
      userInfo: {
        id: '' as number | string,
        telephone: '',
        username: '',
        email: '',
        avatar: '',
        schoolName: '',
        gender: 0,
        birthday: '',
        introduction: '',
      } as UserInfoDetail,
      navItems: [
        { id: 1, icon: '📢', text: '学校论坛', active: true, url: '/forum' },
        { id: 2, icon: '🛒', text: '二手交易', active: false },
        { id: 3, icon: '🏫', text: '校园活动', active: false },
        { id: 4, icon: '🍽️', text: '美食推荐', active: false },
        { id: 5, icon: '📚', text: '学习资料', active: false },
        { id: 6, icon: '💼', text: '实习招聘', active: false },
        { id: 7, icon: '🏆', text: '竞赛信息', active: false },
      ],

      // 热门话题
      trendingTopics: [
        { id: 1, tag: '期末考试', count: 2453 },
        { id: 2, tag: '校园歌手大赛', count: 1872 },
        { id: 3, tag: '实习经验分享', count: 1654 },
        { id: 4, tag: '考研互助', count: 1432 },
        { id: 5, tag: '宿舍生活', count: 1298 },
      ],

      // 高热度消息
      hotMessages: [
        {
          id: 1,
          author: {
            avatar: 'https://i.pravatar.cc/150?img=1',
            username: '张三',
            school: '北京大学',
          },
          content:
            '今天在图书馆学习了一整天，感觉收获满满！推荐大家去新馆的三层自习室，环境特别好，学习氛围也很浓厚。',
          likes: 324,
          comments: 48,
          shares: 12,
          time: '2小时前',
        },
        {
          id: 2,
          author: {
            avatar: 'https://i.pravatar.cc/150?img=2',
            username: '李四',
            school: '清华大学',
          },
          content:
            '刚刚参加了学校的英语角活动，认识了很多有趣的同学。外教老师很幽默，我们聊了很多关于文化差异的话题。下次活动在下周三晚上七点，有兴趣的同学欢迎参加！',
          likes: 542,
          comments: 95,
          shares: 35,
          time: '3小时前',
        },
        {
          id: 3,
          author: {
            avatar: 'https://i.pravatar.cc/150?img=3',
            username: '王五',
            school: '复旦大学',
          },
          content:
            '我们学院的毕业设计作品展开幕了！欢迎大家来参观，时间是本周五到周日，地点在艺术楼一楼展厅。今年的作品特别精彩，有绘画、雕塑、装置艺术等等，保证让你大开眼界！',
          likes: 687,
          comments: 123,
          shares: 72,
          time: '5小时前',
        },
        {
          id: 4,
          author: {
            avatar: 'https://i.pravatar.cc/150?img=4',
            username: '赵六',
            school: '武汉大学',
          },
          content:
            '想请教一下大家，有没有推荐的实习机会？我是一名大三学生，专业是市场营销，希望能在暑假找到一份相关的实习工作，积累一些实践经验。有消息的同学可以联系我，谢谢！',
          likes: 215,
          comments: 89,
          shares: 11,
          time: '6小时前',
        },
        {
          id: 5,
          author: {
            avatar: 'https://i.pravatar.cc/150?img=5',
            username: '钱七',
            school: '浙江大学',
          },
          content:
            '实验室研究有了新进展！我们团队关于纳米材料的研究论文被国际顶级期刊收录了。感谢导师的悉心指导和同学们的帮助。接下来我们会继续深入研究，争取取得更大的突破。',
          likes: 926,
          comments: 132,
          shares: 88,
          time: '8小时前',
        },
      ],
    }
  },
  mounted() {
    this.loadUserInfo()
  },
  methods: {
    loadUserInfo() {
      getUserInfoService().then((response: AxiosResponse<ApiResponse<UserInfoDetail>>) => {
        const result = response.data
        this.userInfo = result.data as UserInfoDetail
        console.log(this.userInfo)
      })
    },
    // 选择导航项
    selectNavItem(item: any) {
      this.navItems.forEach((navItem) => {
        navItem.active = navItem.id === item.id
      })
      this.currentNavText = item.text
      this.handler(item.url)
    },
    handler(url: string) {
      router.push(url)
    },
  },
})
</script>

<style lang="scss" scoped>
.school-forum-container {
  display: grid;
  grid-template-columns: 250px 1fr 300px;
  gap: 20px;
  padding: 20px;
  font-family: 'Courier New', monospace;
  background-color: #f0f0f0;
  min-height: 100vh;

  // 面包屑导航样式
  .breadcrumb-navigation {
    grid-column: 1 / -1; // 跨越所有列
    background-color: #118ab2;
    color: white;
    padding: 10px 15px;
    margin-bottom: 20px;

    .breadcrumb-item {
      font-size: 14px;

      &.active {
        font-weight: bold;
        color: #ffd166;
      }
    }

    .breadcrumb-separator {
      margin: 0 10px;
      color: #ccc;
    }
  }

  // 像素风格通用样式
  .pixel-card {
    background-color: #fff;
    border: 4px solid #000;
    box-shadow: 4px 4px 0 #000;
    padding: 15px;
    transition: all 0.2s;

    &:hover {
      transform: translate(2px, 2px);
      box-shadow: 2px 2px 0 #000;
    }
  }

  .pixel-avatar {
    image-rendering: pixelated;
    border: 2px solid #000;
  }

  .pixel-button {
    background-color: #06d6a0;
    border: 2px solid #000;
    padding: 8px 15px;
    font-weight: bold;
    cursor: pointer;
    transition: all 0.2s;

    &:hover {
      background-color: #ffd166;
    }

    &:active {
      transform: translate(2px, 2px);
      box-shadow: none;
    }
  }

  .pixel-title {
    font-size: 24px;
    color: #ff6b6b;
    text-shadow: 2px 2px 0 #000;
    margin-bottom: 20px;
    text-align: center;
  }

  // 左侧个人信息区域
  .user-profile-section {
    background-color: #ffd166;
    height: fit-content;

    .profile-header {
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-bottom: 20px;

      .user-avatar {
        width: 100px;
        height: 100px;
        margin-bottom: 15px;
      }

      .user-info {
        text-align: center;

        .username {
          font-size: 18px;
          margin: 5px 0;
        }

        .school-info,
        .user-level {
          font-size: 14px;
          margin: 5px 0;
          color: #333;
        }
      }
    }

    .profile-stats {
      display: flex;
      justify-content: space-around;
      margin-bottom: 20px;

      .stat-item {
        display: flex;
        flex-direction: column;
        align-items: center;

        .stat-value {
          font-size: 18px;
          font-weight: bold;
        }

        .stat-label {
          font-size: 12px;
          color: #666;
        }
      }
    }

    .quick-actions {
      display: flex;
      flex-direction: column;
      gap: 10px;

      .action-btn {
        width: 100%;
      }
    }
  }

  // 中间高热度消息区域
  .hot-messages-section {
    .message-list {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .message-card {
      background-color: #fff;

      .message-header {
        display: flex;
        align-items: center;
        margin-bottom: 15px;

        .author-avatar {
          width: 40px;
          height: 40px;
          margin-right: 10px;
        }

        .author-info {
          flex: 1;

          .author-username {
            font-weight: bold;
            font-size: 16px;
          }

          .author-school {
            font-size: 14px;
            color: #666;
          }
        }

        .message-time {
          font-size: 12px;
          color: #999;
        }
      }

      .message-content {
        margin-bottom: 15px;
        font-size: 14px;
        line-height: 1.5;
      }

      .message-footer {
        display: flex;
        gap: 20px;

        .message-stat {
          display: flex;
          align-items: center;
          gap: 5px;

          .stat-icon {
            font-size: 16px;
          }

          .stat-count {
            font-size: 14px;
            color: #666;
          }
        }
      }
    }
  }

  // 右侧导航栏
  .navigation-section {
    background-color: #06d6a0;
    height: fit-content;

    .nav-title {
      font-size: 20px;
      text-align: center;
      margin-bottom: 15px;
      color: #000;
      text-shadow: 1px 1px 0 #fff;
    }

    .nav-list {
      list-style: none;
      padding: 0;
      margin: 0 0 20px 0;

      .nav-item {
        display: flex;
        align-items: center;
        padding: 10px;
        margin-bottom: 5px;
        cursor: pointer;
        border: 2px solid transparent;
        transition: all 0.2s;

        &:hover {
          background-color: rgba(255, 255, 255, 0.3);
        }

        &.active {
          background-color: #fff;
          border-color: #000;
        }

        .nav-icon {
          margin-right: 10px;
          font-size: 18px;
        }

        .nav-text {
          font-size: 16px;
        }
      }
    }

    .trending-topics {
      border-top: 2px dashed #000;
      padding-top: 15px;

      .trending-title {
        font-size: 16px;
        margin-bottom: 10px;
      }

      .topic-item {
        display: flex;
        justify-content: space-between;
        padding: 8px 0;
        border-bottom: 1px solid rgba(0, 0, 0, 0.1);

        .topic-tag {
          font-weight: bold;
        }

        .topic-count {
          font-size: 12px;
          color: #666;
        }
      }
    }
  }
}

// 响应式设计
@media (max-width: 1024px) {
  .school-forum-container {
    grid-template-columns: 200px 1fr 250px;
  }
}

@media (max-width: 768px) {
  .school-forum-container {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto auto;

    .user-profile-section {
      order: 1;
    }

    .hot-messages-section {
      order: 3;
    }

    .navigation-section {
      order: 2;
    }
  }
}
</style>

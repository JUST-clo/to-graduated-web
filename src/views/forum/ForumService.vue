<template>
  <view class="forum-service">
    <div class="forum-container">
      <div class="posts-container" :class="{ 'with-comments': showCommentSection }">
        <div
          class="post-card pixel-card"
          v-for="post in forumList"
          :key="post.id"
        >
          <!-- 帖子头部：作者信息 -->
          <div class="post-header">
            <img
              :src="post.author.avatar"
              :alt="post.author.username"
              class="author-avatar pixel-avatar"
            />
            <div class="author-info">
              <div class="author-username">{{ post.author.username }}</div>
              <div class="author-school">{{ post.author.school }}</div>
            </div>
          </div>

          <!-- 帖子内容 -->
          <div class="post-content">
            <p class="post-text">{{ truncatedContent(post.content) }}</p>
          </div>

          <!-- 帖子底部：互动数据 -->
          <div class="post-footer">
            <div class="post-stat">
              <span class="stat-icon">👍</span>
              <span class="stat-count">{{ post.likes }}</span>
            </div>
            <div class="post-stat" @click="showComments(post)">
              <span class="stat-icon">💬</span>
              <span class="stat-count">{{ post.comments }}</span>
            </div>
            <div class="post-stat">
              <span class="stat-icon">↗️</span>
              <span class="stat-count">{{ post.shares }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 评论区 -->
      <div
        v-if="showCommentSection"
        class="comments-sidebar"
        :class="{ 'open': showCommentSection }"
      >
        <div class="comments-header">
          <h3>评论区</h3>
          <button class="close-btn pixel-button" @click="closeComments">✕</button>
        </div>

        <div class="comments-list">
          <div
            class="comment-item pixel-card"
            v-for="comment in currentPostComments"
            :key="comment.id"
          >
            <div class="comment-header">
              <img
                :src="comment.author.avatar"
                :alt="comment.author.username"
                class="comment-avatar pixel-avatar"
              />
              <div class="comment-author-info">
                <div class="comment-author-name">{{ comment.author.username }}</div>
                <div class="comment-time">{{ comment.time }}</div>
              </div>
            </div>
            <div class="comment-content">
              {{ comment.content }}
            </div>
          </div>
        </div>

        <div class="comment-input-area">
          <textarea
            v-model="newComment"
            placeholder="添加你的评论..."
            class="comment-textarea pixel-textarea"
          ></textarea>
          <button class="submit-btn pixel-button" @click="addComment">发表</button>
        </div>
      </div>
    </div>
  </view>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { getForumListService } from '@/service/forum.ts'

export default defineComponent({
  name: 'ForumService',
  data() {
    return {
      forumList: [
        {
          id: 1,
          author: {
            avatar: 'https://i.pravatar.cc/150?img=1',
            username: '张三',
            school: '计算机学院'
          },
          content: '今天在图书馆学习了一整天，感觉收获满满！推荐大家去新馆的三层自习室，环境特别好，学习氛围也很浓厚。就是人有点多，需要早点去占位置。',
          likes: 24,
          comments: 8,
          shares: 2
        },
        {
          id: 2,
          author: {
            avatar: 'https://i.pravatar.cc/150?img=2',
            username: '李四',
            school: '外国语学院'
          },
          content: '刚刚参加了学校的英语角活动，认识了很多有趣的同学。外教老师很幽默，我们聊了很多关于文化差异的话题。下次活动在下周三晚上七点，有兴趣的同学欢迎参加！',
          likes: 42,
          comments: 15,
          shares: 5
        },
        {
          id: 3,
          author: {
            avatar: 'https://i.pravatar.cc/150?img=3',
            username: '王五',
            school: '艺术学院'
          },
          content: '我们学院的毕业设计作品展开幕了！欢迎大家来参观，时间是本周五到周日，地点在艺术楼一楼展厅。今年的作品特别精彩，有绘画、雕塑、装置艺术等等，保证让你大开眼界！',
          likes: 87,
          comments: 23,
          shares: 12
        },
        {
          id: 4,
          author: {
            avatar: 'https://i.pravatar.cc/150?img=4',
            username: '赵六',
            school: '经济管理学院'
          },
          content: '想请教一下大家，有没有推荐的实习机会？我是一名大三学生，专业是市场营销，希望能在暑假找到一份相关的实习工作，积累一些实践经验。有消息的同学可以联系我，谢谢！',
          likes: 15,
          comments: 9,
          shares: 1
        },
        {
          id: 5,
          author: {
            avatar: 'https://i.pravatar.cc/150?img=5',
            username: '钱七',
            school: '理学院'
          },
          content: '实验室研究有了新进展！我们团队关于纳米材料的研究论文被国际顶级期刊收录了。感谢导师的悉心指导和同学们的帮助。接下来我们会继续深入研究，争取取得更大的突破。',
          likes: 126,
          comments: 32,
          shares: 28
        },
        {
          id: 6,
          author: {
            avatar: 'https://i.pravatar.cc/150?img=6',
            username: '孙八',
            school: '体育学院'
          },
          content: '校运会报名开始了！今年的比赛项目很丰富，有田径、球类、游泳等多个项目。欢迎大家踊跃报名参加，为学院争光！报名截止日期是下周五，有兴趣的同学抓紧时间哦！',
          likes: 53,
          comments: 17,
          shares: 9
        }
      ],
      showCommentSection: false,
      currentPost: null as any,
      currentPostComments: [
        {
          id: 1,
          author: {
            avatar: 'https://i.pravatar.cc/150?img=7',
            username: '用户A'
          },
          content: '感谢分享，很有用的信息！',
          time: '2小时前'
        },
        {
          id: 2,
          author: {
            avatar: 'https://i.pravatar.cc/150?img=8',
            username: '用户B'
          },
          content: '我也去过那个自习室，确实不错，就是空调有点冷。今天在图书馆学习了一整天，感觉收获满满！推荐大家去新馆的三层自习室，环境特别好，学习氛围也很浓厚。就是人有点多，需要早点去占位置。今天在图书馆学习了一整天，感觉收获满满！推荐大家去新馆的三层自习室，环境特别好，学习氛围也很浓厚。就是人有点多，需要早点去占位置。',
          time: '1小时前'
        },
        {
          id: 3,
          author: {
            avatar: 'https://i.pravatar.cc/150?img=9',
            username: '用户C'
          },
          content: '图书馆确实是个好地方，不过我更喜欢在咖啡厅学习，氛围轻松一些。你们觉得哪里更适合学习呢？',
          time: '45分钟前'
        },
        {
          id: 4,
          author: {
            avatar: 'https://i.pravatar.cc/150?img=10',
            username: '用户D'
          },
          content: '我一般在宿舍学习，虽然容易分心，但是方便。有时候去图书馆反而觉得浪费路上的时间。',
          time: '30分钟前'
        },
        {
          id: 5,
          author: {
            avatar: 'https://i.pravatar.cc/150?img=11',
            username: '用户E'
          },
          content: '我觉得学习环境很重要，不同的人适合不同的环境。关键是找到适合自己的地方，并且能够坚持学习。',
          time: '15分钟前'
        },
        {
          id: 6,
          author: {
            avatar: 'https://i.pravatar.cc/150?img=12',
            username: '用户F'
          },
          content: '说的有道理，我最近也在寻找适合自己的学习环境。你们有什么推荐的地方吗？',
          time: '10分钟前'
        },
        {
          id: 7,
          author: {
            avatar: 'https://i.pravatar.cc/150?img=13',
            username: '用户G'
          },
          content: '我觉得学习效率主要看个人的自制力，环境只是辅助因素。不过一个好的环境确实能提升学习体验。',
          time: '5分钟前'
        }
      ] as any[],
      newComment: ''
    }
  },
  mounted() {
    this.loadForumList()
  },
  methods: {
    loadForumList() {
      // 实际项目中会调用接口获取数据
      // getForumListService().then(res => {
      //   this.forumList = res.data
      // })
    },
    truncatedContent(content: string) {
      if (content.length > 100) {
        return content.substring(0, 100) + '...'
      }
      return content
    },
    showComments(post: any) {
      this.currentPost = post
      this.showCommentSection = true
    },
    closeComments() {
      this.showCommentSection = false
      this.currentPost = null
      this.newComment = ''
    },
    addComment() {
      if (this.newComment.trim() === '') return

      const comment = {
        id: this.currentPostComments.length + 1,
        author: {
          avatar: 'https://i.pravatar.cc/150?img=9',
          username: '我'
        },
        content: this.newComment,
        time: '刚刚'
      }

      this.currentPostComments.push(comment)
      this.newComment = ''

      // 更新评论数
      if (this.currentPost) {
        this.currentPost.comments += 1
        // 同时更新forumList中的对应帖子
        const postIndex = this.forumList.findIndex(post => post.id === this.currentPost.id)
        if (postIndex !== -1) {
          this.forumList[postIndex].comments = this.currentPost.comments
        }
      }
    }
  }
})
</script>

<style lang="scss" scoped>
.forum-service {
  padding: 20px;
  font-family: 'Courier New', monospace;
  position: relative;

  .page-title {
    text-align: center;
    font-size: 28px;
    margin-bottom: 20px;
    color: #ff6b6b;
    text-shadow: 2px 2px 0 #000;
  }

  .forum-container {
    display: flex;
    position: relative;
  }

  .posts-container {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 20px;
    flex: 1;
    transition: all 0.3s ease;

    &.with-comments {
      margin-right: 390px; /* 350px宽度 + 20px右边距 + 20px左边距 */
    }
  }

  .post-card {
    background-color: #fff;
    border: 4px solid #000;
    box-shadow: 4px 4px 0 #000;
    transition: all 0.2s;
    position: relative;
    padding: 15px 15px 50px;

    &:hover {
      transform: translate(2px, 2px);
      box-shadow: 2px 2px 0 #000;
    }
  }

  .post-header {
    display: flex;
    align-items: center;
    margin-bottom: 15px;

    .author-avatar {
      width: 50px;
      height: 50px;
      border: 2px solid #000;
      margin-right: 10px;
    }

    .author-info {
      .author-username {
        font-weight: bold;
        font-size: 16px;
        margin-bottom: 4px;
      }

      .author-school {
        font-size: 14px;
        color: #666;
      }
    }
  }

  .post-content {
    margin-bottom: 15px;

    .post-text {
      font-size: 14px;
      line-height: 1.5;
      margin: 0;
    }
  }

  .post-footer {
    display: flex;
    justify-content: space-around;
    border-top: 2px dashed #000;
    position: absolute; /* 绝对定位 */
    bottom: 5px; /* 固定在距离底部15px的位置 */
    left: 15px;
    right: 15px;
    background-color: #ffd166; /* 保持与卡片一致的背景色 */
    padding: 10px 0; /* 调整内边距 */
    margin: 0; /* 重置外边距 */

    .post-stat {
      display: flex;
      align-items: center;
      cursor: pointer;

      &:hover {
        color: #ff6b6b;
      }

      .stat-icon {
        margin-right: 5px;
        font-size: 16px;
      }

      .stat-count {
        font-weight: bold;
      }
    }
  }

  // 评论区样式
  .comments-sidebar {
    width: 350px;
    background-color: #fff;
    border: 4px solid #000;
    box-shadow: -4px 4px 0 #000;
    padding: 15px;
    min-width: 350px;
    transition: all 0.3s ease;
    z-index: 100;
    display: flex;
    flex-direction: column;
    position: fixed;
    right: 20px;
    top: 90px;
    height: calc(100vh - 140px);

    &.open {
      // 不再使用fixed定位，而是作为flex容器的一部分
    }

    .comments-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 15px;
      padding-bottom: 10px;
      border-bottom: 2px solid #000;

      h3 {
        margin: 0;
        color: #ff6b6b;
      }

      .close-btn {
        background-color: #ef476f;
        border: 2px solid #000;
        color: white;
        width: 30px;
        height: 30px;
        cursor: pointer;

        &:hover {
          background-color: #ffd166;
          color: #000;
        }
      }
    }

    .comments-list {
      flex: 1;
      overflow-y: auto; // 超出部分滚动
      margin-bottom: 15px;

      .comment-item {
        margin-bottom: 15px;
        padding: 10px;

        .comment-header {
          display: flex;
          align-items: center;
          margin-bottom: 8px;

          .comment-avatar {
            width: 30px;
            height: 30px;
            border: 2px solid #000;
            margin-right: 8px;
          }

          .comment-author-info {
            .comment-author-name {
              font-weight: bold;
              font-size: 14px;
            }

            .comment-time {
              font-size: 12px;
              color: #666;
            }
          }
        }

        .comment-content {
          font-size: 13px;
          line-height: 1.4;
        }
      }
    }

    .comment-input-area {
      border-top: 2px dashed #000;
      padding-top: 10px;

      .comment-textarea {
        width: 100%;
        height: 80px;
        margin-bottom: 10px;
        border: 2px solid #000;
        font-family: 'Courier New', monospace;
        resize: none;
        padding: 5px;
      }

      .submit-btn {
        background-color: #06d6a0;
        border: 2px solid #000;
        padding: 8px 15px;
        font-weight: bold;
        cursor: pointer;

        &:hover {
          background-color: #ffd166;
        }
      }
    }
  }

  // 像素风格通用类
  .pixel-card {
    background-color: #ffd166;
  }

  .pixel-avatar {
    image-rendering: pixelated;
  }

  .pixel-button {
    &:active {
      transform: translate(2px, 2px);
      box-shadow: none;
    }
  }

  .pixel-textarea {
    &:focus {
      outline: 2px solid #06d6a0;
    }
  }
}

// 响应式设计
@media (max-width: 768px) {
  .forum-service {
    padding: 10px;

    .posts-container {
      grid-template-columns: 1fr;

      &.with-comments {
        max-width: 100%;
        margin-right: 0;
      }
    }

    .comments-sidebar {
      width: 100%;
      min-width: auto;
      margin-top: 20px;
      order: 2;
      height: 400px;
      position: relative;
      right: auto;
      top: auto;
      margin-right: 0;
    }

    .forum-container {
      flex-direction: column;
    }
  }
}
</style>

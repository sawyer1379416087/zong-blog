---
layout: home

hero:
  name: "粽的技术博客"
  text: "代码之外，亦有生活"
  tagline: 后端 · AI · 建站 · 持续学习中
  actions:
    - theme: brand
      text: 按标签浏览
      link: /tags
    - theme: alt
      text: GitHub
      link: https://github.com/sawyer1379416087
---

<section class="home-latest">
  <h2 class="home-latest-title">最新文章</h2>
  <PostList :limit="10" />
</section>

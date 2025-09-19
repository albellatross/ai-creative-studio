# 🐶 小狗UI/UX设计系统 - 完整规范

## 📐 设计基础架构

### 🎨 核心配色方案
```css
/* 小狗色系 - 完整调色板 */
--primary-bg: #FFFBF8;        /* 小狗毛发般的奶白色背景 */
--main-color: #AF6714;        /* 主色调 - 小狗毛色 */
--hover-orange: #F96C00;      /* 橙色悬停 - 兴奋状态 */
--hover-blue: #67ABF1;        /* 蓝色悬停 - 平静状态 */
--hover-green: #00B360;       /* 绿色悬停 - 开心状态 */
--background-warm: #ECD1BA;   /* 温暖背景色 */
--text-primary: #8A4B01;      /* 深色标题文字 */
--text-secondary: #7F4400;    /* 次级文字颜色 */
```

### 🏗️ 布局结构
```tsx
// 三卡片核心布局 - "小狗的三个玩具"
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-5xl mx-auto items-stretch mb-8">
  {/* 卡片1: Reference Images */}
  {/* 卡片2: Prompt Generation */} 
  {/* 卡片3: Prompt Optimization */}
</div>
```

## 🎭 交互动画系统

### 🐕 "小狗行为"动效
```css
/* 摇尾巴效果 - 卡片悬停缩放 */
.card-hover {
  transform: scale(1.02);
  transition: all 0.3s ease;
}

/* 眼神发光 - 图标颜色变化 */
.icon-glow {
  transition: color 0.3s ease, background-color 0.3s ease;
}

/* 撒娇动作 - 按钮微动画 */
.button-charm {
  transform: scale(1.05);
  transition: transform 0.3s ease;
}
```

### 📱 响应式交互设计
```tsx
// 悬停状态管理
onMouseEnter={(e) => {
  e.currentTarget.style.borderColor = '#F96C00';
  const iconBg = e.currentTarget.querySelector('.icon-bg');
  const iconSvg = e.currentTarget.querySelector('.icon-svg');
  if (iconBg) iconBg.style.backgroundColor = '#FEE6D3';
  if (iconSvg) iconSvg.style.color = '#F96C00';
}}
```

## 🧩 核心组件设计

### 🔝 导航栏组件
```tsx
// 小狗导航 - 简约黑色AI图标设计
<nav className="container mx-auto px-6 py-6">
  <div className="flex justify-between items-center">
    <div className="flex items-center space-x-3">
      {/* 黑色背景AI图标 */}
      <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
        <span className="text-white font-bold text-sm">AI</span>
      </div>
      <span className="text-xl font-semibold text-gray-800">Creative Studio</span>
    </div>
    <div className="hidden md:flex items-center space-x-8">
      {/* 三色悬停按钮系统 */}
      <button className="text-gray-600 hover:font-bold hover:text-[#F96C00] transition-all duration-300">
        Reference Images
      </button>
      <button className="text-gray-600 hover:font-bold hover:text-[#67ABF1] transition-all duration-300">
        Prompt
      </button>
      <button className="text-gray-600 hover:font-bold hover:text-[#00B360] transition-all duration-300">
        Optimization
      </button>
    </div>
  </div>
</nav>
```

### 🎯 标题区域设计
```tsx
// 小狗式标题 - 错位布局设计
<div className="text-center mb-8 animate-fade-in">
  <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight leading-tight">
    <div className="flex flex-col space-y-2 md:space-y-4 items-center justify-center">
      <div className="relative" style={{transform: 'translateX(-100px)'}}>
        <span style={{color: '#8A4B01'}}>Intelligent Creative</span>
      </div>
      <div className="relative" style={{transform: 'translateX(-100px)'}}>
        <span className="text-gray-800" style={{display: 'inline-block', marginLeft: '500px'}}>
          Generation Studio
        </span>
      </div>
    </div>
  </h1>
</div>
```

### 🃏 功能卡片设计
```tsx
// 小狗卡片 - 完整交互设计
<div
  className="bg-white hover:bg-[#FFFBF8] px-10 py-14 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 cursor-pointer border border-gray-100 group relative flex flex-col h-full"
  onMouseEnter={(e) => {
    e.currentTarget.style.borderColor = '#F96C00';
    // 图标变色逻辑
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.borderColor = '';
    // 恢复默认状态
  }}
>
  <div 
    className="icon-bg w-12 h-12 rounded-xl flex items-center justify-center mb-5"
    style={{backgroundColor: '#ECD1BA'}}
  >
    <svg className="icon-svg w-7 h-7" style={{color: '#AF6714'}}>
      {/* 图标内容 */}
    </svg>
  </div>
  
  <h3 className="text-xl font-bold text-gray-800 mb-4">功能标题</h3>
  <p className="text-gray-600 leading-relaxed flex-grow mb-6">功能描述</p>
  
  <div className="flex items-center justify-between mt-auto">
    <span className="get-started font-medium transition-colors duration-300" style={{color: '#7F4400'}}>
      Get Started
    </span>
    <svg className="w-5 h-5 text-gray-400 group-hover:text-gray-600">
      {/* 箭头图标 */}
    </svg>
  </div>
</div>
```

## 🎨 视觉层次系统

### 📝 文字排版
```css
/* 小狗文字系统 */
.title-primary {
  font-size: 3.5rem;
  font-weight: 700;
  color: #8A4B01;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.title-secondary {
  font-size: 1.25rem;
  font-weight: 700;
  color: #374151;
  margin-bottom: 1rem;
}

.text-body {
  font-size: 1.05rem;
  font-weight: 300;
  color: #6B7280;
  line-height: 1.6;
}
```

### 🌈 阴影和边框
```css
/* 小狗阴影系统 */
.shadow-warm {
  box-shadow: 0 4px 6px -1px rgba(175, 103, 20, 0.1);
}

.shadow-warm-lg {
  box-shadow: 0 10px 15px -3px rgba(175, 103, 20, 0.1), 0 4px 6px -2px rgba(175, 103, 20, 0.05);
}

.border-warm {
  border: 1px solid rgba(175, 103, 20, 0.2);
}
```

## 📱 响应式设计规范

### 💻 断点系统
```css
/* 小狗响应式断点 */
.responsive-grid {
  /* 手机: 单列 */
  grid-template-columns: 1fr;
  
  /* 平板: 双列 */
  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  /* 桌面: 三列 */
  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

## 🔧 使用指南

### 🚀 快速应用小狗设计
```bash
# 1. 应用小狗配色
npm run apply-dog-colors

# 2. 应用小狗布局
npm run apply-dog-layout

# 3. 应用小狗交互
npm run apply-dog-interactions
```

### 🎯 设计原则
1. **温暖亲切**: 如小狗般温暖的视觉感受
2. **简约实用**: 三卡片布局，简洁明了
3. **交互有趣**: 微妙的悬停效果，增加趣味性
4. **品牌一致**: 统一的配色和字体系统

---

*🐶 这套设计系统体现了小狗的特质：温暖、忠诚、活泼、可爱*

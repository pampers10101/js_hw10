class News {
  constructor(title, text, tags, publishDate) {
    this.title = title;
    this.text = text;
    this.tags = tags;
    this.publishDate = new Date(publishDate);
  }

  formatDate() {
    const now = new Date();
    const diff = now - this.publishDate;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days < 1) {
      return 'сегодня';
    } else if (days < 7) {
      return `${days} дней назад`;
    } else {
      const d = this.publishDate;
      const day = String(d.getDate()).padStart(2, '0');
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const year = d.getFullYear();
      return `${day}.${month}.${year}`;
    }
  }
}

class NewsFeed {
  constructor() {
    this.news = [];
  }

  get count() {
    return this.news.length;
  }

  addNews(title, text, tags, publishDate) {
    const newItem = new News(title, text, tags, publishDate);
    this.news.push(newItem);
  }

  removeNews(index) {
    if (index >= 0 && index < this.news.length) {
      this.news.splice(index, 1);
    }
  }

  sortByDate() {
    this.news.sort((a, b) => b.publishDate - a.publishDate);
  }

  searchByTag(tag) {
    return this.news.filter(item => item.tags.includes(tag));
  }

  printAll() {
    const container = document.getElementById('news-feed');
    container.innerHTML = this.news.map(item => `
      <div class="news-item">
        <h2>${item.title}</h2>
        <div class="tags">${item.tags.map(tag => `<span class="tag">${tag}</span>`).join(' ')}</div>
        <p>${item.text}</p>
        <span class="date">${item.formatDate()}</span>
      </div>
    `).join('');
  }
}

//пример, вроде все ок
const feed = new NewsFeed();
feed.addNews('Первая новость', 'Текст первой новости', ['спорт', 'здоровье'], new Date(Date.now() - 3 * 24 * 60 * 60 * 1000));
feed.addNews('Вторая новость', 'Текст второй новости', ['политика'], new Date(Date.now() - 1 * 24 * 60 * 60 * 1000));
feed.addNews('Сегодняшняя новость', 'Текст сегодняшней новости', ['спорт'], new Date());
feed.sortByDate();
feed.printAll();
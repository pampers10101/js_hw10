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

  print() {
    const container = document.getElementById('news');
    container.innerHTML = `
      <div class="news-item">
        <h2>${this.title}</h2>
        <div class="tags">${this.tags.map(tag => `<span class="tag">${tag}</span>`).join(' ')}</div>
        <p>${this.text}</p>
        <span class="date">${this.formatDate()}</span>
      </div>
    `;
  }
}

//пример, вроде все ок
const news = new News(
  'Важная информация!',
  'Это задание номер 1 ',
  ['политика', 'экономика', 'бизнес'],
  new Date(Date.now() - 10 * 24 * 60 * 60 * 1000)
);
news.print();
import React, { Component } from "react";

class Content extends Component {
  render() {
    return (
      <div className="content">
        <div className="hobby">
          <h2>Мої хобі</h2>
          <ul>
            <li>UI/UX Design</li>
            <li>Малювання</li>
            <li>Відеоігри</li>
            <li>Плавання</li>
          </ul>
        </div>

        <div className="favs">
          <h2>Улюблені книги або фільми</h2>
          <ol>
            <li>Серія книг «Часодії»</li>
            <li>Фільм «Дім дивних дітей місс Сапсан»</li>
            <li>Книга «Виживуть п'ятеро»</li>
            <li>Серіал «Енн з двома Н»</li>
          </ol>
        </div>
      </div>
    );
  }
}

export default Content;

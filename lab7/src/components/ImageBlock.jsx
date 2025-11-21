import { useState, useRef } from "react";
import rabbitImg from "../images/rabbit.jpg";

function ImageBlock() {
  const [images, setImages] = useState([rabbitImg]);
  const fileInputRef = useRef();

  const addImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImages([...images, url]);
    }
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const resizeImage = (index, factor) => {
    const img = document.getElementById(`img-${index}`);
    const width = img.width * factor;
    img.style.width = `${width}px`;
  };

  return (
    <div className="pic">
      <h2>Моє улюблене місто</h2>
      <p>Лондон — місце, куди мене не відправили вчитись. London is the capital of Great Britain.</p>

      <div className="image-container">
        {images.map((src, idx) => (
          <img
            key={idx}
            id={`img-${idx}`}
            src={src}
            alt="London"
            className="selectable"
          />
        ))}
      </div>

      <div className="buttons">
        <button onClick={() => fileInputRef.current.click()}>Додати</button>
        <button onClick={() => resizeImage(images.length - 1, 1.2)}>Збільшити</button>
        <button onClick={() => resizeImage(images.length - 1, 0.8)}>Зменшити</button>
        <button onClick={() => removeImage(images.length - 1)}>Видалити</button>
        <input
          type="file"
          ref={fileInputRef}
          accept="image/*"
          style={{ display: "none" }}
          onChange={addImage}
        />
      </div>
    </div>
  );
}

export default ImageBlock;

import GoodsCard from "./GoodsCard";
import labubuIMG from "../images/labubu.png";
import legoIMG from "../images/lego.png";
import cakeIMG from "../images/cake.png";
import arcanaIMG from "../images/arcana.png";
import nailsIMG from "../images/nails.png";
import menIMG from "../images/men.png";

const goods = [
  { name: "Лабуба", price: 2, img: labubuIMG },
  { name: "Лего бейбік", price: 150, img: legoIMG },
  { name: "Майнкруфт торт", price: 200, img: cakeIMG },
  { name: "Аркана на дровку", price: 1000, img: arcanaIMG },
  { name: "Стільна модна ногті", price: 10, img: nailsIMG },
  { name: "Смішний чоловік з ванною у подарунок", price: 2000, img: menIMG }
];

function GoodsGallery() {
  return (
    <div
      className="goods-gallery"
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "15px",
        justifyContent: "center",
        borderRadius: "12px",
        padding: "15px",
        background: "#fff",
        boxShadow: "0 2px 10px rgba(109, 40, 217, 0.15)"
      }}
    >
      {goods.map((item, idx) => (
        <GoodsCard key={idx} item={item} />
      ))}
    </div>
  );
}

export default GoodsGallery;

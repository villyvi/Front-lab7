function GoodsCard({ item }) {
  return (
    <div
      className="goods-card"
      style={{
        textAlign: "center",
        width: "150px",
        padding: "10px",
        borderRadius: "12px",
        boxShadow: "0 2px 10px rgba(109, 40, 217, 0.1)",
        background: "#faf5ff",
        border: "2px solid #e9d6fcff", 
      }}
    >
      <img
        src={item.img}
        alt={item.name}
        style={{
          width: "150px",
          height: "150px",
          objectFit: "cover",
          borderRadius: "12px",
        }}
      />
      <h3>{item.name}</h3>
      <p>{item.price} грн</p>
    </div>
  );
}

export default GoodsCard;

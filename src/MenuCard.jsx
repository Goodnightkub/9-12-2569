import { useState } from "react";

// การ์ดเมนู 1 ใบ รับข้อมูลผ่าน props แล้วจำยอดหัวใจของตัวเองด้วย state
function MenuCard({ name, price, img, onAddToCart }) {
  const [likes, setLikes] = useState(0);

  return (
    <article className="bg-white border border-brand-200 rounded-2xl shadow-sm p-3 text-center">
      {img ? (
        <img src={`/images/${img}`} alt={name} className="w-full aspect-square object-cover rounded-xl" />
      ) : (
        <div
          aria-hidden="true"
          className="w-full aspect-square rounded-xl bg-brand-100 flex items-center justify-center text-6xl"
        >
          🥤
        </div>
      )}
      <h3 className="font-bold mt-2">{name}</h3>
      <p className="text-brand-700">{price} บาท</p>
      <button
        type="button"
        onClick={onAddToCart}
        className="mt-2 w-full bg-brand-600 hover:bg-brand-700 text-white px-3 py-1.5 rounded-full transition cursor-pointer"
      >
        🛒 ใส่ตะกร้า
      </button>
      <button
        type="button"
        onClick={() => setLikes(likes + 1)}
        className="mt-2 border border-brand-600 text-brand-700 px-3 py-1 rounded-full hover:bg-brand-50 cursor-pointer"
      >
        ❤️ {likes}
      </button>
    </article>
  );
}

export default MenuCard;

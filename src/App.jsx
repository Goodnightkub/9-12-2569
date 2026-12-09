import { useState } from "react";
import MenuCard from "./MenuCard.jsx";
import { menu } from "./menu.js";

function App() {
  const [randomDish, setRandomDish] = useState(null);
  const [cart, setCart] = useState([]);

  const handleRandomMenu = () => {
    if (!menu || menu.length === 0) return;
    const randomIndex = Math.floor(Math.random() * menu.length);
    setRandomDish(menu[randomIndex]);
  };

  const handleAddToCart = (item) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find((cartItem) => cartItem.name === item.name);

      if (existingItem) {
        return currentCart.map((cartItem) =>
          cartItem.name === item.name
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem,
        );
      }

      return [...currentCart, { ...item, quantity: 1 }];
    });
  };

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div className="font-sarabun bg-brand-50 text-slate-800 leading-relaxed min-h-screen">
      <header className="bg-brand-700 text-white text-center px-4 py-10">
        <img
          src="/images/logo.png"
          alt="โลโก้ร้าน Hungry Bowl"
          className="w-30 h-30 mx-auto object-cover rounded-full border-4 border-white"
        />
        <h1 className="text-3xl font-bold mt-4">Hungry Bowl</h1>
        <p className="text-brand-100">อาหารตามสั่งรสมือแม่ หน้าโรงเรียน</p>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6 space-y-4">
        <section className="bg-white border border-brand-200 rounded-2xl shadow-sm px-6 py-4 text-center">
          <h2 className="text-xl font-bold text-brand-700 mb-4">วันนี้กินอะไรดี</h2>
          <button
            type="button"
            onClick={handleRandomMenu}
            className="bg-brand-600 hover:bg-brand-700 text-white font-semibold px-5 py-2.5 rounded-full transition cursor-pointer"
          >
            🎲 สุ่มเมนูให้หน่อย
          </button>

          {randomDish && (
            <div className="mt-4 pt-4 border-t border-brand-200">
              <p className="text-lg font-bold text-brand-700">{randomDish.name}</p>
              <p className="text-slate-600">{randomDish.price} บาท</p>
            </div>
          )}
        </section>

        <section className="bg-white border border-brand-200 rounded-2xl shadow-sm px-6 py-4">
          <h2 className="text-xl font-bold text-brand-700 mb-4">เมนูทั้งหมด</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {menu.map((item) => (
              <MenuCard
                key={item.name}
                name={item.name}
                price={item.price}
                img={item.img}
                onAddToCart={() => handleAddToCart(item)}
              />
            ))}
          </div>
        </section>

        <section
          aria-live="polite"
          className="bg-white border border-brand-200 rounded-2xl shadow-sm px-6 py-4"
        >
          <h2 className="text-xl font-bold text-brand-700 mb-4">🛒 ตะกร้าของฉัน</h2>
          {cart.length === 0 ? (
            <p className="text-slate-600">ยังไม่มีเมนูในตะกร้า</p>
          ) : (
            <>
              <ul className="space-y-2">
                {cart.map((item) => (
                  <li key={item.name} className="flex justify-between gap-4">
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span>{item.price * item.quantity} บาท</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 border-t border-brand-200 pt-3 flex justify-between font-bold">
                <span>รวม {totalItems} รายการ</span>
                <span className="text-brand-700">ยอดรวม {totalPrice} บาท</span>
              </div>
            </>
          )}
        </section>
      </main>

      <footer className="text-center text-slate-500 p-4">
        <p>ร้านสมมติ สร้างด้วย React และ Tailwind CSS ในวิชา ว30259 ภาพอาหารเป็นภาพการ์ตูน</p>
      </footer>
    </div>
  );
}

export default App;
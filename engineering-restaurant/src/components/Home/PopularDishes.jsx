import React from 'react';
import { useCart } from '../../context/CartContext';

const PopularDishes = () => {
  const { addToCart } = useCart();

  const categories = [
    { title: '🌱 Vegetarian', items: [], ids: ['paneer-butter-masala', 'palak-paneer', 'kadai-paneer', 'malai-kofta', 'dal-makhani', 'chana-masala'] },
    { title: '🍖 Non-Vegetarian', items: [], ids: ['butter-chicken', 'chicken-tikka-masala', 'mutton-rogan-josh', 'mutton-kosha', 'fish-curry-rohu', 'egg-curry'] },
  ];

  const featuredDishes = [
    { id: 'paneer-butter-masala', title: 'Paneer Butter Masala', price: 240, description: 'Creamy paneer in tomato gravy', category: 'veg', image: 'https://images.unsplash.com/photo-1631452180519-40d5bf9a0ff2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    { id: 'butter-chicken', title: 'Butter Chicken', price: 250, description: 'Chicken in tomato gravy with butter', category: 'non-veg', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    { id: 'kadai-paneer', title: 'Kadai Paneer', price: 220, description: 'Paneer in spicy tomato gravy', category: 'veg', image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    { id: 'mutton-rogan-josh', title: 'Mutton Rogan Josh', price: 300, description: 'Slow-cooked mutton with spices', category: 'non-veg', image: 'https://images.unsplash.com/photo-1543017267-04e8a87e0d68?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    { id: 'dal-makhani', title: 'Dal Makhani', price: 190, description: 'Black lentils in butter and cream', category: 'veg', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    { id: 'egg-curry', title: 'Egg Curry', price: 180, description: 'Hard-boiled eggs in spicy gravy', category: 'non-veg', image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  ];

  const fallbackImage = 'https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80';

  return (
    <section className="py-24">
      <div className="section-padding">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-charcoal text-center mb-8 animate-fade-in-up">Popular Dishes</h2>
          <p className="text-lg text-center text-charcoal/70 mb-12 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Experience our signature dishes crafted with traditional recipes and finest ingredients.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredDishes.map((dish) => {
              const category = categories.find(c => c.ids.includes(dish.id));
              return (
                <div
                  key={dish.id}
                  className="rounded-3xl overflow-hidden border border-charcoal-100 hover:shadow-2xl hover:shadow-burgundy-800/20 transition-all duration-500"
                >
                  <img
                    src={dish.image}
                    alt={dish.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = fallbackImage;
                    }}
                  />
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      {dish.category === 'veg' && (
                        <span className="w-3 h-3 rounded-full bg-green-500 opacity-90">
                          <span className="sr-only">Vegetarian</span>
                        </span>
                      )}
                      {dish.category === 'non-veg' && (
                        <span className="w-3 h-3 rounded-full bg-red-500 opacity-90">
                          <span className="sr-only">Non-Vegetarian</span>
                        </span>
                      )}
                      <span className="text-xs font-medium text-charcoal/60">{category ? category.title : ''}</span>
                    </div>

                    <h3 className="text-xl font-bold text-charcoal line-clamp-1 mb-3">
                      {dish.title}
                    </h3>

                    <p className="text-charcoal/70 text-sm line-clamp-1 mb-4">
                      {dish.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="font-bold text-2xl text-burgundy-800">₹{dish.price}</span>
                      <button
                        onClick={() => addToCart({
                          id: dish.id,
                          name: dish.title,
                          price: dish.price,
                          image: dish.image,
                          veg: dish.category === 'veg',
                          quantity: 1,
                        })}
                        className="btn-outline px-5 py-2.5"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PopularDishes;
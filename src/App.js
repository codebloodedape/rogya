import React, { useState } from 'react';
import { Plus, Trash2, Search, TrendingDown } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

export default function CalorieTracker() {
  const [meals, setMeals] = useState([]);
  const [goal, setGoal] = useState(2000);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFood, setSelectedFood] = useState(null);
  const [serving, setServing] = useState('1');
  const [view, setView] = useState('today');
  const [favorites, setFavorites] = useState([]);
  const [mealCategory, setMealCategory] = useState('lunch');
  const [weights, setWeights] = useState([]);
  const [newWeight, setNewWeight] = useState('');

  const foodDatabase = [
    { id: 1, name: 'Chicken Breast', calories: 165, protein: 31, carbs: 0, fat: 3.6, serving: '100g', category: 'protein' },
    { id: 2, name: 'Brown Rice', calories: 111, protein: 2.6, carbs: 23, fat: 0.9, serving: '100g', category: 'carbs' },
    { id: 3, name: 'Broccoli', calories: 34, protein: 2.8, carbs: 7, fat: 0.4, serving: '100g', category: 'veggie' },
    { id: 4, name: 'Salmon', calories: 208, protein: 20, carbs: 0, fat: 13, serving: '100g', category: 'protein' },
    { id: 5, name: 'Banana', calories: 89, protein: 1.1, carbs: 23, fat: 0.3, serving: '1 medium', category: 'fruit' },
    { id: 6, name: 'Eggs', calories: 78, protein: 6.3, carbs: 0.6, fat: 5.3, serving: '1 large', category: 'protein' },
    { id: 7, name: 'Olive Oil', calories: 120, protein: 0, carbs: 0, fat: 14, serving: '1 tbsp', category: 'fat' },
    { id: 8, name: 'Greek Yogurt', calories: 59, protein: 10, carbs: 3.3, fat: 0.4, serving: '100g', category: 'protein' },
    { id: 9, name: 'Almonds', calories: 164, protein: 6, carbs: 6, fat: 14, serving: '23 almonds', category: 'fat' },
    { id: 10, name: 'Sweet Potato', calories: 86, protein: 1.6, carbs: 20, fat: 0.1, serving: '100g', category: 'carbs' },
    { id: 11, name: 'Spinach', calories: 23, protein: 2.9, carbs: 3.6, fat: 0.4, serving: '100g', category: 'veggie' },
    { id: 12, name: 'Tuna', calories: 132, protein: 29, carbs: 0, fat: 1.3, serving: '100g', category: 'protein' },
  ];

  const filteredFoods = foodDatabase.filter(f =>
    f.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const todaysMeals = meals.filter(m => m.date === new Date().toDateString());
  const totalCalories = todaysMeals.reduce((sum, m) => sum + m.calories, 0);
  const totalProtein = todaysMeals.reduce((sum, m) => sum + m.protein, 0);
  const totalCarbs = todaysMeals.reduce((sum, m) => sum + m.carbs, 0);
  const totalFat = todaysMeals.reduce((sum, m) => sum + m.fat, 0);
  const remaining = Math.max(0, goal - totalCalories);

  const addMeal = (food) => {
    const multiplier = parseInt(serving);
    const caloriesForServing = Math.round((food.calories / 100) * multiplier * 100) / 100;
    const proteinForServing = Math.round((food.protein / 100) * multiplier * 100) / 100;
    const carbsForServing = Math.round((food.carbs / 100) * multiplier * 100) / 100;
    const fatForServing = Math.round((food.fat / 100) * multiplier * 100) / 100;

    setMeals([...meals, {
      id: Date.now(),
      name: food.name,
      calories: caloriesForServing,
      protein: proteinForServing,
      carbs: carbsForServing,
      fat: fatForServing,
      serving: `${serving}x ${food.serving}`,
      category: mealCategory,
      date: new Date().toDateString(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }]);
    setSelectedFood(null);
    setServing('1');
    setSearchTerm('');
  };

  const removeMeal = (id) => {
    setMeals(meals.filter(m => m.id !== id));
  };

  const updateMealQuantity = (id, multiplier) => {
    setMeals(meals.map(m => {
      if (m.id === id) {
        const originalCalories = parseFloat(m.calories) / parseFloat(m.serving.split('x')[0]);
        const originalProtein = parseFloat(m.protein) / parseFloat(m.serving.split('x')[0]);
        const originalCarbs = parseFloat(m.carbs) / parseFloat(m.serving.split('x')[0]);
        const originalFat = parseFloat(m.fat) / parseFloat(m.serving.split('x')[0]);
        
        return {
          ...m,
          calories: Math.round(originalCalories * multiplier * 100) / 100,
          protein: Math.round(originalProtein * multiplier * 100) / 100,
          carbs: Math.round(originalCarbs * multiplier * 100) / 100,
          fat: Math.round(originalFat * multiplier * 100) / 100,
          serving: `${multiplier}x ${m.serving.split('x')[1]}`
        };
      }
      return m;
    }));
  };

  const editMeal = (mealId) => {
    const meal = meals.find(m => m.id === mealId);
    const food = foodDatabase.find(f => f.name === meal.name);
    setSelectedFood(food);
    setServing(meal.serving.split('x')[0]);
    setMeals(meals.filter(m => m.id !== mealId));
  };

  const toggleFavorite = (food) => {
    const isFav = favorites.some(f => f.id === food.id);
    if (isFav) {
      setFavorites(favorites.filter(f => f.id !== food.id));
    } else {
      setFavorites([...favorites, food]);
    }
  };

  const isFavorite = (foodId) => favorites.some(f => f.id === foodId);

  const getRecentFoods = () => {
    const recent = [];
    const seen = new Set();
    for (const meal of [...todaysMeals].reverse()) {
      if (!seen.has(meal.name)) {
        recent.push(meal);
        seen.add(meal.name);
        if (recent.length === 5) break;
      }
    }
    return recent;
  };

  const getMealsByCategory = () => {
    const categories = {};
    todaysMeals.forEach(meal => {
      if (!categories[meal.category]) {
        categories[meal.category] = [];
      }
      categories[meal.category].push(meal);
    });
    return categories;
  };

  const getWeekData = () => {
    const data = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toDateString();
      const dayCalories = meals
        .filter(m => m.date === dateStr)
        .reduce((sum, m) => sum + m.calories, 0);
      data.push({
        date: date.toLocaleDateString('en-US', { weekday: 'short' }),
        calories: dayCalories,
        goal: goal
      });
    }
    return data;
  };

  const getMacroData = () => {
    return [
      { name: 'Protein', value: Math.round(totalProtein * 4), color: '#EF4444' },
      { name: 'Carbs', value: Math.round(totalCarbs * 4), color: '#3B82F6' },
      { name: 'Fat', value: Math.round(totalFat * 9), color: '#F59E0B' }
    ];
  };

  const addWeight = () => {
    if (newWeight) {
      setWeights([...weights, {
        date: new Date().toDateString(),
        weight: parseFloat(newWeight)
      }]);
      setNewWeight('');
    }
  };

  const getWeightData = () => {
    return weights.slice(-7).map(w => ({
      date: new Date(w.date).toLocaleDateString('en-US', { weekday: 'short' }),
      weight: w.weight
    }));
  };

  const progressPercent = Math.min((totalCalories / goal) * 100, 100);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 pt-4">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">🌿 Rogya</h1>
          <p className="text-gray-600">Track nutrition, build health</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6 overflow-x-auto">
          {['today', 'macros', 'weekly', 'weight', 'settings'].map(tab => (
            <button
              key={tab}
              onClick={() => setView(tab)}
              className={`py-2 px-4 rounded-lg font-semibold transition whitespace-nowrap ${
                view === tab ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Today View */}
        {view === 'today' && (
          <>
            {/* Daily Summary */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              {/* Mobile View */}
              <div className="md:hidden text-center">
                <p className="text-gray-600 text-sm mb-2">Remaining Today</p>
                <div className="text-6xl font-bold text-green-600 mb-6">{Math.round(remaining)}</div>
                
                <div className="mb-6">
                  <p className="text-gray-600 text-xs mb-2">{Math.round(totalCalories)} / {goal} calories</p>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-indigo-500 to-indigo-600 h-full transition-all duration-300"
                      style={{ width: `${progressPercent}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Desktop View */}
              <div className="hidden md:block">
                <div className="text-center mb-4">
                  <div className="text-5xl font-bold text-indigo-600 mb-2">{Math.round(totalCalories)}</div>
                  <p className="text-gray-600">of {goal} calories</p>
                </div>

                <div className="w-full bg-gray-200 rounded-full h-4 mb-6 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-indigo-500 to-indigo-600 h-full transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  ></div>
                </div>

                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-gray-600 text-sm">Consumed</p>
                    <p className="text-xl font-bold text-indigo-600">{Math.round(totalCalories)}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Remaining</p>
                    <p className="text-xl font-bold text-green-600">{Math.round(remaining)}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Goal</p>
                    <p className="text-xl font-bold text-gray-700">{goal}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Favorites & Recent */}
            {favorites.length > 0 && (
              <div className="bg-indigo-50 rounded-lg shadow-lg p-6 mb-6 border border-indigo-200">
                <h2 className="text-lg font-bold text-gray-800 mb-4">⭐ Favorites</h2>
                <div className="space-y-2">
                  {favorites.map(food => (
                    <div key={food.id} className="flex justify-between items-center p-3 bg-white rounded-lg border border-indigo-300">
                      <div className="flex-1">
                        <p className="font-semibold text-gray-800 text-sm">{food.name}</p>
                        <p className="text-xs text-gray-600">{food.calories} cal</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="flex items-center gap-1 bg-indigo-100 border border-indigo-300 rounded-lg">
                          <button
                            onClick={() => setServing(Math.max(0.5, parseFloat(serving) - 0.5))}
                            className="px-2 py-1 text-indigo-600 hover:bg-indigo-200 font-semibold"
                          >
                            −
                          </button>
                          <input
                            type="number"
                            step="0.5"
                            min="0.5"
                            value={serving}
                            onChange={(e) => setServing(e.target.value)}
                            onClick={() => setSelectedFood(food)}
                            className="w-12 text-center text-sm font-semibold border-0 bg-transparent text-indigo-600"
                          />
                          <button
                            onClick={() => setServing(parseFloat(serving) + 0.5)}
                            className="px-2 py-1 text-indigo-600 hover:bg-indigo-200 font-semibold"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => {
                            const multiplier = parseFloat(serving);
                            setMeals([...meals, {
                              id: Date.now(),
                              name: food.name,
                              calories: Math.round((food.calories / 100) * multiplier * 100) / 100,
                              protein: Math.round((food.protein / 100) * multiplier * 100) / 100,
                              carbs: Math.round((food.carbs / 100) * multiplier * 100) / 100,
                              fat: Math.round((food.fat / 100) * multiplier * 100) / 100,
                              serving: `${multiplier}x ${food.serving}`,
                              category: mealCategory,
                              date: new Date().toDateString(),
                              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                            }]);
                            setServing('1');
                          }}
                          className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition font-semibold text-sm"
                        >
                          Add
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {getRecentFoods().length > 0 && (
              <div className="bg-blue-50 rounded-lg shadow-lg p-6 mb-6 border border-blue-200">
                <h2 className="text-lg font-bold text-gray-800 mb-4">🕐 Recently Added</h2>
                <div className="space-y-2">
                  {getRecentFoods().map((meal, idx) => (
                    <div key={idx} className="flex justify-between items-center p-3 bg-white rounded-lg border border-blue-300">
                      <div className="flex-1">
                        <p className="font-semibold text-gray-800 text-sm">{meal.name}</p>
                        <p className="text-xs text-gray-600">{meal.calories} cal</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="flex items-center gap-1 bg-blue-100 border border-blue-300 rounded-lg">
                          <button
                            onClick={() => setServing(Math.max(0.5, parseFloat(serving) - 0.5))}
                            className="px-2 py-1 text-blue-600 hover:bg-blue-200 font-semibold"
                          >
                            −
                          </button>
                          <input
                            type="number"
                            step="0.5"
                            min="0.5"
                            value={serving}
                            onChange={(e) => setServing(e.target.value)}
                            onClick={() => {
                              const food = foodDatabase.find(f => f.name === meal.name);
                              setSelectedFood(food);
                            }}
                            className="w-12 text-center text-sm font-semibold border-0 bg-transparent text-blue-600"
                          />
                          <button
                            onClick={() => setServing(parseFloat(serving) + 0.5)}
                            className="px-2 py-1 text-blue-600 hover:bg-blue-200 font-semibold"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => {
                            const multiplier = parseFloat(serving);
                            setMeals([...meals, {
                              id: Date.now(),
                              name: meal.name,
                              calories: Math.round((meal.calories / parseFloat(meal.serving.split('x')[0])) * multiplier * 100) / 100,
                              protein: Math.round((meal.protein / parseFloat(meal.serving.split('x')[0])) * multiplier * 100) / 100,
                              carbs: Math.round((meal.carbs / parseFloat(meal.serving.split('x')[0])) * multiplier * 100) / 100,
                              fat: Math.round((meal.fat / parseFloat(meal.serving.split('x')[0])) * multiplier * 100) / 100,
                              serving: `${multiplier}x ${meal.serving.split('x')[1]}`,
                              category: mealCategory,
                              date: new Date().toDateString(),
                              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                            }]);
                            setServing('1');
                          }}
                          className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition font-semibold text-sm"
                        >
                          Add
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Add Meal */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Add Meal</h2>

              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Meal Type</label>
                <select
                  value={mealCategory}
                  onChange={(e) => setMealCategory(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="breakfast">🌅 Breakfast</option>
                  <option value="lunch">🍽️ Lunch</option>
                  <option value="dinner">🌙 Dinner</option>
                  <option value="snack">🥜 Snack</option>
                </select>
              </div>

              <input
                type="text"
                placeholder="Search foods..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />

              {searchTerm && (
                <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
                  {filteredFoods.map(food => (
                    <div key={food.id} className="flex justify-between items-center p-3 bg-gray-50 hover:bg-indigo-50 rounded-lg transition border border-gray-200">
                      <button
                        onClick={() => setSelectedFood(food)}
                        className="flex-1 text-left"
                      >
                        <p className="font-semibold text-gray-800">{food.name}</p>
                        <p className="text-sm text-gray-600">{food.calories} cal | P: {food.protein}g C: {food.carbs}g F: {food.fat}g</p>
                      </button>
                      <div className="flex items-center gap-1">
                        <div className="flex items-center gap-1 bg-white border border-gray-300 rounded-lg">
                          <button
                            onClick={() => setServing(Math.max(0.5, parseFloat(serving) - 0.5))}
                            className="px-2 py-1 text-gray-600 hover:bg-gray-100 font-semibold"
                          >
                            −
                          </button>
                          <input
                            type="number"
                            step="0.5"
                            min="0.5"
                            value={serving}
                            onChange={(e) => setServing(e.target.value)}
                            className="w-10 text-center text-sm font-semibold border-0 bg-transparent"
                          />
                          <button
                            onClick={() => setServing(parseFloat(serving) + 0.5)}
                            className="px-2 py-1 text-gray-600 hover:bg-gray-100 font-semibold"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => {
                            const multiplier = parseFloat(serving);
                            setMeals([...meals, {
                              id: Date.now(),
                              name: food.name,
                              calories: Math.round((food.calories / 100) * multiplier * 100) / 100,
                              protein: Math.round((food.protein / 100) * multiplier * 100) / 100,
                              carbs: Math.round((food.carbs / 100) * multiplier * 100) / 100,
                              fat: Math.round((food.fat / 100) * multiplier * 100) / 100,
                              serving: `${multiplier}x ${food.serving}`,
                              category: mealCategory,
                              date: new Date().toDateString(),
                              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                            }]);
                            setServing('1');
                            setSearchTerm('');
                          }}
                          className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition font-semibold text-sm whitespace-nowrap"
                        >
                          Add
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {selectedFood && (
                <div className="bg-indigo-50 p-4 rounded-lg mb-4 border border-indigo-200">
                  <div className="flex justify-between items-start mb-3">
                    <p className="font-bold text-gray-800">{selectedFood.name}</p>
                    <button
                      onClick={() => toggleFavorite(selectedFood)}
                      className="text-2xl transition"
                    >
                      {isFavorite(selectedFood.id) ? '⭐' : '☆'}
                    </button>
                  </div>
                  <div className="flex gap-2 mb-4">
                    <input
                      type="number"
                      min="0.5"
                      step="0.5"
                      value={serving}
                      onChange={(e) => setServing(e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <span className="py-2 text-gray-600">{selectedFood.serving}</span>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    {Math.round((selectedFood.calories / 100) * parseFloat(serving) * 100) / 100} cal |
                    P: {Math.round((selectedFood.protein / 100) * parseFloat(serving) * 100) / 100}g
                    C: {Math.round((selectedFood.carbs / 100) * parseFloat(serving) * 100) / 100}g
                    F: {Math.round((selectedFood.fat / 100) * parseFloat(serving) * 100) / 100}g
                  </p>
                  <button
                    onClick={() => addMeal(selectedFood)}
                    className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition flex items-center justify-center gap-2"
                  >
                    <Plus size={18} /> Add Meal
                  </button>
                </div>
              )}
            </div>

            {/* Meals by Category */}
            {todaysMeals.length > 0 && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-lg font-bold text-gray-800 mb-4">Today's Meals</h2>
                {Object.entries(getMealsByCategory()).map(([category, categoryMeals]) => (
                  <div key={category} className="mb-4">
                    <p className="font-semibold text-gray-700 mb-2 capitalize">{category}</p>
                    <div className="space-y-2">
                      {categoryMeals.map(meal => (
                        <div key={meal.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div className="flex-1">
                            <p className="font-semibold text-gray-800">{meal.name}</p>
                            <p className="text-sm text-gray-600">{meal.time}</p>
                            <p className="text-xs text-gray-500">P: {Math.round(meal.protein)}g | C: {Math.round(meal.carbs)}g | F: {Math.round(meal.fat)}g</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1 bg-white border border-gray-300 rounded-lg">
                              <button
                                onClick={() => updateMealQuantity(meal.id, parseFloat(meal.serving.split('x')[0]) - 0.5)}
                                disabled={parseFloat(meal.serving.split('x')[0]) <= 0.5}
                                className="px-2 py-1 text-gray-600 hover:bg-gray-100 disabled:opacity-50"
                              >
                                −
                              </button>
                              <span className="px-2 text-sm font-semibold text-gray-700">{meal.serving.split('x')[0]}</span>
                              <button
                                onClick={() => updateMealQuantity(meal.id, parseFloat(meal.serving.split('x')[0]) + 0.5)}
                                className="px-2 py-1 text-gray-600 hover:bg-gray-100"
                              >
                                +
                              </button>
                            </div>
                            <div className="text-center">
                              <p className="font-bold text-indigo-600">{Math.round(meal.calories)}</p>
                              <p className="text-xs text-gray-600">cal</p>
                            </div>
                            <button
                              onClick={() => removeMeal(meal.id)}
                              className="p-2 hover:bg-red-100 rounded-lg transition text-red-600"
                              title="Delete"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* Macros View */}
        {view === 'macros' && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-6">Today's Macros</h2>
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div className="text-center">
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={getMacroData()}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {getMacroData().map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-1">
                      <p className="font-semibold text-red-600">Protein</p>
                      <p className="font-bold">{Math.round(totalProtein)}g</p>
                    </div>
                    <p className="text-sm text-gray-600">{Math.round(totalProtein * 4)} cal (16%)</p>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <p className="font-semibold text-blue-600">Carbs</p>
                      <p className="font-bold">{Math.round(totalCarbs)}g</p>
                    </div>
                    <p className="text-sm text-gray-600">{Math.round(totalCarbs * 4)} cal (43%)</p>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <p className="font-semibold text-amber-600">Fat</p>
                      <p className="font-bold">{Math.round(totalFat)}g</p>
                    </div>
                    <p className="text-sm text-gray-600">{Math.round(totalFat * 9)} cal (41%)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Weekly View */}
        {view === 'weekly' && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-6">Weekly Overview</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={getWeekData()}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="calories" fill="#4F46E5" name="Consumed" />
                <Bar dataKey="goal" fill="#E5E7EB" name="Goal" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Weight Tracking */}
        {view === 'weight' && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-6">Weight Tracking</h2>
            <div className="mb-6">
              <div className="flex gap-2">
                <input
                  type="number"
                  step="0.1"
                  placeholder="Weight (kg)"
                  value={newWeight}
                  onChange={(e) => setNewWeight(e.target.value)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  onClick={addWeight}
                  className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
                >
                  Log
                </button>
              </div>
            </div>

            {weights.length > 0 && (
              <>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={getWeightData()}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis domain={['dataMin - 2', 'dataMax + 2']} />
                    <Tooltip />
                    <Line type="monotone" dataKey="weight" stroke="#4F46E5" strokeWidth={2} dot={{ fill: '#4F46E5' }} />
                  </LineChart>
                </ResponsiveContainer>
                <p className="text-center text-sm text-gray-600 mt-4">Latest: {weights[weights.length - 1].weight} kg</p>
              </>
            )}
          </div>
        )}

        {/* Settings */}
        {view === 'settings' && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-6">Settings</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Daily Calorie Goal</label>
                <input
                  type="number"
                  value={goal}
                  onChange={(e) => setGoal(parseInt(e.target.value))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div className="text-sm text-gray-600 pt-4 border-t">
                <p>📊 Total meals tracked: {meals.length}</p>
                <p>📅 Days with data: {new Set(meals.map(m => m.date)).size}</p>
                <p>⭐ Favorite foods: {favorites.length}</p>
                <p>⚖️ Weight entries: {weights.length}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
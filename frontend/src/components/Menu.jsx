import React, { useState, useEffect } from 'react';
import { data } from '../restApi.json';
import { FaSearch, FaFilter, FaStar, FaHeart, FaClock, FaLeaf, FaFire, FaSort, FaSortUp, FaSortDown } from 'react-icons/fa';

const Menu = () => {
  const [dishes, setDishes] = useState(data[0].dishes);
  const [filteredDishes, setFilteredDishes] = useState(data[0].dishes);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [showVegetarian, setShowVegetarian] = useState(false);
  const [showPopular, setShowPopular] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [selectedDish, setSelectedDish] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Get unique categories
  const categories = ['All', ...new Set(data[0].dishes.map(dish => dish.category))];

  // Filter and sort dishes
  useEffect(() => {
    let filtered = [...dishes];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(dish =>
        dish.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dish.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dish.ingredients.some(ingredient => 
          ingredient.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }

    // Category filter
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(dish => dish.category === selectedCategory);
    }

    // Vegetarian filter
    if (showVegetarian) {
      filtered = filtered.filter(dish => dish.vegetarian);
    }

    // Popular filter
    if (showPopular) {
      filtered = filtered.filter(dish => dish.popular);
    }

    // Sort dishes
    filtered.sort((a, b) => {
      let comparison = 0;
      
      switch (sortBy) {
        case 'name':
          comparison = a.title.localeCompare(b.title);
          break;
        case 'price':
          comparison = a.price - b.price;
          break;
        case 'prepTime':
          comparison = parseInt(a.prepTime) - parseInt(b.prepTime);
          break;
        case 'popular':
          comparison = (b.popular ? 1 : 0) - (a.popular ? 1 : 0);
          break;
        default:
          comparison = 0;
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });

    setFilteredDishes(filtered);
  }, [dishes, searchTerm, selectedCategory, sortBy, sortOrder, showVegetarian, showPopular]);

  // Toggle favorite
  const toggleFavorite = (dishId) => {
    setFavorites(prev => 
      prev.includes(dishId) 
        ? prev.filter(id => id !== dishId)
        : [...prev, dishId]
    );
  };

  // Open dish details modal
  const openDishDetails = (dish) => {
    setSelectedDish(dish);
    setShowModal(true);
  };

  // Close modal
  const closeModal = () => {
    setShowModal(false);
    setSelectedDish(null);
  };

  // Handle sort
  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  // Clear all filters
  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setShowVegetarian(false);
    setShowPopular(false);
    setSortBy('name');
    setSortOrder('asc');
  };

  return (
    <>
      <section className='menu' id='menu'>
        <div className="container">
            <div className="heading_section">
            <h1 className="heading">OUR MENU</h1>
            <p>Discover our carefully curated selection of dishes, from traditional favorites to innovative creations</p>
          </div>

          {/* Search and Filter Section */}
          <div className="menu-controls">
            <div className="search-section">
              <div className="search-box">
                <FaSearch className="search-icon" />
                <input
                  type="text"
                  placeholder="Search dishes, ingredients..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="filter-section">
              <div className="filter-group">
                <label>Category:</label>
                <select 
                  value={selectedCategory} 
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label>Sort by:</label>
                <div className="sort-buttons">
                  <button 
                    className={`sort-btn ${sortBy === 'name' ? 'active' : ''}`}
                    onClick={() => handleSort('name')}
                  >
                    Name {sortBy === 'name' && (sortOrder === 'asc' ? <FaSortUp /> : <FaSortDown />)}
                  </button>
                  <button 
                    className={`sort-btn ${sortBy === 'price' ? 'active' : ''}`}
                    onClick={() => handleSort('price')}
                  >
                    Price {sortBy === 'price' && (sortOrder === 'asc' ? <FaSortUp /> : <FaSortDown />)}
                  </button>
                  <button 
                    className={`sort-btn ${sortBy === 'prepTime' ? 'active' : ''}`}
                    onClick={() => handleSort('prepTime')}
                  >
                    Time {sortBy === 'prepTime' && (sortOrder === 'asc' ? <FaSortUp /> : <FaSortDown />)}
                  </button>
                </div>
              </div>

              <div className="filter-options">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={showVegetarian}
                    onChange={(e) => setShowVegetarian(e.target.checked)}
                  />
                  <FaLeaf className="icon" />
                  Vegetarian
                </label>
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={showPopular}
                    onChange={(e) => setShowPopular(e.target.checked)}
                  />
                  <FaStar className="icon" />
                  Popular
                </label>
              </div>

              <button className="clear-filters" onClick={clearFilters}>
                Clear Filters
              </button>
            </div>
          </div>

          {/* Results Count */}
          <div className="results-info">
            <p>Showing {filteredDishes.length} of {dishes.length} dishes</p>
          </div>

          {/* Dishes Grid */}
            <div className="dishes_container">
            {filteredDishes.map(dish => (
              <div className="card" key={dish.id}>
                <div className="card-image">
                  <img src={dish.image} alt={dish.title} />
                  <button 
                    className="category-badge"
                    onClick={() => setSelectedCategory(dish.category)}
                  >
                    {dish.category}
                  </button>
                  <button 
                    className={`favorite-btn ${favorites.includes(dish.id) ? 'active' : ''}`}
                    onClick={() => toggleFavorite(dish.id)}
                  >
                    <FaHeart />
                  </button>
                  {dish.popular && (
                    <div className="popular-badge">
                      <FaStar />
                    </div>
                  )}
                  {dish.vegetarian && (
                    <div className="vegetarian-badge">
                      <FaLeaf />
                    </div>
                  )}
                </div>
                
                <div className="card-content">
                  <h3>{dish.title}</h3>
                  <p className="description">{dish.description}</p>
                  
                  <div className="dish-info">
                    <div className="price">${dish.price}</div>
                    <div className="prep-time">
                      <FaClock />
                      {dish.prepTime}
                    </div>
                  </div>

                  <div className="ingredients">
                    <strong>Ingredients:</strong>
                    <div className="ingredients-list">
                      {dish.ingredients.slice(0, 3).map((ingredient, index) => (
                        <span key={index} className="ingredient-tag">{ingredient}</span>
                      ))}
                      {dish.ingredients.length > 3 && (
                        <span className="ingredient-tag">+{dish.ingredients.length - 3} more</span>
                      )}
                    </div>
                  </div>

                  <div className="card-actions">
                    <button 
                      className="view-details-btn"
                      onClick={() => openDishDetails(dish)}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
                        </div>

          {filteredDishes.length === 0 && (
            <div className="no-results">
              <p>No dishes found matching your criteria.</p>
              <button onClick={clearFilters}>Clear all filters</button>
            </div>
          )}
        </div>
      </section>

      {/* Dish Details Modal */}
      {showModal && selectedDish && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            
            <div className="modal-body">
              <div className="modal-image">
                <img src={selectedDish.image} alt={selectedDish.title} />
                <div className="modal-badges">
                  {selectedDish.popular && <span className="badge popular">Popular</span>}
                  {selectedDish.vegetarian && <span className="badge vegetarian">Vegetarian</span>}
                  {selectedDish.spicy && <span className="badge spicy">Spicy</span>}
                </div>
              </div>
              
              <div className="modal-info">
                <h2>{selectedDish.title}</h2>
                <p className="modal-description">{selectedDish.description}</p>
                
                <div className="modal-details">
                  <div className="detail-item">
                    <strong>Price:</strong> ${selectedDish.price}
                  </div>
                  <div className="detail-item">
                    <strong>Category:</strong> {selectedDish.category}
                  </div>
                  <div className="detail-item">
                    <strong>Preparation Time:</strong> {selectedDish.prepTime}
                  </div>
                </div>

                <div className="modal-ingredients">
                  <h3>Ingredients:</h3>
                  <div className="ingredients-grid">
                    {selectedDish.ingredients.map((ingredient, index) => (
                      <span key={index} className="ingredient-item">{ingredient}</span>
                    ))}
                  </div>
                </div>

                <div className="modal-actions">
                  <button className="modal-favorite-btn" onClick={() => toggleFavorite(selectedDish.id)}>
                    <FaHeart className={favorites.includes(selectedDish.id) ? 'active' : ''} />
                    {favorites.includes(selectedDish.id) ? 'Remove from Favorites' : 'Add to Favorites'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Menu;

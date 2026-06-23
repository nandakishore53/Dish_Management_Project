let dishes = [
  { _id: '1', dishId: 1, dishName: 'Pizza', imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070', description: 'Classic Margherita', category: 'Italian', price: 12.99, isPublished: true, createdAt: new Date() },
  { _id: '2', dishId: 2, dishName: 'Burger', imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1899', description: 'Juicy beef patty', category: 'American', price: 8.99, isPublished: true, createdAt: new Date() }
];

const getDishes = async (req, res) => {
  try {
    res.json(dishes.sort((a, b) => b.createdAt - a.createdAt));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getDishById = async (req, res) => {
  try {
    const dish = dishes.find(d => d._id === req.params.id);
    if (dish) res.json(dish);
    else res.status(404).json({ message: 'Dish not found' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createDish = async (req, res) => {
  try {
    const { dishName, imageUrl, description, category, price, isPublished } = req.body;
    const dishId = dishes.length ? Math.max(...dishes.map(d => d.dishId)) + 1 : 1;
    
    const dish = {
      _id: Date.now().toString(),
      dishId,
      dishName,
      imageUrl,
      description,
      category,
      price: Number(price),
      isPublished: isPublished !== undefined ? isPublished : true,
      createdAt: new Date()
    };

    dishes.push(dish);
    req.io.emit('dishCreated', dish);
    res.status(201).json(dish);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateDish = async (req, res) => {
  try {
    const { dishName, imageUrl, description, category, price } = req.body;
    let dishIndex = dishes.findIndex(d => d._id === req.params.id);

    if (dishIndex !== -1) {
      dishes[dishIndex] = {
        ...dishes[dishIndex],
        dishName: dishName || dishes[dishIndex].dishName,
        imageUrl: imageUrl || dishes[dishIndex].imageUrl,
        description: description || dishes[dishIndex].description,
        category: category || dishes[dishIndex].category,
        price: price !== undefined ? Number(price) : dishes[dishIndex].price,
        updatedAt: new Date()
      };
      
      req.io.emit('dishUpdated', dishes[dishIndex]);
      res.json(dishes[dishIndex]);
    } else {
      res.status(404).json({ message: 'Dish not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteDish = async (req, res) => {
  try {
    const dishIndex = dishes.findIndex(d => d._id === req.params.id);

    if (dishIndex !== -1) {
      dishes.splice(dishIndex, 1);
      req.io.emit('dishDeleted', req.params.id);
      res.json({ message: 'Dish removed' });
    } else {
      res.status(404).json({ message: 'Dish not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const togglePublishStatus = async (req, res) => {
  try {
    const dishIndex = dishes.findIndex(d => d._id === req.params.id);

    if (dishIndex !== -1) {
      dishes[dishIndex].isPublished = !dishes[dishIndex].isPublished;
      const event = dishes[dishIndex].isPublished ? 'dishPublished' : 'dishUnpublished';
      req.io.emit(event, dishes[dishIndex]);
      res.json(dishes[dishIndex]);
    } else {
      res.status(404).json({ message: 'Dish not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getDishes,
  getDishById,
  createDish,
  updateDish,
  deleteDish,
  togglePublishStatus
};

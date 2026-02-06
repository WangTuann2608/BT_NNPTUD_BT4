var express = require('express');
var router = express.Router();
var slugify = require('slugify');
var data = require('../data');

// GET all categories - with optional name query
router.get('/', function(req, res, next) {
  try {
    let result = data.categories;
    
    // Filter by name if query parameter is provided
    if (req.query.name) {
      const searchName = req.query.name.toLowerCase();
      result = result.filter(category => 
        category.name.toLowerCase().includes(searchName)
      );
    }
    
    res.json(result);
  } catch (error) {
    next(error);
  }
});

// GET category by ID
router.get('/:id', function(req, res, next) {
  try {
    const id = parseInt(req.params.id);
    const category = data.categories.find(cat => cat.id === id);
    
    if (!category) {
      return res.status(404).json({ 
        message: 'Category not found' 
      });
    }
    
    res.json(category);
  } catch (error) {
    next(error);
  }
});

// GET category by slug
router.get('/slug/:slug', function(req, res, next) {
  try {
    const slug = req.params.slug;
    const category = data.categories.find(cat => cat.slug === slug);
    
    if (!category) {
      return res.status(404).json({ 
        message: 'Category not found' 
      });
    }
    
    res.json(category);
  } catch (error) {
    next(error);
  }
});

// GET all products by category ID
router.get('/:id/products', function(req, res, next) {
  try {
    const categoryId = parseInt(req.params.id);
    
    // Check if category exists
    const category = data.categories.find(cat => cat.id === categoryId);
    if (!category) {
      return res.status(404).json({ 
        message: 'Category not found' 
      });
    }
    
    // Get all products with this category ID
    const products = data.products.filter(product => product.categoryId === categoryId);
    
    res.json(products);
  } catch (error) {
    next(error);
  }
});

// CREATE new category
router.post('/', function(req, res, next) {
  try {
    const { name, image } = req.body;
    
    // Validation
    if (!name || !image) {
      return res.status(400).json({ 
        message: 'Name and image are required' 
      });
    }
    
    // Generate new ID
    const newId = Math.max(...data.categories.map(cat => cat.id)) + 1;
    
    // Create slug from name
    const slug = slugify(name, { lower: true });
    
    // Create new category
    const newCategory = {
      id: newId,
      name: name,
      slug: slug,
      image: image,
      creationAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    data.categories.push(newCategory);
    
    res.status(201).json(newCategory);
  } catch (error) {
    next(error);
  }
});

// UPDATE category by ID
router.put('/:id', function(req, res, next) {
  try {
    const id = parseInt(req.params.id);
    const { name, image } = req.body;
    
    const categoryIndex = data.categories.findIndex(cat => cat.id === id);
    
    if (categoryIndex === -1) {
      return res.status(404).json({ 
        message: 'Category not found' 
      });
    }
    
    // Update category
    if (name) {
      data.categories[categoryIndex].name = name;
      data.categories[categoryIndex].slug = slugify(name, { lower: true });
    }
    if (image) {
      data.categories[categoryIndex].image = image;
    }
    data.categories[categoryIndex].updatedAt = new Date().toISOString();
    
    res.json(data.categories[categoryIndex]);
  } catch (error) {
    next(error);
  }
});

// DELETE category by ID
router.delete('/:id', function(req, res, next) {
  try {
    const id = parseInt(req.params.id);
    const categoryIndex = data.categories.findIndex(cat => cat.id === id);
    
    if (categoryIndex === -1) {
      return res.status(404).json({ 
        message: 'Category not found' 
      });
    }
    
    const deletedCategory = data.categories[categoryIndex];
    data.categories.splice(categoryIndex, 1);
    
    res.json({ 
      message: 'Category deleted successfully',
      category: deletedCategory
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

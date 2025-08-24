import {Product} from '../models/product.model.js';
export const createNewProduct = async (req, res) => {

  const data = req.body;
  
  await Product.create(data)

  res.json({
     message: 'create new product endpoint called',
     data:data
     });
};

export const getProducts = async (req, res) => {

  
  const products = await Product.find({});

  res.json(products);
};


export const getProductById = async (req, res) => {
  const {id} = req.params;
  const product = await Product.findById(id);

  res.json({ 
    message: 'product by id endpoint called',
    product
  });
};

export const updateProduct = async (req, res) => {

  const {id} = req.params;
  const data = req.body;
  // Logic to update the product with the given id using the provided data
  await Product.findByIdAndUpdate(id, data);
  
  res.json({ message: 'update product endpoint called' });
};

export const deleteProduct = async (req, res) => {
  const {id} = req.params;
  await Product.findByIdAndDelete(id);

  res.json({ message: 'delete product endpoint called' });
};


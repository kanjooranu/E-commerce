import TextField from '@mui/material/TextField';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import { useState, useEffect } from 'react';

export default function AddProductModal({ open, onClose, onSave }) {
  const [productName, setProductName] = useState('');
  const [category, setCategory] = useState('General');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [featured, setFeatured] = useState(false);
  const [inStock, setInStock] = useState(true);
  const [stockQuantity, setStockQuantity] = useState(20);
  const [ratingCount, setRatingCount] = useState(5);

  const [price, setPrice] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [tags, setTags] = useState('');
  const [description, setDescription] = useState('');
  const [imageLoadError, setImageLoadError] = useState(false);

  useEffect(() => {
    if (!open) return;
    setProductName('');
    setCategory('General');
    setDiscountPercent(0);
    setFeatured(false);
    setInStock(true);
    setStockQuantity(20);
    setRatingCount(5);
    setPrice('');
    setImageUrl('');
    setTags('');
    setDescription('');
    setImageLoadError(false);
  }, [open]);

  const isValidUrl = (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  if (!open) return null;

  const imageUrlError = imageUrl && !isValidUrl(imageUrl);

  return (
    <>
      <div className="modal-overlay" onClick={onClose} />

      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" type="button" onClick={onClose}>×</button>

        <div className="modal-content">
          <h2>Add Product</h2>

          <div style={{display:'flex',flexDirection:'column',gap:'18px',marginTop:'20px'}}>

            <TextField label="Product Name" fullWidth required value={productName}
              onChange={(e)=>setProductName(e.target.value)} />

            <TextField label="Category" fullWidth value={category}
              onChange={(e)=>setCategory(e.target.value)} />

            <TextField label="Price" type="number" fullWidth required value={price}
              onChange={(e)=>setPrice(e.target.value)} />

            <TextField label="Discount (%)" type="number" fullWidth
              value={discountPercent}
              onChange={(e)=>setDiscountPercent(e.target.value)} />

            <TextField label="Stock Quantity" type="number" fullWidth
              value={stockQuantity}
              onChange={(e)=>setStockQuantity(e.target.value)}
              helperText="Example: 25" />

            <TextField label="Rating Count" type="number" fullWidth
              value={ratingCount}
              onChange={(e)=>setRatingCount(e.target.value)}
              helperText="Number of people who rated this product" />

            <TextField label="Image URL" fullWidth required value={imageUrl}
              onChange={(e)=>{
                setImageUrl(e.target.value);
                setImageLoadError(false);
              }}
              error={!!imageUrlError}
              helperText={imageUrlError ? 'Enter a valid image URL' : 'Paste image address'}
            />

            {imageUrl && !imageUrlError && (
              <div>
                <img
                  src={imageUrl}
                  alt="Preview"
                  onLoad={()=>setImageLoadError(false)}
                  onError={()=>setImageLoadError(true)}
                  style={{
                    width:'100%',
                    maxHeight:'250px',
                    objectFit:'contain',
                    border:'1px solid #ddd',
                    borderRadius:'12px',
                    padding:'10px',
                    background:'#fff'
                  }}
                />
                {imageLoadError && (
                  <p style={{color:'red'}}>Unable to load image preview.</p>
                )}
              </div>
            )}

            <TextField label="Tags" fullWidth value={tags}
              onChange={(e)=>setTags(e.target.value)} />

            <TextField label="Description" multiline rows={4} fullWidth
              value={description}
              onChange={(e)=>setDescription(e.target.value)} />

            <FormControlLabel
              control={<Checkbox checked={featured} onChange={(e)=>setFeatured(e.target.checked)} />}
              label="Featured Product"
            />

            <FormControlLabel
              control={<Checkbox checked={inStock} onChange={(e)=>setInStock(e.target.checked)} />}
              label="In Stock"
            />

          </div>

          <div style={{display:'flex',gap:'12px',marginTop:'24px'}}>
            <button
              className="btn btn-primary"
              type="button"
              onClick={()=>{
                if(!productName || !price || !imageUrl){
                  alert('Please fill all required fields');
                  return;
                }

                onSave({
                  name: productName,
                  category,
                  price: Number(price),
                  image: imageUrl,
                  description,
                  tags: tags.split(',').map(t=>t.trim()).filter(Boolean),
                  discountPercent: Number(discountPercent),
                  featured,
                  inStock,
                  stockQuantity: Number(stockQuantity),
                  ratings: Array(Number(ratingCount)).fill(5),
                });
              }}
            >
              Save Product
            </button>

            <button className="btn btn-ghost" type="button" onClick={onClose}>
              Cancel
            </button>
          </div>

        </div>
      </div>
    </>
  );
}

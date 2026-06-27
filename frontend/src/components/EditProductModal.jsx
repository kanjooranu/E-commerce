import { useState, useEffect } from "react";
import TextField from "@mui/material/TextField";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";

export default function EditProductModal({
  open,
  onClose,
  products = [],
  onSave,
}) {
  const [selectedId, setSelectedId] = useState("");

  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("General");
  const [price, setPrice] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [stockQuantity, setStockQuantity] = useState(20);
  const [ratingCount, setRatingCount] = useState(5);
  const [imageUrl, setImageUrl] = useState("");
  const [tags, setTags] = useState("");
  const [description, setDescription] = useState("");
  const [featured, setFeatured] = useState(false);
  const [inStock, setInStock] = useState(true);

  useEffect(() => {
    if (open && products.length) loadProduct(products[0]._id);
  }, [open, products]);

  const loadProduct = (id) => {
    const p = products.find((x) => x._id === id);
    if (!p) return;

    setSelectedId(p._id);
    setProductName(p.name || "");
    setCategory(p.category || "General");
    setPrice(p.price || "");
    setDiscountPercent(p.discountPercent || 0);
    setStockQuantity(p.stockQuantity ?? 20);
    setRatingCount(p.ratings?.length ?? 5);
    setImageUrl(p.image || "");
    setTags(Array.isArray(p.tags) ? p.tags.join(", ") : "");
    setDescription(p.description || "");
    setFeatured(p.featured ?? false);
    setInStock(p.inStock ?? true);
  };

  if (!open || !products.length) return null;

  return (
    <>
      <div className="modal-overlay" onClick={onClose} />
      <div className="modal-panel" onClick={(e)=>e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>

        <div className="modal-content">
          <h2>Edit Product</h2>

          <div style={{display:"flex",flexDirection:"column",gap:"18px",marginTop:"20px"}}>

            <select
              value={selectedId}
              onChange={(e)=>loadProduct(e.target.value)}
              style={{padding:"14px",borderRadius:"10px",border:"1px solid #ddd",fontSize:"16px"}}
            >
              {products.map((p)=>(
                <option key={p._id} value={p._id}>{p.name}</option>
              ))}
            </select>

            <TextField label="Product Name" fullWidth value={productName} onChange={(e)=>setProductName(e.target.value)} />
            <TextField label="Category" fullWidth value={category} onChange={(e)=>setCategory(e.target.value)} />
            <TextField label="Price" type="number" fullWidth value={price} onChange={(e)=>setPrice(e.target.value)} />
            <TextField label="Discount (%)" type="number" fullWidth value={discountPercent} onChange={(e)=>setDiscountPercent(e.target.value)} />

            <TextField
              label="Stock Quantity"
              type="number"
              fullWidth
              value={stockQuantity}
              onChange={(e)=>setStockQuantity(e.target.value)}
            />

            <TextField
              label="Rating Count"
              type="number"
              fullWidth
              value={ratingCount}
              onChange={(e)=>setRatingCount(e.target.value)}
              helperText="Number of people who rated this product"
            />

            <TextField label="Image URL" fullWidth value={imageUrl} onChange={(e)=>setImageUrl(e.target.value)} />

            {imageUrl && (
              <img
                src={imageUrl}
                alt="Preview"
                style={{
                  width:"100%",
                  maxHeight:"250px",
                  objectFit:"contain",
                  border:"1px solid #ddd",
                  borderRadius:"12px",
                  padding:"10px",
                  background:"#fff"
                }}
              />
            )}

            <TextField label="Tags" fullWidth value={tags} onChange={(e)=>setTags(e.target.value)} />

            <TextField
              label="Description"
              fullWidth
              multiline
              rows={4}
              value={description}
              onChange={(e)=>setDescription(e.target.value)}
            />

            <FormControlLabel
              control={<Checkbox checked={featured} onChange={(e)=>setFeatured(e.target.checked)} />}
              label="Featured Product"
            />

            <FormControlLabel
              control={<Checkbox checked={inStock} onChange={(e)=>setInStock(e.target.checked)} />}
              label="In Stock"
            />

          </div>

          <div style={{display:"flex",gap:"12px",marginTop:"24px"}}>
            <button
              className="btn btn-primary"
              onClick={()=>onSave(selectedId,{
                name:productName,
                category,
                price:Number(price),
                discountPercent:Number(discountPercent),
                stockQuantity:Number(stockQuantity),
                ratings:Array(Number(ratingCount)).fill(5),
                image:imageUrl,
                description,
                featured,
                inStock,
                tags:tags.split(",").map(t=>t.trim()).filter(Boolean),
              })}
            >
              Update Product
            </button>

            <button className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </>
  );
}


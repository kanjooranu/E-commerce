import { useEffect, useMemo, useState } from "react";

import Header from "./components/Header";
import Hero from "./components/Hero";
import FeaturedProducts from "./components/FeaturedProducts";
import SidebarFilters from "./components/SidebarFilters";
import ProductToolbar from "./components/ProductToolbar";
import ProductGrid from "./components/ProductGrid";
import ProductDetailModal from "./components/ProductDetailModal";
import CartDrawer from "./components/CartDrawer";
import AddProductModal from "./components/AddProductModal";
import EditProductModal from "./components/EditProductModal";
import DeleteProductModal from "./components/DeleteProductModal";
import LoadingGrid from "./components/LoadingGrid";
import Footer from "./components/Footer";

import sampleProducts from "./data/products";

import {
  filterProducts,
  getDisplayPrice,
  sortProducts,
} from "./utils/productHelpers";

export default function App() {
  const [products, setProducts] = useState(sampleProducts);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [featuredOnly, setFeaturedOnly] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState(null);

  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    setLoading(false);
  }, []);

  const handleAddProduct = (productData) => {
    const newProduct = {
      _id: Date.now().toString(),
      ...productData,
    };

    setProducts((prev) => [...prev, newProduct]);

    setShowAddModal(false);
  };

  const handleEditProduct = (id, productData) => {
    setProducts((prev) =>
      prev.map((product) =>
        product._id === id
          ? {
              ...product,
              ...productData,
            }
          : product
      )
    );

    setShowEditModal(false);
  };

  const handleDeleteProduct = (id) => {
    setProducts((prev) =>
      prev.filter((product) => product._id !== id)
    );

    setShowDeleteModal(false);
  };

  const categories = useMemo(
    () => [
      ...new Set(
        products
          .map((product) => product.category)
          .filter(Boolean)
      ),
    ],
    [products]
  );

  const filteredProducts = useMemo(() => {
    const filtered = filterProducts(products, {
      search,
      category: selectedCategory,
      inStockOnly,
      featuredOnly,
    });

    return sortProducts(filtered, sortBy);
  }, [
    products,
    search,
    selectedCategory,
    inStockOnly,
    featuredOnly,
    sortBy,
  ]);

  const featuredProducts = useMemo(
    () =>
      products
        .filter((product) => product.featured)
        .slice(0, 3),
    [products]
  );

  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.displayPrice,
    0
  );

  function handleAddToCart(product) {
    setCartItems((current) => {
      if (
        current.some((item) => item._id === product._id)
      )
        return current;

      return [
        ...current,
        {
          _id: product._id,
          name: product.name,
          image: product.image,
          displayPrice: getDisplayPrice(product),
        },
      ];
    });

    setCartOpen(true);
  }

  function handleRemoveFromCart(productId) {
    setCartItems((current) =>
      current.filter((item) => item._id !== productId)
    );
  }
    return (
    <div className="app">
      <Header
        cartCount={cartItems.length}
        onCartClick={() => setCartOpen(true)}
      />
      
      <Hero/>
      

      <main className="storefront" id="shop">
        {error && (
          <p className="error-banner">{error}</p>
        
        )}
        

        <section className="catalog">
          <SidebarFilters
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            inStockOnly={inStockOnly}
            onInStockChange={setInStockOnly}
            featuredOnly={featuredOnly}
            onFeaturedChange={setFeaturedOnly}
            onAddClick={() => setShowAddModal(true)}
            onEditClick={() => {
              if (products.length === 0) {
                alert("No products available");
                return;
              }

              setShowEditModal(true);
            }}
            onDeleteClick={() => {
              if (products.length === 0) {
                alert("No products available");
                return;
              }

              setShowDeleteModal(true);
            }}
          />

          <div className="catalog-main">
            <ProductToolbar
              search={search}
              onSearchChange={setSearch}
              sortBy={sortBy}
              onSortChange={setSortBy}
              resultCount={filteredProducts.length}
              resultCount={filteredProducts.length}
              onAddClick={() => setShowAddModal(true)}
              onEditClick={() => {
               if (products.length === 0) {
                alert("No products available");
                return;
              }
              setShowEditModal(true);
                }}
              onDeleteClick={() => {
              if (products.length === 0) {
               alert("No products available");
              return;
              }
              setShowDeleteModal(true);
              }}
           />

            {loading ? (
              <LoadingGrid />
            ) : (
              <ProductGrid
                products={filteredProducts}
                onView={setSelectedProduct}
                onAddToCart={handleAddToCart}
                cartItems={cartItems}
              />
            )}
          </div>
        </section>
      </main>

      <Footer />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        inCart={cartItems.some(
          (item) => item._id === selectedProduct?._id
        )}
      />

      <AddProductModal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSave={handleAddProduct}
      />

      <EditProductModal
        open={showEditModal}
        onClose={() => setShowEditModal(false)}
        products={products}
        onSave={handleEditProduct}
      />

      <DeleteProductModal
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        products={products}
        onDelete={handleDeleteProduct}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onRemove={handleRemoveFromCart}
        total={cartTotal}
      />
    </div>
  );
}
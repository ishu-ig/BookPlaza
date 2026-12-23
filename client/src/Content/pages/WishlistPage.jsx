"use client";
import React, { useEffect, useState } from "react";
import HeroSection from "../Components/HeroSection";
import { useDispatch, useSelector } from "react-redux";
import { deleteWishlist, getWishlist } from "../Redux/ActionCreartors/WishlistActionCreators";
import { createCart, getCart } from "../Redux/ActionCreartors/CartActionCreators";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState([]);
  const WishlistStateData = useSelector((state) => state.WishlistStateData);
  const CartStateData = useSelector((state) => state.CartStateData || []);
  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(() => {
    dispatch(getWishlist());
    dispatch(getCart());
  }, [dispatch]);

  useEffect(() => {
    setWishlist(WishlistStateData || []);
  }, [WishlistStateData]);

  function deleteRecord(_id) {
    if (window.confirm("Remove this book from your wishlist?")) {
      dispatch(deleteWishlist({ _id }));
    }
  }

  async function handleQuickAddToCart(e, book) {
    e.preventDefault();
    if (!book?._id) return;
    const userid = localStorage.getItem("userid");
    if (!userid) {
      router.push("/login");
      return;
    }

    const price = book.formatPricing?.[0]?.finalPrice || book.finalPrice || book.basePrice || 0;
    await dispatch(
      createCart({
        user: userid,
        book: book._id,
        qty: 1,
        total: price,
      })
    );
    router.push("/cart");
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,500;1,600&family=Outfit:wght@300;400;500;600;700&display=swap');

        .wl-wrapper {
          background: #FAF8F5;
          min-height: 70vh;
          padding: 48px 20px 80px;
          font-family: 'Outfit', sans-serif;
        }

        .wl-container {
          max-width: 1160px;
          margin: 0 auto;
        }

        .wl-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
          margin-bottom: 32px;
          padding-bottom: 20px;
          border-bottom: 1.5px solid #EBE4D8;
        }

        .wl-title-area h2 {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(24px, 3.5vw, 36px);
          font-weight: 700;
          color: #1A1208;
          margin: 0 0 4px;
        }
        .wl-title-area h2 em {
          font-style: italic;
          color: #C8922A;
        }

        .wl-count-text {
          font-size: 13.5px;
          color: #7C6A52;
          margin: 0;
        }

        .wl-back-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #FFFFFF;
          border: 1.5px solid #D5CEC4;
          padding: 9px 20px;
          border-radius: 100px;
          color: #1A1208;
          font-size: 13px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.2s ease;
        }
        .wl-back-btn:hover {
          background: #C8922A;
          border-color: #C8922A;
          color: #FFFFFF;
          text-decoration: none;
          transform: translateY(-2px);
        }

        /* Desktop Table Card */
        .wl-table-card {
          background: #FFFFFF;
          border: 1.5px solid #EBE4D8;
          border-radius: 18px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(26,18,8,0.04);
        }

        .wl-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .wl-table thead th {
          background: #1A1208;
          color: #E8D5B0;
          font-family: 'Outfit', sans-serif;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 16px 20px;
          border: none;
        }

        .wl-table tbody tr {
          border-bottom: 1px solid #F0EAE1;
          transition: background 0.2s ease;
        }
        .wl-table tbody tr:last-child {
          border-bottom: none;
        }
        .wl-table tbody tr:hover {
          background: #FDFAF5;
        }

        .wl-table td {
          padding: 18px 20px;
          vertical-align: middle;
        }

        .wl-book-img {
          width: 60px;
          height: 80px;
          object-fit: cover;
          border-radius: 8px;
          border: 1px solid #EBE4D8;
          box-shadow: 0 2px 8px rgba(0,0,0,0.06);
          background: #FAF8F5;
        }

        .wl-book-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 16px;
          font-weight: 700;
          color: #1A1208;
          text-decoration: none;
          display: block;
          margin-bottom: 4px;
          transition: color 0.2s;
        }
        .wl-book-title:hover {
          color: #C8922A;
          text-decoration: none;
        }

        .wl-author-badge {
          display: inline-block;
          font-size: 12px;
          color: #7C6A52;
          background: #F4EFEA;
          padding: 3px 10px;
          border-radius: 100px;
          font-weight: 500;
        }

        .wl-price {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 18px;
          font-weight: 700;
          color: #1A1208;
        }

        .wl-stock-badge {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 11px;
          font-weight: 700;
          padding: 4px 12px;
          border-radius: 100px;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }
        .wl-stock-in {
          background: #EAF6F1;
          color: #0D7A50;
          border: 1px solid #B8E4D0;
        }
        .wl-stock-out {
          background: #FFF0F4;
          color: #C0183B;
          border: 1px solid #FBCED8;
        }

        .wl-action-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: linear-gradient(135deg, #C8922A 0%, #A87520 100%);
          color: #1A1208;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          padding: 9px 18px;
          border-radius: 100px;
          border: none;
          cursor: pointer;
          text-decoration: none;
          transition: all 0.2s ease;
          box-shadow: 0 4px 12px rgba(200,146,42,0.25);
          white-space: nowrap;
        }
        .wl-action-btn:hover {
          background: linear-gradient(135deg, #E0A638 0%, #C8922A 100%);
          transform: translateY(-2px);
          color: #1A1208;
          text-decoration: none;
          box-shadow: 0 6px 18px rgba(200,146,42,0.4);
        }

        .wl-del-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #FFF0F4;
          border: 1px solid #FBCED8;
          color: #C0183B;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .wl-del-btn:hover {
          background: #C0183B;
          color: #FFFFFF;
          transform: scale(1.08);
        }

        /* Mobile Cards */
        .wl-mobile-card {
          background: #FFFFFF;
          border: 1.5px solid #EBE4D8;
          border-radius: 16px;
          padding: 16px;
          margin-bottom: 14px;
          box-shadow: 0 2px 10px rgba(26,18,8,0.03);
        }

        .wl-empty {
          text-align: center;
          padding: 64px 20px;
          background: #FFFFFF;
          border: 1.5px solid #EBE4D8;
          border-radius: 20px;
          max-width: 540px;
          margin: 0 auto;
        }
        .wl-empty-icon {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: #FAF3E8;
          border: 2px solid #E8D5B0;
          color: #C8922A;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
          margin: 0 auto 20px;
        }
        .wl-empty h3 {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 22px;
          font-weight: 700;
          color: #1A1208;
          margin-bottom: 8px;
        }
        .wl-empty p {
          font-size: 14px;
          color: #7C6A52;
          margin-bottom: 24px;
        }
      `}</style>

      <HeroSection title="My Saved Wishlist" />

      <main className="wl-wrapper">
        <div className="wl-container">
          <div className="wl-header">
            <div className="wl-title-area">
              <h2>
                Curated <em>Saved Titles</em>
              </h2>
              <p className="wl-count-text">
                {wishlist.length} {wishlist.length === 1 ? "book" : "books"} waiting in your personal library
              </p>
            </div>
            {wishlist.length > 0 && (
              <Link href="/shop" className="wl-back-btn">
                <i className="fa-solid fa-arrow-left" />
                <span>Continue Browsing</span>
              </Link>
            )}
          </div>

          {wishlist.length === 0 ? (
            <div className="wl-empty">
              <div className="wl-empty-icon">
                <i className="fa-regular fa-heart" />
              </div>
              <h3>Your Wishlist is Empty</h3>
              <p>Explore our library and click the heart icon on any title to save it for later.</p>
              <Link href="/shop" className="wl-action-btn" style={{ display: "inline-flex" }}>
                <i className="fa-solid fa-book-open" />
                <span>Explore Books</span>
              </Link>
            </div>
          ) : (
            <>
              {/* Desktop Table */}
              <div className="d-none d-md-block wl-table-card">
                <table className="wl-table">
                  <thead>
                    <tr>
                      <th style={{ width: "90px" }}>Book</th>
                      <th>Title &amp; Author</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Action</th>
                      <th style={{ width: "60px", textAlign: "center" }}>Remove</th>
                    </tr>
                  </thead>
                  <tbody>
                    {wishlist.map((item) => {
                      const book = item.book || {};
                      const bookPrice =
                        book.formatPricing?.[0]?.finalPrice ||
                        book.finalPrice ||
                        book.basePrice ||
                        0;

                      return (
                        <tr key={item._id}>
                          <td>
                            <Link href={`/product/${book._id}`}>
                              <img
                                src={book.pic}
                                alt={book.title || "Book"}
                                className="wl-book-img"
                              />
                            </Link>
                          </td>
                          <td>
                            <Link href={`/product/${book._id}`} className="wl-book-title">
                              {book.title || "Untitled Book"}
                            </Link>
                            <span className="wl-author-badge">
                              {book.author || "Unknown Author"}
                            </span>
                          </td>
                          <td>
                            <span style={{ fontSize: "13px", color: "#5C4D3E", fontWeight: 500 }}>
                              {book.category?.name || book.category || "General"}
                            </span>
                          </td>
                          <td>
                            <span className="wl-price">₹{bookPrice}</span>
                          </td>
                          <td>
                            <span
                              className={`wl-stock-badge ${
                                book.stock === 0 ? "wl-stock-out" : "wl-stock-in"
                              }`}
                            >
                              <i
                                className={`fa-solid ${
                                  book.stock === 0 ? "fa-circle-xmark" : "fa-circle-check"
                                }`}
                              />
                              {book.stock === 0 ? "Out of Stock" : `${book.stock ?? "In"} Stock`}
                            </span>
                          </td>
                          <td>
                            <button
                              type="button"
                              className="wl-action-btn"
                              onClick={(e) => handleQuickAddToCart(e, book)}
                            >
                              <i className="fa-solid fa-cart-shopping" />
                              <span>Add to Cart</span>
                            </button>
                          </td>
                          <td style={{ textAlign: "center" }}>
                            <button
                              type="button"
                              className="wl-del-btn"
                              onClick={() => deleteRecord(item._id)}
                              title="Remove from wishlist"
                              aria-label="Remove"
                            >
                              <i className="fa-solid fa-trash-can" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="d-block d-md-none">
                {wishlist.map((item) => {
                  const book = item.book || {};
                  const bookPrice =
                    book.formatPricing?.[0]?.finalPrice ||
                    book.finalPrice ||
                    book.basePrice ||
                    0;

                  return (
                    <div key={item._id} className="wl-mobile-card">
                      <div className="d-flex gap-3 mb-3">
                        <Link href={`/product/${book._id}`}>
                          <img
                            src={book.pic}
                            alt={book.title || "Book"}
                            className="wl-book-img"
                          />
                        </Link>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <Link href={`/product/${book._id}`} className="wl-book-title">
                            {book.title || "Untitled Book"}
                          </Link>
                          <p style={{ margin: "0 0 6px", fontSize: "12px", color: "#7C6A52" }}>
                            {book.author || "Unknown Author"}
                          </p>
                          <div className="d-flex align-items-center justify-content-between">
                            <span className="wl-price">₹{bookPrice}</span>
                            <span
                              className={`wl-stock-badge ${
                                book.stock === 0 ? "wl-stock-out" : "wl-stock-in"
                              }`}
                            >
                              {book.stock === 0 ? "Out of Stock" : "In Stock"}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="d-flex gap-2">
                        <button
                          type="button"
                          className="wl-action-btn"
                          style={{ flex: 1, justifyContent: "center" }}
                          onClick={(e) => handleQuickAddToCart(e, book)}
                        >
                          <i className="fa-solid fa-cart-shopping" />
                          <span>Add to Cart</span>
                        </button>
                        <button
                          type="button"
                          className="wl-del-btn"
                          onClick={() => deleteRecord(item._id)}
                          title="Remove"
                          aria-label="Remove"
                        >
                          <i className="fa-solid fa-trash-can" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </main>
    </>
  );
}
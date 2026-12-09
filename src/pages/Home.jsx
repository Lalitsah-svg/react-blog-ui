import { useEffect, useState } from "react";
import { Link } from "react-router";

import BlogCard from "../components/BlogCard";
import heroImage from "../assets/hero.png";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:3000"}/api/posts`;

function Home() {
  const [posts, setPosts] = useState([]);

  const [search, setSearch] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const [category, setCategory] = useState("All");

  const [page, setPage] = useState(1);
  const [limit] = useState(5);

  const [pagination, setPagination] = useState({
    page: 1,
    limit: 5,
    total: 0,
    totalPages: 0
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [createLoading, setCreateLoading] = useState(false);
  const [createMessage, setCreateMessage] = useState("");
  const [createError, setCreateError] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    author: "Lalit Kumar"
  });

  // Convert API post into BlogCard format
  const mapPostToBlog = (post) => ({
    id: post.id,
    title: post.title,
    content: [post.content],
    excerpt: post.content,
    category: "Technology",
    author: post.author_name || post.author || "Anonymous",
    date: post.created_at || post.createdAt,
    readTime: "3 min read",
    image: heroImage,
    tags: ["React", "API"],
    featured: post.id === 1
  });

  // Load posts with server-side search + pagination
  const loadPosts = async (currentPage = 1, currentSearch = "") => {
    try {
      setLoading(true);
      setError("");

      const params = new URLSearchParams({
        page: currentPage,
        limit: limit,
        search: currentSearch.trim()
      });

      const response = await fetch(`${API_URL}?${params}`);

      if (!response.ok) {
        throw new Error("Failed to load blog posts.");
      }

      const result = await response.json();

      if (!result.success) {
        throw new Error(
          result.message || "Failed to load blog posts."
        );
      }

      const formattedPosts = result.data.map(mapPostToBlog);

      setPosts(formattedPosts);
      setPagination(result.pagination);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  // Load posts when page or submitted search changes
  useEffect(() => {
    loadPosts(page, searchQuery);
  }, [page, searchQuery]);

  // Search button
  const handleSearch = () => {
    setPage(1);
    setSearchQuery(search);
  };

  // Clear search
  const handleClearSearch = () => {
    setSearch("");
    setSearchQuery("");
    setPage(1);
  };

  // Search with Enter key
  const handleSearchKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  // Input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Create post
  const handleCreatePost = async (e) => {
    e.preventDefault();

    setCreateMessage("");
    setCreateError("");

    if (
      !formData.title.trim() ||
      !formData.content.trim()
    ) {
      setCreateError("Title and content are required.");
      return;
    }

    try {
      setCreateLoading(true);

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title: formData.title.trim(),
          content: formData.content.trim(),
          authorId: 1
        })
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to create post."
        );
      }

      setCreateMessage("Post created successfully.");

      setFormData({
        title: "",
        content: "",
        author: "Lalit Kumar"
      });

      setShowCreateForm(false);

      // Reload current page with current search
      await loadPosts(page, searchQuery);
    } catch (err) {
      setCreateError(
        err.message || "Something went wrong."
      );
    } finally {
      setCreateLoading(false);
    }
  };

  // Categories
  const categories = [
    "All",
    ...new Set(posts.map((blog) => blog.category))
  ];

  // Category filtering is client-side.
  // Search itself is handled by the backend.
  const filteredPosts =
    category === "All"
      ? posts
      : posts.filter(
          (blog) => blog.category === category
        );

  const featuredPost = posts.find(
    (blog) => blog.featured
  );

  return (
    <main className="home-page">

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-content">

          <span className="eyebrow">
            WELCOME TO OUR BLOG
          </span>

          <h1>
            Ideas, stories &amp;
            <br />
            <span>inspiration.</span>
          </h1>

          <p>
            Discover thoughtful articles, practical insights,
            and fresh perspectives from our community.
          </p>

          <div className="hero-actions">
            <Link to="/about" className="primary-button">
              Explore Blog
            </Link>

            <button
              className="secondary-button"
              onClick={() =>
                setShowCreateForm(true)
              }
            >
              Create Post
            </button>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <img
            src={heroImage}
            alt="Blog hero"
            className="hero-image"
          />
        </div>
      </section>

      {/* CREATE POST FORM */}
      {showCreateForm && (
        <section className="create-post-section">
          <div className="create-post-card">

            <div className="create-post-header">
              <div>
                <span className="eyebrow">
                  NEW ARTICLE
                </span>

                <h2>Create a Post</h2>
              </div>

              <button
                type="button"
                className="close-button"
                onClick={() =>
                  setShowCreateForm(false)
                }
              >
                ×
              </button>
            </div>

            <form onSubmit={handleCreatePost}>

              <div className="form-group">
                <label htmlFor="title">
                  Title
                </label>

                <input
                  id="title"
                  name="title"
                  type="text"
                  placeholder="Enter post title"
                  value={formData.title}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="content">
                  Content
                </label>

                <textarea
                  id="content"
                  name="content"
                  rows="6"
                  placeholder="Write your post..."
                  value={formData.content}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="author">
                  Author
                </label>

                <input
                  id="author"
                  name="author"
                  type="text"
                  value={formData.author}
                  onChange={handleInputChange}
                />
              </div>

              {createError && (
                <p className="error-message">
                  {createError}
                </p>
              )}

              {createMessage && (
                <p className="success-message">
                  {createMessage}
                </p>
              )}

              <button
                type="submit"
                className="primary-button"
                disabled={createLoading}
              >
                {createLoading
                  ? "Creating..."
                  : "Publish Post"}
              </button>
            </form>
          </div>
        </section>
      )}

      {/* FEATURED POST */}
      {featuredPost && (
        <section className="featured-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                FEATURED
              </span>

              <h2>Editor's Pick</h2>
            </div>
          </div>

          <BlogCard blog={featuredPost} />
        </section>
      )}

      {/* BLOG SECTION */}
      <section className="blog-section">

        <div className="section-heading">
          <div>
            <span className="eyebrow">
              LATEST STORIES
            </span>

            <h2>Explore Articles</h2>
          </div>

          <span className="post-count">
            {pagination.total} stories
          </span>
        </div>

        {/* SEARCH + CATEGORY */}
        <div className="blog-controls">

          <div className="search-wrapper">
            <input
              type="text"
              placeholder="Search stories..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              onKeyDown={handleSearchKeyDown}
            />

            <button
              type="button"
              className="search-button"
              onClick={handleSearch}
            >
              Search
            </button>

            {search && (
              <button
                type="button"
                className="clear-search-button"
                onClick={handleClearSearch}
              >
                Clear
              </button>
            )}
          </div>

          <div className="category-filter">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                className={
                  category === item
                    ? "active"
                    : ""
                }
                onClick={() =>
                  setCategory(item)
                }
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="loading-state">
            <p>Loading posts...</p>
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="error-state">
            <h3>Unable to load posts</h3>
            <p>{error}</p>

            <button
              type="button"
              className="primary-button"
              onClick={() =>
                loadPosts(page, searchQuery)
              }
            >
              Try Again
            </button>
          </div>
        )}

        {/* POSTS */}
        {!loading &&
          !error &&
          filteredPosts.length > 0 && (
            <div className="blog-grid">
              {filteredPosts.map((blog) => (
                <BlogCard
                  key={blog.id}
                  blog={blog}
                />
              ))}
            </div>
          )}

        {/* EMPTY */}
        {!loading &&
          !error &&
          filteredPosts.length === 0 && (
            <div className="empty-state">
              <span>⌕</span>

              <h3>
                No stories found
              </h3>

              <p>
                Try a different search term
                or category.
              </p>
            </div>
          )}

        {/* PAGINATION */}
        {!loading &&
          !error &&
          pagination.totalPages > 1 && (
            <div className="pagination">

              <button
                type="button"
                disabled={page <= 1}
                onClick={() =>
                  setPage(page - 1)
                }
              >
                ← Previous
              </button>

              <span>
                Page {pagination.page} of{" "}
                {pagination.totalPages}
              </span>

              <button
                type="button"
                disabled={
                  page >=
                  pagination.totalPages
                }
                onClick={() =>
                  setPage(page + 1)
                }
              >
                Next →
              </button>

            </div>
          )}

      </section>

    </main>
  );
}

export default Home;
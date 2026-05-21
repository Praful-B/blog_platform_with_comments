import { useEffect, useState } from "react";

const API_URL = "/api";

function App() {
  const [view, setView] = useState("login");
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("blog_token");
    const username = localStorage.getItem("blog_username");
    return token && username ? { token, username } : null;
  });
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [newPost, setNewPost] = useState({ title: "", body: "" });
  const [comments, setComments] = useState({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      const response = await fetch(`${API_URL}/posts`);
      const data = await response.json();
      if (response.ok) {
        setPosts(data.data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleAuth = async (event) => {
    event.preventDefault();
    const endpoint = view === "login" ? "login" : "register";
    const body =
      view === "login" ? { email: form.email, password: form.password } : form;

    const response = await fetch(`${API_URL}/auth/${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    if (!response.ok) {
      setMessage(data.message);
      return;
    }

    if (data.data.token) {
      localStorage.setItem("blog_token", data.data.token);
      localStorage.setItem("blog_username", data.data.user.username);
      setUser({ token: data.data.token, username: data.data.user.username });
      setMessage("Welcome " + data.data.user.username);
      setForm({ username: "", email: "", password: "" });
    } else {
      setMessage("Registration successful. Please log in.");
      setView("login");
      setForm({ username: "", email: "", password: "" });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("blog_token");
    localStorage.removeItem("blog_username");
    setUser(null);
    setMessage("Logged out successfully");
  };

  const handleCreatePost = async (event) => {
    event.preventDefault();
    if (!user) {
      setMessage("Please login to create a post.");
      return;
    }

    const response = await fetch(`${API_URL}/posts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${user.token}`,
      },
      body: JSON.stringify(newPost),
    });

    const data = await response.json();
    if (!response.ok) {
      setMessage(data.message);
      return;
    }

    setMessage("Post created successfully");
    setNewPost({ title: "", body: "" });
    loadPosts();
  };

  const handleAddComment = async (postId) => {
    if (!user) {
      setMessage("Please login to comment.");
      return;
    }

    const text = comments[postId] || "";
    if (!text.trim()) {
      setMessage("Comment cannot be empty.");
      return;
    }

    const response = await fetch(`${API_URL}/posts/${postId}/comments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${user.token}`,
      },
      body: JSON.stringify({ text }),
    });

    const data = await response.json();
    if (!response.ok) {
      setMessage(data.message);
      return;
    }

    setMessage("Comment added");
    setComments((current) => ({ ...current, [postId]: "" }));
    loadPosts();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8 flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-lg sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
              Blog platform
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">
              Clean posts, user auth, comments
            </h1>
            <p className="mt-2 text-slate-600">
              A simple MERN app with authentication and comment support.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:items-end">
            {user ? (
              <>
                <p className="text-slate-700">
                  Signed in as{" "}
                  <span className="font-semibold">{user.username}</span>
                </p>
                <button
                  className="rounded-full bg-slate-900 px-4 py-2 text-white transition hover:bg-slate-700"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="flex flex-wrap gap-2">
                <button
                  className="rounded-full bg-slate-900 px-4 py-2 text-white transition hover:bg-slate-700"
                  onClick={() => setView("login")}
                >
                  Login
                </button>
                <button
                  className="rounded-full border border-slate-300 bg-white px-4 py-2 text-slate-900 transition hover:bg-slate-100"
                  onClick={() => setView("register")}
                >
                  Register
                </button>
              </div>
            )}
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-[380px_minmax(0,1fr)]">
          <section className="space-y-6">
            <div className="rounded-3xl bg-white p-6 shadow-lg">
              <h2 className="mb-4 text-xl font-semibold">
                {view === "login" ? "Login" : "Register"}
              </h2>
              <form className="space-y-4" onSubmit={handleAuth}>
                {view === "register" && (
                  <label className="block">
                    <span className="text-sm font-medium text-slate-700">
                      Username
                    </span>
                    <input
                      value={form.username}
                      onChange={(e) =>
                        setForm({ ...form, username: e.target.value })
                      }
                      className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-500"
                      placeholder="Type a username"
                    />
                  </label>
                )}

                <label className="block">
                  <span className="text-sm font-medium text-slate-700">
                    Email
                  </span>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-500"
                    placeholder="your@email.com"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-medium text-slate-700">
                    Password
                  </span>
                  <input
                    type="password"
                    value={form.password}
                    onChange={(e) =>
                      setForm({ ...form, password: e.target.value })
                    }
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-500"
                    placeholder="Type a password"
                  />
                </label>

                <button
                  className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-white transition hover:bg-slate-700"
                  type="submit"
                >
                  {view === "login" ? "Login" : "Create Account"}
                </button>
              </form>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-lg">
              <h2 className="mb-4 text-xl font-semibold">Quick notes</h2>
              <ul className="space-y-3 text-slate-600">
                <li>Use registration to create an account.</li>
                <li>Logged in users can add posts and comments.</li>
                <li>All data persists in MongoDB.</li>
              </ul>
            </div>
          </section>

          <section className="space-y-6">
            <div className="rounded-3xl bg-white p-6 shadow-lg">
              <h2 className="mb-4 text-xl font-semibold">Create a new post</h2>
              <form className="space-y-4" onSubmit={handleCreatePost}>
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">
                    Title
                  </span>
                  <input
                    value={newPost.title}
                    onChange={(e) =>
                      setNewPost({ ...newPost, title: e.target.value })
                    }
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-500"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">
                    Body
                  </span>
                  <textarea
                    value={newPost.body}
                    onChange={(e) =>
                      setNewPost({ ...newPost, body: e.target.value })
                    }
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-500"
                    rows="5"
                  />
                </label>
                <button
                  className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-white transition hover:bg-slate-700"
                  type="submit"
                >
                  Publish
                </button>
              </form>
            </div>

            {message && (
              <div className="rounded-3xl bg-slate-900 p-4 text-slate-100 shadow-lg">
                <p>{message}</p>
              </div>
            )}

            <div className="space-y-4">
              {posts.map((post) => (
                <article
                  key={post._id}
                  className="overflow-hidden rounded-3xl bg-white p-6 shadow-lg"
                >
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900">
                        {post.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">
                        By {post.author?.username || "Unknown"}
                      </p>
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
                      {new Date(post.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-slate-700">{post.body}</p>

                  <div className="mt-6">
                    <h4 className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">
                      Comments
                    </h4>
                    <div className="mt-3 space-y-3">
                      {post.comments.length ? (
                        post.comments.map((comment) => (
                          <div
                            key={comment._id}
                            className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
                          >
                            <p className="text-sm text-slate-700">
                              {comment.text}
                            </p>
                            <p className="mt-2 text-xs text-slate-500">
                              {comment.author}
                            </p>
                          </div>
                        ))
                      ) : (
                        <p className="text-sm text-slate-500">
                          No comments yet.
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    <textarea
                      value={comments[post._id] || ""}
                      onChange={(e) =>
                        setComments((current) => ({
                          ...current,
                          [post._id]: e.target.value,
                        }))
                      }
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-500"
                      rows="3"
                      placeholder="Write a comment..."
                    />
                    <button
                      className="rounded-2xl bg-slate-900 px-4 py-3 text-white transition hover:bg-slate-700"
                      type="button"
                      onClick={() => handleAddComment(post._id)}
                    >
                      Add comment
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default App;

// Logout component or function
export const logoutUser = async () => {
  try {
    // Call logout endpoint to destroy session on server
    await API.post("/auth/logout");
  } catch (error) {
    console.error("Logout error:", error);
  } finally {
    // Clear client-side storage
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    
    // Dispatch event for other components to listen to
    window.dispatchEvent(new Event("logout"));
    
    // Redirect to login page
    window.location.href = "/login";
  }
};

// Usage in a component (e.g., in Navbar/Dashboard)
const Navbar = () => {
  const handleLogout = async () => {
    await logoutUser();
    toast.success("Logged out successfully");
  };

  return (
    <button 
      onClick={handleLogout}
      className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
    >
      Logout
    </button>
  );
};
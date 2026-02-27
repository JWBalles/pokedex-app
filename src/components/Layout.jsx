function Layout({ children }) {
  return (
    <div className="container">
      <h1 className="title">React Pokédex</h1>
      {children}
    </div>
  );
}

export default Layout;
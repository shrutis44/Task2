import { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LuHotel, LuSearch, LuMenu, LuX } from 'react-icons/lu';

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      navigate(`/hotels?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <NavLink to="/" className="navbar-brand" onClick={() => setIsMenuOpen(false)}>
        <LuHotel />
        <span>StayScape</span>
      </NavLink>

      <div className={`navbar-links ${isMenuOpen ? 'open' : ''}`}>
        <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>
          Home
        </NavLink>
        <NavLink to="/hotels" className={({ isActive }) => isActive ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>
          Hotels
        </NavLink>
        <div className="navbar-search">
          <LuSearch />
          <input
            type="text"
            placeholder="Search hotels..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearch}
          />
        </div>
      </div>

      <button className="navbar-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
        {isMenuOpen ? <LuX /> : <LuMenu />}
      </button>
    </nav>
  );
};

export default Navbar;

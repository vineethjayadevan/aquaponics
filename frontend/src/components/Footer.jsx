const Footer = () => {
  return (
    <footer>
      <div className="container">
        <p>&copy; {new Date().getFullYear()} AquaShop. All Rights Reserved.</p>
        <p style={{ fontSize: '0.8rem', marginTop: '10px' }}>
          Sustainable Aquaponics Ecommerce Platform
        </p>
      </div>
    </footer>
  );
};

export default Footer;

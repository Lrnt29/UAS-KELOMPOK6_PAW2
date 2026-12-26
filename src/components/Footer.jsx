const currentYear = new Date().getFullYear()

const Footer = () => {
  return (
    <footer className="footer footer-center bg-base-200 text-base-content p-4 text-sm">
      <p>
        Copyright © {currentYear} - Katalog Resep, Pengembangan Aplikasi Web
      </p>
    </footer>
  )
}

export default Footer

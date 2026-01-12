import React from 'react'

const Footer = () => {
  return (
    <footer>
        <div class="container">
            <div class="row">
                <div class="col-md-4 mb-4">
                    <h5 class="footer-title">Mollis-Luxe</h5>
                    <p>Premium fashion for the modern individual. Experience luxury, comfort, and style with our exclusive collections.</p>
                    <div class="social-icons mt-4">
                        <a href="#"><i class="fab fa-facebook-f"></i></a>
                        <a href="#"><i class="fab fa-twitter"></i></a>
                        <a href="#"><i class="fab fa-instagram"></i></a>
                        <a href="#"><i class="fab fa-pinterest"></i></a>
                    </div>
                </div>
                <div class="col-md-2 mb-4">
                    <h5 class="footer-title">Shop</h5>
                    <div class="footer-links">
                        <a href="#">New Arrivals</a>
                        <a href="#">Best Sellers</a>
                        <a href="#">Sale</a>
                        <a href="#">Collections</a>
                    </div>
                </div>
                <div class="col-md-2 mb-4">
                    <h5 class="footer-title">Help</h5>
                    <div class="footer-links">
                        <a href="#">Customer Service</a>
                        <a href="#">Size Guide</a>
                        <a href="#">Returns</a>
                        <a href="#">Shipping Info</a>
                    </div>
                </div>
                <div class="col-md-4 mb-4">
                    <h5 class="footer-title">Newsletter</h5>
                    <p>Subscribe to our newsletter for exclusive offers and updates.</p>
                    <div class="input-group mb-3">
                        <input type="email" class="form-control" placeholder="Your email address"/>
                        <button class="btn btn-auth" type="button">Subscribe</button>
                    </div>
                </div>
            </div>
            <div class="text-center pt-3 border-top border-secondary">
                <p>&copy; 2025 Mollis-Luxe. All rights reserved.</p>
            </div>
        </div>
    </footer>
  )
}

export default Footer
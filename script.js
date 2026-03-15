let user = prompt("Enter your name:");
let username=document.querySelector(".user");
username.innerHTML="Welcome, " + user + "!";


// Smooth scroll to booking section
function scrollToBooking() {
    const bookingSection = document.getElementById('services');
    bookingSection.scrollIntoView({ block: "nearest", behavior: 'smooth' });
}



let cart = [];

function toggleCart(button) {
    const serviceName = button.dataset.service;
    const price = Number(button.dataset.price);

    // If already in cart, remove it
    const existingItem = cart.find(item => item.name === serviceName);
    if (existingItem) {
        cart = cart.filter(item => item.id !== existingItem.id);
        button.textContent = 'Add to Cart';
        updateCartDisplay();
        return;
    }

    // Add new item
    const item = {
        name: serviceName,
        price: price,
        id: Date.now()
    };

    cart.push(item);
    updateCartDisplay();

    // Show confirmation
    alert(`${serviceName} added to cart!`);
}

function updateCartDisplay() {
    const cartItemsDiv = document.getElementById('cartItems');
    const cartTotalSpan = document.getElementById('cartTotal');

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p>No items in cart</p>';
        cartTotalSpan.textContent = '0.00';
        updateServiceButtons();
        return;
    }

    let html = '';
    let total = 0;

    cart.forEach(item => {
        html += ` ${item.name} - $${item.price.toFixed(2)}  <button style="margin-left: 200px; margin-top: 0.5rem; padding: 0.3rem 0.8rem; background-color: #e74c3c; color: white; border: none; border-radius: 3px; cursor: pointer;" onclick="removeFromCart(${item.id})">Remove</button><br>`;
        total += item.price;
    });

    cartItemsDiv.innerHTML = html;
    cartTotalSpan.textContent = total.toFixed(2);

    updateServiceButtons();
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCartDisplay();
}

function clearCart() {
    cart = [];
    updateCartDisplay();
}

function updateServiceButtons() {
    const serviceButtons = document.querySelectorAll('.services-section button[data-service]');

    serviceButtons.forEach(button => {
        const serviceName = button.dataset.service;
        const inCart = cart.some(item => item.name === serviceName);
        button.textContent = inCart ? 'Remove from Cart' : 'Add to Cart';
    });
}

// Ensure buttons are correct on load
document.addEventListener('DOMContentLoaded', updateServiceButtons);

// Initialize EmailJS (replace with your actual public key)
(function() {
    emailjs.init("_0Y3LVrgKeaCAbDi3");
    console.log('EmailJS initialized');
})();

// Handle booking form submission
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('bookingForm').addEventListener('submit', function(event) {
        event.preventDefault();
        
        const customerName = document.getElementById('customerName').value;
        const customerEmail = document.getElementById('customerEmail').value;
        const customerPhone = document.getElementById('customerPhone').value;
        
        console.log('Form submitted with:', { customerName, customerEmail, customerPhone });
    
    // Prepare email parameters
    const templateParams = {
        to_email: customerEmail,
        from_name: 'LaundryPro',
        to_name: customerName,
        message: 'Thank you for choosing us! Your booking has been confirmed. We will contact you soon at ' + customerPhone + '.'
    };
    
    console.log('Sending email with params:', templateParams);
    
    // Send email using EmailJS (replace with your service and template IDs)
    emailjs.send('service_io8io9f', 'template_50h97qo', templateParams)
        .then(function(response) {
            console.log('Email sent successfully:', response);
            alert('Thank you for your booking! A confirmation email has been sent to ' + customerEmail);
            // Clear the form
            document.getElementById('bookingForm').reset();
            // Clear the cart
            clearCart();
        }, function(error) {
            console.error('EmailJS error details:', error);
            alert('There was an error sending the email. Please check the console (F12) for details and try again.');
        });
    });
});
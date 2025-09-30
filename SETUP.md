# Sea Robots Tunisia - Setup Guide

This guide will help you set up the Sea Robots Tunisia marketplace locally using XAMPP and prepare it for database integration.

## Prerequisites

- **Node.js** (v16 or higher)
- **XAMPP** (latest version)
- **Git** (for cloning the repository)
- **Code Editor** (VS Code recommended)

## Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/sea-robots-tunisia.git
cd sea-robots-tunisia
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## XAMPP Setup

### 1. Install XAMPP

1. Download XAMPP from [https://www.apachefriends.org/](https://www.apachefriends.org/)
2. Install XAMPP in your preferred directory (e.g., `C:\xampp` on Windows)
3. Start XAMPP Control Panel
4. Start **Apache** and **MySQL** services

### 2. Configure Apache (optional for serving backend under `http://localhost/ai_bot_marketplace/backend`)

1. Open XAMPP Control Panel
2. Click **Config** next to Apache
3. Select **Apache (httpd.conf)**
4. Ensure the project is inside `C:/xampp/htdocs/` or create an Alias. Simplest: copy or symlink the `backend/` folder to `C:/xampp/htdocs/ai_bot_marketplace/backend/`
5. Make sure `AllowOverride All` is enabled for that directory to allow `.htaccess` headers.
6. Save and restart Apache.

### 3. Database Setup

#### Create Database

1. Open your browser and go to `http://localhost/phpmyadmin`
2. Click **New** to create a new database
3. Name it `sea_robots_db`
4. Set collation to `utf8mb4_unicode_ci`
5. Click **Create**

#### Import Database Schema

Run the following SQL commands in phpMyAdmin (or import `database/schema.sql` then `database/sample_data.sql`):

```sql
-- Create users table
CREATE TABLE `users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL UNIQUE,
  `password` varchar(255) NOT NULL,
  `role` enum('user','admin') DEFAULT 'user',
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Create bots table
CREATE TABLE `bots` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `full_description` text NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `category` varchar(100) NOT NULL,
  `image_url` varchar(500) NOT NULL,
  `rating` decimal(3,2) DEFAULT 4.5,
  `reviews` int(11) DEFAULT 0,
  `features` json NOT NULL,
  `created_by` varchar(100) DEFAULT 'admin',
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Create cart_items table
CREATE TABLE `cart_items` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) NOT NULL,
  `bot_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL DEFAULT 1,
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`bot_id`) REFERENCES `bots`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Create orders table
CREATE TABLE `orders` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) NOT NULL,
  `total_amount` decimal(10,2) NOT NULL,
  `currency` varchar(3) DEFAULT 'USD',
  `payment_method` varchar(50) NOT NULL,
  `status` enum('pending','confirmed','shipped','delivered','cancelled') DEFAULT 'pending',
  `billing_info` json NOT NULL,
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Create order_items table
CREATE TABLE `order_items` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `order_id` int(11) NOT NULL,
  `bot_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`order_id`) REFERENCES `orders`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`bot_id`) REFERENCES `bots`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert sample data
INSERT INTO `users` (`name`, `email`, `password`, `role`) VALUES
('Admin User', 'admin@searobots.tn', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin'),
('John Doe', 'john@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user');

INSERT INTO `bots` (`name`, `description`, `full_description`, `price`, `category`, `image_url`, `features`) VALUES
('Underwater ROV Pro', 'Professional underwater inspection robot', 'Advanced ROV for deep-sea exploration and inspection with 4K camera and robotic arms.', 15000.00, 'ROV', 'https://images.unsplash.com/photo-1756967385885-0f20d517f72f', '["4K Camera", "Robotic Arms", "Depth 300m", "8-hour battery"]'),
('Surface USV Explorer', 'Autonomous surface vehicle for coastal monitoring', 'USV designed for environmental monitoring and data collection in coastal waters.', 25000.00, 'USV', 'https://images.unsplash.com/photo-1756967385885-0f20d517f72f', '["GPS Navigation", "Weather Station", "Solar Powered", "Data Logging"]'),
('Fisheries Monitor', 'Specialized robot for fisheries research', 'ROV optimized for marine biology research and fish population monitoring.', 12000.00, 'Research', 'https://images.unsplash.com/photo-1756967385885-0f20d517f72f', '["Bio-sensors", "Water Sampling", "Fish Tracking", "Research Tools"]');
```

## File Structure

```
sea-robots-tunisia/
├── src/
│   ├── components/          # Reusable UI components
│   ├── context/            # React contexts (Auth, Cart, Currency, Language)
│   ├── data/              # Mock data and constants
│   ├── pages/             # Page components
│   ├── types/             # TypeScript type definitions
│   └── styles/            # Global styles
├── public/                # Static assets
├── database/              # Database files and migrations
│   ├── schema.sql         # Database schema
│   ├── sample_data.sql    # Sample data
│   └── migrations/        # Database migrations
├── docs/                  # Documentation
│   ├── API.md            # API documentation
│   ├── DEPLOYMENT.md     # Deployment guide
│   └── CONTRIBUTING.md   # Contribution guidelines
└── setup/                # Setup scripts and configurations
    ├── xampp/            # XAMPP configuration files
    └── scripts/          # Setup automation scripts
```

## Database Integration (Future)

### PHP Backend Setup

1. Create a `backend/` directory in your project
2. Set up PHP files for API endpoints:

```php
// backend/config/database.php
<?php
$host = 'localhost';
$dbname = 'sea_robots_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    die("Connection failed: " . $e->getMessage());
}
?>
```

### API Endpoints Structure

```
/api/
├── auth/
│   ├── login.php
│   ├── register.php
│   └── logout.php
├── bots/
│   ├── index.php
│   ├── create.php
│   ├── update.php
│   └── delete.php
├── cart/
│   ├── add.php
│   ├── remove.php
│   └── clear.php
└── orders/
    ├── create.php
    └── history.php
```

## Environment Configuration

Create a `.env` file in your project root:

```env
# Database Configuration
DB_HOST=localhost
DB_NAME=sea_robots_db
DB_USER=root
DB_PASS=

# API Configuration
API_BASE_URL=http://localhost/api
JWT_SECRET=your-secret-key

# Application Settings
APP_NAME=Sea Robots Tunisia
APP_URL=http://localhost:5173
```

## Development Workflow

### 1. Frontend Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### 2. Database Development

```bash
# Access MySQL via command line
mysql -u root -p

# Import database schema
mysql -u root -p sea_robots_db < database/schema.sql

# Import sample data
mysql -u root -p sea_robots_db < database/sample_data.sql
```

## Deployment Options

### 1. Local Development
- Use XAMPP for local development
- Access via `http://localhost:5173`

### 2. Production Deployment
- **Frontend**: Deploy to Vercel, Netlify, or any static hosting
- **Backend**: Deploy to shared hosting, VPS, or cloud services
- **Database**: Use MySQL hosting services

### 3. Docker Setup (Optional)

```dockerfile
# Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev"]
```

## Troubleshooting

### Common Issues

1. **Port 5173 already in use**
   ```bash
   # Kill process using port 5173
   npx kill-port 5173
   ```

2. **XAMPP Apache won't start**
   - Check if port 80 is in use
   - Change Apache port in XAMPP config

3. **Database connection failed**
   - Verify MySQL is running in XAMPP
   - Check database credentials
   - Ensure database exists

4. **CORS errors**
   - Add CORS headers to PHP files
   - Configure proxy in Vite config

### Logs and Debugging

```bash
# Check XAMPP logs
# Windows: C:\xampp\apache\logs\error.log
# Linux/Mac: /opt/lampp/logs/error_log

# Check MySQL logs
# Windows: C:\xampp\mysql\data\*.err
# Linux/Mac: /opt/lampp/var/mysql/*.err
```

## Features Implemented

✅ **Multi-language Support** (English/French)
✅ **Responsive Design** (Mobile-first)
✅ **Currency Support** (TND, EUR, USD)
✅ **User Authentication** (Login/Register)
✅ **Shopping Cart** (Add/Remove items)
✅ **Product Management** (Admin panel)
✅ **Checkout Process** (Multiple payment methods)
✅ **User Dashboard** (Profile editing)
✅ **Interactive FAQ** (Collapsible)
✅ **Animated Timeline** (About page)

## Next Steps

1. **Database Integration**: Connect React app to PHP backend
2. **Payment Processing**: Integrate real payment gateways
3. **Email System**: Add email notifications
4. **File Upload**: Implement image upload for products
5. **Search & Filters**: Add advanced product filtering
6. **User Reviews**: Implement review system
7. **Order Tracking**: Add order status tracking

## Support

For issues and questions:
- Create an issue on GitHub
- Check the documentation in `/docs`
- Review the troubleshooting section above

## License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Happy Coding! 🚀**

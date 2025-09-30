# 🤖 Sea Robots Tunisia

A comprehensive marketplace for marine robotics solutions in Tunisia, featuring underwater ROVs, surface USVs, and specialized marine technology for research, commercial, and environmental applications.

![Sea Robots Tunisia](https://img.shields.io/badge/React-18.3.1-blue) ![Vite](https://img.shields.io/badge/Vite-6.3.5-646CFF) ![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.0+-38B2AC)

## 🌊 Features

### 🛒 **E-commerce Functionality**
- **Multi-currency Support**: TND, EUR, USD with real-time conversion
- **Shopping Cart**: Add/remove items with persistent storage
- **Checkout Process**: Multiple payment methods (Card, Bank Transfer, Cash on Delivery)
- **Order Management**: Complete order tracking and history

### 👤 **User Management**
- **Authentication**: Secure login/register system
- **User Dashboard**: Profile editing and order history
- **Admin Panel**: Product and user management
- **Role-based Access**: User and admin permissions

### 🌍 **Internationalization**
- **Multi-language**: English and French support
- **Currency Localization**: Region-specific pricing
- **Responsive Design**: Mobile-first approach

### 🎨 **Modern UI/UX**
- **Interactive Components**: Collapsible FAQ, animated timeline
- **Smooth Animations**: Scroll-triggered animations
- **Professional Design**: Clean, modern interface
- **Accessibility**: WCAG compliant components

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- XAMPP (for database setup)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/sea-robots-tunisia.git
   cd sea-robots-tunisia
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

## 🗄️ Database Setup

### XAMPP Configuration

1. **Start XAMPP services**
   - Start Apache and MySQL in XAMPP Control Panel

2. **Create database**
   ```sql
   CREATE DATABASE sea_robots_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

3. **Import schema**
   ```bash
   mysql -u root -p sea_robots_db < database/schema.sql
   ```

4. **Import sample data**
   ```bash
   mysql -u root -p sea_robots_db < database/sample_data.sql
   ```

### Database Structure

- **Users**: Authentication and profile management
- **Bots**: Product catalog with specifications
- **Cart Items**: Shopping cart functionality
- **Orders**: Order management and tracking
- **Reviews**: User feedback and ratings
- **Categories**: Product categorization
- **Settings**: System configuration

## 📁 Project Structure

```
sea-robots-tunisia/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── ui/             # Shadcn/ui components
│   │   ├── app/            # App-specific components
│   │   └── figma/          # Custom components
│   ├── context/            # React contexts
│   │   ├── contexts.ts     # Main context exports
│   │   └── LanguageContext.tsx
│   ├── data/              # Mock data and constants
│   ├── pages/             # Page components
│   ├── types/             # TypeScript definitions
│   └── styles/            # Global styles
├── database/              # Database files
│   ├── schema.sql         # Database schema
│   └── sample_data.sql    # Sample data
├── public/                # Static assets
└── docs/                  # Documentation
```

## 🎯 Key Components

### **Pages**
- **HomePage**: Hero section with featured products
- **BrowsePage**: Product catalog with filtering
- **BotDetailPage**: Detailed product information
- **CheckoutPage**: Order processing with payment forms
- **DashboardPage**: User profile and order management
- **AboutPage**: Company information with animated timeline
- **ContactPage**: Contact form with collapsible FAQ
- **AdminPage**: Product and user management

### **Contexts**
- **AuthContext**: User authentication and session management
- **CartContext**: Shopping cart state and operations
- **CurrencyContext**: Multi-currency support and conversion
- **LanguageContext**: Internationalization and translations

## 🛠️ Technologies Used

### **Frontend**
- **React 18.3.1**: Modern React with hooks
- **TypeScript**: Type-safe development
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Shadcn/ui**: High-quality component library
- **Lucide React**: Beautiful icon library

### **State Management**
- **React Context API**: Global state management
- **Local Storage**: Persistent cart and preferences
- **Custom Hooks**: Reusable state logic

### **Styling**
- **Tailwind CSS**: Utility-first styling
- **CSS Modules**: Component-scoped styles
- **Responsive Design**: Mobile-first approach

## 🌐 Deployment

### **Frontend Deployment**
- **Vercel**: Recommended for React applications
- **Netlify**: Alternative static hosting
- **GitHub Pages**: Free hosting option

### **Backend Integration** (Future)
- **PHP**: Backend API development
- **MySQL**: Database management
- **XAMPP**: Local development environment

## 📱 Features Overview

### **🛒 E-commerce**
- Product catalog with categories
- Advanced search and filtering
- Shopping cart with persistent storage
- Multiple payment methods
- Order tracking and history

### **👥 User Management**
- User registration and authentication
- Profile management and editing
- Role-based access control
- Admin dashboard for management

### **🌍 Internationalization**
- English/French language support
- Multi-currency pricing (TND, EUR, USD)
- Localized content and formatting
- Region-specific features

### **🎨 User Experience**
- Responsive design for all devices
- Smooth animations and transitions
- Interactive components (FAQ, timeline)
- Professional and modern UI

## 🔧 Development

### **Available Scripts**
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### **Code Quality**
- **ESLint**: Code linting and formatting
- **TypeScript**: Type checking and safety
- **Prettier**: Code formatting (recommended)

## 📊 Database Schema

### **Core Tables**
- `users`: User accounts and profiles
- `bots`: Product catalog and specifications
- `cart_items`: Shopping cart functionality
- `orders`: Order management and tracking
- `reviews`: User feedback and ratings

### **Supporting Tables**
- `categories`: Product categorization
- `contact_messages`: Contact form submissions
- `settings`: System configuration

## 🚀 Future Enhancements

### **Phase 2: Backend Integration**
- PHP API development
- Database connectivity
- User authentication backend
- Order processing system

### **Phase 3: Advanced Features**
- Real payment gateway integration
- Email notification system
- Advanced search and filtering
- User review and rating system

### **Phase 4: Enterprise Features**
- Multi-vendor support
- Advanced analytics
- Inventory management
- Customer support system

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support and questions:
- 📧 Email: hello@searobots.tn
- 📱 Phone: +216 21 000 000
- 🌐 Website: [searobots.tn](https://searobots.tn)

## 🙏 Acknowledgments

- **Shadcn/ui** for the beautiful component library
- **Tailwind CSS** for the utility-first CSS framework
- **Lucide React** for the comprehensive icon set
- **Unsplash** for the high-quality images

---

**Built with ❤️ for the marine robotics community in Tunisia** 🇹🇳

![Marine Robotics](https://images.unsplash.com/photo-1756967385885-0f20d517f72f?w=800&h=400&fit=crop&crop=center)
-- Sea Robots Tunisia Sample Data
-- Run this after creating the database schema

USE sea_robots_db;

-- Insert sample users (password is 'password' hashed with bcrypt)
INSERT INTO `users` (`name`, `email`, `password`, `role`, `phone`, `address`, `city`, `country`) VALUES
('Admin User', 'admin@searobots.tn', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin', '+216 21 000 001', '123 Admin Street', 'Tunis', 'Tunisia'),
('John Doe', 'john@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user', '+216 21 000 002', '456 User Avenue', 'Sfax', 'Tunisia'),
('Sarah Wilson', 'sarah@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user', '+216 21 000 003', '789 Customer Road', 'Bizerte', 'Tunisia'),
('Marine Research Institute', 'research@marine.tn', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user', '+216 21 000 004', 'University Campus', 'Monastir', 'Tunisia');

-- Insert sample bots/products
INSERT INTO `bots` (`name`, `description`, `full_description`, `price`, `category`, `image_url`, `rating`, `reviews`, `features`, `specifications`, `stock_quantity`, `is_active`) VALUES
('Underwater ROV Pro', 'Professional underwater inspection robot with 4K camera and robotic arms', 'Advanced ROV designed for deep-sea exploration and inspection. Features 4K underwater camera, dual robotic arms, LED lighting system, and depth capability up to 300 meters. Perfect for port inspections, underwater maintenance, and marine research.', 15000.00, 'ROV', 'https://images.unsplash.com/photo-1756967385885-0f20d517f72f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2JvdCUyMGFpJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTkxNjM5ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', 4.8, 12, '["4K Camera", "Robotic Arms", "Depth 300m", "8-hour battery", "LED Lighting", "GPS Navigation"]', '{"depth_rating": "300m", "battery_life": "8 hours", "camera_resolution": "4K", "weight": "25kg", "dimensions": "80x60x40cm"}', 5, 1),

('Surface USV Explorer', 'Autonomous surface vehicle for coastal monitoring and data collection', 'USV designed for environmental monitoring and data collection in coastal waters. Features GPS navigation, weather station, solar power system, and comprehensive data logging capabilities. Ideal for marine research, environmental monitoring, and coastal surveillance.', 25000.00, 'USV', 'https://images.unsplash.com/photo-1756967385885-0f20d517f72f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2JvdCUyMGFpJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTkxNjM5ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', 4.6, 8, '["GPS Navigation", "Weather Station", "Solar Powered", "Data Logging", "Autonomous Operation", "Real-time Communication"]', '{"autonomy": "24 hours", "speed": "15 knots", "payload": "50kg", "communication": "Satellite", "solar_panels": "200W"}', 3, 1),

('Fisheries Monitor ROV', 'Specialized ROV for fisheries research and marine biology studies', 'ROV optimized for marine biology research and fish population monitoring. Equipped with bio-sensors, water sampling capabilities, fish tracking technology, and specialized research tools. Designed for scientific research in Tunisian waters.', 12000.00, 'Research', 'https://images.unsplash.com/photo-1756967385885-0f20d517f72f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2JvdCUyMGFpJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTkxNjM5ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', 4.7, 15, '["Bio-sensors", "Water Sampling", "Fish Tracking", "Research Tools", "Data Collection", "Scientific Instruments"]', '{"depth_rating": "200m", "sampling_capacity": "10L", "sensor_types": "Temperature, Salinity, pH", "tracking_range": "100m", "research_grade": "Yes"}', 7, 1),

('Port Inspection ROV', 'Compact ROV for port and harbor inspection operations', 'Compact and maneuverable ROV designed specifically for port and harbor inspection. Features high-definition camera, powerful LED lights, and precise control system. Perfect for underwater infrastructure inspection, hull cleaning verification, and port security operations.', 8500.00, 'Commercial', 'https://images.unsplash.com/photo-1756967385885-0f20d517f72f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2JvdCUyMGFpJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTkxNjM5ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', 4.5, 6, '["HD Camera", "LED Lights", "Compact Design", "Easy Operation", "Port Optimized", "Quick Deployment"]', '{"depth_rating": "100m", "camera_resolution": "1080p", "weight": "15kg", "operation_time": "4 hours", "control_range": "500m"}', 10, 1),

('Environmental Monitor USV', 'Autonomous surface vehicle for environmental monitoring', 'USV designed for comprehensive environmental monitoring in coastal areas. Features water quality sensors, weather monitoring, GPS tracking, and autonomous navigation. Ideal for environmental agencies and research institutions monitoring Tunisian coastal waters.', 18000.00, 'USV', 'https://images.unsplash.com/photo-1756967385885-0f20d517f72f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2JvdCUyMGFpJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTkxNjM5ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', 4.9, 20, '["Water Quality Sensors", "Weather Monitoring", "GPS Tracking", "Autonomous Navigation", "Data Transmission", "Long Range"]', '{"autonomy": "48 hours", "sensor_types": "Water quality, Weather, GPS", "range": "50km", "data_transmission": "Real-time", "weather_resistance": "IP67"}', 4, 1),

('Deep Sea Explorer ROV', 'Advanced ROV for deep-sea exploration and research', 'High-performance ROV designed for deep-sea exploration and scientific research. Features advanced imaging systems, scientific sampling tools, and robust construction for extreme depths. Perfect for marine research institutions and deep-sea exploration projects.', 35000.00, 'Research', 'https://images.unsplash.com/photo-1756967385885-0f20d517f72f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2JvdCUyMGFpJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTkxNjM5ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', 4.8, 5, '["Deep Sea Rated", "Scientific Tools", "Advanced Imaging", "Sampling Systems", "High Pressure", "Research Grade"]', '{"depth_rating": "1000m", "pressure_rating": "100 bar", "scientific_tools": "Sampling, Imaging, Sensing", "research_grade": "Yes", "certification": "Marine Research"}', 2, 1);

-- Insert sample cart items
INSERT INTO `cart_items` (`user_id`, `bot_id`, `quantity`) VALUES
(2, 1, 1),
(2, 3, 2),
(3, 2, 1);

-- Insert sample orders
INSERT INTO `orders` (`order_number`, `user_id`, `total_amount`, `currency`, `payment_method`, `payment_status`, `order_status`, `billing_info`, `shipping_info`, `notes`) VALUES
('ORD-2024-001', 2, 39000.00, 'USD', 'bank-transfer', 'paid', 'delivered', '{"name": "John Doe", "email": "john@example.com", "phone": "+216 21 000 002", "address": "456 User Avenue", "city": "Sfax", "country": "Tunisia"}', '{"name": "John Doe", "address": "456 User Avenue", "city": "Sfax", "country": "Tunisia", "phone": "+216 21 000 002"}', 'Please deliver during business hours'),

('ORD-2024-002', 3, 25000.00, 'EUR', 'card', 'paid', 'shipped', '{"name": "Sarah Wilson", "email": "sarah@example.com", "phone": "+216 21 000 003", "address": "789 Customer Road", "city": "Bizerte", "country": "Tunisia"}', '{"name": "Sarah Wilson", "address": "789 Customer Road", "city": "Bizerte", "country": "Tunisia", "phone": "+216 21 000 003"}', 'Urgent delivery required');

-- Insert sample order items
INSERT INTO `order_items` (`order_id`, `bot_id`, `quantity`, `price`) VALUES
(1, 1, 1, 15000.00),
(1, 3, 2, 12000.00),
(2, 2, 1, 25000.00);

-- Insert sample reviews
INSERT INTO `reviews` (`user_id`, `bot_id`, `rating`, `comment`, `is_verified`) VALUES
(2, 1, 5, 'Excellent ROV for underwater inspection. Very reliable and easy to operate. Perfect for our port operations.', 1),
(2, 3, 4, 'Great for marine research. The bio-sensors work perfectly and data collection is accurate.', 1),
(3, 2, 5, 'Outstanding USV for coastal monitoring. Autonomous operation works flawlessly and data quality is excellent.', 1),
(4, 1, 5, 'Professional grade ROV. Used for deep-sea research and it performed beyond expectations.', 1),
(4, 6, 5, 'Incredible deep-sea exploration capabilities. The scientific tools are top-notch and the imaging quality is outstanding.', 1);

-- Update bot ratings based on reviews
UPDATE `bots` SET `rating` = 4.8, `reviews` = 2 WHERE `id` = 1;
UPDATE `bots` SET `rating` = 4.6, `reviews` = 1 WHERE `id` = 2;
UPDATE `bots` SET `rating` = 4.7, `reviews` = 1 WHERE `id` = 3;
UPDATE `bots` SET `rating` = 4.8, `reviews` = 1 WHERE `id` = 6;

-- Insert sample contact messages
INSERT INTO `contact_messages` (`name`, `email`, `subject`, `message`, `status`) VALUES
('Ahmed Ben Ali', 'ahmed@example.com', 'ROV Training Inquiry', 'I am interested in purchasing an ROV for port inspection. Do you provide training for operators?', 'new'),
('Marine Research Center', 'research@center.tn', 'Custom ROV Requirements', 'We need a specialized ROV for coral reef research. Can you customize existing models?', 'read'),
('Port Authority Sfax', 'port@sfax.tn', 'Bulk Order Inquiry', 'We are considering purchasing multiple ROVs for port inspection. Please provide a quote for 5 units.', 'replied');

-- Update some settings with more specific values
UPDATE `settings` SET `value` = 'Sea Robots Tunisia - Advanced Marine Robotics' WHERE `key` = 'site_name';
UPDATE `settings` SET `value` = 'Leading provider of marine robotics solutions in Tunisia. Specializing in ROVs, USVs, and underwater technology for research, commercial, and environmental applications.' WHERE `key` = 'site_description';

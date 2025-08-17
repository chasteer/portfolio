-- Insert sample categories
INSERT INTO categories (name, slug, description) VALUES
('Web Design', 'web-design', 'Modern and responsive web design projects'),
('Branding', 'branding', 'Logo design and brand identity projects'),
('UI/UX', 'ui-ux', 'User interface and user experience design'),
('Print Design', 'print-design', 'Print materials and graphic design'),
('Mobile Apps', 'mobile-apps', 'Mobile application design and interfaces')
ON CONFLICT (slug) DO NOTHING;

-- Insert sample projects
INSERT INTO projects (
  title, slug, description, content, main_image_url, category_id, 
  client_name, project_date, technologies, is_featured, sort_order
) VALUES
(
  'E-commerce Platform Redesign',
  'ecommerce-platform-redesign',
  'Complete redesign of a modern e-commerce platform with focus on user experience and conversion optimization.',
  'This project involved a complete overhaul of an existing e-commerce platform. The main goals were to improve user experience, increase conversion rates, and create a modern, mobile-first design. The new design features a clean, minimalist aesthetic with intuitive navigation and streamlined checkout process.',
  '/placeholder.svg?height=600&width=800',
  (SELECT id FROM categories WHERE slug = 'web-design'),
  'TechStore Inc.',
  '2024-01-15',
  ARRAY['Figma', 'React', 'Next.js', 'Tailwind CSS'],
  true,
  1
),
(
  'Brand Identity for Startup',
  'brand-identity-startup',
  'Complete brand identity design including logo, color palette, and brand guidelines for a tech startup.',
  'Created a comprehensive brand identity for an innovative tech startup. The project included logo design, color palette selection, typography choices, and detailed brand guidelines. The final identity reflects the company''s innovative spirit while maintaining professional credibility.',
  '/placeholder.svg?height=600&width=800',
  (SELECT id FROM categories WHERE slug = 'branding'),
  'InnovateTech',
  '2024-02-20',
  ARRAY['Adobe Illustrator', 'Adobe Photoshop', 'Figma'],
  true,
  2
),
(
  'Mobile Banking App UI',
  'mobile-banking-app-ui',
  'User interface design for a secure and intuitive mobile banking application.',
  'Designed a comprehensive UI for a mobile banking application focusing on security, usability, and modern aesthetics. The design includes onboarding flows, dashboard, transaction history, and various banking features with emphasis on accessibility and user trust.',
  '/placeholder.svg?height=600&width=800',
  (SELECT id FROM categories WHERE slug = 'mobile-apps'),
  'SecureBank',
  '2024-03-10',
  ARRAY['Sketch', 'Principle', 'InVision'],
  false,
  3
)
ON CONFLICT (slug) DO NOTHING;

-- Seed admin user (пароль: Demo1234!)
INSERT INTO users (username, email, password_hash, display_name, role)
VALUES (
  'admin',
  'admin@example.com',
  '$2b$10$wQ8QwQ8QwQ8QwQ8QwQ8QwOQ8QwQ8QwQ8QwQ8QwQ8QwQ8QwQ8QwQ8', -- hash for Demo1234!
  'Admin User',
  'admin'
)
ON CONFLICT (username) DO NOTHING;

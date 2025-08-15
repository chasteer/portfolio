-- Update projects with real images
UPDATE projects SET 
  main_image_url = 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&h=600&fit=crop',
  gallery_images = ARRAY[
    'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1558655146-56a3e3482c8d?w=800&h=600&fit=crop'
  ]
WHERE slug = 'modern-website-redesign';

UPDATE projects SET 
  main_image_url = 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop',
  gallery_images = ARRAY[
    'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1611224923853-80b023f02d72?w=800&h=600&fit=crop'
  ]
WHERE slug = 'brand-identity-design';

UPDATE projects SET 
  main_image_url = 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop',
  gallery_images = ARRAY[
    'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1551650975-87deedd944c4?w=800&h=600&fit=crop'
  ]
WHERE slug = 'mobile-app-ui';

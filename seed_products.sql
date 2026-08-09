insert into products (id, name, price, old_price, category, sizes, images, description, details, badge, is_new, is_best_seller, sort_order) values
('essential-hoodie', 'Essential Hoodie — Washed Black', 349, null, 'hoodies', '["S","M","L","XL"]'::jsonb, '["assets/img/products/essential-hoodie-1.webp","assets/img/products/essential-hoodie-2.webp"]'::jsonb, 'A heavyweight hooded sweatshirt cut with a boxy, relaxed shoulder and a deep kangaroo pocket. Garment-washed for a lived-in hand feel from the first wear.', '["Heavyweight brushed fleece","Boxy relaxed fit","Ribbed cuffs and hem","Machine wash cold, inside out"]'::jsonb, 'best', true, true, 0),
('cream-hoodie', 'Essential Hoodie — Cream', 349, null, 'hoodies', '["S","M","L","XL"]'::jsonb, '["assets/img/products/cream-hoodie-1.webp","assets/img/products/cream-hoodie-2.webp"]'::jsonb, 'The Essential Hoodie in a warm off-white. Same heavyweight fleece, same boxy shape, built to sit over everything in the wardrobe.', '["Heavyweight brushed fleece","Boxy relaxed fit","Double-stitched drawcord hood","Machine wash cold, inside out"]'::jsonb, 'new', true, false, 1),
('zip-hoodie', 'Full-Zip Hoodie — Charcoal', 389, null, 'hoodies', '["S","M","L","XL"]'::jsonb, '["assets/img/products/zip-hoodie-1.webp","assets/img/products/zip-hoodie-2.webp"]'::jsonb, 'A full-zip layer with a squared silhouette and a heavy metal puller. Wears open over a tee or closed as the outer layer.', '["Heavyweight fleece","Metal zip pull","Relaxed boxy fit","Machine wash cold"]'::jsonb, null, false, true, 2),
('crewneck-sweat', 'Crewneck Sweatshirt — Olive', 299, null, 'sweatshirts', '["S","M","L","XL"]'::jsonb, '["assets/img/products/crewneck-sweat-1.webp","assets/img/products/crewneck-sweat-2.webp"]'::jsonb, 'A clean crewneck with dropped shoulders and a ribbed collar that holds its shape. The quiet piece that finishes a fit.', '["Brushed interior","Dropped shoulder seams","Ribbed collar, cuffs and hem","Machine wash cold"]'::jsonb, 'new', true, false, 3),
('boxy-tee', 'Boxy Tee — Bone', 179, null, 'tees', '["S","M","L","XL"]'::jsonb, '["assets/img/products/boxy-tee-1.webp","assets/img/products/boxy-tee-2.webp"]'::jsonb, 'Thick cotton jersey cut short and wide, with a heavy ribbed collar that stays flat wash after wash.', '["Heavy cotton jersey","Boxy cropped shape","Reinforced ribbed collar","Machine wash cold"]'::jsonb, 'best', false, true, 4),
('black-tee', 'Boxy Tee — Washed Black', 179, null, 'tees', '["S","M","L","XL"]'::jsonb, '["assets/img/products/black-tee-1.webp","assets/img/products/black-tee-2.webp"]'::jsonb, 'The Boxy Tee in a soft washed black. Heavy enough to hold its shape, light enough for Casablanca summers.', '["Heavy cotton jersey","Garment washed","Boxy shape","Machine wash cold"]'::jsonb, null, true, true, 5),
('cargo-pants', 'Relaxed Cargo Pant — Sand', 399, null, 'bottoms', '["S","M","L","XL"]'::jsonb, '["assets/img/products/cargo-pants-1.webp","assets/img/products/cargo-pants-2.webp"]'::jsonb, 'A relaxed cargo with a straight leg and deep utility pockets. Sits low and easy without losing its line.', '["Cotton twill","Relaxed straight leg","Side utility pockets","Machine wash cold"]'::jsonb, 'new', true, false, 6),
('varsity-jacket', 'Varsity Jacket — Cream / Black', 749, 899, 'outerwear', '["S","M","L","XL"]'::jsonb, '["assets/img/products/varsity-jacket-1.webp","assets/img/products/varsity-jacket-2.webp"]'::jsonb, 'A varsity silhouette with a structured body and contrast sleeves. The loudest piece in the range, kept intentionally plain.', '["Structured body, contrast sleeves","Ribbed collar, cuffs and hem","Snap-button front","Spot clean only"]'::jsonb, 'best', false, true, 7)
on conflict (id) do update set
  name = excluded.name,
  price = excluded.price,
  old_price = excluded.old_price,
  category = excluded.category,
  sizes = excluded.sizes,
  images = excluded.images,
  description = excluded.description,
  details = excluded.details,
  badge = excluded.badge,
  is_new = excluded.is_new,
  is_best_seller = excluded.is_best_seller,
  sort_order = excluded.sort_order;


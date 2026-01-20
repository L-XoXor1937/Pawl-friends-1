-- Create pets table
CREATE TABLE pets (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  breed text,
  age text,
  weight text,
  sex text,
  distance text,
  image text,
  tags text[],
  description text,
  vibes jsonb, 
  is_new boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create messages table
CREATE TABLE messages (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  sender text NOT NULL,
  avatar text,
  text text,
  time text,
  unread boolean DEFAULT true,
  is_system boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Seed data for pets
INSERT INTO pets (name, breed, age, weight, sex, distance, image, tags, description, vibes, is_new)
VALUES 
(
  'Buster', 
  'Golden Retriever', 
  '2 yrs', 
  '28kg', 
  'Male', 
  '2.5km', 
  'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=600&q=80',
  ARRAY['Playful', 'Energetic', 'Friendly'],
  'Buster is a super friendly Golden Retriever who loves to play fetch and go for long walks. He is great with kids and other dogs.',
  '[{"icon": "🎾", "label": "Playful", "color": "bg-blue-100 text-blue-800"}, {"icon": "⚡", "label": "Energetic", "color": "bg-yellow-100 text-yellow-800"}]',
  true
),
(
  'Luna',
  'Siamese Cat',
  '1 yr',
  '4kg',
  'Female',
  '3.1km',
  'https://images.unsplash.com/photo-1513245543132-31f507417b26?auto=format&fit=crop&w=600&q=80',
  ARRAY['Calm', 'Independent', 'Loving'],
  'Luna is a sweet Siamese cat who loves to cuddle. She is a bit shy at first but warms up quickly.',
  '[{"icon": "🌙", "label": "Calm", "color": "bg-indigo-100 text-indigo-800"}, {"icon": "❤️", "label": "Loving", "color": "bg-pink-100 text-pink-800"}]',
  false
),
(
  'Max',
  'German Shepherd',
  '3 yrs',
  '32kg',
  'Male',
  '4.2km',
  'https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?auto=format&fit=crop&w=600&q=80',
  ARRAY['Loyal', 'Protective', 'Smart'],
  'Max is a smart and loyal German Shepherd. He knows basic commands and loves to learn new tricks.',
  '[{"icon": "🛡️", "label": "Loyal", "color": "bg-green-100 text-green-800"}, {"icon": "🧠", "label": "Smart", "color": "bg-purple-100 text-purple-800"}]',
  false
);

-- Seed data for messages
INSERT INTO messages (sender, avatar, text, time, unread, is_system)
VALUES
(
  'Paw-some Team',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuC7e8dLdilN7TJsA3aYWl68tzgwzxB9lohLWvtvWKH-U_7d4E_2147fck4XH7YnEF201KG_qmA83r1Bp4O8pawrWxORafvomIaf8bePRk5k8OlAyfs_hfa0wSA4y2_I0h7ncliznTxsX1rEZS8WmCot7n427nRuD9Fa_TpLslQbQF9d2eXPF-3Qnu2pIkaEsBv5svGdG9nhpPsT9t_xZj5B_yct7tD5VI0oc1JJv-sK6Fp9PJoBgcJexuQeorY6VCbXfKVhFM0VZoEc',
  'Welcome to the app! 🐾 Find your best friend today.',
  '2d ago',
  false,
  true
);

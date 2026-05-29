-- Esegui questo SQL nel tuo Supabase Dashboard
-- Vai su: SQL Editor → New Query → Incolla tutto → Run

-- Tabella profili utenti
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  display_name TEXT,
  bio TEXT,
  avatar_url TEXT,
  tokens INTEGER DEFAULT 100,
  followers_count INTEGER DEFAULT 0,
  following_count INTEGER DEFAULT 0,
  earnings_total NUMERIC DEFAULT 0,
  is_verified BOOLEAN DEFAULT FALSE,
  is_premium BOOLEAN DEFAULT FALSE,
  subscription_price NUMERIC DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabella post
CREATE TABLE IF NOT EXISTS posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  image_url TEXT,
  is_premium BOOLEAN DEFAULT FALSE,
  premium_price INTEGER DEFAULT 0,
  likes_count INTEGER DEFAULT 0,
  comments_count INTEGER DEFAULT 0,
  reposts_count INTEGER DEFAULT 0,
  tips_total INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabella tip (pagamenti tra utenti)
CREATE TABLE IF NOT EXISTS tips (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  from_user_id UUID REFERENCES profiles(id),
  to_user_id UUID REFERENCES profiles(id),
  post_id UUID REFERENCES posts(id),
  amount INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabella likes
CREATE TABLE IF NOT EXISTS likes (
  user_id UUID REFERENCES profiles(id),
  post_id UUID REFERENCES posts(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (user_id, post_id)
);

-- Row Level Security (RLS) - sicurezza base
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE tips ENABLE ROW LEVEL SECURITY;
ALTER TABLE likes ENABLE ROW LEVEL SECURITY;

-- Policy: chiunque può leggere profili e post
CREATE POLICY "Profili pubblici" ON profiles FOR SELECT USING (TRUE);
CREATE POLICY "Post pubblici" ON posts FOR SELECT USING (TRUE);
CREATE POLICY "Likes pubblici" ON likes FOR SELECT USING (TRUE);

-- Policy: solo l'utente può modificare il proprio profilo
CREATE POLICY "Modifica profilo proprio" ON profiles FOR ALL USING (auth.uid() = id);

-- Policy: solo l'utente loggato può creare post
CREATE POLICY "Crea post" ON posts FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Elimina post proprio" ON posts FOR DELETE USING (auth.uid() = user_id);

-- Policy: tip solo se loggato
CREATE POLICY "Invia tip" ON tips FOR INSERT WITH CHECK (auth.uid() = from_user_id);
CREATE POLICY "Vedi tip" ON tips FOR SELECT USING (auth.uid() = from_user_id OR auth.uid() = to_user_id);

-- Policy: like solo se loggato
CREATE POLICY "Metti like" ON likes FOR ALL USING (auth.uid() = user_id);

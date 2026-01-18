import { pool } from './database.js';

async function initDatabase() {
  try {
    console.log('🚀 Initializing database...');

    // Create users table FIRST (to replace auth.users)
    await pool.query(`
      CREATE TABLE IF NOT EXISTS public.users (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        email TEXT UNIQUE NOT NULL,
        encrypted_password TEXT NOT NULL,
        full_name TEXT,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
      );
    `);
    console.log('✓ Users table created');

    // Create enum types
    await pool.query(`
      DO $$ BEGIN
        CREATE TYPE public.app_role AS ENUM ('admin', 'user');
      EXCEPTION
        WHEN duplicate_object THEN null;
      END $$;
      
      DO $$ BEGIN
        CREATE TYPE public.appointment_status AS ENUM ('pending', 'confirmed', 'completed', 'cancelled');
      EXCEPTION
        WHEN duplicate_object THEN null;
      END $$;
    `);
    console.log('✓ Enum types created');

    // Create profiles table (referencing public.users instead of auth.users)
    await pool.query(`
      CREATE TABLE IF NOT EXISTS public.profiles (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
        full_name TEXT NOT NULL,
        phone TEXT,
        email TEXT NOT NULL,
        location TEXT,
        profession TEXT,
        avatar_url TEXT,
        created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
      );
    `);
    console.log('✓ Profiles table created');

    // Create user_roles table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS public.user_roles (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
        role app_role NOT NULL DEFAULT 'user',
        UNIQUE (user_id, role)
      );
    `);
    console.log('✓ User roles table created');

    // Create working_hours table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS public.working_hours (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        day_of_week INTEGER NOT NULL CHECK (day_of_week >= 0 AND day_of_week <= 6),
        start_time TIME NOT NULL,
        end_time TIME NOT NULL,
        is_available BOOLEAN NOT NULL DEFAULT true,
        created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        UNIQUE (day_of_week)
      );
    `);
    console.log('✓ Working hours table created');

    // Create session_settings table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS public.session_settings (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        session_duration_minutes INTEGER NOT NULL DEFAULT 60,
        booking_fee_usd DECIMAL(10,2) NOT NULL DEFAULT 100.00,
        payment_instructions TEXT,
        created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
      );
    `);
    console.log('✓ Session settings table created');

    // Create appointments table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS public.appointments (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
        appointment_date DATE NOT NULL,
        appointment_time TIME NOT NULL,
        status appointment_status NOT NULL DEFAULT 'pending',
        payment_screenshot_url TEXT,
        notes TEXT,
        admin_notes TEXT,
        created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
      );
    `);
    console.log('✓ Appointments table created');

    // Create blocked_dates table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS public.blocked_dates (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        blocked_date DATE NOT NULL UNIQUE,
        reason TEXT,
        created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
      );
    `);
    console.log('✓ Blocked dates table created');

    // Create trigger function for updated_at
    await pool.query(`
      CREATE OR REPLACE FUNCTION public.update_updated_at_column()
      RETURNS TRIGGER AS $$
      BEGIN
        NEW.updated_at = now();
        RETURN NEW;
      END;
      $$ LANGUAGE plpgsql;
    `);
    console.log('✓ Trigger function created');

    // Add triggers
    const tables = ['users', 'profiles', 'working_hours', 'session_settings', 'appointments'];
    for (const table of tables) {
      await pool.query(`
        DROP TRIGGER IF EXISTS update_${table}_updated_at ON public.${table};
        CREATE TRIGGER update_${table}_updated_at
        BEFORE UPDATE ON public.${table}
        FOR EACH ROW
        EXECUTE FUNCTION public.update_updated_at_column();
      `);
    }
    console.log('✓ Triggers created');
    
    console.log('✅ Database initialization complete!');
    
  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    throw error;
  } finally {
    await pool.end();
  }
}

initDatabase();

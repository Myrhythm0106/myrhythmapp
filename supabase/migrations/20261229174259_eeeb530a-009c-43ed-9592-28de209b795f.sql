DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_publication_tables WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'cross_device_notifications') THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.cross_device_notifications;
  END IF;
END $$;
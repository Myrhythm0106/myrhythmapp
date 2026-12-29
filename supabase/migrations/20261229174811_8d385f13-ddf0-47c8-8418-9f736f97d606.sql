-- A. Trigger functions: never called directly
REVOKE EXECUTE ON FUNCTION public.cleanup_calendar_integration_tokens() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.ensure_daily_win_exists() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.log_calendar_token_access() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.update_meeting_updated_at_column() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.update_support_message_updated_at() FROM PUBLIC, anon, authenticated;

-- B. Server-only
REVOKE EXECUTE ON FUNCTION public.clean_expired_oauth_states() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.cleanup_expired_invitations() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.cleanup_expired_verification_tokens() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.create_trial_subscription(uuid, text) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.research_aggregate(text, integer) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.get_user_subscription_status(uuid) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.generate_invitation_token() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.clean_expired_oauth_states() TO service_role;
GRANT EXECUTE ON FUNCTION public.cleanup_expired_invitations() TO service_role;
GRANT EXECUTE ON FUNCTION public.cleanup_expired_verification_tokens() TO service_role;
GRANT EXECUTE ON FUNCTION public.create_trial_subscription(uuid, text) TO service_role;
GRANT EXECUTE ON FUNCTION public.research_aggregate(text, integer) TO service_role;
GRANT EXECUTE ON FUNCTION public.get_user_subscription_status(uuid) TO service_role;
GRANT EXECUTE ON FUNCTION public.generate_invitation_token() TO service_role;

-- C. Signed-in only
REVOKE EXECUTE ON FUNCTION public.founder_feature_usage(integer) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.founder_funnel(integer) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.founder_retention(integer) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.generate_accountability_alert(uuid, text, uuid, text, text, text) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.generate_backup_codes() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.get_calendar_integration_tokens(uuid) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.update_calendar_integration_tokens(uuid, text, text, timestamptz) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.log_research_event(text, numeric, text, text, text, text) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.notify_watchers_of_action_completion(uuid, uuid, text, text) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.revoke_invitation(uuid, uuid) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.verify_backup_code(uuid, text) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.withdraw_research_consent() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.redeem_access_code(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.founder_feature_usage(integer) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.founder_funnel(integer) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.founder_retention(integer) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.generate_accountability_alert(uuid, text, uuid, text, text, text) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.generate_backup_codes() TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.get_calendar_integration_tokens(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.update_calendar_integration_tokens(uuid, text, text, timestamptz) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.log_research_event(text, numeric, text, text, text, text) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.notify_watchers_of_action_completion(uuid, uuid, text, text) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.revoke_invitation(uuid, uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.verify_backup_code(uuid, text) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.withdraw_research_consent() TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.redeem_access_code(text) TO authenticated, service_role;

-- Fixed lookup path
ALTER FUNCTION public.check_calendar_availability() SET search_path = public;
ALTER FUNCTION public.categorize_next_step_item() SET search_path = public;
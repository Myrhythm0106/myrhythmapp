export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.3"
  }
  public: {
    Tables: {
      access_codes: {
        Row: {
          active: boolean
          code: string
          created_at: string
          expires_at: string | null
          id: string
          max_uses: number | null
          note: string | null
          updated_at: string
          uses: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          expires_at?: string | null
          id?: string
          max_uses?: number | null
          note?: string | null
          updated_at?: string
          uses?: number
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          max_uses?: number | null
          note?: string | null
          updated_at?: string
          uses?: number
        }
        Relationships: []
      }
      accountability_alerts: {
        Row: {
          acknowledged_by: string[] | null
          alert_type: string
          created_at: string
          id: string
          message: string
          related_id: string | null
          sent_at: string | null
          severity: string
          target_members: string[]
          title: string
          user_id: string
          withdrawn_at: string | null
        }
        ComputedFields: never
        Insert: {
          acknowledged_by?: string[] | null
          alert_type: string
          created_at?: string
          id?: string
          message: string
          related_id?: string | null
          sent_at?: string | null
          severity?: string
          target_members?: string[]
          title: string
          user_id: string
          withdrawn_at?: string | null
        }
        Update: {
          acknowledged_by?: string[] | null
          alert_type?: string
          created_at?: string
          id?: string
          message?: string
          related_id?: string | null
          sent_at?: string | null
          severity?: string
          target_members?: string[]
          title?: string
          user_id?: string
          withdrawn_at?: string | null
        }
        Relationships: []
      }
      accountability_reminders: {
        Row: {
          created_at: string
          created_by_member_id: string
          description: string | null
          end_date: string | null
          escalation_delay_minutes: number | null
          escalation_enabled: boolean
          escalation_members: string[] | null
          frequency: string
          id: string
          is_active: boolean
          reminder_days: number[] | null
          reminder_time: string
          reminder_type: string
          start_date: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by_member_id: string
          description?: string | null
          end_date?: string | null
          escalation_delay_minutes?: number | null
          escalation_enabled?: boolean
          escalation_members?: string[] | null
          frequency?: string
          id?: string
          is_active?: boolean
          reminder_days?: number[] | null
          reminder_time: string
          reminder_type?: string
          start_date?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          created_by_member_id?: string
          description?: string | null
          end_date?: string | null
          escalation_delay_minutes?: number | null
          escalation_enabled?: boolean
          escalation_members?: string[] | null
          frequency?: string
          id?: string
          is_active?: boolean
          reminder_days?: number[] | null
          reminder_time?: string
          reminder_type?: string
          start_date?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      action_confirmations: {
        Row: {
          confirmation_note: string | null
          confirmation_status: string
          confirmed_at: string | null
          created_at: string
          extracted_action_id: string
          id: string
          user_id: string
          user_modifications: Json | null
        }
        ComputedFields: never
        Insert: {
          confirmation_note?: string | null
          confirmation_status: string
          confirmed_at?: string | null
          created_at?: string
          extracted_action_id: string
          id?: string
          user_id: string
          user_modifications?: Json | null
        }
        Update: {
          confirmation_note?: string | null
          confirmation_status?: string
          confirmed_at?: string | null
          created_at?: string
          extracted_action_id?: string
          id?: string
          user_id?: string
          user_modifications?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "action_confirmations_extracted_action_id_fkey"
            columns: ["extracted_action_id"]
            isOneToOne: false
            referencedRelation: "extracted_actions"
            referencedColumns: ["id"]
          },
        ]
      }
      action_reminders: {
        Row: {
          action_id: string
          created_at: string
          due_at: string | null
          id: string
          offset_days: number
          sent_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_id: string
          created_at?: string
          due_at?: string | null
          id?: string
          offset_days: number
          sent_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          action_id?: string
          created_at?: string
          due_at?: string | null
          id?: string
          offset_days?: number
          sent_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "action_reminders_action_id_fkey"
            columns: ["action_id"]
            isOneToOne: false
            referencedRelation: "extracted_actions"
            referencedColumns: ["id"]
          },
        ]
      }
      analytics_events: {
        Row: {
          created_at: string
          event_data: Json | null
          event_type: string
          id: string
          page_url: string | null
          session_id: string | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_data?: Json | null
          event_type: string
          id?: string
          page_url?: string | null
          session_id?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          event_data?: Json | null
          event_type?: string
          id?: string
          page_url?: string | null
          session_id?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      annual_priorities: {
        Row: {
          created_at: string
          id: string
          priority_1: string | null
          priority_2: string | null
          priority_3: string | null
          updated_at: string
          user_id: string
          vision_statement: string | null
          year: number
          yearly_theme: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          priority_1?: string | null
          priority_2?: string | null
          priority_3?: string | null
          updated_at?: string
          user_id: string
          vision_statement?: string | null
          year?: number
          yearly_theme?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          priority_1?: string | null
          priority_2?: string | null
          priority_3?: string | null
          updated_at?: string
          user_id?: string
          vision_statement?: string | null
          year?: number
          yearly_theme?: string | null
        }
        Relationships: []
      }
      assessment_results: {
        Row: {
          assessment_type: string
          completed_at: string | null
          completion_status: string
          created_at: string
          event_recency: string | null
          freeform_notes: NonNullable<Json>
          id: string
          payment_status: string
          raw_assessment_data: Json | null
          recommendations: Json | null
          responses: NonNullable<Json>
          scores: Json | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assessment_type?: string
          completed_at?: string | null
          completion_status?: string
          created_at?: string
          event_recency?: string | null
          freeform_notes?: NonNullable<Json>
          id?: string
          payment_status?: string
          raw_assessment_data?: Json | null
          recommendations?: Json | null
          responses?: NonNullable<Json>
          scores?: Json | null
          updated_at?: string
          user_id: string
        }
        Update: {
          assessment_type?: string
          completed_at?: string | null
          completion_status?: string
          created_at?: string
          event_recency?: string | null
          freeform_notes?: NonNullable<Json>
          id?: string
          payment_status?: string
          raw_assessment_data?: Json | null
          recommendations?: Json | null
          responses?: NonNullable<Json>
          scores?: Json | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      calendar_events: {
        Row: {
          added_by_name: string | null
          added_by_user: string | null
          carried_from: string | null
          category: string | null
          created_at: string
          date: string
          description: string | null
          due_sent_at: string | null
          end_time: string | null
          extracted_action_id: string | null
          followup_sent_at: string | null
          google_event_id: string | null
          ics_sequence: number
          ics_uid: string | null
          id: string
          is_private: boolean
          is_system_generated: boolean
          last_push_error: string | null
          outlook_event_id: string | null
          prep_sent_at: string | null
          pushed_to_google_at: string | null
          pushed_to_outlook_at: string | null
          recurrence_end_date: string | null
          recurrence_interval: number
          recurrence_pattern: string
          reminder_level: string
          reminder_offsets_minutes: number[]
          reminder_status: string
          requires_acceptance: boolean
          responded_at: string | null
          snoozed_until: string | null
          source: string
          status: string
          time: string
          title: string
          type: string
          user_id: string
          watchers: string[] | null
        }
        ComputedFields: never
        Insert: {
          added_by_name?: string | null
          added_by_user?: string | null
          carried_from?: string | null
          category?: string | null
          created_at?: string
          date: string
          description?: string | null
          due_sent_at?: string | null
          end_time?: string | null
          extracted_action_id?: string | null
          followup_sent_at?: string | null
          google_event_id?: string | null
          ics_sequence?: number
          ics_uid?: string | null
          id?: string
          is_private?: boolean
          is_system_generated?: boolean
          last_push_error?: string | null
          outlook_event_id?: string | null
          prep_sent_at?: string | null
          pushed_to_google_at?: string | null
          pushed_to_outlook_at?: string | null
          recurrence_end_date?: string | null
          recurrence_interval?: number
          recurrence_pattern?: string
          reminder_level?: string
          reminder_offsets_minutes?: number[]
          reminder_status?: string
          requires_acceptance?: boolean
          responded_at?: string | null
          snoozed_until?: string | null
          source?: string
          status?: string
          time: string
          title: string
          type?: string
          user_id: string
          watchers?: string[] | null
        }
        Update: {
          added_by_name?: string | null
          added_by_user?: string | null
          carried_from?: string | null
          category?: string | null
          created_at?: string
          date?: string
          description?: string | null
          due_sent_at?: string | null
          end_time?: string | null
          extracted_action_id?: string | null
          followup_sent_at?: string | null
          google_event_id?: string | null
          ics_sequence?: number
          ics_uid?: string | null
          id?: string
          is_private?: boolean
          is_system_generated?: boolean
          last_push_error?: string | null
          outlook_event_id?: string | null
          prep_sent_at?: string | null
          pushed_to_google_at?: string | null
          pushed_to_outlook_at?: string | null
          recurrence_end_date?: string | null
          recurrence_interval?: number
          recurrence_pattern?: string
          reminder_level?: string
          reminder_offsets_minutes?: number[]
          reminder_status?: string
          requires_acceptance?: boolean
          responded_at?: string | null
          snoozed_until?: string | null
          source?: string
          status?: string
          time?: string
          title?: string
          type?: string
          user_id?: string
          watchers?: string[] | null
        }
        Relationships: [
          {
            foreignKeyName: "calendar_events_extracted_action_id_fkey"
            columns: ["extracted_action_id"]
            isOneToOne: false
            referencedRelation: "extracted_actions"
            referencedColumns: ["id"]
          },
        ]
      }
      calendar_feed_tokens: {
        Row: {
          created_at: string
          id: string
          revoked_at: string | null
          token: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          revoked_at?: string | null
          token: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          revoked_at?: string | null
          token?: string
          user_id?: string
        }
        Relationships: []
      }
      calendar_integrations: {
        Row: {
          account_email: string
          account_name: string | null
          created_at: string
          id: string
          is_active: boolean
          last_sync: string | null
          provider: string
          sync_enabled: boolean
          sync_settings: Json | null
          token_expires_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_email: string
          account_name?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          last_sync?: string | null
          provider: string
          sync_enabled?: boolean
          sync_settings?: Json | null
          token_expires_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          account_email?: string
          account_name?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          last_sync?: string | null
          provider?: string
          sync_enabled?: boolean
          sync_settings?: Json | null
          token_expires_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      calendar_shares: {
        Row: {
          calendar_event_id: string
          created_at: string
          creator_id: string
          id: string
          permission_level: string
          shared_with_email: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          calendar_event_id: string
          created_at?: string
          creator_id: string
          id?: string
          permission_level?: string
          shared_with_email: string
          status?: string
          updated_at?: string
        }
        Update: {
          calendar_event_id?: string
          created_at?: string
          creator_id?: string
          id?: string
          permission_level?: string
          shared_with_email?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "calendar_shares_calendar_event_id_fkey"
            columns: ["calendar_event_id"]
            isOneToOne: false
            referencedRelation: "calendar_events"
            referencedColumns: ["id"]
          },
        ]
      }
      calendar_token_access_log: {
        Row: {
          access_type: string
          accessed_at: string
          id: string
          integration_id: string
          ip_address: unknown
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_type: string
          accessed_at?: string
          id?: string
          integration_id: string
          ip_address?: unknown
          user_agent?: string | null
          user_id: string
        }
        Update: {
          access_type?: string
          accessed_at?: string
          id?: string
          integration_id?: string
          ip_address?: unknown
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      continuity_thread: {
        Row: {
          carry_forward: NonNullable<Json>
          created_at: string
          id: string
          persona: string
          snapshot: NonNullable<Json>
          thread_date: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          carry_forward?: NonNullable<Json>
          created_at?: string
          id?: string
          persona: string
          snapshot?: NonNullable<Json>
          thread_date?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          carry_forward?: NonNullable<Json>
          created_at?: string
          id?: string
          persona?: string
          snapshot?: NonNullable<Json>
          thread_date?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      conversation_contexts: {
        Row: {
          communication_preferences: string | null
          conflict_resolution_style: string | null
          conversation_history: Json | null
          created_at: string
          emotional_patterns: Json | null
          energy_compatibility: number | null
          id: string
          important_topics: Json | null
          last_conversation_date: string | null
          memory_triggers: string | null
          participant_name: string
          relationship_dynamics: string | null
          relationship_type: string
          shared_commitments: Json | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          communication_preferences?: string | null
          conflict_resolution_style?: string | null
          conversation_history?: Json | null
          created_at?: string
          emotional_patterns?: Json | null
          energy_compatibility?: number | null
          id?: string
          important_topics?: Json | null
          last_conversation_date?: string | null
          memory_triggers?: string | null
          participant_name: string
          relationship_dynamics?: string | null
          relationship_type: string
          shared_commitments?: Json | null
          updated_at?: string
          user_id: string
        }
        Update: {
          communication_preferences?: string | null
          conflict_resolution_style?: string | null
          conversation_history?: Json | null
          created_at?: string
          emotional_patterns?: Json | null
          energy_compatibility?: number | null
          id?: string
          important_topics?: Json | null
          last_conversation_date?: string | null
          memory_triggers?: string | null
          participant_name?: string
          relationship_dynamics?: string | null
          relationship_type?: string
          shared_commitments?: Json | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      cross_device_notifications: {
        Row: {
          created_at: string
          data: NonNullable<Json>
          device_source: string
          expires_at: string | null
          id: string
          is_read: boolean
          notification_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data?: NonNullable<Json>
          device_source: string
          expires_at?: string | null
          id?: string
          is_read?: boolean
          notification_type: string
          user_id: string
        }
        Update: {
          created_at?: string
          data?: NonNullable<Json>
          device_source?: string
          expires_at?: string | null
          id?: string
          is_read?: boolean
          notification_type?: string
          user_id?: string
        }
        Relationships: []
      }
      daily_actions: {
        Row: {
          action_type: string
          calendar_event_id: string | null
          celebration_shown: boolean | null
          completed_at: string | null
          created_at: string
          date: string
          description: string | null
          difficulty_level: number | null
          duration_minutes: number | null
          focus_area: string | null
          goal_id: string | null
          id: string
          is_daily_win: boolean
          priority_id: string | null
          start_time: string | null
          status: string
          title: string
          updated_at: string
          user_id: string
          watchers: string[] | null
        }
        ComputedFields: never
        Insert: {
          action_type?: string
          calendar_event_id?: string | null
          celebration_shown?: boolean | null
          completed_at?: string | null
          created_at?: string
          date?: string
          description?: string | null
          difficulty_level?: number | null
          duration_minutes?: number | null
          focus_area?: string | null
          goal_id?: string | null
          id?: string
          is_daily_win?: boolean
          priority_id?: string | null
          start_time?: string | null
          status?: string
          title: string
          updated_at?: string
          user_id: string
          watchers?: string[] | null
        }
        Update: {
          action_type?: string
          calendar_event_id?: string | null
          celebration_shown?: boolean | null
          completed_at?: string | null
          created_at?: string
          date?: string
          description?: string | null
          difficulty_level?: number | null
          duration_minutes?: number | null
          focus_area?: string | null
          goal_id?: string | null
          id?: string
          is_daily_win?: boolean
          priority_id?: string | null
          start_time?: string | null
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
          watchers?: string[] | null
        }
        Relationships: [
          {
            foreignKeyName: "daily_actions_calendar_event_id_fkey"
            columns: ["calendar_event_id"]
            isOneToOne: false
            referencedRelation: "calendar_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "daily_actions_priority_id_fkey"
            columns: ["priority_id"]
            isOneToOne: false
            referencedRelation: "priorities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_daily_actions_goal"
            columns: ["goal_id"]
            isOneToOne: false
            referencedRelation: "goals"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_win_streaks: {
        Row: {
          created_at: string
          current_streak: number | null
          id: string
          last_win_date: string | null
          longest_streak: number | null
          total_wins: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_streak?: number | null
          id?: string
          last_win_date?: string | null
          longest_streak?: number | null
          total_wins?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          current_streak?: number | null
          id?: string
          last_win_date?: string | null
          longest_streak?: number | null
          total_wins?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      document_import_audit: {
        Row: {
          actions_sent_count: number
          approved_at: string
          created_at: string
          deleted_at: string | null
          deletion_error: string | null
          deletion_status: string
          file_name: string | null
          file_path: string | null
          id: string
          meeting_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          actions_sent_count?: number
          approved_at?: string
          created_at?: string
          deleted_at?: string | null
          deletion_error?: string | null
          deletion_status?: string
          file_name?: string | null
          file_path?: string | null
          id?: string
          meeting_id?: string | null
          user_id: string
        }
        Update: {
          actions_sent_count?: number
          approved_at?: string
          created_at?: string
          deleted_at?: string | null
          deletion_error?: string | null
          deletion_status?: string
          file_name?: string | null
          file_path?: string | null
          id?: string
          meeting_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      email_verifications: {
        Row: {
          created_at: string
          email: string
          expires_at: string
          id: string
          token: string
          used: boolean
          user_id: string | null
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          expires_at?: string
          id?: string
          token: string
          used?: boolean
          user_id?: string | null
          verified_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          token?: string
          used?: boolean
          user_id?: string | null
          verified_at?: string | null
        }
        Relationships: []
      }
      empowerment_statements: {
        Row: {
          category: string
          created_at: string
          engagement_score: number | null
          id: string
          mood: string | null
          season: string | null
          subcategory: string | null
          tags: string[] | null
          text: string
          theme: string | null
          tier: string
          updated_at: string
          usage_count: number | null
          user_type: string
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          engagement_score?: number | null
          id?: string
          mood?: string | null
          season?: string | null
          subcategory?: string | null
          tags?: string[] | null
          text: string
          theme?: string | null
          tier?: string
          updated_at?: string
          usage_count?: number | null
          user_type: string
        }
        Update: {
          category?: string
          created_at?: string
          engagement_score?: number | null
          id?: string
          mood?: string | null
          season?: string | null
          subcategory?: string | null
          tags?: string[] | null
          text?: string
          theme?: string | null
          tier?: string
          updated_at?: string
          usage_count?: number | null
          user_type?: string
        }
        Relationships: []
      }
      event_invitations: {
        Row: {
          created_at: string
          event_id: string
          id: string
          invite_source: string
          invitee_email: string
          invitee_name: string | null
          inviter_id: string
          message: string | null
          responded_at: string | null
          response_date: string | null
          response_message: string | null
          response_token: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_id: string
          id?: string
          invite_source?: string
          invitee_email: string
          invitee_name?: string | null
          inviter_id: string
          message?: string | null
          responded_at?: string | null
          response_date?: string | null
          response_message?: string | null
          response_token?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          event_id?: string
          id?: string
          invite_source?: string
          invitee_email?: string
          invitee_name?: string | null
          inviter_id?: string
          message?: string | null
          responded_at?: string | null
          response_date?: string | null
          response_message?: string | null
          response_token?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_invitations_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "calendar_events"
            referencedColumns: ["id"]
          },
        ]
      }
      event_reminders: {
        Row: {
          benefit_message: string | null
          confirmation_received: boolean | null
          created_at: string
          escalation_level: number | null
          event_id: string
          id: string
          is_active: boolean
          location_context: string | null
          original_motivation: string | null
          pre_reminder_sent_at: string | null
          reminder_methods: string[] | null
          reminder_time: string
          sent_at: string | null
          success_visual_url: string | null
          updated_at: string
          user_id: string
          who_benefits: string | null
        }
        ComputedFields: never
        Insert: {
          benefit_message?: string | null
          confirmation_received?: boolean | null
          created_at?: string
          escalation_level?: number | null
          event_id: string
          id?: string
          is_active?: boolean
          location_context?: string | null
          original_motivation?: string | null
          pre_reminder_sent_at?: string | null
          reminder_methods?: string[] | null
          reminder_time: string
          sent_at?: string | null
          success_visual_url?: string | null
          updated_at?: string
          user_id: string
          who_benefits?: string | null
        }
        Update: {
          benefit_message?: string | null
          confirmation_received?: boolean | null
          created_at?: string
          escalation_level?: number | null
          event_id?: string
          id?: string
          is_active?: boolean
          location_context?: string | null
          original_motivation?: string | null
          pre_reminder_sent_at?: string | null
          reminder_methods?: string[] | null
          reminder_time?: string
          sent_at?: string | null
          success_visual_url?: string | null
          updated_at?: string
          user_id?: string
          who_benefits?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "event_reminders_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "calendar_events"
            referencedColumns: ["id"]
          },
        ]
      }
      external_calendar_events: {
        Row: {
          created_at: string
          date: string
          description: string | null
          end_time: string | null
          external_event_id: string
          id: string
          integration_id: string
          is_all_day: boolean | null
          last_synced: string | null
          location: string | null
          source: string
          status: string | null
          time: string | null
          timezone: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date: string
          description?: string | null
          end_time?: string | null
          external_event_id: string
          id?: string
          integration_id: string
          is_all_day?: boolean | null
          last_synced?: string | null
          location?: string | null
          source: string
          status?: string | null
          time?: string | null
          timezone?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          date?: string
          description?: string | null
          end_time?: string | null
          external_event_id?: string
          id?: string
          integration_id?: string
          is_all_day?: boolean | null
          last_synced?: string | null
          location?: string | null
          source?: string
          status?: string | null
          time?: string | null
          timezone?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "external_calendar_events_integration_id_fkey"
            columns: ["integration_id"]
            isOneToOne: false
            referencedRelation: "calendar_integrations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "external_calendar_events_integration_id_fkey"
            columns: ["integration_id"]
            isOneToOne: false
            referencedRelation: "calendar_integrations_safe"
            referencedColumns: ["id"]
          },
        ]
      }
      extracted_actions: {
        Row: {
          accountable: Json | null
          action_text: string
          action_type: string
          adhoc_loop_ins: NonNullable<Json>
          alternative_phrasings: Json | null
          archived_at: string | null
          assigned_to: string | null
          assigned_watchers: string[] | null
          best_time: string | null
          calendar_checked: boolean | null
          calendar_event_id: string | null
          category: string
          celebration_trigger: string | null
          completion_criteria_specific: string | null
          completion_date: string | null
          confidence_score: number | null
          consulted: NonNullable<Json>
          created_at: string
          created_by: string | null
          detail_level: string | null
          due_context: string | null
          emotional_stakes: string | null
          end_date: string | null
          extraction_method: string | null
          how_steps: string[] | null
          id: string
          if_stuck: string | null
          informed: NonNullable<Json>
          intent_behind: string | null
          meeting_recording_id: string
          micro_tasks: Json | null
          momentum_builder: string | null
          motivation_statement: string | null
          next_natural_steps: string[] | null
          owner: string | null
          owner_email: string | null
          potential_barriers: string[] | null
          priority_level: number | null
          proposed_date: string | null
          proposed_time: string | null
          raci_notified_at: string | null
          reference_code: string | null
          relationship_impact: string | null
          requires_review: boolean | null
          scheduled_date: string | null
          scheduled_time: string | null
          source_quote: string | null
          source_type: string
          start_date: string | null
          status: string
          success_criteria: string | null
          support_circle_notified: boolean | null
          timestamp_in_recording: number | null
          transcript_excerpt: string | null
          two_minute_starter: string | null
          updated_at: string
          user_id: string
          user_notes: string | null
          validation_issues: Json | null
          validation_score: number | null
          verb_category: string | null
          what_outcome: string | null
        }
        ComputedFields: never
        Insert: {
          accountable?: Json | null
          action_text: string
          action_type?: string
          adhoc_loop_ins?: NonNullable<Json>
          alternative_phrasings?: Json | null
          archived_at?: string | null
          assigned_to?: string | null
          assigned_watchers?: string[] | null
          best_time?: string | null
          calendar_checked?: boolean | null
          calendar_event_id?: string | null
          category?: string
          celebration_trigger?: string | null
          completion_criteria_specific?: string | null
          completion_date?: string | null
          confidence_score?: number | null
          consulted?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          detail_level?: string | null
          due_context?: string | null
          emotional_stakes?: string | null
          end_date?: string | null
          extraction_method?: string | null
          how_steps?: string[] | null
          id?: string
          if_stuck?: string | null
          informed?: NonNullable<Json>
          intent_behind?: string | null
          meeting_recording_id: string
          micro_tasks?: Json | null
          momentum_builder?: string | null
          motivation_statement?: string | null
          next_natural_steps?: string[] | null
          owner?: string | null
          owner_email?: string | null
          potential_barriers?: string[] | null
          priority_level?: number | null
          proposed_date?: string | null
          proposed_time?: string | null
          raci_notified_at?: string | null
          reference_code?: string | null
          relationship_impact?: string | null
          requires_review?: boolean | null
          scheduled_date?: string | null
          scheduled_time?: string | null
          source_quote?: string | null
          source_type?: string
          start_date?: string | null
          status?: string
          success_criteria?: string | null
          support_circle_notified?: boolean | null
          timestamp_in_recording?: number | null
          transcript_excerpt?: string | null
          two_minute_starter?: string | null
          updated_at?: string
          user_id: string
          user_notes?: string | null
          validation_issues?: Json | null
          validation_score?: number | null
          verb_category?: string | null
          what_outcome?: string | null
        }
        Update: {
          accountable?: Json | null
          action_text?: string
          action_type?: string
          adhoc_loop_ins?: NonNullable<Json>
          alternative_phrasings?: Json | null
          archived_at?: string | null
          assigned_to?: string | null
          assigned_watchers?: string[] | null
          best_time?: string | null
          calendar_checked?: boolean | null
          calendar_event_id?: string | null
          category?: string
          celebration_trigger?: string | null
          completion_criteria_specific?: string | null
          completion_date?: string | null
          confidence_score?: number | null
          consulted?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          detail_level?: string | null
          due_context?: string | null
          emotional_stakes?: string | null
          end_date?: string | null
          extraction_method?: string | null
          how_steps?: string[] | null
          id?: string
          if_stuck?: string | null
          informed?: NonNullable<Json>
          intent_behind?: string | null
          meeting_recording_id?: string
          micro_tasks?: Json | null
          momentum_builder?: string | null
          motivation_statement?: string | null
          next_natural_steps?: string[] | null
          owner?: string | null
          owner_email?: string | null
          potential_barriers?: string[] | null
          priority_level?: number | null
          proposed_date?: string | null
          proposed_time?: string | null
          raci_notified_at?: string | null
          reference_code?: string | null
          relationship_impact?: string | null
          requires_review?: boolean | null
          scheduled_date?: string | null
          scheduled_time?: string | null
          source_quote?: string | null
          source_type?: string
          start_date?: string | null
          status?: string
          success_criteria?: string | null
          support_circle_notified?: boolean | null
          timestamp_in_recording?: number | null
          transcript_excerpt?: string | null
          two_minute_starter?: string | null
          updated_at?: string
          user_id?: string
          user_notes?: string | null
          validation_issues?: Json | null
          validation_score?: number | null
          verb_category?: string | null
          what_outcome?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "extracted_actions_meeting_recording_id_fkey"
            columns: ["meeting_recording_id"]
            isOneToOne: false
            referencedRelation: "meeting_recordings"
            referencedColumns: ["id"]
          },
        ]
      }
      founder_playbook_progress: {
        Row: {
          created_at: string
          horizon: string
          id: string
          item_key: string
          note: string | null
          status: string | null
          updated_at: string
          updated_by: string | null
          value: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          horizon?: string
          id?: string
          item_key: string
          note?: string | null
          status?: string | null
          updated_at?: string
          updated_by?: string | null
          value?: string | null
        }
        Update: {
          created_at?: string
          horizon?: string
          id?: string
          item_key?: string
          note?: string | null
          status?: string | null
          updated_at?: string
          updated_by?: string | null
          value?: string | null
        }
        Relationships: []
      }
      founding_feedback: {
        Row: {
          category: string
          created_at: string
          edition_version: string
          id: string
          message: string
          ok_to_contact: boolean
          route: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          edition_version?: string
          id?: string
          message: string
          ok_to_contact?: boolean
          route?: string | null
          user_id: string
        }
        Update: {
          category?: string
          created_at?: string
          edition_version?: string
          id?: string
          message?: string
          ok_to_contact?: boolean
          route?: string | null
          user_id?: string
        }
        Relationships: []
      }
      goals: {
        Row: {
          annual_priority_id: string | null
          category: string | null
          created_at: string
          description: string | null
          id: string
          progress_percentage: number | null
          status: string
          target_date: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          annual_priority_id?: string | null
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          progress_percentage?: number | null
          status?: string
          target_date?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          annual_priority_id?: string | null
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          progress_percentage?: number | null
          status?: string
          target_date?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "goals_annual_priority_id_fkey"
            columns: ["annual_priority_id"]
            isOneToOne: false
            referencedRelation: "annual_priorities"
            referencedColumns: ["id"]
          },
        ]
      }
      gratitude_entries: {
        Row: {
          created_at: string
          date: string
          gratitude_text: string
          id: string
          prompt_type: string
          updated_at: string
          user_id: string
          why_grateful: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date?: string
          gratitude_text: string
          id?: string
          prompt_type?: string
          updated_at?: string
          user_id: string
          why_grateful?: string | null
        }
        Update: {
          created_at?: string
          date?: string
          gratitude_text?: string
          id?: string
          prompt_type?: string
          updated_at?: string
          user_id?: string
          why_grateful?: string | null
        }
        Relationships: []
      }
      growth_states: {
        Row: {
          created_at: string
          goal_id: string | null
          id: string
          letter: Database["public"]["Enums"]["growth_letter"]
          logged_at: string
          note: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          goal_id?: string | null
          id?: string
          letter: Database["public"]["Enums"]["growth_letter"]
          logged_at?: string
          note?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          goal_id?: string | null
          id?: string
          letter?: Database["public"]["Enums"]["growth_letter"]
          logged_at?: string
          note?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "growth_states_goal_id_fkey"
            columns: ["goal_id"]
            isOneToOne: false
            referencedRelation: "goals"
            referencedColumns: ["id"]
          },
        ]
      }
      item_notes: {
        Row: {
          author_name: string | null
          author_user_id: string
          body: string
          created_at: string
          id: string
          kind: string
          owner_user_id: string
          read_at: string | null
          target_id: string
          target_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_name?: string | null
          author_user_id: string
          body: string
          created_at?: string
          id?: string
          kind?: string
          owner_user_id: string
          read_at?: string | null
          target_id: string
          target_type: string
          updated_at?: string
        }
        Update: {
          author_name?: string | null
          author_user_id?: string
          body?: string
          created_at?: string
          id?: string
          kind?: string
          owner_user_id?: string
          read_at?: string | null
          target_id?: string
          target_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      meeting_recordings: {
        Row: {
          created_at: string
          downloaded_at: string | null
          emotional_context: string | null
          ended_at: string | null
          energy_level: number | null
          id: string
          is_active: boolean
          location: string | null
          meeting_context: string | null
          meeting_title: string
          meeting_type: string
          output_mode: string
          participants: NonNullable<Json>
          processing_completed_at: string | null
          processing_error: string | null
          processing_status: string | null
          proposed_schedule: Json | null
          recording_id: string | null
          reference_code: string | null
          relationship_context: Json | null
          source_state: string
          speaker_names: NonNullable<Json>
          started_at: string
          summary_card: Json | null
          transcript: string | null
          transcript_deleted_at: string | null
          transcript_edited_at: string | null
          transcript_expires_at: string | null
          transcript_original: string | null
          transcript_utterances: Json | null
          transcription_quality: string | null
          updated_at: string
          user_id: string
          watchers: string[] | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          downloaded_at?: string | null
          emotional_context?: string | null
          ended_at?: string | null
          energy_level?: number | null
          id?: string
          is_active?: boolean
          location?: string | null
          meeting_context?: string | null
          meeting_title: string
          meeting_type?: string
          output_mode?: string
          participants?: NonNullable<Json>
          processing_completed_at?: string | null
          processing_error?: string | null
          processing_status?: string | null
          proposed_schedule?: Json | null
          recording_id?: string | null
          reference_code?: string | null
          relationship_context?: Json | null
          source_state?: string
          speaker_names?: NonNullable<Json>
          started_at?: string
          summary_card?: Json | null
          transcript?: string | null
          transcript_deleted_at?: string | null
          transcript_edited_at?: string | null
          transcript_expires_at?: string | null
          transcript_original?: string | null
          transcript_utterances?: Json | null
          transcription_quality?: string | null
          updated_at?: string
          user_id: string
          watchers?: string[] | null
        }
        Update: {
          created_at?: string
          downloaded_at?: string | null
          emotional_context?: string | null
          ended_at?: string | null
          energy_level?: number | null
          id?: string
          is_active?: boolean
          location?: string | null
          meeting_context?: string | null
          meeting_title?: string
          meeting_type?: string
          output_mode?: string
          participants?: NonNullable<Json>
          processing_completed_at?: string | null
          processing_error?: string | null
          processing_status?: string | null
          proposed_schedule?: Json | null
          recording_id?: string | null
          reference_code?: string | null
          relationship_context?: Json | null
          source_state?: string
          speaker_names?: NonNullable<Json>
          started_at?: string
          summary_card?: Json | null
          transcript?: string | null
          transcript_deleted_at?: string | null
          transcript_edited_at?: string | null
          transcript_expires_at?: string | null
          transcript_original?: string | null
          transcript_utterances?: Json | null
          transcription_quality?: string | null
          updated_at?: string
          user_id?: string
          watchers?: string[] | null
        }
        Relationships: [
          {
            foreignKeyName: "meeting_recordings_recording_id_fkey"
            columns: ["recording_id"]
            isOneToOne: false
            referencedRelation: "voice_recordings"
            referencedColumns: ["id"]
          },
        ]
      }
      memory_bridge_comments: {
        Row: {
          comment_text: string
          commenter_member_id: string
          created_at: string
          id: string
          is_read: boolean
          meeting_recording_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          comment_text: string
          commenter_member_id: string
          created_at?: string
          id?: string
          is_read?: boolean
          meeting_recording_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          comment_text?: string
          commenter_member_id?: string
          created_at?: string
          id?: string
          is_read?: boolean
          meeting_recording_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "memory_bridge_comments_meeting_recording_id_fkey"
            columns: ["meeting_recording_id"]
            isOneToOne: false
            referencedRelation: "meeting_recordings"
            referencedColumns: ["id"]
          },
        ]
      }
      memory_comments: {
        Row: {
          comment: string
          commenter_email: string
          commenter_name: string
          created_at: string
          id: string
          memory_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          comment: string
          commenter_email: string
          commenter_name: string
          created_at?: string
          id?: string
          memory_id: string
          updated_at?: string
        }
        Update: {
          comment?: string
          commenter_email?: string
          commenter_name?: string
          created_at?: string
          id?: string
          memory_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "memory_comments_memory_id_fkey"
            columns: ["memory_id"]
            isOneToOne: false
            referencedRelation: "memory_entries"
            referencedColumns: ["id"]
          },
        ]
      }
      memory_entries: {
        Row: {
          category: string | null
          content: string | null
          created_at: string
          file_path: string | null
          file_size_bytes: number | null
          id: string
          is_favorite: boolean | null
          memory_type: string
          tags: string[] | null
          title: string
          updated_at: string
          user_id: string
          visibility_level: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          content?: string | null
          created_at?: string
          file_path?: string | null
          file_size_bytes?: number | null
          id?: string
          is_favorite?: boolean | null
          memory_type?: string
          tags?: string[] | null
          title: string
          updated_at?: string
          user_id: string
          visibility_level?: string
        }
        Update: {
          category?: string | null
          content?: string | null
          created_at?: string
          file_path?: string | null
          file_size_bytes?: number | null
          id?: string
          is_favorite?: boolean | null
          memory_type?: string
          tags?: string[] | null
          title?: string
          updated_at?: string
          user_id?: string
          visibility_level?: string
        }
        Relationships: []
      }
      memory_watchers: {
        Row: {
          can_comment: boolean | null
          can_view: boolean | null
          created_at: string
          id: string
          memory_id: string
          user_id: string
          watcher_email: string
        }
        ComputedFields: never
        Insert: {
          can_comment?: boolean | null
          can_view?: boolean | null
          created_at?: string
          id?: string
          memory_id: string
          user_id: string
          watcher_email: string
        }
        Update: {
          can_comment?: boolean | null
          can_view?: boolean | null
          created_at?: string
          id?: string
          memory_id?: string
          user_id?: string
          watcher_email?: string
        }
        Relationships: [
          {
            foreignKeyName: "memory_watchers_memory_id_fkey"
            columns: ["memory_id"]
            isOneToOne: false
            referencedRelation: "memory_entries"
            referencedColumns: ["id"]
          },
        ]
      }
      mfa_factors: {
        Row: {
          backup_codes: Json | null
          created_at: string
          factor_name: string | null
          factor_type: string
          id: string
          is_enabled: boolean
          is_verified: boolean
          phone_number: string | null
          secret: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          backup_codes?: Json | null
          created_at?: string
          factor_name?: string | null
          factor_type: string
          id?: string
          is_enabled?: boolean
          is_verified?: boolean
          phone_number?: string | null
          secret?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          backup_codes?: Json | null
          created_at?: string
          factor_name?: string | null
          factor_type?: string
          id?: string
          is_enabled?: boolean
          is_verified?: boolean
          phone_number?: string | null
          secret?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      mfa_verification_attempts: {
        Row: {
          created_at: string
          factor_type: string
          id: string
          ip_address: unknown
          success: boolean
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          factor_type: string
          id?: string
          ip_address?: unknown
          success: boolean
          user_agent?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          factor_type?: string
          id?: string
          ip_address?: unknown
          success?: boolean
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      monthly_themes: {
        Row: {
          created_at: string
          id: string
          month: number
          theme: string
          updated_at: string
          user_id: string
          year: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          month: number
          theme: string
          updated_at?: string
          user_id: string
          year: number
        }
        Update: {
          created_at?: string
          id?: string
          month?: number
          theme?: string
          updated_at?: string
          user_id?: string
          year?: number
        }
        Relationships: []
      }
      mood_entries: {
        Row: {
          context: string | null
          created_at: string
          date: string
          emotional_note: string | null
          emotions: string[] | null
          energy_level: number
          gratitude_note: string | null
          id: string
          mood: string
          notes: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          context?: string | null
          created_at?: string
          date?: string
          emotional_note?: string | null
          emotions?: string[] | null
          energy_level: number
          gratitude_note?: string | null
          id?: string
          mood: string
          notes?: string | null
          user_id: string
        }
        Update: {
          context?: string | null
          created_at?: string
          date?: string
          emotional_note?: string | null
          emotions?: string[] | null
          energy_level?: number
          gratitude_note?: string | null
          id?: string
          mood?: string
          notes?: string | null
          user_id?: string
        }
        Relationships: []
      }
      notes: {
        Row: {
          content: string | null
          created_at: string
          decision_context: string | null
          decision_outcome: string | null
          decision_tags: string[] | null
          decision_type: string | null
          id: string
          is_decision: boolean | null
          reflection_date: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string
          decision_context?: string | null
          decision_outcome?: string | null
          decision_tags?: string[] | null
          decision_type?: string | null
          id?: string
          is_decision?: boolean | null
          reflection_date?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string | null
          created_at?: string
          decision_context?: string | null
          decision_outcome?: string | null
          decision_tags?: string[] | null
          decision_type?: string | null
          id?: string
          is_decision?: boolean | null
          reflection_date?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      oauth_states: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          provider: string
          token: string
          used: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string
          id?: string
          provider: string
          token: string
          used?: boolean
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          provider?: string
          token?: string
          used?: boolean
          user_id?: string
        }
        Relationships: []
      }
      payment_methods: {
        Row: {
          card_brand: string | null
          card_exp_month: number | null
          card_exp_year: number | null
          card_last4: string | null
          created_at: string
          id: string
          is_default: boolean | null
          stripe_payment_method_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          card_brand?: string | null
          card_exp_month?: number | null
          card_exp_year?: number | null
          card_last4?: string | null
          created_at?: string
          id?: string
          is_default?: boolean | null
          stripe_payment_method_id: string
          user_id: string
        }
        Update: {
          card_brand?: string | null
          card_exp_month?: number | null
          card_exp_year?: number | null
          card_last4?: string | null
          created_at?: string
          id?: string
          is_default?: boolean | null
          stripe_payment_method_id?: string
          user_id?: string
        }
        Relationships: []
      }
      planning_scopes: {
        Row: {
          core: string | null
          created_at: string
          id: string
          key: string | null
          parent_id: string | null
          period_start: string
          scope: string
          source: string
          stretch: string | null
          updated_at: string
          user_id: string
          vision_text: string | null
        }
        ComputedFields: never
        Insert: {
          core?: string | null
          created_at?: string
          id?: string
          key?: string | null
          parent_id?: string | null
          period_start: string
          scope: string
          source?: string
          stretch?: string | null
          updated_at?: string
          user_id: string
          vision_text?: string | null
        }
        Update: {
          core?: string | null
          created_at?: string
          id?: string
          key?: string | null
          parent_id?: string | null
          period_start?: string
          scope?: string
          source?: string
          stretch?: string | null
          updated_at?: string
          user_id?: string
          vision_text?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "planning_scopes_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "planning_scopes"
            referencedColumns: ["id"]
          },
        ]
      }
      priorities: {
        Row: {
          created_at: string
          date: string | null
          goal_id: string | null
          id: string
          is_shareable: boolean
          month: number | null
          notes: string | null
          priority_number: number
          scope: string
          status: string
          title: string
          updated_at: string
          user_id: string
          week_number: number | null
          year: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date?: string | null
          goal_id?: string | null
          id?: string
          is_shareable?: boolean
          month?: number | null
          notes?: string | null
          priority_number: number
          scope: string
          status?: string
          title: string
          updated_at?: string
          user_id: string
          week_number?: number | null
          year?: number
        }
        Update: {
          created_at?: string
          date?: string | null
          goal_id?: string | null
          id?: string
          is_shareable?: boolean
          month?: number | null
          notes?: string | null
          priority_number?: number
          scope?: string
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
          week_number?: number | null
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "priorities_goal_id_fkey"
            columns: ["goal_id"]
            isOneToOne: false
            referencedRelation: "goals"
            referencedColumns: ["id"]
          },
        ]
      }
      product_decisions: {
        Row: {
          created_at: string
          decided_at: string
          decided_by: string | null
          evidence: string | null
          feature: string
          id: string
          metric_value: number | null
          notes: string | null
          verdict: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          decided_at?: string
          decided_by?: string | null
          evidence?: string | null
          feature: string
          id?: string
          metric_value?: number | null
          notes?: string | null
          verdict?: string
        }
        Update: {
          created_at?: string
          decided_at?: string
          decided_by?: string | null
          evidence?: string | null
          feature?: string
          id?: string
          metric_value?: number | null
          notes?: string | null
          verdict?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          custom_user_type: string | null
          email: string
          founding_comped: boolean
          founding_member: boolean
          id: string
          mfa_enabled: boolean | null
          name: string
          onboarding_completed: boolean | null
          onboarding_data: Json | null
          onboarding_step: string | null
          persona_mode: string | null
          phone_number: string | null
          phone_verified: boolean | null
          planning_day_of_week: number | null
          privacy_mode: Database["public"]["Enums"]["privacy_mode"]
          require_mfa_for_sensitive_actions: boolean | null
          support_circle_can_view_growth: boolean
          updated_at: string
          user_type: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          custom_user_type?: string | null
          email: string
          founding_comped?: boolean
          founding_member?: boolean
          id: string
          mfa_enabled?: boolean | null
          name: string
          onboarding_completed?: boolean | null
          onboarding_data?: Json | null
          onboarding_step?: string | null
          persona_mode?: string | null
          phone_number?: string | null
          phone_verified?: boolean | null
          planning_day_of_week?: number | null
          privacy_mode?: Database["public"]["Enums"]["privacy_mode"]
          require_mfa_for_sensitive_actions?: boolean | null
          support_circle_can_view_growth?: boolean
          updated_at?: string
          user_type?: string | null
        }
        Update: {
          created_at?: string
          custom_user_type?: string | null
          email?: string
          founding_comped?: boolean
          founding_member?: boolean
          id?: string
          mfa_enabled?: boolean | null
          name?: string
          onboarding_completed?: boolean | null
          onboarding_data?: Json | null
          onboarding_step?: string | null
          persona_mode?: string | null
          phone_number?: string | null
          phone_verified?: boolean | null
          planning_day_of_week?: number | null
          privacy_mode?: Database["public"]["Enums"]["privacy_mode"]
          require_mfa_for_sensitive_actions?: boolean | null
          support_circle_can_view_growth?: boolean
          updated_at?: string
          user_type?: string | null
        }
        Relationships: []
      }
      recording_consent: {
        Row: {
          audio_retention_days: number | null
          consent_text: string
          consented_at: string
          created_at: string
          id: string
          privacy_mode: Database["public"]["Enums"]["privacy_mode"]
          transcript_retention_days: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          audio_retention_days?: number | null
          consent_text: string
          consented_at?: string
          created_at?: string
          id?: string
          privacy_mode: Database["public"]["Enums"]["privacy_mode"]
          transcript_retention_days?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          audio_retention_days?: number | null
          consent_text?: string
          consented_at?: string
          created_at?: string
          id?: string
          privacy_mode?: Database["public"]["Enums"]["privacy_mode"]
          transcript_retention_days?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      recording_month_usage: {
        Row: {
          created_at: string
          month_start: string
          recording_count: number
          updated_at: string
          used_seconds: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          month_start: string
          recording_count?: number
          updated_at?: string
          used_seconds?: number
          user_id: string
        }
        Update: {
          created_at?: string
          month_start?: string
          recording_count?: number
          updated_at?: string
          used_seconds?: number
          user_id?: string
        }
        Relationships: []
      }
      recording_usage_tracking: {
        Row: {
          comment_count: number
          created_at: string
          daily_duration_minutes: number | null
          daily_limit_reached_at: string | null
          id: string
          last_recording_date: string | null
          period_end: string
          period_start: string
          recording_count: number
          recording_duration_minutes: number
          subscription_tier: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          comment_count?: number
          created_at?: string
          daily_duration_minutes?: number | null
          daily_limit_reached_at?: string | null
          id?: string
          last_recording_date?: string | null
          period_end: string
          period_start: string
          recording_count?: number
          recording_duration_minutes?: number
          subscription_tier?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          comment_count?: number
          created_at?: string
          daily_duration_minutes?: number | null
          daily_limit_reached_at?: string | null
          id?: string
          last_recording_date?: string | null
          period_end?: string
          period_start?: string
          recording_count?: number
          recording_duration_minutes?: number
          subscription_tier?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      reminder_responses: {
        Row: {
          created_at: string
          id: string
          reminder_id: string
          responded_at: string | null
          response_note: string | null
          response_type: string | null
          sent_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          reminder_id: string
          responded_at?: string | null
          response_note?: string | null
          response_type?: string | null
          sent_at: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          reminder_id?: string
          responded_at?: string | null
          response_note?: string | null
          response_type?: string | null
          sent_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reminder_responses_reminder_id_fkey"
            columns: ["reminder_id"]
            isOneToOne: false
            referencedRelation: "accountability_reminders"
            referencedColumns: ["id"]
          },
        ]
      }
      reminder_streaks: {
        Row: {
          created_at: string | null
          current_streak: number | null
          id: string
          last_completed_at: string | null
          longest_streak: number | null
          reminder_type: string
          total_completions: number | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          current_streak?: number | null
          id?: string
          last_completed_at?: string | null
          longest_streak?: number | null
          reminder_type?: string
          total_completions?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          current_streak?: number | null
          id?: string
          last_completed_at?: string | null
          longest_streak?: number | null
          reminder_type?: string
          total_completions?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      research_consent: {
        Row: {
          consent_version: string
          granted: boolean
          granted_at: string | null
          updated_at: string
          user_id: string
          withdrawn_at: string | null
        }
        ComputedFields: never
        Insert: {
          consent_version?: string
          granted?: boolean
          granted_at?: string | null
          updated_at?: string
          user_id: string
          withdrawn_at?: string | null
        }
        Update: {
          consent_version?: string
          granted?: boolean
          granted_at?: string | null
          updated_at?: string
          user_id?: string
          withdrawn_at?: string | null
        }
        Relationships: []
      }
      research_events: {
        Row: {
          age_band: string | null
          created_at: string
          id: string
          metric: string
          metric_value: number | null
          months_since_event_band: string | null
          occurred_on: string
          persona_band: string | null
          pseudonym_id: string
          stage_band: string | null
        }
        ComputedFields: never
        Insert: {
          age_band?: string | null
          created_at?: string
          id?: string
          metric: string
          metric_value?: number | null
          months_since_event_band?: string | null
          occurred_on?: string
          persona_band?: string | null
          pseudonym_id: string
          stage_band?: string | null
        }
        Update: {
          age_band?: string | null
          created_at?: string
          id?: string
          metric?: string
          metric_value?: number | null
          months_since_event_band?: string | null
          occurred_on?: string
          persona_band?: string | null
          pseudonym_id?: string
          stage_band?: string | null
        }
        Relationships: []
      }
      research_salt: {
        Row: {
          id: boolean
          salt: string
        }
        ComputedFields: never
        Insert: {
          id?: boolean
          salt?: string
        }
        Update: {
          id?: boolean
          salt?: string
        }
        Relationships: []
      }
      security_events: {
        Row: {
          created_at: string
          event_data: Json | null
          event_type: string
          id: string
          ip_address: unknown
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_data?: Json | null
          event_type: string
          id?: string
          ip_address?: unknown
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          event_data?: Json | null
          event_type?: string
          id?: string
          ip_address?: unknown
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      shared_traceability_views: {
        Row: {
          can_comment: boolean
          created_at: string
          expires_at: string | null
          id: string
          is_active: boolean
          support_circle_member_id: string
          updated_at: string
          user_id: string
          view_type: string
        }
        ComputedFields: never
        Insert: {
          can_comment?: boolean
          created_at?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean
          support_circle_member_id: string
          updated_at?: string
          user_id: string
          view_type?: string
        }
        Update: {
          can_comment?: boolean
          created_at?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean
          support_circle_member_id?: string
          updated_at?: string
          user_id?: string
          view_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "shared_traceability_views_support_circle_member_id_fkey"
            columns: ["support_circle_member_id"]
            isOneToOne: false
            referencedRelation: "support_circle_members"
            referencedColumns: ["id"]
          },
        ]
      }
      subscriptions: {
        Row: {
          cancel_at_period_end: boolean | null
          created_at: string
          current_period_end: string | null
          current_period_start: string | null
          id: string
          plan_type: string
          status: string
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          trial_end: string | null
          trial_start: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cancel_at_period_end?: boolean | null
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          id?: string
          plan_type?: string
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          trial_end?: string | null
          trial_start?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          cancel_at_period_end?: boolean | null
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          id?: string
          plan_type?: string
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          trial_end?: string | null
          trial_start?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      support_circle_members: {
        Row: {
          can_receive_alerts: boolean
          can_send_reminders: boolean
          created_at: string
          id: string
          invitation_expires_at: string | null
          invitation_token: string | null
          invited_at: string | null
          joined_at: string | null
          member_email: string | null
          member_name: string
          member_phone: string | null
          notification_preferences: NonNullable<Json>
          permissions: NonNullable<Json>
          relationship: string
          role: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          can_receive_alerts?: boolean
          can_send_reminders?: boolean
          created_at?: string
          id?: string
          invitation_expires_at?: string | null
          invitation_token?: string | null
          invited_at?: string | null
          joined_at?: string | null
          member_email?: string | null
          member_name: string
          member_phone?: string | null
          notification_preferences?: NonNullable<Json>
          permissions?: NonNullable<Json>
          relationship: string
          role?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          can_receive_alerts?: boolean
          can_send_reminders?: boolean
          created_at?: string
          id?: string
          invitation_expires_at?: string | null
          invitation_token?: string | null
          invited_at?: string | null
          joined_at?: string | null
          member_email?: string | null
          member_name?: string
          member_phone?: string | null
          notification_preferences?: NonNullable<Json>
          permissions?: NonNullable<Json>
          relationship?: string
          role?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      support_circle_messages: {
        Row: {
          created_at: string
          id: string
          is_read: boolean
          message_text: string
          message_type: string
          recipient_user_id: string
          related_action_id: string | null
          sender_member_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_read?: boolean
          message_text: string
          message_type?: string
          recipient_user_id: string
          related_action_id?: string | null
          sender_member_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_read?: boolean
          message_text?: string
          message_type?: string
          recipient_user_id?: string
          related_action_id?: string | null
          sender_member_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_circle_messages_sender_member_id_fkey"
            columns: ["sender_member_id"]
            isOneToOne: false
            referencedRelation: "support_circle_members"
            referencedColumns: ["id"]
          },
        ]
      }
      support_member_action_notes: {
        Row: {
          action_id: string
          created_at: string | null
          id: string
          is_visible_to_user: boolean | null
          note_text: string
          note_type: string
          support_member_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          action_id: string
          created_at?: string | null
          id?: string
          is_visible_to_user?: boolean | null
          note_text: string
          note_type?: string
          support_member_id: string
          updated_at?: string | null
        }
        Update: {
          action_id?: string
          created_at?: string | null
          id?: string
          is_visible_to_user?: boolean | null
          note_text?: string
          note_type?: string
          support_member_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "support_member_action_notes_action_id_fkey"
            columns: ["action_id"]
            isOneToOne: false
            referencedRelation: "extracted_actions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_member_action_notes_support_member_id_fkey"
            columns: ["support_member_id"]
            isOneToOne: false
            referencedRelation: "support_circle_members"
            referencedColumns: ["id"]
          },
        ]
      }
      symptom_logs: {
        Row: {
          created_at: string
          date: string
          diastolic: number | null
          id: string
          notes: string | null
          severity: number
          steps: number | null
          symptom_type: string
          systolic: number | null
          time: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date: string
          diastolic?: number | null
          id?: string
          notes?: string | null
          severity: number
          steps?: number | null
          symptom_type: string
          systolic?: number | null
          time: string
          user_id: string
        }
        Update: {
          created_at?: string
          date?: string
          diastolic?: number | null
          id?: string
          notes?: string | null
          severity?: number
          steps?: number | null
          symptom_type?: string
          systolic?: number | null
          time?: string
          user_id?: string
        }
        Relationships: []
      }
      time_blocks: {
        Row: {
          block_type: string
          color: string
          created_at: string
          date: string | null
          day_of_week: number | null
          end_time: string
          id: string
          is_active: boolean
          meetings_allowed: boolean
          name: string
          repeat_rule: string
          start_time: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          block_type?: string
          color?: string
          created_at?: string
          date?: string | null
          day_of_week?: number | null
          end_time: string
          id?: string
          is_active?: boolean
          meetings_allowed?: boolean
          name: string
          repeat_rule?: string
          start_time: string
          updated_at?: string
          user_id: string
        }
        Update: {
          block_type?: string
          color?: string
          created_at?: string
          date?: string | null
          day_of_week?: number | null
          end_time?: string
          id?: string
          is_active?: boolean
          meetings_allowed?: boolean
          name?: string
          repeat_rule?: string
          start_time?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      transcription_jobs: {
        Row: {
          completed_at: string | null
          created_at: string
          error_message: string | null
          id: string
          job_id: string | null
          meeting_id: string
          metadata: Json | null
          provider: string
          recording_id: string
          status: string
          transcript_text: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          job_id?: string | null
          meeting_id: string
          metadata?: Json | null
          provider?: string
          recording_id: string
          status?: string
          transcript_text?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          job_id?: string | null
          meeting_id?: string
          metadata?: Json | null
          provider?: string
          recording_id?: string
          status?: string
          transcript_text?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      trial_subscriptions: {
        Row: {
          created_at: string
          id: string
          plan_type: string
          reminder_sent_day5: boolean | null
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          trial_end_date: string
          trial_start_date: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          plan_type: string
          reminder_sent_day5?: boolean | null
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          trial_end_date?: string
          trial_start_date?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          plan_type?: string
          reminder_sent_day5?: boolean | null
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          trial_end_date?: string
          trial_start_date?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      trusted_devices: {
        Row: {
          created_at: string
          device_fingerprint: string
          device_name: string | null
          expires_at: string
          id: string
          last_used_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          device_fingerprint: string
          device_name?: string | null
          expires_at?: string
          id?: string
          last_used_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          device_fingerprint?: string
          device_name?: string | null
          expires_at?: string
          id?: string
          last_used_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_contacts: {
        Row: {
          created_at: string
          email: string
          id: string
          name: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          name?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          name?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_favorite_statements: {
        Row: {
          created_at: string
          id: string
          statement_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          statement_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          statement_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_favorite_statements_statement_id_fkey"
            columns: ["statement_id"]
            isOneToOne: false
            referencedRelation: "empowerment_statements"
            referencedColumns: ["id"]
          },
        ]
      }
      user_onboarding: {
        Row: {
          chosen_path: string | null
          completed: boolean
          completed_at: string | null
          created_at: string | null
          current_step: number
          id: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          chosen_path?: string | null
          completed?: boolean
          completed_at?: string | null
          created_at?: string | null
          current_step?: number
          id?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          chosen_path?: string | null
          completed?: boolean
          completed_at?: string | null
          created_at?: string | null
          current_step?: number
          id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_onboarding_progress: {
        Row: {
          assessment_id: string | null
          created_at: string
          current_step: string
          id: string
          step_data: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assessment_id?: string | null
          created_at?: string
          current_step?: string
          id?: string
          step_data?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          assessment_id?: string | null
          created_at?: string
          current_step?: string
          id?: string
          step_data?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_onboarding_progress_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessment_results"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          granted_at: string | null
          granted_by: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          granted_at?: string | null
          granted_by?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          granted_at?: string | null
          granted_by?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_schedule_preferences: {
        Row: {
          auto_accept_scheduling: boolean | null
          auto_finish_enabled: boolean
          auto_insert_breaks: boolean
          best_window_enabled: boolean
          best_window_end: string
          best_window_start: string
          brain_healthy_enabled: boolean
          break_length_minutes: number
          break_style: string
          break_style_custom_label: string | null
          capture_prompt_enabled: boolean
          companion_capture_enabled: boolean
          created_at: string
          daily_meeting_cap: number
          energy_level: number | null
          focus_block_minutes: number
          id: string
          learned_adjustments: NonNullable<Json>
          longer_break_length_minutes: number
          longer_break_trigger_minutes: number
          min_meeting_gap_minutes: number
          no_daily_cap: boolean
          notes: string | null
          pomodoro_preset: string
          preference_type: string
          priority_levels_by_type: NonNullable<Json>
          protected_windows: NonNullable<Json>
          quiet_finish_minutes: number
          reminder_buffer_minutes: number
          time_block_template: string
          time_blocking_enabled: boolean
          time_slots: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auto_accept_scheduling?: boolean | null
          auto_finish_enabled?: boolean
          auto_insert_breaks?: boolean
          best_window_enabled?: boolean
          best_window_end?: string
          best_window_start?: string
          brain_healthy_enabled?: boolean
          break_length_minutes?: number
          break_style?: string
          break_style_custom_label?: string | null
          capture_prompt_enabled?: boolean
          companion_capture_enabled?: boolean
          created_at?: string
          daily_meeting_cap?: number
          energy_level?: number | null
          focus_block_minutes?: number
          id?: string
          learned_adjustments?: NonNullable<Json>
          longer_break_length_minutes?: number
          longer_break_trigger_minutes?: number
          min_meeting_gap_minutes?: number
          no_daily_cap?: boolean
          notes?: string | null
          pomodoro_preset?: string
          preference_type: string
          priority_levels_by_type?: NonNullable<Json>
          protected_windows?: NonNullable<Json>
          quiet_finish_minutes?: number
          reminder_buffer_minutes?: number
          time_block_template?: string
          time_blocking_enabled?: boolean
          time_slots?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          auto_accept_scheduling?: boolean | null
          auto_finish_enabled?: boolean
          auto_insert_breaks?: boolean
          best_window_enabled?: boolean
          best_window_end?: string
          best_window_start?: string
          brain_healthy_enabled?: boolean
          break_length_minutes?: number
          break_style?: string
          break_style_custom_label?: string | null
          capture_prompt_enabled?: boolean
          companion_capture_enabled?: boolean
          created_at?: string
          daily_meeting_cap?: number
          energy_level?: number | null
          focus_block_minutes?: number
          id?: string
          learned_adjustments?: NonNullable<Json>
          longer_break_length_minutes?: number
          longer_break_trigger_minutes?: number
          min_meeting_gap_minutes?: number
          no_daily_cap?: boolean
          notes?: string | null
          pomodoro_preset?: string
          preference_type?: string
          priority_levels_by_type?: NonNullable<Json>
          protected_windows?: NonNullable<Json>
          quiet_finish_minutes?: number
          reminder_buffer_minutes?: number
          time_block_template?: string
          time_blocking_enabled?: boolean
          time_slots?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_statement_history: {
        Row: {
          created_at: string
          id: string
          shown_date: string
          statement_id: string
          user_energy: number | null
          user_id: string
          user_mood: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          shown_date?: string
          statement_id: string
          user_energy?: number | null
          user_id: string
          user_mood?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          shown_date?: string
          statement_id?: string
          user_energy?: number | null
          user_id?: string
          user_mood?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "user_statement_history_statement_id_fkey"
            columns: ["statement_id"]
            isOneToOne: false
            referencedRelation: "empowerment_statements"
            referencedColumns: ["id"]
          },
        ]
      }
      user_statement_interactions: {
        Row: {
          created_at: string
          id: string
          interaction_data: Json | null
          interaction_type: string
          statement_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          interaction_data?: Json | null
          interaction_type: string
          statement_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          interaction_data?: Json | null
          interaction_type?: string
          statement_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_statement_interactions_statement_id_fkey"
            columns: ["statement_id"]
            isOneToOne: false
            referencedRelation: "empowerment_statements"
            referencedColumns: ["id"]
          },
        ]
      }
      victory_celebrations: {
        Row: {
          action_id: string | null
          celebration_type: string
          created_at: string
          id: string
          milestone_value: number | null
          shown_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_id?: string | null
          celebration_type: string
          created_at?: string
          id?: string
          milestone_value?: number | null
          shown_at?: string | null
          user_id: string
        }
        Update: {
          action_id?: string | null
          celebration_type?: string
          created_at?: string
          id?: string
          milestone_value?: number | null
          shown_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "victory_celebrations_action_id_fkey"
            columns: ["action_id"]
            isOneToOne: false
            referencedRelation: "daily_actions"
            referencedColumns: ["id"]
          },
        ]
      }
      voice_recordings: {
        Row: {
          access_level: string
          ai_summary: string | null
          audio_deleted_at: string | null
          audio_expires_at: string | null
          audio_hold_count: number
          audio_notice_history: NonNullable<Json>
          category: string
          created_at: string
          description: string | null
          duration_seconds: number | null
          expires_at: string | null
          extracted_actions_count: number | null
          file_path: string
          file_size_bytes: number
          id: string
          keep_transcript: boolean
          key_insights: Json | null
          legal_retention_required: boolean | null
          metadata: Json | null
          processed_at: string | null
          processing_status: string | null
          retention_period_days: number | null
          title: string
          transcription: string | null
          transcription_confidence: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_level?: string
          ai_summary?: string | null
          audio_deleted_at?: string | null
          audio_expires_at?: string | null
          audio_hold_count?: number
          audio_notice_history?: NonNullable<Json>
          category?: string
          created_at?: string
          description?: string | null
          duration_seconds?: number | null
          expires_at?: string | null
          extracted_actions_count?: number | null
          file_path: string
          file_size_bytes: number
          id?: string
          keep_transcript?: boolean
          key_insights?: Json | null
          legal_retention_required?: boolean | null
          metadata?: Json | null
          processed_at?: string | null
          processing_status?: string | null
          retention_period_days?: number | null
          title: string
          transcription?: string | null
          transcription_confidence?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          access_level?: string
          ai_summary?: string | null
          audio_deleted_at?: string | null
          audio_expires_at?: string | null
          audio_hold_count?: number
          audio_notice_history?: NonNullable<Json>
          category?: string
          created_at?: string
          description?: string | null
          duration_seconds?: number | null
          expires_at?: string | null
          extracted_actions_count?: number | null
          file_path?: string
          file_size_bytes?: number
          id?: string
          keep_transcript?: boolean
          key_insights?: Json | null
          legal_retention_required?: boolean | null
          metadata?: Json | null
          processed_at?: string | null
          processing_status?: string | null
          retention_period_days?: number | null
          title?: string
          transcription?: string | null
          transcription_confidence?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      weekly_affirmations: {
        Row: {
          affirmation: string
          annual_priority_id: string | null
          created_at: string
          id: string
          monthly_theme_id: string | null
          updated_at: string
          user_id: string
          week_number: number
          year: number
        }
        ComputedFields: never
        Insert: {
          affirmation: string
          annual_priority_id?: string | null
          created_at?: string
          id?: string
          monthly_theme_id?: string | null
          updated_at?: string
          user_id: string
          week_number: number
          year: number
        }
        Update: {
          affirmation?: string
          annual_priority_id?: string | null
          created_at?: string
          id?: string
          monthly_theme_id?: string | null
          updated_at?: string
          user_id?: string
          week_number?: number
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "weekly_affirmations_annual_priority_id_fkey"
            columns: ["annual_priority_id"]
            isOneToOne: false
            referencedRelation: "annual_priorities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "weekly_affirmations_monthly_theme_id_fkey"
            columns: ["monthly_theme_id"]
            isOneToOne: false
            referencedRelation: "monthly_themes"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      calendar_integrations_safe: {
        Row: {
          account_email: string | null
          account_name: string | null
          created_at: string | null
          id: string | null
          is_active: boolean | null
          last_sync: string | null
          provider: string | null
          sync_enabled: boolean | null
          sync_settings: Json | null
          token_expires_at: string | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          account_email?: string | null
          account_name?: string | null
          created_at?: string | null
          id?: string | null
          is_active?: boolean | null
          last_sync?: string | null
          provider?: string | null
          sync_enabled?: boolean | null
          sync_settings?: Json | null
          token_expires_at?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          account_email?: string | null
          account_name?: string | null
          created_at?: string | null
          id?: string | null
          is_active?: boolean | null
          last_sync?: string | null
          provider?: string | null
          sync_enabled?: boolean | null
          sync_settings?: Json | null
          token_expires_at?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      accept_invitation: {
        Args: { p_token: string; p_user_email: string }
        Returns: Json
      }
      can_access_item_thread: {
        Args: { _target_id: string; _target_type: string }
        Returns: boolean
      }
      check_user_status: { Args: { p_email: string }; Returns: Json }
      circle_add_diary_item: {
        Args: {
          p_date: string
          p_owner: string
          p_time: string
          p_title: string
        }
        Returns: string
      }
      circle_diary: {
        Args: { p_from: string; p_owner: string; p_to: string }
        Returns: {
          added_by_name: string
          awaiting_confirmation: boolean
          date: string
          end_time: string
          id: string
          is_busy_only: boolean
          status: string
          time: string
          title: string
        }[]
      }
      circle_diary_level: { Args: { p_owner: string }; Returns: string }
      clean_expired_oauth_states: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      cleanup_expired_invitations: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      cleanup_expired_verification_tokens: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      cleanup_expired_voice_recordings: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      create_trial_subscription: {
        Args: { stripe_customer_id?: string; user_uuid: string }
        Returns: string
      }
      founder_feature_usage: {
        Args: { _days?: number }
        Returns: {
          surface: string
          users: number
          uses: number
        }[]
      }
      founder_funnel: {
        Args: { _days?: number }
        Returns: {
          events: number
          step: string
          step_order: number
          users: number
        }[]
      }
      founder_retention: {
        Args: { _days?: number }
        Returns: {
          bucket: string
          users: number
        }[]
      }
      generate_accountability_alert: {
        Args: {
          p_alert_type: string
          p_message?: string
          p_related_id?: string
          p_severity?: string
          p_title?: string
          p_user_id: string
        }
        Returns: string
      }
      generate_backup_codes: { Args: Record<PropertyKey, never>; Returns: Json }
      generate_invitation_token: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_reference_code: {
        Args: { _at: string; _prefix: string; _user_id: string }
        Returns: string
      }
      get_calendar_integration_tokens: {
        Args: { p_integration_id: string }
        Returns: {
          access_token: string
          refresh_token: string
          token_expires_at: string
        }[]
      }
      get_current_user_email: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_user_subscription_status: {
        Args: { user_uuid: string }
        Returns: string
      }
      has_growth_view_access: {
        Args: { _owner: string; _viewer: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      log_research_event: {
        Args: {
          _age_band?: string
          _metric: string
          _metric_value?: number
          _months_since_event_band?: string
          _persona_band?: string
          _stage_band?: string
        }
        Returns: boolean
      }
      log_security_event: {
        Args: {
          p_event_data?: Json
          p_event_type: string
          p_ip_address?: unknown
          p_user_agent?: string
          p_user_id: string
        }
        Returns: string
      }
      my_completion_stats: {
        Args: Record<PropertyKey, never>
        Returns: {
          current_streak: number
          done_this_week: number
          open_steps: number
        }[]
      }
      my_recording_balance: { Args: Record<PropertyKey, never>; Returns: Json }
      my_shared_diaries: {
        Args: Record<PropertyKey, never>
        Returns: {
          level: string
          owner_id: string
          owner_name: string
        }[]
      }
      notify_circle_of_step_completion: {
        Args: { p_action_id: string }
        Returns: Json
      }
      notify_watchers_of_action_completion: {
        Args: {
          p_action_id: string
          p_action_title: string
          p_completion_status: string
          p_user_id: string
        }
        Returns: string
      }
      queue_audio_removal_notices: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      recording_limits_for_user: { Args: { p_user: string }; Returns: Json }
      redeem_access_code: { Args: { p_code: string }; Returns: Json }
      research_aggregate: {
        Args: { _days?: number; _metric: string }
        Returns: {
          avg_value: number
          contributors: number
          events: number
          stage_band: string
        }[]
      }
      research_pseudonym: { Args: { _user_id: string }; Returns: string }
      retention_days_for_mode: {
        Args: {
          _kind: string
          _mode: Database["public"]["Enums"]["privacy_mode"]
        }
        Returns: number
      }
      revoke_invitation: {
        Args: { p_member_id: string; p_user_id: string }
        Returns: boolean
      }
      support_member_can_access_action: {
        Args: { p_action_id: string; p_member_email: string }
        Returns: boolean
      }
      support_member_can_access_actions: {
        Args: { p_member_email: string; p_user_id: string }
        Returns: boolean
      }
      update_calendar_integration_tokens: {
        Args: {
          p_access_token: string
          p_integration_id: string
          p_refresh_token: string
          p_token_expires_at: string
        }
        Returns: boolean
      }
      user_can_access_memory: {
        Args: { memory_uuid: string }
        Returns: boolean
      }
      user_owns_calendar_integration: {
        Args: { p_integration_id: string }
        Returns: boolean
      }
      user_owns_memory: { Args: { memory_uuid: string }; Returns: boolean }
      verify_backup_code: {
        Args: { p_code: string; p_user_id: string }
        Returns: boolean
      }
      verify_reminder_scheduler: { Args: { p_token: string }; Returns: boolean }
      withdraw_research_consent: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      withdraw_step_completion_notice: {
        Args: { p_action_id: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      growth_letter: "M1" | "Y1" | "R" | "H1" | "Y2" | "T" | "H2" | "M2"
      privacy_mode: "light_touch" | "balanced" | "full_record" | "writeup_only"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
      growth_letter: ["M1", "Y1", "R", "H1", "Y2", "T", "H2", "M2"],
      privacy_mode: ["light_touch", "balanced", "full_record", "writeup_only"],
    },
  },
} as const

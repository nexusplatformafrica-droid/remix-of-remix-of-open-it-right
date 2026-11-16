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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      audit_logs: {
        Row: {
          action: string | null
          actor_id: string | null
          created_at: string | null
          details: Json | null
          entity: string | null
          entity_id: string | null
          id: string
        }
        Insert: {
          action?: string | null
          actor_id?: string | null
          created_at?: string | null
          details?: Json | null
          entity?: string | null
          entity_id?: string | null
          id?: string
        }
        Update: {
          action?: string | null
          actor_id?: string | null
          created_at?: string | null
          details?: Json | null
          entity?: string | null
          entity_id?: string | null
          id?: string
        }
        Relationships: []
      }
      broadcast_commands: {
        Row: {
          acknowledged_at: string | null
          channel_id: string | null
          command: string | null
          completed_at: string | null
          created_at: string | null
          id: string
          issued_by: string | null
          payload: Json | null
          result: string | null
          status: string | null
        }
        Insert: {
          acknowledged_at?: string | null
          channel_id?: string | null
          command?: string | null
          completed_at?: string | null
          created_at?: string | null
          id?: string
          issued_by?: string | null
          payload?: Json | null
          result?: string | null
          status?: string | null
        }
        Update: {
          acknowledged_at?: string | null
          channel_id?: string | null
          command?: string | null
          completed_at?: string | null
          created_at?: string | null
          id?: string
          issued_by?: string | null
          payload?: Json | null
          result?: string | null
          status?: string | null
        }
        Relationships: []
      }
      broadcast_events: {
        Row: {
          channel_id: string | null
          details: Json | null
          entry_id: string | null
          event_type: string | null
          id: string
          media_id: string | null
          message: string | null
          occurred_at: string | null
          severity: string | null
        }
        Insert: {
          channel_id?: string | null
          details?: Json | null
          entry_id?: string | null
          event_type?: string | null
          id?: string
          media_id?: string | null
          message?: string | null
          occurred_at?: string | null
          severity?: string | null
        }
        Update: {
          channel_id?: string | null
          details?: Json | null
          entry_id?: string | null
          event_type?: string | null
          id?: string
          media_id?: string | null
          message?: string | null
          occurred_at?: string | null
          severity?: string | null
        }
        Relationships: []
      }
      broadcast_status: {
        Row: {
          active_live_input_id: string | null
          channel_id: string | null
          current_entry_id: string | null
          current_media_id: string | null
          current_title: string | null
          destination_status: string | null
          duration_seconds: number | null
          encoder_status: string | null
          engine_host: string | null
          engine_version: string | null
          id: string
          last_error: string | null
          last_heartbeat_at: string | null
          next_title: string | null
          on_air: boolean | null
          output_bitrate_kbps: number | null
          output_fps: number | null
          output_resolution: string | null
          position_seconds: number | null
          source: string | null
          updated_at: string | null
        }
        Insert: {
          active_live_input_id?: string | null
          channel_id?: string | null
          current_entry_id?: string | null
          current_media_id?: string | null
          current_title?: string | null
          destination_status?: string | null
          duration_seconds?: number | null
          encoder_status?: string | null
          engine_host?: string | null
          engine_version?: string | null
          id?: string
          last_error?: string | null
          last_heartbeat_at?: string | null
          next_title?: string | null
          on_air?: boolean | null
          output_bitrate_kbps?: number | null
          output_fps?: number | null
          output_resolution?: string | null
          position_seconds?: number | null
          source?: string | null
          updated_at?: string | null
        }
        Update: {
          active_live_input_id?: string | null
          channel_id?: string | null
          current_entry_id?: string | null
          current_media_id?: string | null
          current_title?: string | null
          destination_status?: string | null
          duration_seconds?: number | null
          encoder_status?: string | null
          engine_host?: string | null
          engine_version?: string | null
          id?: string
          last_error?: string | null
          last_heartbeat_at?: string | null
          next_title?: string | null
          on_air?: boolean | null
          output_bitrate_kbps?: number | null
          output_fps?: number | null
          output_resolution?: string | null
          position_seconds?: number | null
          source?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      channels: {
        Row: {
          audio_bitrate_kbps: number | null
          auto_restart: boolean | null
          created_at: string | null
          custom_domain: string | null
          default_quality: string | null
          description: string | null
          hls_segment_seconds: number | null
          hls_url: string | null
          id: string
          language: string | null
          live_return_behaviour: string | null
          logo_url: string | null
          name: string | null
          output_fps: number | null
          output_resolution: string | null
          player_url: string | null
          slug: string | null
          standby_media_id: string | null
          streaming_provider: string | null
          timezone: string | null
          updated_at: string | null
          video_bitrate_kbps: number | null
          visibility: string | null
          website_url: string | null
        }
        Insert: {
          audio_bitrate_kbps?: number | null
          auto_restart?: boolean | null
          created_at?: string | null
          custom_domain?: string | null
          default_quality?: string | null
          description?: string | null
          hls_segment_seconds?: number | null
          hls_url?: string | null
          id?: string
          language?: string | null
          live_return_behaviour?: string | null
          logo_url?: string | null
          name?: string | null
          output_fps?: number | null
          output_resolution?: string | null
          player_url?: string | null
          slug?: string | null
          standby_media_id?: string | null
          streaming_provider?: string | null
          timezone?: string | null
          updated_at?: string | null
          video_bitrate_kbps?: number | null
          visibility?: string | null
          website_url?: string | null
        }
        Update: {
          audio_bitrate_kbps?: number | null
          auto_restart?: boolean | null
          created_at?: string | null
          custom_domain?: string | null
          default_quality?: string | null
          description?: string | null
          hls_segment_seconds?: number | null
          hls_url?: string | null
          id?: string
          language?: string | null
          live_return_behaviour?: string | null
          logo_url?: string | null
          name?: string | null
          output_fps?: number | null
          output_resolution?: string | null
          player_url?: string | null
          slug?: string | null
          standby_media_id?: string | null
          streaming_provider?: string | null
          timezone?: string | null
          updated_at?: string | null
          video_bitrate_kbps?: number | null
          visibility?: string | null
          website_url?: string | null
        }
        Relationships: []
      }
      engine_tokens: {
        Row: {
          channel_id: string | null
          created_at: string | null
          created_by: string | null
          email: string | null
          id: string
          label: string | null
          last_used_at: string | null
          revoked_at: string | null
          token_hash: string | null
          token_prefix: string | null
        }
        Insert: {
          channel_id?: string | null
          created_at?: string | null
          created_by?: string | null
          email?: string | null
          id?: string
          label?: string | null
          last_used_at?: string | null
          revoked_at?: string | null
          token_hash?: string | null
          token_prefix?: string | null
        }
        Update: {
          channel_id?: string | null
          created_at?: string | null
          created_by?: string | null
          email?: string | null
          id?: string
          label?: string | null
          last_used_at?: string | null
          revoked_at?: string | null
          token_hash?: string | null
          token_prefix?: string | null
        }
        Relationships: []
      }
      graphics_overlays: {
        Row: {
          channel_id: string | null
          config: Json | null
          created_at: string | null
          enabled: boolean | null
          id: string
          kind: string | null
          name: string | null
          published_at: string | null
          published_config: Json | null
          published_enabled: boolean | null
          show_from: string | null
          show_until: string | null
          updated_at: string | null
        }
        Insert: {
          channel_id?: string | null
          config?: Json | null
          created_at?: string | null
          enabled?: boolean | null
          id?: string
          kind?: string | null
          name?: string | null
          published_at?: string | null
          published_config?: Json | null
          published_enabled?: boolean | null
          show_from?: string | null
          show_until?: string | null
          updated_at?: string | null
        }
        Update: {
          channel_id?: string | null
          config?: Json | null
          created_at?: string | null
          enabled?: boolean | null
          id?: string
          kind?: string | null
          name?: string | null
          published_at?: string | null
          published_config?: Json | null
          published_enabled?: boolean | null
          show_from?: string | null
          show_until?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      live_inputs: {
        Row: {
          audio_ok: boolean | null
          bitrate_kbps: number | null
          channel_id: string | null
          connected: boolean | null
          created_at: string | null
          enabled: boolean | null
          fps: number | null
          id: string
          ingest_url: string | null
          last_seen_at: string | null
          name: string | null
          protocol: string | null
          resolution: string | null
          stream_key: string | null
          updated_at: string | null
        }
        Insert: {
          audio_ok?: boolean | null
          bitrate_kbps?: number | null
          channel_id?: string | null
          connected?: boolean | null
          created_at?: string | null
          enabled?: boolean | null
          fps?: number | null
          id?: string
          ingest_url?: string | null
          last_seen_at?: string | null
          name?: string | null
          protocol?: string | null
          resolution?: string | null
          stream_key?: string | null
          updated_at?: string | null
        }
        Update: {
          audio_ok?: boolean | null
          bitrate_kbps?: number | null
          channel_id?: string | null
          connected?: boolean | null
          created_at?: string | null
          enabled?: boolean | null
          fps?: number | null
          id?: string
          ingest_url?: string | null
          last_seen_at?: string | null
          name?: string | null
          protocol?: string | null
          resolution?: string | null
          stream_key?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      media_assets: {
        Row: {
          archived_at: string | null
          audio_info: string | null
          available: boolean | null
          category: string | null
          channel_id: string | null
          classification: string | null
          container: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          duration_seconds: number | null
          file_size: number | null
          fingerprint: string | null
          folder_id: string | null
          height: number | null
          id: string
          mime_type: string | null
          original_filename: string | null
          source_url: string | null
          status: string | null
          storage_bucket: string | null
          storage_key: string | null
          tags: string[] | null
          thumbnail_url: string | null
          title: string | null
          updated_at: string | null
          upload_id: string | null
          width: number | null
        }
        Insert: {
          archived_at?: string | null
          audio_info?: string | null
          available?: boolean | null
          category?: string | null
          channel_id?: string | null
          classification?: string | null
          container?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          duration_seconds?: number | null
          file_size?: number | null
          fingerprint?: string | null
          folder_id?: string | null
          height?: number | null
          id?: string
          mime_type?: string | null
          original_filename?: string | null
          source_url?: string | null
          status?: string | null
          storage_bucket?: string | null
          storage_key?: string | null
          tags?: string[] | null
          thumbnail_url?: string | null
          title?: string | null
          updated_at?: string | null
          upload_id?: string | null
          width?: number | null
        }
        Update: {
          archived_at?: string | null
          audio_info?: string | null
          available?: boolean | null
          category?: string | null
          channel_id?: string | null
          classification?: string | null
          container?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          duration_seconds?: number | null
          file_size?: number | null
          fingerprint?: string | null
          folder_id?: string | null
          height?: number | null
          id?: string
          mime_type?: string | null
          original_filename?: string | null
          source_url?: string | null
          status?: string | null
          storage_bucket?: string | null
          storage_key?: string | null
          tags?: string[] | null
          thumbnail_url?: string | null
          title?: string | null
          updated_at?: string | null
          upload_id?: string | null
          width?: number | null
        }
        Relationships: []
      }
      media_folders: {
        Row: {
          channel_id: string | null
          created_at: string | null
          id: string
          name: string | null
          parent_id: string | null
        }
        Insert: {
          channel_id?: string | null
          created_at?: string | null
          id?: string
          name?: string | null
          parent_id?: string | null
        }
        Update: {
          channel_id?: string | null
          created_at?: string | null
          id?: string
          name?: string | null
          parent_id?: string | null
        }
        Relationships: []
      }
      playlist_items: {
        Row: {
          created_at: string | null
          id: string
          media_id: string | null
          playlist_id: string | null
          position: number | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          media_id?: string | null
          playlist_id?: string | null
          position?: number | null
        }
        Update: {
          created_at?: string | null
          id?: string
          media_id?: string | null
          playlist_id?: string | null
          position?: number | null
        }
        Relationships: []
      }
      playlists: {
        Row: {
          channel_id: string | null
          created_at: string | null
          created_by: string | null
          id: string
          kind: string | null
          name: string | null
          notes: string | null
          published: boolean | null
          repeat: boolean | null
          shuffle: boolean | null
          updated_at: string | null
        }
        Insert: {
          channel_id?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          kind?: string | null
          name?: string | null
          notes?: string | null
          published?: boolean | null
          repeat?: boolean | null
          shuffle?: boolean | null
          updated_at?: string | null
        }
        Update: {
          channel_id?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          kind?: string | null
          name?: string | null
          notes?: string | null
          published?: boolean | null
          repeat?: boolean | null
          shuffle?: boolean | null
          updated_at?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string | null
          display_name: string | null
          email: string | null
          id: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          display_name?: string | null
          email?: string | null
          id?: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          display_name?: string | null
          email?: string | null
          id?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      recurring_schedules: {
        Row: {
          channel_id: string | null
          created_at: string | null
          created_by: string | null
          id: string
          rule: Json | null
        }
        Insert: {
          channel_id?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          rule?: Json | null
        }
        Update: {
          channel_id?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          rule?: Json | null
        }
        Relationships: []
      }
      schedule_entries: {
        Row: {
          category: string | null
          channel_id: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          ends_at: string | null
          id: string
          is_commercial_break: boolean | null
          media_id: string | null
          mode: string | null
          notes: string | null
          playlist_id: string | null
          priority: number | null
          published_at: string | null
          recurrence_id: string | null
          starts_at: string | null
          status: string | null
          thumbnail_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          category?: string | null
          channel_id?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          ends_at?: string | null
          id?: string
          is_commercial_break?: boolean | null
          media_id?: string | null
          mode?: string | null
          notes?: string | null
          playlist_id?: string | null
          priority?: number | null
          published_at?: string | null
          recurrence_id?: string | null
          starts_at?: string | null
          status?: string | null
          thumbnail_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          category?: string | null
          channel_id?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          ends_at?: string | null
          id?: string
          is_commercial_break?: boolean | null
          media_id?: string | null
          mode?: string | null
          notes?: string | null
          playlist_id?: string | null
          priority?: number | null
          published_at?: string | null
          recurrence_id?: string | null
          starts_at?: string | null
          status?: string | null
          thumbnail_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      stream_destinations: {
        Row: {
          channel_id: string | null
          enabled: boolean | null
          id: string
          provider: string | null
          rtmp_url: string | null
          stream_name: string | null
          updated_at: string | null
          username: string | null
        }
        Insert: {
          channel_id?: string | null
          enabled?: boolean | null
          id?: string
          provider?: string | null
          rtmp_url?: string | null
          stream_name?: string | null
          updated_at?: string | null
          username?: string | null
        }
        Update: {
          channel_id?: string | null
          enabled?: boolean | null
          id?: string
          provider?: string | null
          rtmp_url?: string | null
          stream_name?: string | null
          updated_at?: string | null
          username?: string | null
        }
        Relationships: []
      }
      stream_health_checks: {
        Row: {
          channel_id: string | null
          checked_at: string | null
          checked_by: string | null
          details: Json | null
          id: string
          status: string | null
          url: string | null
        }
        Insert: {
          channel_id?: string | null
          checked_at?: string | null
          checked_by?: string | null
          details?: Json | null
          id?: string
          status?: string | null
          url?: string | null
        }
        Update: {
          channel_id?: string | null
          checked_at?: string | null
          checked_by?: string | null
          details?: Json | null
          id?: string
          status?: string | null
          url?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          email: string | null
          id: string
          roles: string[] | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          email?: string | null
          id?: string
          roles?: string[] | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          email?: string | null
          id?: string
          roles?: string[] | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      viewer_sessions: {
        Row: {
          channel_id: string | null
          country: string | null
          device: string | null
          id: string
          last_seen_at: string | null
          platform: string | null
          started_at: string | null
          user_id: string | null
          watch_seconds: number | null
        }
        Insert: {
          channel_id?: string | null
          country?: string | null
          device?: string | null
          id?: string
          last_seen_at?: string | null
          platform?: string | null
          started_at?: string | null
          user_id?: string | null
          watch_seconds?: number | null
        }
        Update: {
          channel_id?: string | null
          country?: string | null
          device?: string | null
          id?: string
          last_seen_at?: string | null
          platform?: string | null
          started_at?: string | null
          user_id?: string | null
          watch_seconds?: number | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      debug_whoami: { Args: never; Returns: Json }
      fb_email: { Args: never; Returns: string }
      fb_has_any: { Args: { _roles: string[] }; Returns: boolean }
      fb_is_owner: { Args: never; Returns: boolean }
      fb_is_staff: { Args: never; Returns: boolean }
      fb_staff_or_engine: { Args: never; Returns: boolean }
      fb_uid: { Args: never; Returns: string }
      import_rows: { Args: { _rows: Json; _table: string }; Returns: number }
      media_is_public: { Args: { _id: string }; Returns: boolean }
      playlist_is_public: { Args: { _id: string }; Returns: boolean }
      viewer_heartbeat: {
        Args: {
          _channel_id: string
          _country: string
          _device: string
          _platform: string
          _session_id: string
          _watched: number
        }
        Returns: boolean
      }
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const

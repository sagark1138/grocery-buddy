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
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      aisles: {
        Row: {
          archived_at: string | null
          created_at: string
          id: string
          name: string
          sort_order: number
          updated_at: string
          workspace_id: string
        }
        Insert: {
          archived_at?: string | null
          created_at?: string
          id?: string
          name: string
          sort_order?: number
          updated_at?: string
          workspace_id: string
        }
        Update: {
          archived_at?: string | null
          created_at?: string
          id?: string
          name?: string
          sort_order?: number
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "aisles_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      categories: {
        Row: {
          archived_at: string | null
          created_at: string
          id: string
          name: string
          sort_order: number
          updated_at: string
          workspace_id: string
        }
        Insert: {
          archived_at?: string | null
          created_at?: string
          id?: string
          name: string
          sort_order?: number
          updated_at?: string
          workspace_id: string
        }
        Update: {
          archived_at?: string | null
          created_at?: string
          id?: string
          name?: string
          sort_order?: number
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "categories_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      items: {
        Row: {
          created_at: string
          deleted: boolean
          id: string
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          deleted?: boolean
          id?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          deleted?: boolean
          id?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      master_items: {
        Row: {
          aisle_id: string | null
          archived_at: string | null
          category_id: string | null
          created_at: string
          default_quantity: number
          default_unit: string
          description: string | null
          id: string
          is_favorite: boolean
          name: string
          notes: string | null
          preferred_brand: string | null
          sort_order: number
          updated_at: string
          workspace_id: string
        }
        Insert: {
          aisle_id?: string | null
          archived_at?: string | null
          category_id?: string | null
          created_at?: string
          default_quantity?: number
          default_unit?: string
          description?: string | null
          id?: string
          is_favorite?: boolean
          name: string
          notes?: string | null
          preferred_brand?: string | null
          sort_order?: number
          updated_at?: string
          workspace_id: string
        }
        Update: {
          aisle_id?: string | null
          archived_at?: string | null
          category_id?: string | null
          created_at?: string
          default_quantity?: number
          default_unit?: string
          description?: string | null
          id?: string
          is_favorite?: boolean
          name?: string
          notes?: string | null
          preferred_brand?: string | null
          sort_order?: number
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "master_items_aisle_fk"
            columns: ["workspace_id", "aisle_id"]
            isOneToOne: false
            referencedRelation: "aisles"
            referencedColumns: ["workspace_id", "id"]
          },
          {
            foreignKeyName: "master_items_category_fk"
            columns: ["workspace_id", "category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["workspace_id", "id"]
          },
          {
            foreignKeyName: "master_items_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string | null
          id: string
          locale: string
          preferred_currency: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          display_name?: string | null
          id: string
          locale?: string
          preferred_currency?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          id?: string
          locale?: string
          preferred_currency?: string
          updated_at?: string
        }
        Relationships: []
      }
      purchase_items: {
        Row: {
          actual_total_amount: number | null
          actual_unit_price: number | null
          created_at: string
          currency_code: string
          id: string
          master_item_id: string | null
          notes: string | null
          plan_item_id: string | null
          purchased_at: string
          purchased_name: string
          purchased_quantity: number | null
          purchased_unit: string | null
          session_id: string
          updated_at: string
          workspace_id: string
        }
        Insert: {
          actual_total_amount?: number | null
          actual_unit_price?: number | null
          created_at?: string
          currency_code?: string
          id?: string
          master_item_id?: string | null
          notes?: string | null
          plan_item_id?: string | null
          purchased_at?: string
          purchased_name: string
          purchased_quantity?: number | null
          purchased_unit?: string | null
          session_id: string
          updated_at?: string
          workspace_id: string
        }
        Update: {
          actual_total_amount?: number | null
          actual_unit_price?: number | null
          created_at?: string
          currency_code?: string
          id?: string
          master_item_id?: string | null
          notes?: string | null
          plan_item_id?: string | null
          purchased_at?: string
          purchased_name?: string
          purchased_quantity?: number | null
          purchased_unit?: string | null
          session_id?: string
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "purchase_items_master_item_fk"
            columns: ["workspace_id", "master_item_id"]
            isOneToOne: false
            referencedRelation: "master_items"
            referencedColumns: ["workspace_id", "id"]
          },
          {
            foreignKeyName: "purchase_items_plan_item_fk"
            columns: ["workspace_id", "plan_item_id"]
            isOneToOne: false
            referencedRelation: "shopping_plan_items"
            referencedColumns: ["workspace_id", "id"]
          },
          {
            foreignKeyName: "purchase_items_session_fk"
            columns: ["workspace_id", "session_id"]
            isOneToOne: false
            referencedRelation: "shopping_sessions"
            referencedColumns: ["workspace_id", "id"]
          },
          {
            foreignKeyName: "purchase_items_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      shopping_plan_items: {
        Row: {
          actual_quantity: number | null
          actual_unit_price: number | null
          aisle_id: string | null
          archived_at: string | null
          category_id: string | null
          created_at: string
          estimated_line_total: number | null
          estimated_unit_price: number | null
          id: string
          master_item_id: string | null
          name_snapshot: string
          notes: string | null
          plan_id: string
          planned_quantity: number
          planned_unit: string
          purchased_at: string | null
          sort_order: number
          status: Database["public"]["Enums"]["plan_item_status"]
          updated_at: string
          workspace_id: string
        }
        Insert: {
          actual_quantity?: number | null
          actual_unit_price?: number | null
          aisle_id?: string | null
          archived_at?: string | null
          category_id?: string | null
          created_at?: string
          estimated_line_total?: number | null
          estimated_unit_price?: number | null
          id?: string
          master_item_id?: string | null
          name_snapshot: string
          notes?: string | null
          plan_id: string
          planned_quantity?: number
          planned_unit?: string
          purchased_at?: string | null
          sort_order?: number
          status?: Database["public"]["Enums"]["plan_item_status"]
          updated_at?: string
          workspace_id: string
        }
        Update: {
          actual_quantity?: number | null
          actual_unit_price?: number | null
          aisle_id?: string | null
          archived_at?: string | null
          category_id?: string | null
          created_at?: string
          estimated_line_total?: number | null
          estimated_unit_price?: number | null
          id?: string
          master_item_id?: string | null
          name_snapshot?: string
          notes?: string | null
          plan_id?: string
          planned_quantity?: number
          planned_unit?: string
          purchased_at?: string | null
          sort_order?: number
          status?: Database["public"]["Enums"]["plan_item_status"]
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "plan_items_aisle_fk"
            columns: ["workspace_id", "aisle_id"]
            isOneToOne: false
            referencedRelation: "aisles"
            referencedColumns: ["workspace_id", "id"]
          },
          {
            foreignKeyName: "plan_items_category_fk"
            columns: ["workspace_id", "category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["workspace_id", "id"]
          },
          {
            foreignKeyName: "plan_items_master_item_fk"
            columns: ["workspace_id", "master_item_id"]
            isOneToOne: false
            referencedRelation: "master_items"
            referencedColumns: ["workspace_id", "id"]
          },
          {
            foreignKeyName: "plan_items_plan_fk"
            columns: ["workspace_id", "plan_id"]
            isOneToOne: false
            referencedRelation: "shopping_plans"
            referencedColumns: ["workspace_id", "id"]
          },
          {
            foreignKeyName: "shopping_plan_items_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      shopping_plans: {
        Row: {
          archived_at: string | null
          budget_amount: number | null
          completed_at: string | null
          created_at: string
          created_by: string | null
          currency_code: string
          id: string
          name: string
          notes: string | null
          planned_for: string | null
          status: Database["public"]["Enums"]["shopping_plan_status"]
          updated_at: string
          workspace_id: string
        }
        Insert: {
          archived_at?: string | null
          budget_amount?: number | null
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          currency_code?: string
          id?: string
          name: string
          notes?: string | null
          planned_for?: string | null
          status?: Database["public"]["Enums"]["shopping_plan_status"]
          updated_at?: string
          workspace_id: string
        }
        Update: {
          archived_at?: string | null
          budget_amount?: number | null
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          currency_code?: string
          id?: string
          name?: string
          notes?: string | null
          planned_for?: string | null
          status?: Database["public"]["Enums"]["shopping_plan_status"]
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shopping_plans_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      shopping_sessions: {
        Row: {
          completed_at: string | null
          created_at: string
          id: string
          notes: string | null
          plan_id: string
          started_at: string
          status: Database["public"]["Enums"]["shopping_session_status"]
          store_id: string | null
          updated_at: string
          workspace_id: string
        }
        Insert: {
          completed_at?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          plan_id: string
          started_at?: string
          status?: Database["public"]["Enums"]["shopping_session_status"]
          store_id?: string | null
          updated_at?: string
          workspace_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          plan_id?: string
          started_at?: string
          status?: Database["public"]["Enums"]["shopping_session_status"]
          store_id?: string | null
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shopping_sessions_plan_fk"
            columns: ["workspace_id", "plan_id"]
            isOneToOne: false
            referencedRelation: "shopping_plans"
            referencedColumns: ["workspace_id", "id"]
          },
          {
            foreignKeyName: "shopping_sessions_store_fk"
            columns: ["workspace_id", "store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["workspace_id", "id"]
          },
          {
            foreignKeyName: "shopping_sessions_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      stores: {
        Row: {
          archived_at: string | null
          created_at: string
          id: string
          location_label: string | null
          name: string
          notes: string | null
          updated_at: string
          workspace_id: string
        }
        Insert: {
          archived_at?: string | null
          created_at?: string
          id?: string
          location_label?: string | null
          name: string
          notes?: string | null
          updated_at?: string
          workspace_id: string
        }
        Update: {
          archived_at?: string | null
          created_at?: string
          id?: string
          location_label?: string | null
          name?: string
          notes?: string | null
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "stores_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspace_members: {
        Row: {
          created_at: string
          role: Database["public"]["Enums"]["workspace_role"]
          user_id: string
          workspace_id: string
        }
        Insert: {
          created_at?: string
          role?: Database["public"]["Enums"]["workspace_role"]
          user_id: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          role?: Database["public"]["Enums"]["workspace_role"]
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workspace_members_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspaces: {
        Row: {
          archived_at: string | null
          created_at: string
          created_by: string | null
          id: string
          name: string
          type: Database["public"]["Enums"]["workspace_type"]
          updated_at: string
        }
        Insert: {
          archived_at?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          name: string
          type?: Database["public"]["Enums"]["workspace_type"]
          updated_at?: string
        }
        Update: {
          archived_at?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          name?: string
          type?: Database["public"]["Enums"]["workspace_type"]
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      create_personal_workspace: { Args: { p_name?: string }; Returns: string }
      delete_user: { Args: never; Returns: undefined }
      has_workspace_role: {
        Args: {
          p_allowed_roles: Database["public"]["Enums"]["workspace_role"][]
          p_workspace_id: string
        }
        Returns: boolean
      }
      is_workspace_member: {
        Args: { p_workspace_id: string }
        Returns: boolean
      }
    }
    Enums: {
      plan_item_status: "needed" | "purchased" | "skipped"
      shopping_plan_status: "draft" | "active" | "completed" | "archived"
      shopping_session_status: "in_progress" | "completed" | "abandoned"
      workspace_role: "owner" | "editor" | "viewer"
      workspace_type: "personal" | "household"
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
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {
      plan_item_status: ["needed", "purchased", "skipped"],
      shopping_plan_status: ["draft", "active", "completed", "archived"],
      shopping_session_status: ["in_progress", "completed", "abandoned"],
      workspace_role: ["owner", "editor", "viewer"],
      workspace_type: ["personal", "household"],
    },
  },
} as const

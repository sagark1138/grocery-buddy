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
    PostgrestVersion: "17.1"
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
          deleted_at: string | null
          id: string
          name: string
          sort_order: number
          updated_at: string
          version: number
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          created_at?: string
          deleted_at?: string | null
          id?: string
          name: string
          sort_order?: number
          updated_at?: string
          version?: number
          workspace_id: string
        }
        Update: {
          archived_at?: string | null
          created_at?: string
          deleted_at?: string | null
          id?: string
          name?: string
          sort_order?: number
          updated_at?: string
          version?: number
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
      audit_events: {
        Row: {
          actor_display_name: string | null
          actor_user_id: string | null
          created_at: string
          entity_id: string
          entity_type: string
          event_type: string
          id: string
          new_values: Json | null
          operation_id: string
          prior_values: Json | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          actor_display_name?: string | null
          actor_user_id?: string | null
          created_at?: string
          entity_id: string
          entity_type: string
          event_type: string
          id?: string
          new_values?: Json | null
          operation_id: string
          prior_values?: Json | null
          workspace_id: string
        }
        Update: {
          actor_display_name?: string | null
          actor_user_id?: string | null
          created_at?: string
          entity_id?: string
          entity_type?: string
          event_type?: string
          id?: string
          new_values?: Json | null
          operation_id?: string
          prior_values?: Json | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "audit_events_workspace_id_fkey"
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
          deleted_at: string | null
          id: string
          name: string
          sort_order: number
          updated_at: string
          version: number
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          created_at?: string
          deleted_at?: string | null
          id?: string
          name: string
          sort_order?: number
          updated_at?: string
          version?: number
          workspace_id: string
        }
        Update: {
          archived_at?: string | null
          created_at?: string
          deleted_at?: string | null
          id?: string
          name?: string
          sort_order?: number
          updated_at?: string
          version?: number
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
        ComputedFields: never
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
      occasion_lines: {
        Row: {
          created_at: string
          deleted_at: string | null
          id: string
          occasion_id: string
          product_id: string
          removed: boolean
          sort_order: number
          source_plan_line_id: string | null
          target_quantity: number
          unit_id: string
          updated_at: string
          version: number
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          id?: string
          occasion_id: string
          product_id: string
          removed?: boolean
          sort_order?: number
          source_plan_line_id?: string | null
          target_quantity: number
          unit_id: string
          updated_at?: string
          version?: number
          workspace_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          id?: string
          occasion_id?: string
          product_id?: string
          removed?: boolean
          sort_order?: number
          source_plan_line_id?: string | null
          target_quantity?: number
          unit_id?: string
          updated_at?: string
          version?: number
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "occasion_lines_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "occasion_lines_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "occasion_lines_workspace_id_occasion_id_fkey"
            columns: ["workspace_id", "occasion_id"]
            isOneToOne: false
            referencedRelation: "occasions"
            referencedColumns: ["workspace_id", "id"]
          },
          {
            foreignKeyName: "occasion_lines_workspace_id_product_id_fkey"
            columns: ["workspace_id", "product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["workspace_id", "id"]
          },
          {
            foreignKeyName: "occasion_lines_workspace_id_source_plan_line_id_fkey"
            columns: ["workspace_id", "source_plan_line_id"]
            isOneToOne: false
            referencedRelation: "plan_lines"
            referencedColumns: ["workspace_id", "id"]
          },
        ]
      }
      occasions: {
        Row: {
          closed_at: string | null
          created_at: string
          deleted_at: string | null
          id: string
          plan_id: string | null
          start_local_date: string
          started_at: string
          status: string
          updated_at: string
          version: number
          workspace_id: string
          workspace_timezone: string
        }
        ComputedFields: never
        Insert: {
          closed_at?: string | null
          created_at?: string
          deleted_at?: string | null
          id?: string
          plan_id?: string | null
          start_local_date: string
          started_at?: string
          status?: string
          updated_at?: string
          version?: number
          workspace_id: string
          workspace_timezone: string
        }
        Update: {
          closed_at?: string | null
          created_at?: string
          deleted_at?: string | null
          id?: string
          plan_id?: string | null
          start_local_date?: string
          started_at?: string
          status?: string
          updated_at?: string
          version?: number
          workspace_id?: string
          workspace_timezone?: string
        }
        Relationships: [
          {
            foreignKeyName: "occasions_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "occasions_workspace_id_plan_id_fkey"
            columns: ["workspace_id", "plan_id"]
            isOneToOne: false
            referencedRelation: "plans"
            referencedColumns: ["workspace_id", "id"]
          },
        ]
      }
      plan_lines: {
        Row: {
          contents_per_package: number | null
          created_at: string
          deleted_at: string | null
          expected_price_currency: string | null
          expected_price_minor: number | null
          id: string
          package_count: number | null
          plan_id: string
          product_id: string
          quantity: number
          sort_order: number
          unit_id: string
          updated_at: string
          version: number
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          contents_per_package?: number | null
          created_at?: string
          deleted_at?: string | null
          expected_price_currency?: string | null
          expected_price_minor?: number | null
          id?: string
          package_count?: number | null
          plan_id: string
          product_id: string
          quantity: number
          sort_order?: number
          unit_id: string
          updated_at?: string
          version?: number
          workspace_id: string
        }
        Update: {
          contents_per_package?: number | null
          created_at?: string
          deleted_at?: string | null
          expected_price_currency?: string | null
          expected_price_minor?: number | null
          id?: string
          package_count?: number | null
          plan_id?: string
          product_id?: string
          quantity?: number
          sort_order?: number
          unit_id?: string
          updated_at?: string
          version?: number
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "plan_lines_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plan_lines_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plan_lines_workspace_id_plan_id_fkey"
            columns: ["workspace_id", "plan_id"]
            isOneToOne: false
            referencedRelation: "plans"
            referencedColumns: ["workspace_id", "id"]
          },
          {
            foreignKeyName: "plan_lines_workspace_id_product_id_fkey"
            columns: ["workspace_id", "product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["workspace_id", "id"]
          },
        ]
      }
      plans: {
        Row: {
          created_at: string
          deleted_at: string | null
          id: string
          name: string
          updated_at: string
          version: number
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          id?: string
          name: string
          updated_at?: string
          version?: number
          workspace_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          id?: string
          name?: string
          updated_at?: string
          version?: number
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "plans_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      product_unit_conversions: {
        Row: {
          created_at: string
          deleted_at: string | null
          factor: number
          id: string
          product_id: string
          unit_id: string
          updated_at: string
          version: number
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          factor: number
          id?: string
          product_id: string
          unit_id: string
          updated_at?: string
          version?: number
          workspace_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          factor?: number
          id?: string
          product_id?: string
          unit_id?: string
          updated_at?: string
          version?: number
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_unit_conversions_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_unit_conversions_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_unit_conversions_workspace_id_product_id_fkey"
            columns: ["workspace_id", "product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["workspace_id", "id"]
          },
        ]
      }
      products: {
        Row: {
          aisle: string | null
          canonical_unit_id: string
          category_id: string | null
          created_at: string
          default_quantity: number
          default_unit_id: string
          deleted_at: string | null
          description: string | null
          estimated_weight_g: number | null
          id: string
          is_master_listed: boolean
          name: string
          notes: string | null
          preferred_brand: string | null
          sort_order: number
          updated_at: string
          version: number
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          aisle?: string | null
          canonical_unit_id: string
          category_id?: string | null
          created_at?: string
          default_quantity?: number
          default_unit_id: string
          deleted_at?: string | null
          description?: string | null
          estimated_weight_g?: number | null
          id?: string
          is_master_listed?: boolean
          name: string
          notes?: string | null
          preferred_brand?: string | null
          sort_order?: number
          updated_at?: string
          version?: number
          workspace_id: string
        }
        Update: {
          aisle?: string | null
          canonical_unit_id?: string
          category_id?: string | null
          created_at?: string
          default_quantity?: number
          default_unit_id?: string
          deleted_at?: string | null
          description?: string | null
          estimated_weight_g?: number | null
          id?: string
          is_master_listed?: boolean
          name?: string
          notes?: string | null
          preferred_brand?: string | null
          sort_order?: number
          updated_at?: string
          version?: number
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "products_canonical_unit_id_fkey"
            columns: ["canonical_unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_default_unit_id_fkey"
            columns: ["default_unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_workspace_id_category_id_fkey"
            columns: ["workspace_id", "category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["workspace_id", "id"]
          },
          {
            foreignKeyName: "products_workspace_id_fkey"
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
          version: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string | null
          id: string
          locale?: string
          preferred_currency?: string
          updated_at?: string
          version?: number
        }
        Update: {
          created_at?: string
          display_name?: string | null
          id?: string
          locale?: string
          preferred_currency?: string
          updated_at?: string
          version?: number
        }
        Relationships: []
      }
      purchase_adjustments: {
        Row: {
          amount_minor: number
          conversion_rate: number | null
          created_at: string
          currency: string
          effective_local_date: string
          id: string
          kind: string
          occasion_id: string
          operation_id: string
          purchase_id: string | null
          rate_date: string | null
          rate_provider: string | null
          rate_target_currency: string | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          amount_minor: number
          conversion_rate?: number | null
          created_at?: string
          currency: string
          effective_local_date: string
          id?: string
          kind: string
          occasion_id: string
          operation_id: string
          purchase_id?: string | null
          rate_date?: string | null
          rate_provider?: string | null
          rate_target_currency?: string | null
          workspace_id: string
        }
        Update: {
          amount_minor?: number
          conversion_rate?: number | null
          created_at?: string
          currency?: string
          effective_local_date?: string
          id?: string
          kind?: string
          occasion_id?: string
          operation_id?: string
          purchase_id?: string | null
          rate_date?: string | null
          rate_provider?: string | null
          rate_target_currency?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "purchase_adjustments_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_adjustments_workspace_id_occasion_id_fkey"
            columns: ["workspace_id", "occasion_id"]
            isOneToOne: false
            referencedRelation: "occasions"
            referencedColumns: ["workspace_id", "id"]
          },
          {
            foreignKeyName: "purchase_adjustments_workspace_id_purchase_id_fkey"
            columns: ["workspace_id", "purchase_id"]
            isOneToOne: false
            referencedRelation: "purchases"
            referencedColumns: ["workspace_id", "id"]
          },
        ]
      }
      purchase_lines: {
        Row: {
          created_at: string
          final_paid_minor: number
          id: string
          item_discount_minor: number
          item_tax_minor: number
          occasion_line_id: string | null
          product_id: string
          purchase_id: string
          purchased_name: string
          quantity: number | null
          unit_id: string | null
          unit_price_minor: number | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          final_paid_minor: number
          id?: string
          item_discount_minor?: number
          item_tax_minor?: number
          occasion_line_id?: string | null
          product_id: string
          purchase_id: string
          purchased_name: string
          quantity?: number | null
          unit_id?: string | null
          unit_price_minor?: number | null
          workspace_id: string
        }
        Update: {
          created_at?: string
          final_paid_minor?: number
          id?: string
          item_discount_minor?: number
          item_tax_minor?: number
          occasion_line_id?: string | null
          product_id?: string
          purchase_id?: string
          purchased_name?: string
          quantity?: number | null
          unit_id?: string | null
          unit_price_minor?: number | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "purchase_lines_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_lines_workspace_id_occasion_line_id_fkey"
            columns: ["workspace_id", "occasion_line_id"]
            isOneToOne: false
            referencedRelation: "occasion_lines"
            referencedColumns: ["workspace_id", "id"]
          },
          {
            foreignKeyName: "purchase_lines_workspace_id_product_id_fkey"
            columns: ["workspace_id", "product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["workspace_id", "id"]
          },
          {
            foreignKeyName: "purchase_lines_workspace_id_purchase_id_fkey"
            columns: ["workspace_id", "purchase_id"]
            isOneToOne: false
            referencedRelation: "purchases"
            referencedColumns: ["workspace_id", "id"]
          },
          {
            foreignKeyName: "purchase_lines_workspace_id_unit_id_fkey"
            columns: ["workspace_id", "unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["workspace_id", "id"]
          },
        ]
      }
      purchases: {
        Row: {
          conversion_rate: number | null
          created_at: string
          currency: string
          entered_by: string | null
          final_total_minor: number
          id: string
          occasion_id: string
          operation_id: string
          purchase_local_date: string
          purchased_at: string
          rate_date: string | null
          rate_provider: string | null
          rate_target_currency: string | null
          store_id: string | null
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          conversion_rate?: number | null
          created_at?: string
          currency: string
          entered_by?: string | null
          final_total_minor: number
          id?: string
          occasion_id: string
          operation_id: string
          purchase_local_date: string
          purchased_at?: string
          rate_date?: string | null
          rate_provider?: string | null
          rate_target_currency?: string | null
          store_id?: string | null
          updated_at?: string
          workspace_id: string
        }
        Update: {
          conversion_rate?: number | null
          created_at?: string
          currency?: string
          entered_by?: string | null
          final_total_minor?: number
          id?: string
          occasion_id?: string
          operation_id?: string
          purchase_local_date?: string
          purchased_at?: string
          rate_date?: string | null
          rate_provider?: string | null
          rate_target_currency?: string | null
          store_id?: string | null
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "purchases_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchases_workspace_id_occasion_id_fkey"
            columns: ["workspace_id", "occasion_id"]
            isOneToOne: false
            referencedRelation: "occasions"
            referencedColumns: ["workspace_id", "id"]
          },
          {
            foreignKeyName: "purchases_workspace_id_store_id_fkey"
            columns: ["workspace_id", "store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["workspace_id", "id"]
          },
        ]
      }
      stores: {
        Row: {
          archived_at: string | null
          created_at: string
          deleted_at: string | null
          id: string
          location_label: string | null
          name: string
          notes: string | null
          updated_at: string
          version: number
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          created_at?: string
          deleted_at?: string | null
          id?: string
          location_label?: string | null
          name: string
          notes?: string | null
          updated_at?: string
          version?: number
          workspace_id: string
        }
        Update: {
          archived_at?: string | null
          created_at?: string
          deleted_at?: string | null
          id?: string
          location_label?: string | null
          name?: string
          notes?: string | null
          updated_at?: string
          version?: number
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
      success_measure_events: {
        Row: {
          consent_policy_version: string
          event_name: string
          expires_at: string
          id: string
          installation_id: string
          occurred_at: string
          properties: NonNullable<Json>
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          consent_policy_version: string
          event_name: string
          expires_at: string
          id?: string
          installation_id: string
          occurred_at?: string
          properties?: NonNullable<Json>
          user_id?: string | null
        }
        Update: {
          consent_policy_version?: string
          event_name?: string
          expires_at?: string
          id?: string
          installation_id?: string
          occurred_at?: string
          properties?: NonNullable<Json>
          user_id?: string | null
        }
        Relationships: []
      }
      units: {
        Row: {
          code: string
          created_at: string
          deleted_at: string | null
          dimension: string
          id: string
          is_builtin: boolean
          name: string
          updated_at: string
          version: number
          workspace_id: string | null
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          deleted_at?: string | null
          dimension: string
          id?: string
          is_builtin?: boolean
          name: string
          updated_at?: string
          version?: number
          workspace_id?: string | null
        }
        Update: {
          code?: string
          created_at?: string
          deleted_at?: string | null
          dimension?: string
          id?: string
          is_builtin?: boolean
          name?: string
          updated_at?: string
          version?: number
          workspace_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "units_workspace_id_fkey"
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
        ComputedFields: never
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
          owner_user_id: string | null
          preferred_currency: string
          timezone: string
          type: Database["public"]["Enums"]["workspace_type"]
          unit_system: string
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          name: string
          owner_user_id?: string | null
          preferred_currency?: string
          timezone?: string
          type?: Database["public"]["Enums"]["workspace_type"]
          unit_system?: string
          updated_at?: string
          version?: number
        }
        Update: {
          archived_at?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          name?: string
          owner_user_id?: string | null
          preferred_currency?: string
          timezone?: string
          type?: Database["public"]["Enums"]["workspace_type"]
          unit_system?: string
          updated_at?: string
          version?: number
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      create_personal_workspace: { Args: { p_name?: string }; Returns: string }
      delete_user: { Args: Record<PropertyKey, never>; Returns: undefined }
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

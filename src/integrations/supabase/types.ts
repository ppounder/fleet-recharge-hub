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
  public: {
    Tables: {
      appointments: {
        Row: {
          all_day: boolean
          bay_id: string | null
          created_at: string
          created_by: string | null
          customer_id: string | null
          details: string | null
          ends_at: string
          fleet_id: string
          id: string
          job_id: string | null
          reminder_phone: string | null
          send_reminder: boolean
          starts_at: string
          status: string
          technician_id: string | null
          title: string | null
          updated_at: string
          vehicle_id: string | null
        }
        ComputedFields: never
        Insert: {
          all_day?: boolean
          bay_id?: string | null
          created_at?: string
          created_by?: string | null
          customer_id?: string | null
          details?: string | null
          ends_at: string
          fleet_id: string
          id?: string
          job_id?: string | null
          reminder_phone?: string | null
          send_reminder?: boolean
          starts_at: string
          status?: string
          technician_id?: string | null
          title?: string | null
          updated_at?: string
          vehicle_id?: string | null
        }
        Update: {
          all_day?: boolean
          bay_id?: string | null
          created_at?: string
          created_by?: string | null
          customer_id?: string | null
          details?: string | null
          ends_at?: string
          fleet_id?: string
          id?: string
          job_id?: string | null
          reminder_phone?: string | null
          send_reminder?: boolean
          starts_at?: string
          status?: string
          technician_id?: string | null
          title?: string | null
          updated_at?: string
          vehicle_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "appointments_bay_id_fkey"
            columns: ["bay_id"]
            isOneToOne: false
            referencedRelation: "bays"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "technicians"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      bays: {
        Row: {
          active: boolean
          color: string
          created_at: string
          fleet_id: string
          id: string
          name: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          color?: string
          created_at?: string
          fleet_id: string
          id?: string
          name: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          color?: string
          created_at?: string
          fleet_id?: string
          id?: string
          name?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      commercial_terms: {
        Row: {
          created_at: string
          fleet_id: string
          id: string
          provider_id: string
          start_date: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          fleet_id: string
          id?: string
          provider_id: string
          start_date?: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          fleet_id?: string
          id?: string
          provider_id?: string
          start_date?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "commercial_terms_fleet_id_fkey"
            columns: ["fleet_id"]
            isOneToOne: false
            referencedRelation: "fleets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commercial_terms_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_contacts: {
        Row: {
          created_at: string
          customer_id: string
          email: string | null
          full_name: string
          id: string
          phone: string | null
          position: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id: string
          email?: string | null
          full_name: string
          id?: string
          phone?: string | null
          position?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          customer_id?: string
          email?: string | null
          full_name?: string
          id?: string
          phone?: string | null
          position?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_contacts_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      customers: {
        Row: {
          address: string | null
          address_line1: string | null
          address_line2: string | null
          address_line3: string | null
          contact_email: string | null
          contact_phone: string | null
          country: string | null
          county: string | null
          created_at: string
          customer_type: Database["public"]["Enums"]["customer_type"] | null
          id: string
          internal_company: boolean
          name: string
          parent_customer_id: string | null
          postcode: string | null
          reference_number: string | null
          sl_account_number: string | null
          town_city: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          address_line1?: string | null
          address_line2?: string | null
          address_line3?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          country?: string | null
          county?: string | null
          created_at?: string
          customer_type?: Database["public"]["Enums"]["customer_type"] | null
          id?: string
          internal_company?: boolean
          name: string
          parent_customer_id?: string | null
          postcode?: string | null
          reference_number?: string | null
          sl_account_number?: string | null
          town_city?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          address?: string | null
          address_line1?: string | null
          address_line2?: string | null
          address_line3?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          country?: string | null
          county?: string | null
          created_at?: string
          customer_type?: Database["public"]["Enums"]["customer_type"] | null
          id?: string
          internal_company?: boolean
          name?: string
          parent_customer_id?: string | null
          postcode?: string | null
          reference_number?: string | null
          sl_account_number?: string | null
          town_city?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customers_parent_customer_id_fkey"
            columns: ["parent_customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      fleets: {
        Row: {
          created_at: string
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      invoices: {
        Row: {
          amount: number
          created_at: string
          fleet_manager_id: string | null
          id: string
          invoice_number: string
          issued_at: string | null
          job_id: string
          paid_at: string | null
          provider_id: string
          status: string
          total: number
          vat: number
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          fleet_manager_id?: string | null
          id?: string
          invoice_number: string
          issued_at?: string | null
          job_id: string
          paid_at?: string | null
          provider_id: string
          status?: string
          total?: number
          vat?: number
        }
        Update: {
          amount?: number
          created_at?: string
          fleet_manager_id?: string | null
          id?: string
          invoice_number?: string
          issued_at?: string | null
          job_id?: string
          paid_at?: string | null
          provider_id?: string
          status?: string
          total?: number
          vat?: number
        }
        Relationships: [
          {
            foreignKeyName: "invoices_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      job_activity_log: {
        Row: {
          action: string
          created_at: string
          details: Json | null
          id: string
          job_id: string
          user_id: string
          user_name: string
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          details?: Json | null
          id?: string
          job_id: string
          user_id: string
          user_name?: string
        }
        Update: {
          action?: string
          created_at?: string
          details?: Json | null
          id?: string
          job_id?: string
          user_id?: string
          user_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_activity_log_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      job_comments: {
        Row: {
          content: string
          created_at: string
          id: string
          job_id: string
          user_id: string
          user_name: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          job_id: string
          user_id: string
          user_name?: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          job_id?: string
          user_id?: string
          user_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_comments_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      jobs: {
        Row: {
          booking_date: string | null
          booking_reference: string | null
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          created_at: string
          customer_id: string | null
          depot: string | null
          description: string | null
          estimate_total: number
          fleet_id: string | null
          fleet_reference: string | null
          has_recharge: boolean
          id: string
          invoice_total: number
          job_number: string
          priority: string
          provider_id: string | null
          recharge_amount: number | null
          status: string
          type: string
          updated_at: string
          vehicle_id: string | null
          vehicle_make_model: string | null
          vehicle_reg: string
        }
        ComputedFields: never
        Insert: {
          booking_date?: string | null
          booking_reference?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          customer_id?: string | null
          depot?: string | null
          description?: string | null
          estimate_total?: number
          fleet_id?: string | null
          fleet_reference?: string | null
          has_recharge?: boolean
          id?: string
          invoice_total?: number
          job_number: string
          priority?: string
          provider_id?: string | null
          recharge_amount?: number | null
          status?: string
          type?: string
          updated_at?: string
          vehicle_id?: string | null
          vehicle_make_model?: string | null
          vehicle_reg: string
        }
        Update: {
          booking_date?: string | null
          booking_reference?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          customer_id?: string | null
          depot?: string | null
          description?: string | null
          estimate_total?: number
          fleet_id?: string | null
          fleet_reference?: string | null
          has_recharge?: boolean
          id?: string
          invoice_total?: number
          job_number?: string
          priority?: string
          provider_id?: string | null
          recharge_amount?: number | null
          status?: string
          type?: string
          updated_at?: string
          vehicle_id?: string | null
          vehicle_make_model?: string | null
          vehicle_reg?: string
        }
        Relationships: [
          {
            foreignKeyName: "jobs_fleet_id_fkey"
            columns: ["fleet_id"]
            isOneToOne: false
            referencedRelation: "fleets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "jobs_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "jobs_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      labour_rates: {
        Row: {
          cost: number
          created_at: string
          fleet_id: string
          id: string
          is_default: boolean
          name: string
          provider_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cost?: number
          created_at?: string
          fleet_id: string
          id?: string
          is_default?: boolean
          name: string
          provider_id: string
          updated_at?: string
        }
        Update: {
          cost?: number
          created_at?: string
          fleet_id?: string
          id?: string
          is_default?: boolean
          name?: string
          provider_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "labour_rates_fleet_id_fkey"
            columns: ["fleet_id"]
            isOneToOne: false
            referencedRelation: "fleets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "labour_rates_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      menu_item_labour: {
        Row: {
          created_at: string
          id: string
          labour_rate_id: string
          menu_item_id: string
          units: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          labour_rate_id: string
          menu_item_id: string
          units?: number
        }
        Update: {
          created_at?: string
          id?: string
          labour_rate_id?: string
          menu_item_id?: string
          units?: number
        }
        Relationships: [
          {
            foreignKeyName: "menu_item_labour_labour_rate_id_fkey"
            columns: ["labour_rate_id"]
            isOneToOne: false
            referencedRelation: "labour_rates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "menu_item_labour_menu_item_id_fkey"
            columns: ["menu_item_id"]
            isOneToOne: false
            referencedRelation: "provider_menu_items"
            referencedColumns: ["id"]
          },
        ]
      }
      menu_item_parts: {
        Row: {
          created_at: string
          id: string
          menu_item_id: string
          part_id: string
          quantity: number
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          menu_item_id: string
          part_id: string
          quantity?: number
          unit_price?: number
        }
        Update: {
          created_at?: string
          id?: string
          menu_item_id?: string
          part_id?: string
          quantity?: number
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "menu_item_parts_menu_item_id_fkey"
            columns: ["menu_item_id"]
            isOneToOne: false
            referencedRelation: "provider_menu_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "menu_item_parts_part_id_fkey"
            columns: ["part_id"]
            isOneToOne: false
            referencedRelation: "parts"
            referencedColumns: ["id"]
          },
        ]
      }
      odometer_readings: {
        Row: {
          created_at: string
          created_by: string | null
          fleet_id: string | null
          id: string
          reading: number
          recorded_at: string
          source: string | null
          unit: string
          updated_at: string
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          fleet_id?: string | null
          id?: string
          reading: number
          recorded_at?: string
          source?: string | null
          unit?: string
          updated_at?: string
          vehicle_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          fleet_id?: string | null
          id?: string
          reading?: number
          recorded_at?: string
          source?: string | null
          unit?: string
          updated_at?: string
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "odometer_readings_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      part_manufacturers: {
        Row: {
          created_at: string
          id: string
          name: string
          provider_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          provider_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          provider_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "part_manufacturers_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      parts: {
        Row: {
          alternative_part_id: string | null
          applicable_asset_types: string[]
          applicable_axles: number[]
          applicable_derivatives: string[]
          applicable_makes: string[]
          applicable_models: string[]
          applicable_weight_bands: string[]
          created_at: string
          description: string
          id: string
          manufacturer_id: string | null
          part_number: string
          part_type: string | null
          provider_id: string
          superseded_by_id: string | null
          supersedes_id: string | null
          updated_at: string
          vat_band_id: string | null
          warranty_unit: string | null
          warranty_value: number | null
        }
        ComputedFields: never
        Insert: {
          alternative_part_id?: string | null
          applicable_asset_types?: string[]
          applicable_axles?: number[]
          applicable_derivatives?: string[]
          applicable_makes?: string[]
          applicable_models?: string[]
          applicable_weight_bands?: string[]
          created_at?: string
          description: string
          id?: string
          manufacturer_id?: string | null
          part_number?: string
          part_type?: string | null
          provider_id: string
          superseded_by_id?: string | null
          supersedes_id?: string | null
          updated_at?: string
          vat_band_id?: string | null
          warranty_unit?: string | null
          warranty_value?: number | null
        }
        Update: {
          alternative_part_id?: string | null
          applicable_asset_types?: string[]
          applicable_axles?: number[]
          applicable_derivatives?: string[]
          applicable_makes?: string[]
          applicable_models?: string[]
          applicable_weight_bands?: string[]
          created_at?: string
          description?: string
          id?: string
          manufacturer_id?: string | null
          part_number?: string
          part_type?: string | null
          provider_id?: string
          superseded_by_id?: string | null
          supersedes_id?: string | null
          updated_at?: string
          vat_band_id?: string | null
          warranty_unit?: string | null
          warranty_value?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "parts_alternative_part_id_fkey"
            columns: ["alternative_part_id"]
            isOneToOne: false
            referencedRelation: "parts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parts_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parts_superseded_by_id_fkey"
            columns: ["superseded_by_id"]
            isOneToOne: false
            referencedRelation: "parts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parts_supersedes_id_fkey"
            columns: ["supersedes_id"]
            isOneToOne: false
            referencedRelation: "parts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parts_vat_band_id_fkey"
            columns: ["vat_band_id"]
            isOneToOne: false
            referencedRelation: "vat_bands"
            referencedColumns: ["id"]
          },
        ]
      }
      parts_stock_items: {
        Row: {
          bin_location: string | null
          bin_number: string | null
          cost: number
          created_at: string
          id: string
          pack_size: number | null
          part_id: string
          parts_supplier_id: string | null
          posting_definition_id: string | null
          quantity: number
          rrp: number
          stock_category: string
          unit: string
          updated_at: string
          vat_band_id: string | null
        }
        ComputedFields: never
        Insert: {
          bin_location?: string | null
          bin_number?: string | null
          cost?: number
          created_at?: string
          id?: string
          pack_size?: number | null
          part_id: string
          parts_supplier_id?: string | null
          posting_definition_id?: string | null
          quantity?: number
          rrp?: number
          stock_category?: string
          unit?: string
          updated_at?: string
          vat_band_id?: string | null
        }
        Update: {
          bin_location?: string | null
          bin_number?: string | null
          cost?: number
          created_at?: string
          id?: string
          pack_size?: number | null
          part_id?: string
          parts_supplier_id?: string | null
          posting_definition_id?: string | null
          quantity?: number
          rrp?: number
          stock_category?: string
          unit?: string
          updated_at?: string
          vat_band_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "parts_stock_items_part_id_fkey"
            columns: ["part_id"]
            isOneToOne: false
            referencedRelation: "parts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parts_stock_items_parts_supplier_id_fkey"
            columns: ["parts_supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parts_stock_items_posting_definition_id_fkey"
            columns: ["posting_definition_id"]
            isOneToOne: false
            referencedRelation: "posting_definitions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parts_stock_items_vat_band_id_fkey"
            columns: ["vat_band_id"]
            isOneToOne: false
            referencedRelation: "vat_bands"
            referencedColumns: ["id"]
          },
        ]
      }
      posting_definitions: {
        Row: {
          created_at: string
          id: string
          name: string
          provider_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          provider_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          provider_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "posting_definitions_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          company_name: string | null
          created_at: string
          email: string | null
          fleet_id: string | null
          full_name: string
          id: string
          mobile: string | null
          updated_at: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          company_name?: string | null
          created_at?: string
          email?: string | null
          fleet_id?: string | null
          full_name?: string
          id: string
          mobile?: string | null
          updated_at?: string
          username?: string | null
        }
        Update: {
          avatar_url?: string | null
          company_name?: string | null
          created_at?: string
          email?: string | null
          fleet_id?: string | null
          full_name?: string
          id?: string
          mobile?: string | null
          updated_at?: string
          username?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_fleet_id_fkey"
            columns: ["fleet_id"]
            isOneToOne: false
            referencedRelation: "fleets"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_menu_items: {
        Row: {
          created_at: string
          description: string
          fleet_id: string
          id: string
          job_type: string
          provider_id: string
          unit_price: number
          updated_at: string
          work_code_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          fleet_id: string
          id?: string
          job_type?: string
          provider_id: string
          unit_price?: number
          updated_at?: string
          work_code_id?: string | null
        }
        Update: {
          created_at?: string
          description?: string
          fleet_id?: string
          id?: string
          job_type?: string
          provider_id?: string
          unit_price?: number
          updated_at?: string
          work_code_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "provider_menu_items_fleet_id_fkey"
            columns: ["fleet_id"]
            isOneToOne: false
            referencedRelation: "fleets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_menu_items_work_code_id_fkey"
            columns: ["work_code_id"]
            isOneToOne: false
            referencedRelation: "work_codes"
            referencedColumns: ["id"]
          },
        ]
      }
      recharges: {
        Row: {
          cost: number
          created_at: string
          customer_id: string | null
          description: string | null
          evidence: string[] | null
          id: string
          job_id: string
          reason_code: string
          status: string
          updated_at: string
          vehicle_reg: string
        }
        ComputedFields: never
        Insert: {
          cost?: number
          created_at?: string
          customer_id?: string | null
          description?: string | null
          evidence?: string[] | null
          id?: string
          job_id: string
          reason_code: string
          status?: string
          updated_at?: string
          vehicle_reg: string
        }
        Update: {
          cost?: number
          created_at?: string
          customer_id?: string | null
          description?: string | null
          evidence?: string[] | null
          id?: string
          job_id?: string
          reason_code?: string
          status?: string
          updated_at?: string
          vehicle_reg?: string
        }
        Relationships: [
          {
            foreignKeyName: "recharges_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      shop_hours: {
        Row: {
          close_time: string
          created_at: string
          day_of_week: number
          fleet_id: string
          id: string
          is_open: boolean
          lunch_enabled: boolean
          lunch_end: string | null
          lunch_start: string | null
          open_time: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          close_time?: string
          created_at?: string
          day_of_week: number
          fleet_id: string
          id?: string
          is_open?: boolean
          lunch_enabled?: boolean
          lunch_end?: string | null
          lunch_start?: string | null
          open_time?: string
          updated_at?: string
        }
        Update: {
          close_time?: string
          created_at?: string
          day_of_week?: number
          fleet_id?: string
          id?: string
          is_open?: boolean
          lunch_enabled?: boolean
          lunch_end?: string | null
          lunch_start?: string | null
          open_time?: string
          updated_at?: string
        }
        Relationships: []
      }
      smr_items: {
        Row: {
          applicable_asset_types: string[]
          applicable_axles: number[]
          applicable_derivatives: string[]
          applicable_makes: string[]
          applicable_models: string[]
          applicable_weight_bands: string[]
          created_at: string
          fixed_price: boolean
          id: string
          labour_net: number | null
          name: string
          parts_net: number | null
          total: number | null
          updated_at: string
          valid_from: string
          valid_to: string | null
          vat_band_id: string | null
        }
        ComputedFields: never
        Insert: {
          applicable_asset_types?: string[]
          applicable_axles?: number[]
          applicable_derivatives?: string[]
          applicable_makes?: string[]
          applicable_models?: string[]
          applicable_weight_bands?: string[]
          created_at?: string
          fixed_price?: boolean
          id?: string
          labour_net?: number | null
          name: string
          parts_net?: number | null
          total?: number | null
          updated_at?: string
          valid_from?: string
          valid_to?: string | null
          vat_band_id?: string | null
        }
        Update: {
          applicable_asset_types?: string[]
          applicable_axles?: number[]
          applicable_derivatives?: string[]
          applicable_makes?: string[]
          applicable_models?: string[]
          applicable_weight_bands?: string[]
          created_at?: string
          fixed_price?: boolean
          id?: string
          labour_net?: number | null
          name?: string
          parts_net?: number | null
          total?: number | null
          updated_at?: string
          valid_from?: string
          valid_to?: string | null
          vat_band_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "smr_items_vat_band_id_fkey"
            columns: ["vat_band_id"]
            isOneToOne: false
            referencedRelation: "vat_bands"
            referencedColumns: ["id"]
          },
        ]
      }
      smr_part_details: {
        Row: {
          created_at: string
          id: string
          part_id: string
          quantity: number
          smr_item_id: string
          smr_work_detail_id: string
          sort_order: number
          updated_at: string
          vat_band_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          part_id: string
          quantity?: number
          smr_item_id: string
          smr_work_detail_id: string
          sort_order?: number
          updated_at?: string
          vat_band_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          part_id?: string
          quantity?: number
          smr_item_id?: string
          smr_work_detail_id?: string
          sort_order?: number
          updated_at?: string
          vat_band_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "smr_part_details_part_id_fkey"
            columns: ["part_id"]
            isOneToOne: false
            referencedRelation: "parts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "smr_part_details_smr_item_id_fkey"
            columns: ["smr_item_id"]
            isOneToOne: false
            referencedRelation: "smr_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "smr_part_details_smr_work_detail_id_fkey"
            columns: ["smr_work_detail_id"]
            isOneToOne: false
            referencedRelation: "smr_work_details"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "smr_part_details_vat_band_id_fkey"
            columns: ["vat_band_id"]
            isOneToOne: false
            referencedRelation: "vat_bands"
            referencedColumns: ["id"]
          },
        ]
      }
      smr_work_details: {
        Row: {
          checklist_id: string | null
          code: string | null
          created_at: string
          document_required: boolean
          id: string
          labour_hours: number
          name: string
          posting_definition_id: string | null
          reason_for_work: string
          smr_item_id: string
          sort_order: number
          updated_at: string
          vat_band_id: string | null
          work_type: string
          work_type_other: string | null
        }
        ComputedFields: never
        Insert: {
          checklist_id?: string | null
          code?: string | null
          created_at?: string
          document_required?: boolean
          id?: string
          labour_hours?: number
          name: string
          posting_definition_id?: string | null
          reason_for_work: string
          smr_item_id: string
          sort_order?: number
          updated_at?: string
          vat_band_id?: string | null
          work_type: string
          work_type_other?: string | null
        }
        Update: {
          checklist_id?: string | null
          code?: string | null
          created_at?: string
          document_required?: boolean
          id?: string
          labour_hours?: number
          name?: string
          posting_definition_id?: string | null
          reason_for_work?: string
          smr_item_id?: string
          sort_order?: number
          updated_at?: string
          vat_band_id?: string | null
          work_type?: string
          work_type_other?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "smr_work_details_smr_item_id_fkey"
            columns: ["smr_item_id"]
            isOneToOne: false
            referencedRelation: "smr_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "smr_work_details_vat_band_id_fkey"
            columns: ["vat_band_id"]
            isOneToOne: false
            referencedRelation: "vat_bands"
            referencedColumns: ["id"]
          },
        ]
      }
      supplier_contacts: {
        Row: {
          created_at: string
          email: string | null
          full_name: string
          id: string
          phone: string | null
          position: string | null
          supplier_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          full_name: string
          id?: string
          phone?: string | null
          position?: string | null
          supplier_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          full_name?: string
          id?: string
          phone?: string | null
          position?: string | null
          supplier_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "supplier_contacts_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      supplier_networks: {
        Row: {
          api_endpoint: string | null
          created_at: string
          id: string
          name: string
          type: Database["public"]["Enums"]["network_type"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          api_endpoint?: string | null
          created_at?: string
          id?: string
          name: string
          type?: Database["public"]["Enums"]["network_type"]
          updated_at?: string
        }
        Update: {
          api_endpoint?: string | null
          created_at?: string
          id?: string
          name?: string
          type?: Database["public"]["Enums"]["network_type"]
          updated_at?: string
        }
        Relationships: []
      }
      suppliers: {
        Row: {
          address: string | null
          address_line1: string | null
          address_line2: string | null
          address_line3: string | null
          contact_email: string | null
          contact_phone: string | null
          country: string | null
          county: string | null
          created_at: string
          id: string
          internal_company: boolean
          name: string
          network_id: string | null
          parent_supplier_id: string | null
          pl_account_number: string | null
          postcode: string | null
          provides_parts: boolean
          provides_tyres: boolean
          provides_workshop: boolean
          reference_number: string | null
          services: string[]
          town_city: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          address_line1?: string | null
          address_line2?: string | null
          address_line3?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          country?: string | null
          county?: string | null
          created_at?: string
          id?: string
          internal_company?: boolean
          name: string
          network_id?: string | null
          parent_supplier_id?: string | null
          pl_account_number?: string | null
          postcode?: string | null
          provides_parts?: boolean
          provides_tyres?: boolean
          provides_workshop?: boolean
          reference_number?: string | null
          services?: string[]
          town_city?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          address?: string | null
          address_line1?: string | null
          address_line2?: string | null
          address_line3?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          country?: string | null
          county?: string | null
          created_at?: string
          id?: string
          internal_company?: boolean
          name?: string
          network_id?: string | null
          parent_supplier_id?: string | null
          pl_account_number?: string | null
          postcode?: string | null
          provides_parts?: boolean
          provides_tyres?: boolean
          provides_workshop?: boolean
          reference_number?: string | null
          services?: string[]
          town_city?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "suppliers_network_id_fkey"
            columns: ["network_id"]
            isOneToOne: false
            referencedRelation: "supplier_networks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "suppliers_parent_supplier_id_fkey"
            columns: ["parent_supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      technician_allocations: {
        Row: {
          allocation_end_date: string | null
          allocation_start_date: string
          allocation_type: string
          created_at: string
          fleet_id: string
          id: string
          revert_after_end: boolean
          technician_id: string
          updated_at: string
          workshop_id: string
        }
        ComputedFields: never
        Insert: {
          allocation_end_date?: string | null
          allocation_start_date?: string
          allocation_type: string
          created_at?: string
          fleet_id: string
          id?: string
          revert_after_end?: boolean
          technician_id: string
          updated_at?: string
          workshop_id: string
        }
        Update: {
          allocation_end_date?: string | null
          allocation_start_date?: string
          allocation_type?: string
          created_at?: string
          fleet_id?: string
          id?: string
          revert_after_end?: boolean
          technician_id?: string
          updated_at?: string
          workshop_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "technician_allocations_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "technicians"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "technician_allocations_workshop_id_fkey"
            columns: ["workshop_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      technicians: {
        Row: {
          active: boolean
          address_line1: string | null
          address_line2: string | null
          address_line3: string | null
          auto_unlock_enabled: boolean
          color: string
          country: string | null
          county: string | null
          created_at: string
          email: string | null
          employee_number: string | null
          failed_login_attempts: number
          first_name: string
          fleet_id: string
          id: string
          job_title: string | null
          labour_type: string | null
          last_name: string
          ni_number: string | null
          password_hash: string | null
          password_reset_expires_at: string | null
          password_reset_token: string | null
          phone: string | null
          pin: string | null
          pin_hash: string | null
          postcode: string | null
          sort_order: number
          start_date: string
          status: string
          town_city: string | null
          updated_at: string
          username: string | null
          workshop_id: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          address_line1?: string | null
          address_line2?: string | null
          address_line3?: string | null
          auto_unlock_enabled?: boolean
          color?: string
          country?: string | null
          county?: string | null
          created_at?: string
          email?: string | null
          employee_number?: string | null
          failed_login_attempts?: number
          first_name: string
          fleet_id: string
          id?: string
          job_title?: string | null
          labour_type?: string | null
          last_name: string
          ni_number?: string | null
          password_hash?: string | null
          password_reset_expires_at?: string | null
          password_reset_token?: string | null
          phone?: string | null
          pin?: string | null
          pin_hash?: string | null
          postcode?: string | null
          sort_order?: number
          start_date?: string
          status?: string
          town_city?: string | null
          updated_at?: string
          username?: string | null
          workshop_id?: string | null
        }
        Update: {
          active?: boolean
          address_line1?: string | null
          address_line2?: string | null
          address_line3?: string | null
          auto_unlock_enabled?: boolean
          color?: string
          country?: string | null
          county?: string | null
          created_at?: string
          email?: string | null
          employee_number?: string | null
          failed_login_attempts?: number
          first_name?: string
          fleet_id?: string
          id?: string
          job_title?: string | null
          labour_type?: string | null
          last_name?: string
          ni_number?: string | null
          password_hash?: string | null
          password_reset_expires_at?: string | null
          password_reset_token?: string | null
          phone?: string | null
          pin?: string | null
          pin_hash?: string | null
          postcode?: string | null
          sort_order?: number
          start_date?: string
          status?: string
          town_city?: string | null
          updated_at?: string
          username?: string | null
          workshop_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "technicians_workshop_id_fkey"
            columns: ["workshop_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      tyre_disposals: {
        Row: {
          created_at: string
          created_by: string | null
          disposed_at: string
          id: string
          notes: string | null
          position: string
          updated_at: string
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          disposed_at?: string
          id?: string
          notes?: string | null
          position: string
          updated_at?: string
          vehicle_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          disposed_at?: string
          id?: string
          notes?: string | null
          position?: string
          updated_at?: string
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tyre_disposals_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      tyre_position_changes: {
        Row: {
          changed_at: string
          created_at: string
          created_by: string | null
          from_position: string
          id: string
          notes: string | null
          to_position: string
          tyre_id: string
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          changed_at: string
          created_at?: string
          created_by?: string | null
          from_position: string
          id?: string
          notes?: string | null
          to_position: string
          tyre_id: string
          vehicle_id: string
        }
        Update: {
          changed_at?: string
          created_at?: string
          created_by?: string | null
          from_position?: string
          id?: string
          notes?: string | null
          to_position?: string
          tyre_id?: string
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tyre_position_changes_tyre_id_fkey"
            columns: ["tyre_id"]
            isOneToOne: false
            referencedRelation: "tyres"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tyre_position_changes_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      tyre_readings: {
        Row: {
          created_at: string
          id: string
          position: string
          pressure: number | null
          pressure_unit: string | null
          reading_date: string
          tread_centre: number | null
          tread_depth: number
          tread_inner: number | null
          tread_outer: number | null
          tyre_code: string | null
          updated_at: string
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          position: string
          pressure?: number | null
          pressure_unit?: string | null
          reading_date?: string
          tread_centre?: number | null
          tread_depth: number
          tread_inner?: number | null
          tread_outer?: number | null
          tyre_code?: string | null
          updated_at?: string
          vehicle_id: string
        }
        Update: {
          created_at?: string
          id?: string
          position?: string
          pressure?: number | null
          pressure_unit?: string | null
          reading_date?: string
          tread_centre?: number | null
          tread_depth?: number
          tread_inner?: number | null
          tread_outer?: number | null
          tyre_code?: string | null
          updated_at?: string
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tyre_readings_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      tyres: {
        Row: {
          created_at: string
          created_by: string | null
          disposed_at: string | null
          disposed_notes: string | null
          fitted_date: string
          id: string
          manufacture_date: string | null
          manufacturer: string
          position: string
          serial_number: string
          tyre_size: string
          updated_at: string
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          disposed_at?: string | null
          disposed_notes?: string | null
          fitted_date?: string
          id?: string
          manufacture_date?: string | null
          manufacturer: string
          position: string
          serial_number: string
          tyre_size: string
          updated_at?: string
          vehicle_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          disposed_at?: string | null
          disposed_notes?: string | null
          fitted_date?: string
          id?: string
          manufacture_date?: string | null
          manufacturer?: string
          position?: string
          serial_number?: string
          tyre_size?: string
          updated_at?: string
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tyres_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vat_bands: {
        Row: {
          created_at: string
          id: string
          name: string
          percentage: number
          provider_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          percentage?: number
          provider_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          percentage?: number
          provider_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "vat_bands_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicle_defects: {
        Row: {
          created_at: string
          damage_marks: NonNullable<Json>
          description: string | null
          id: string
          job_id: string | null
          photos: string[]
          rectified_at: string | null
          rectified_by: string | null
          rectified_details: string | null
          reported_at: string
          reported_by: string | null
          severity: string
          status: string
          title: string
          updated_at: string
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          damage_marks?: NonNullable<Json>
          description?: string | null
          id?: string
          job_id?: string | null
          photos?: string[]
          rectified_at?: string | null
          rectified_by?: string | null
          rectified_details?: string | null
          reported_at?: string
          reported_by?: string | null
          severity?: string
          status?: string
          title: string
          updated_at?: string
          vehicle_id: string
        }
        Update: {
          created_at?: string
          damage_marks?: NonNullable<Json>
          description?: string | null
          id?: string
          job_id?: string | null
          photos?: string[]
          rectified_at?: string | null
          rectified_by?: string | null
          rectified_details?: string | null
          reported_at?: string
          reported_by?: string | null
          severity?: string
          status?: string
          title?: string
          updated_at?: string
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vehicle_defects_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_defects_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicle_status_history: {
        Row: {
          changed_at: string
          changed_by: string | null
          created_at: string
          fleet_id: string | null
          id: string
          location: string | null
          maintenance_message: string | null
          odometer: number | null
          odometer_unit: string | null
          reason: string | null
          sorn_date: string | null
          sorn_returned: boolean | null
          status: string
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          changed_at?: string
          changed_by?: string | null
          created_at?: string
          fleet_id?: string | null
          id?: string
          location?: string | null
          maintenance_message?: string | null
          odometer?: number | null
          odometer_unit?: string | null
          reason?: string | null
          sorn_date?: string | null
          sorn_returned?: boolean | null
          status: string
          vehicle_id: string
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          created_at?: string
          fleet_id?: string | null
          id?: string
          location?: string | null
          maintenance_message?: string | null
          odometer?: number | null
          odometer_unit?: string | null
          reason?: string | null
          sorn_date?: string | null
          sorn_returned?: boolean | null
          status?: string
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vehicle_status_history_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicles: {
        Row: {
          asset_number: string | null
          asset_type: string | null
          average_monthly_distance: number | null
          body_type: string | null
          created_at: string
          customer_id: string | null
          date_in_service: string | null
          derivative: string | null
          distance_source: string | null
          estimated_distance: number | null
          fleet_id: string | null
          fleet_manager_id: string | null
          fleet_number: string | null
          id: string
          last_inspection_date: string | null
          last_known_distance: number | null
          last_known_distance_recorded_at: string | null
          last_known_distance_unit: string | null
          last_service_date: string | null
          life_distance: number | null
          loler_expiry_date: string | null
          make: string
          mileage: number | null
          model: string
          mot_due: string | null
          mot_expiry_date: string | null
          mot_issued_date: string | null
          next_inspection_date: string | null
          next_service: string | null
          next_service_date: string | null
          odometer_start_distance: number | null
          registered_date: string | null
          registration: string
          rfl_expiry_date: string | null
          rfl_renewal_method: string | null
          rfl_renewal_term_months: number | null
          rfl_supplier: string | null
          rfl_type: string | null
          status: string
          tacho_2yr_expiry_date: string | null
          tacho_6yr_expiry_date: string | null
          updated_at: string
          vin: string | null
          wheel_plan: string | null
          year: number | null
        }
        ComputedFields: never
        Insert: {
          asset_number?: string | null
          asset_type?: string | null
          average_monthly_distance?: number | null
          body_type?: string | null
          created_at?: string
          customer_id?: string | null
          date_in_service?: string | null
          derivative?: string | null
          distance_source?: string | null
          estimated_distance?: number | null
          fleet_id?: string | null
          fleet_manager_id?: string | null
          fleet_number?: string | null
          id?: string
          last_inspection_date?: string | null
          last_known_distance?: number | null
          last_known_distance_recorded_at?: string | null
          last_known_distance_unit?: string | null
          last_service_date?: string | null
          life_distance?: number | null
          loler_expiry_date?: string | null
          make: string
          mileage?: number | null
          model: string
          mot_due?: string | null
          mot_expiry_date?: string | null
          mot_issued_date?: string | null
          next_inspection_date?: string | null
          next_service?: string | null
          next_service_date?: string | null
          odometer_start_distance?: number | null
          registered_date?: string | null
          registration: string
          rfl_expiry_date?: string | null
          rfl_renewal_method?: string | null
          rfl_renewal_term_months?: number | null
          rfl_supplier?: string | null
          rfl_type?: string | null
          status?: string
          tacho_2yr_expiry_date?: string | null
          tacho_6yr_expiry_date?: string | null
          updated_at?: string
          vin?: string | null
          wheel_plan?: string | null
          year?: number | null
        }
        Update: {
          asset_number?: string | null
          asset_type?: string | null
          average_monthly_distance?: number | null
          body_type?: string | null
          created_at?: string
          customer_id?: string | null
          date_in_service?: string | null
          derivative?: string | null
          distance_source?: string | null
          estimated_distance?: number | null
          fleet_id?: string | null
          fleet_manager_id?: string | null
          fleet_number?: string | null
          id?: string
          last_inspection_date?: string | null
          last_known_distance?: number | null
          last_known_distance_recorded_at?: string | null
          last_known_distance_unit?: string | null
          last_service_date?: string | null
          life_distance?: number | null
          loler_expiry_date?: string | null
          make?: string
          mileage?: number | null
          model?: string
          mot_due?: string | null
          mot_expiry_date?: string | null
          mot_issued_date?: string | null
          next_inspection_date?: string | null
          next_service?: string | null
          next_service_date?: string | null
          odometer_start_distance?: number | null
          registered_date?: string | null
          registration?: string
          rfl_expiry_date?: string | null
          rfl_renewal_method?: string | null
          rfl_renewal_term_months?: number | null
          rfl_supplier?: string | null
          rfl_type?: string | null
          status?: string
          tacho_2yr_expiry_date?: string | null
          tacho_6yr_expiry_date?: string | null
          updated_at?: string
          vin?: string | null
          wheel_plan?: string | null
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "vehicles_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicles_fleet_id_fkey"
            columns: ["fleet_id"]
            isOneToOne: false
            referencedRelation: "fleets"
            referencedColumns: ["id"]
          },
        ]
      }
      work_categories: {
        Row: {
          created_at: string
          id: string
          name: string
          provider_id: string
          updated_at: string
          vat_band_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          provider_id: string
          updated_at?: string
          vat_band_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          provider_id?: string
          updated_at?: string
          vat_band_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "job_types_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_types_vat_band_id_fkey"
            columns: ["vat_band_id"]
            isOneToOne: false
            referencedRelation: "vat_bands"
            referencedColumns: ["id"]
          },
        ]
      }
      work_codes: {
        Row: {
          created_at: string
          id: string
          name: string
          provider_id: string
          updated_at: string
          vat_band_id: string | null
          work_category_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          provider_id: string
          updated_at?: string
          vat_band_id?: string | null
          work_category_id: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          provider_id?: string
          updated_at?: string
          vat_band_id?: string | null
          work_category_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_codes_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_codes_vat_band_id_fkey"
            columns: ["vat_band_id"]
            isOneToOne: false
            referencedRelation: "vat_bands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_codes_work_category_id_fkey"
            columns: ["work_category_id"]
            isOneToOne: false
            referencedRelation: "work_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      work_item_labour: {
        Row: {
          cost_per_unit: number
          created_at: string
          id: string
          labour_rate_id: string
          labour_rate_name: string
          total: number
          units: number
          work_item_id: string
        }
        ComputedFields: never
        Insert: {
          cost_per_unit?: number
          created_at?: string
          id?: string
          labour_rate_id: string
          labour_rate_name?: string
          total?: number
          units?: number
          work_item_id: string
        }
        Update: {
          cost_per_unit?: number
          created_at?: string
          id?: string
          labour_rate_id?: string
          labour_rate_name?: string
          total?: number
          units?: number
          work_item_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_item_labour_labour_rate_id_fkey"
            columns: ["labour_rate_id"]
            isOneToOne: false
            referencedRelation: "labour_rates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_item_labour_work_item_id_fkey"
            columns: ["work_item_id"]
            isOneToOne: false
            referencedRelation: "work_items"
            referencedColumns: ["id"]
          },
        ]
      }
      work_item_parts: {
        Row: {
          created_at: string
          id: string
          part_description: string
          part_id: string
          part_number: string
          quantity: number
          total: number
          unit_price: number
          vat_percent: number
          work_item_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          part_description?: string
          part_id: string
          part_number?: string
          quantity?: number
          total?: number
          unit_price?: number
          vat_percent?: number
          work_item_id: string
        }
        Update: {
          created_at?: string
          id?: string
          part_description?: string
          part_id?: string
          part_number?: string
          quantity?: number
          total?: number
          unit_price?: number
          vat_percent?: number
          work_item_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_item_parts_part_id_fkey"
            columns: ["part_id"]
            isOneToOne: false
            referencedRelation: "parts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_item_parts_work_item_id_fkey"
            columns: ["work_item_id"]
            isOneToOne: false
            referencedRelation: "work_items"
            referencedColumns: ["id"]
          },
        ]
      }
      work_items: {
        Row: {
          auth_status: string
          created_at: string
          description: string
          id: string
          job_id: string
          quantity: number
          recharge_reason: string | null
          rechargeable: boolean
          total: number
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          auth_status?: string
          created_at?: string
          description: string
          id?: string
          job_id: string
          quantity?: number
          recharge_reason?: string | null
          rechargeable?: boolean
          total?: number
          unit_price?: number
        }
        Update: {
          auth_status?: string
          created_at?: string
          description?: string
          id?: string
          job_id?: string
          quantity?: number
          recharge_reason?: string | null
          rechargeable?: boolean
          total?: number
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "work_items_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      reset_technician_password: { Args: { _tech_id: string }; Returns: string }
      set_technician_credentials: {
        Args: {
          _password?: string
          _pin?: string
          _tech_id: string
          _username?: string
        }
        Returns: undefined
      }
      unlock_technician_account: {
        Args: { _tech_id: string }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "fleet-manager" | "supplier" | "customer"
      customer_type:
        | "broker"
        | "corporate"
        | "internal"
        | "public_sector"
        | "retail"
      network_type: "internal" | "external"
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
      app_role: ["fleet-manager", "supplier", "customer"],
      customer_type: [
        "broker",
        "corporate",
        "internal",
        "public_sector",
        "retail",
      ],
      network_type: ["internal", "external"],
    },
  },
} as const

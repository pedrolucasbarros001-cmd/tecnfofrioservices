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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      activity_logs: {
        Row: {
          action_type: string
          actor_id: string | null
          created_at: string
          description: string
          id: string
          is_public: boolean | null
          metadata: Json | null
          service_id: string | null
        }
        ComputedFields: never
        Insert: {
          action_type: string
          actor_id?: string | null
          created_at?: string
          description: string
          id?: string
          is_public?: boolean | null
          metadata?: Json | null
          service_id?: string | null
        }
        Update: {
          action_type?: string
          actor_id?: string | null
          created_at?: string
          description?: string
          id?: string
          is_public?: boolean | null
          metadata?: Json | null
          service_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "activity_logs_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "activity_logs_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activity_logs_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "technician_services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activity_logs_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "tv_monitor_services"
            referencedColumns: ["id"]
          },
        ]
      }
      budget_items: {
        Row: {
          article: string
          budget_id: string
          created_at: string | null
          description: string | null
          id: string
          quantity: number
          subtotal: number
          tax_rate: number
          unit_price: number
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          article: string
          budget_id: string
          created_at?: string | null
          description?: string | null
          id?: string
          quantity?: number
          subtotal?: number
          tax_rate?: number
          unit_price?: number
          updated_at?: string | null
        }
        Update: {
          article?: string
          budget_id?: string
          created_at?: string | null
          description?: string | null
          id?: string
          quantity?: number
          subtotal?: number
          tax_rate?: number
          unit_price?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "budget_items_budget_id_fkey"
            columns: ["budget_id"]
            isOneToOne: false
            referencedRelation: "budgets"
            referencedColumns: ["id"]
          },
        ]
      }
      budgets: {
        Row: {
          appliance_id: string | null
          appliance_type: string | null
          brand: string | null
          code: string | null
          converted_service_id: string | null
          created_at: string
          customer_id: string | null
          discount: number | null
          discount_type: string | null
          estimated_labor: number | null
          estimated_parts: number | null
          estimated_total: number | null
          fault_description: string | null
          id: string
          is_insurance_budget: boolean | null
          model: string | null
          notes: string | null
          pricing_description: string | null
          source_service_id: string | null
          status: string | null
          subtotal: number | null
          tax_total: number | null
          updated_at: string
          valid_until: string | null
        }
        ComputedFields: never
        Insert: {
          appliance_id?: string | null
          appliance_type?: string | null
          brand?: string | null
          code?: string | null
          converted_service_id?: string | null
          created_at?: string
          customer_id?: string | null
          discount?: number | null
          discount_type?: string | null
          estimated_labor?: number | null
          estimated_parts?: number | null
          estimated_total?: number | null
          fault_description?: string | null
          id?: string
          is_insurance_budget?: boolean | null
          model?: string | null
          notes?: string | null
          pricing_description?: string | null
          source_service_id?: string | null
          status?: string | null
          subtotal?: number | null
          tax_total?: number | null
          updated_at?: string
          valid_until?: string | null
        }
        Update: {
          appliance_id?: string | null
          appliance_type?: string | null
          brand?: string | null
          code?: string | null
          converted_service_id?: string | null
          created_at?: string
          customer_id?: string | null
          discount?: number | null
          discount_type?: string | null
          estimated_labor?: number | null
          estimated_parts?: number | null
          estimated_total?: number | null
          fault_description?: string | null
          id?: string
          is_insurance_budget?: boolean | null
          model?: string | null
          notes?: string | null
          pricing_description?: string | null
          source_service_id?: string | null
          status?: string | null
          subtotal?: number | null
          tax_total?: number | null
          updated_at?: string
          valid_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "budgets_appliance_id_fkey"
            columns: ["appliance_id"]
            isOneToOne: false
            referencedRelation: "customer_appliances"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "budgets_converted_service_id_fkey"
            columns: ["converted_service_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "budgets_converted_service_id_fkey"
            columns: ["converted_service_id"]
            isOneToOne: false
            referencedRelation: "technician_services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "budgets_converted_service_id_fkey"
            columns: ["converted_service_id"]
            isOneToOne: false
            referencedRelation: "tv_monitor_services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "budgets_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "budgets_source_service_id_fkey"
            columns: ["source_service_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "budgets_source_service_id_fkey"
            columns: ["source_service_id"]
            isOneToOne: false
            referencedRelation: "technician_services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "budgets_source_service_id_fkey"
            columns: ["source_service_id"]
            isOneToOne: false
            referencedRelation: "tv_monitor_services"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_appliances: {
        Row: {
          appliance_type: string | null
          brand: string | null
          created_at: string
          customer_id: string
          id: string
          location: string | null
          model: string | null
          notes: string | null
          pnc: string | null
          purchase_date: string | null
          serial_number: string | null
          updated_at: string
          warranty_until: string | null
        }
        ComputedFields: never
        Insert: {
          appliance_type?: string | null
          brand?: string | null
          created_at?: string
          customer_id: string
          id?: string
          location?: string | null
          model?: string | null
          notes?: string | null
          pnc?: string | null
          purchase_date?: string | null
          serial_number?: string | null
          updated_at?: string
          warranty_until?: string | null
        }
        Update: {
          appliance_type?: string | null
          brand?: string | null
          created_at?: string
          customer_id?: string
          id?: string
          location?: string | null
          model?: string | null
          notes?: string | null
          pnc?: string | null
          purchase_date?: string | null
          serial_number?: string | null
          updated_at?: string
          warranty_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_appliances_customer_id_fkey"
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
          city: string | null
          created_at: string
          customer_type: string | null
          email: string | null
          id: string
          name: string
          nif: string | null
          notes: string | null
          phone: string | null
          postal_code: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          city?: string | null
          created_at?: string
          customer_type?: string | null
          email?: string | null
          id?: string
          name: string
          nif?: string | null
          notes?: string | null
          phone?: string | null
          postal_code?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          city?: string | null
          created_at?: string
          customer_type?: string | null
          email?: string | null
          id?: string
          name?: string
          nif?: string | null
          notes?: string | null
          phone?: string | null
          postal_code?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string
          id: string
          is_read: boolean | null
          message: string | null
          notification_type: string | null
          service_id: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_read?: boolean | null
          message?: string | null
          notification_type?: string | null
          service_id?: string | null
          title: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_read?: boolean | null
          message?: string | null
          notification_type?: string | null
          service_id?: string | null
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "technician_services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "tv_monitor_services"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          onboarding_completed: boolean | null
          onboarding_step: number | null
          phone: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          onboarding_completed?: boolean | null
          onboarding_step?: number | null
          phone?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          onboarding_completed?: boolean | null
          onboarding_step?: number | null
          phone?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      service_documents: {
        Row: {
          created_at: string
          file_name: string
          file_size: number
          file_type: string
          file_url: string
          id: string
          service_id: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_name: string
          file_size: number
          file_type: string
          file_url: string
          id?: string
          service_id: string
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string
          file_name?: string
          file_size?: number
          file_type?: string
          file_url?: string
          id?: string
          service_id?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "service_documents_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_documents_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "technician_services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_documents_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "tv_monitor_services"
            referencedColumns: ["id"]
          },
        ]
      }
      service_parts: {
        Row: {
          arrived: boolean | null
          cost: number | null
          created_at: string
          estimated_arrival: string | null
          id: string
          is_requested: boolean | null
          iva_rate: number | null
          notes: string | null
          part_code: string | null
          part_name: string
          quantity: number | null
          registered_by: string | null
          registered_location: string | null
          service_id: string
          supplier: string | null
        }
        ComputedFields: never
        Insert: {
          arrived?: boolean | null
          cost?: number | null
          created_at?: string
          estimated_arrival?: string | null
          id?: string
          is_requested?: boolean | null
          iva_rate?: number | null
          notes?: string | null
          part_code?: string | null
          part_name: string
          quantity?: number | null
          registered_by?: string | null
          registered_location?: string | null
          service_id: string
          supplier?: string | null
        }
        Update: {
          arrived?: boolean | null
          cost?: number | null
          created_at?: string
          estimated_arrival?: string | null
          id?: string
          is_requested?: boolean | null
          iva_rate?: number | null
          notes?: string | null
          part_code?: string | null
          part_name?: string
          quantity?: number | null
          registered_by?: string | null
          registered_location?: string | null
          service_id?: string
          supplier?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "service_parts_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_parts_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "technician_services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_parts_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "tv_monitor_services"
            referencedColumns: ["id"]
          },
        ]
      }
      service_payments: {
        Row: {
          amount: number
          created_at: string
          description: string | null
          id: string
          is_pending_validation: boolean
          payment_date: string | null
          payment_method: string | null
          received_by: string | null
          service_id: string
          validated_at: string | null
          validated_by: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          description?: string | null
          id?: string
          is_pending_validation?: boolean
          payment_date?: string | null
          payment_method?: string | null
          received_by?: string | null
          service_id: string
          validated_at?: string | null
          validated_by?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          description?: string | null
          id?: string
          is_pending_validation?: boolean
          payment_date?: string | null
          payment_method?: string | null
          received_by?: string | null
          service_id?: string
          validated_at?: string | null
          validated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "service_payments_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_payments_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "technician_services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_payments_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "tv_monitor_services"
            referencedColumns: ["id"]
          },
        ]
      }
      service_photos: {
        Row: {
          description: string | null
          file_url: string
          id: string
          photo_type: string | null
          service_id: string
          uploaded_at: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          file_url: string
          id?: string
          photo_type?: string | null
          service_id: string
          uploaded_at?: string
          uploaded_by?: string | null
        }
        Update: {
          description?: string | null
          file_url?: string
          id?: string
          photo_type?: string | null
          service_id?: string
          uploaded_at?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "service_photos_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_photos_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "technician_services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_photos_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "tv_monitor_services"
            referencedColumns: ["id"]
          },
        ]
      }
      service_signatures: {
        Row: {
          file_url: string
          id: string
          service_id: string
          signature_type: string | null
          signed_at: string
          signer_name: string | null
        }
        ComputedFields: never
        Insert: {
          file_url: string
          id?: string
          service_id: string
          signature_type?: string | null
          signed_at?: string
          signer_name?: string | null
        }
        Update: {
          file_url?: string
          id?: string
          service_id?: string
          signature_type?: string | null
          signed_at?: string
          signer_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "service_signatures_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_signatures_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "technician_services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_signatures_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "tv_monitor_services"
            referencedColumns: ["id"]
          },
        ]
      }
      service_transfer_requests: {
        Row: {
          created_at: string
          from_technician_id: string
          id: string
          message: string | null
          resolved_at: string | null
          service_id: string
          status: string
          to_technician_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          from_technician_id: string
          id?: string
          message?: string | null
          resolved_at?: string | null
          service_id: string
          status?: string
          to_technician_id: string
        }
        Update: {
          created_at?: string
          from_technician_id?: string
          id?: string
          message?: string | null
          resolved_at?: string | null
          service_id?: string
          status?: string
          to_technician_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_transfer_requests_from_technician_id_fkey"
            columns: ["from_technician_id"]
            isOneToOne: false
            referencedRelation: "technicians"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_transfer_requests_from_technician_id_fkey"
            columns: ["from_technician_id"]
            isOneToOne: false
            referencedRelation: "tv_monitor_services"
            referencedColumns: ["tech_id"]
          },
          {
            foreignKeyName: "service_transfer_requests_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_transfer_requests_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "technician_services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_transfer_requests_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "tv_monitor_services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_transfer_requests_to_technician_id_fkey"
            columns: ["to_technician_id"]
            isOneToOne: false
            referencedRelation: "technicians"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_transfer_requests_to_technician_id_fkey"
            columns: ["to_technician_id"]
            isOneToOne: false
            referencedRelation: "tv_monitor_services"
            referencedColumns: ["tech_id"]
          },
        ]
      }
      services: {
        Row: {
          amount_paid: number | null
          appliance_id: string | null
          appliance_type: string | null
          awaiting_budget_approval: boolean | null
          brand: string | null
          code: string | null
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          created_at: string
          customer_id: string | null
          delivery_date: string | null
          delivery_method: string | null
          delivery_technician_id: string | null
          detected_fault: string | null
          discount: number | null
          fault_description: string | null
          final_price: number | null
          flow_data: Json | null
          flow_step: string | null
          id: string
          is_installation: boolean | null
          is_sale: boolean | null
          is_urgent: boolean | null
          is_warranty: boolean | null
          labor_cost: number | null
          last_part_notice_sent_at: string | null
          last_payment_reminder_sent_at: string | null
          last_status_before_part_request: string | null
          last_visit_report_sent_at: string | null
          model: string | null
          notes: string | null
          owner_confirmed: boolean
          owner_confirmed_at: string | null
          parts_cost: number | null
          pending_pricing: boolean | null
          pickup_date: string | null
          pnc: string | null
          pricing_description: string | null
          scheduled_date: string | null
          scheduled_shift: string | null
          serial_number: string | null
          service_address: string | null
          service_city: string | null
          service_location: string | null
          service_postal_code: string | null
          service_type: string | null
          status: string | null
          technician_id: string | null
          updated_at: string
          warranty_brand: string | null
          warranty_process_number: string | null
          work_performed: string | null
        }
        ComputedFields: never
        Insert: {
          amount_paid?: number | null
          appliance_id?: string | null
          appliance_type?: string | null
          awaiting_budget_approval?: boolean | null
          brand?: string | null
          code?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          customer_id?: string | null
          delivery_date?: string | null
          delivery_method?: string | null
          delivery_technician_id?: string | null
          detected_fault?: string | null
          discount?: number | null
          fault_description?: string | null
          final_price?: number | null
          flow_data?: Json | null
          flow_step?: string | null
          id?: string
          is_installation?: boolean | null
          is_sale?: boolean | null
          is_urgent?: boolean | null
          is_warranty?: boolean | null
          labor_cost?: number | null
          last_part_notice_sent_at?: string | null
          last_payment_reminder_sent_at?: string | null
          last_status_before_part_request?: string | null
          last_visit_report_sent_at?: string | null
          model?: string | null
          notes?: string | null
          owner_confirmed?: boolean
          owner_confirmed_at?: string | null
          parts_cost?: number | null
          pending_pricing?: boolean | null
          pickup_date?: string | null
          pnc?: string | null
          pricing_description?: string | null
          scheduled_date?: string | null
          scheduled_shift?: string | null
          serial_number?: string | null
          service_address?: string | null
          service_city?: string | null
          service_location?: string | null
          service_postal_code?: string | null
          service_type?: string | null
          status?: string | null
          technician_id?: string | null
          updated_at?: string
          warranty_brand?: string | null
          warranty_process_number?: string | null
          work_performed?: string | null
        }
        Update: {
          amount_paid?: number | null
          appliance_id?: string | null
          appliance_type?: string | null
          awaiting_budget_approval?: boolean | null
          brand?: string | null
          code?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          customer_id?: string | null
          delivery_date?: string | null
          delivery_method?: string | null
          delivery_technician_id?: string | null
          detected_fault?: string | null
          discount?: number | null
          fault_description?: string | null
          final_price?: number | null
          flow_data?: Json | null
          flow_step?: string | null
          id?: string
          is_installation?: boolean | null
          is_sale?: boolean | null
          is_urgent?: boolean | null
          is_warranty?: boolean | null
          labor_cost?: number | null
          last_part_notice_sent_at?: string | null
          last_payment_reminder_sent_at?: string | null
          last_status_before_part_request?: string | null
          last_visit_report_sent_at?: string | null
          model?: string | null
          notes?: string | null
          owner_confirmed?: boolean
          owner_confirmed_at?: string | null
          parts_cost?: number | null
          pending_pricing?: boolean | null
          pickup_date?: string | null
          pnc?: string | null
          pricing_description?: string | null
          scheduled_date?: string | null
          scheduled_shift?: string | null
          serial_number?: string | null
          service_address?: string | null
          service_city?: string | null
          service_location?: string | null
          service_postal_code?: string | null
          service_type?: string | null
          status?: string | null
          technician_id?: string | null
          updated_at?: string
          warranty_brand?: string | null
          warranty_process_number?: string | null
          work_performed?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "services_appliance_id_fkey"
            columns: ["appliance_id"]
            isOneToOne: false
            referencedRelation: "customer_appliances"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "services_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "services_delivery_technician_id_fkey"
            columns: ["delivery_technician_id"]
            isOneToOne: false
            referencedRelation: "technicians"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "services_delivery_technician_id_fkey"
            columns: ["delivery_technician_id"]
            isOneToOne: false
            referencedRelation: "tv_monitor_services"
            referencedColumns: ["tech_id"]
          },
          {
            foreignKeyName: "services_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "technicians"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "services_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "tv_monitor_services"
            referencedColumns: ["tech_id"]
          },
        ]
      }
      system_settings: {
        Row: {
          id: number
          last_paid_billing_cycle: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: number
          last_paid_billing_cycle?: string | null
          updated_at?: string
        }
        Update: {
          id?: number
          last_paid_billing_cycle?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      technicians: {
        Row: {
          active: boolean | null
          color: string | null
          created_at: string
          id: string
          profile_id: string
          specialization: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          color?: string | null
          created_at?: string
          id?: string
          profile_id: string
          specialization?: string | null
        }
        Update: {
          active?: boolean | null
          color?: string | null
          created_at?: string
          id?: string
          profile_id?: string
          specialization?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "technicians_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      technician_services: {
        Row: {
          appliance_type: string | null
          brand: string | null
          code: string | null
          created_at: string | null
          customer_id: string | null
          delivery_date: string | null
          delivery_method: string | null
          delivery_technician_id: string | null
          detected_fault: string | null
          fault_description: string | null
          id: string | null
          is_installation: boolean | null
          is_sale: boolean | null
          is_urgent: boolean | null
          is_warranty: boolean | null
          last_status_before_part_request: string | null
          model: string | null
          notes: string | null
          pending_pricing: boolean | null
          pickup_date: string | null
          scheduled_date: string | null
          scheduled_shift: string | null
          serial_number: string | null
          service_address: string | null
          service_city: string | null
          service_location: string | null
          service_postal_code: string | null
          service_type: string | null
          status: string | null
          technician_id: string | null
          updated_at: string | null
          warranty_brand: string | null
          warranty_process_number: string | null
          work_performed: string | null
        }
        ComputedFields: never
        Insert: {
          appliance_type?: string | null
          brand?: string | null
          code?: string | null
          created_at?: string | null
          customer_id?: string | null
          delivery_date?: string | null
          delivery_method?: string | null
          delivery_technician_id?: string | null
          detected_fault?: string | null
          fault_description?: string | null
          id?: string | null
          is_installation?: boolean | null
          is_sale?: boolean | null
          is_urgent?: boolean | null
          is_warranty?: boolean | null
          last_status_before_part_request?: string | null
          model?: string | null
          notes?: string | null
          pending_pricing?: boolean | null
          pickup_date?: string | null
          scheduled_date?: string | null
          scheduled_shift?: string | null
          serial_number?: string | null
          service_address?: string | null
          service_city?: string | null
          service_location?: string | null
          service_postal_code?: string | null
          service_type?: string | null
          status?: string | null
          technician_id?: string | null
          updated_at?: string | null
          warranty_brand?: string | null
          warranty_process_number?: string | null
          work_performed?: string | null
        }
        Update: {
          appliance_type?: string | null
          brand?: string | null
          code?: string | null
          created_at?: string | null
          customer_id?: string | null
          delivery_date?: string | null
          delivery_method?: string | null
          delivery_technician_id?: string | null
          detected_fault?: string | null
          fault_description?: string | null
          id?: string | null
          is_installation?: boolean | null
          is_sale?: boolean | null
          is_urgent?: boolean | null
          is_warranty?: boolean | null
          last_status_before_part_request?: string | null
          model?: string | null
          notes?: string | null
          pending_pricing?: boolean | null
          pickup_date?: string | null
          scheduled_date?: string | null
          scheduled_shift?: string | null
          serial_number?: string | null
          service_address?: string | null
          service_city?: string | null
          service_location?: string | null
          service_postal_code?: string | null
          service_type?: string | null
          status?: string | null
          technician_id?: string | null
          updated_at?: string | null
          warranty_brand?: string | null
          warranty_process_number?: string | null
          work_performed?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "services_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "services_delivery_technician_id_fkey"
            columns: ["delivery_technician_id"]
            isOneToOne: false
            referencedRelation: "technicians"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "services_delivery_technician_id_fkey"
            columns: ["delivery_technician_id"]
            isOneToOne: false
            referencedRelation: "tv_monitor_services"
            referencedColumns: ["tech_id"]
          },
          {
            foreignKeyName: "services_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "technicians"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "services_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "tv_monitor_services"
            referencedColumns: ["tech_id"]
          },
        ]
      }
      tv_monitor_services: {
        Row: {
          appliance_type: string | null
          brand: string | null
          code: string | null
          created_at: string | null
          customer_name: string | null
          fault_description: string | null
          id: string | null
          is_urgent: boolean | null
          model: string | null
          service_location: string | null
          status: string | null
          tech_active: boolean | null
          tech_color: string | null
          tech_id: string | null
          tech_name: string | null
          technician_id: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "services_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "technicians"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "services_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "tv_monitor_services"
            referencedColumns: ["tech_id"]
          },
        ]
      }
    }
    Functions: {
      can_access_service: {
        Args: { _service_id: string; _user_id: string }
        Returns: boolean
      }
      count_services_in_debt: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      get_budget_opportunities: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_business_health_metrics: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_client_recurrence: { Args: Record<PropertyKey, never>; Returns: Json }
      get_operational_metrics: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_revenue_trend: { Args: Record<PropertyKey, never>; Returns: Json }
      get_team_performance: { Args: Record<PropertyKey, never>; Returns: Json }
      get_technician_profile_id: { Args: { _user_id: string }; Returns: string }
      get_user_role: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["app_role"]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_dono: { Args: { _user_id: string }; Returns: boolean }
      is_monitor: { Args: { _user_id: string }; Returns: boolean }
      is_secretaria: { Args: { _user_id: string }; Returns: boolean }
      is_tecnico: { Args: { _user_id: string }; Returns: boolean }
      lift_service_to_workshop: {
        Args: { _detected_fault?: string; _service_id: string }
        Returns: undefined
      }
      show_limit: { Args: Record<PropertyKey, never>; Returns: number }
      show_trgm: { Args: { "": string }; Returns: string[] }
      start_workshop_service: {
        Args: { _service_id: string }
        Returns: undefined
      }
      suggest_customer_appliances: {
        Args: { _customer_id: string }
        Returns: {
          appliance_type: string
          brand: string
          last_service: string
          model: string
          pnc: string
          serial_number: string
          services_count: number
        }[]
      }
      technician_create_service: {
        Args: {
          _appliance_type: string
          _customer_address?: string
          _customer_city?: string
          _customer_name: string
          _customer_phone: string
          _customer_postal_code?: string
          _fault_description: string
          _is_urgent?: boolean
          _is_warranty?: boolean
          _notes?: string
          _warranty_brand?: string
          _warranty_process_number?: string
        }
        Returns: {
          service_code: string
          service_id: string
        }[]
      }
      technician_performance_summary: {
        Args: { _from?: string; _to?: string }
        Returns: {
          completed_services: number
          installations: number
          pending_pricing: number
          repairs: number
          revenue: number
          sales: number
          technician_color: string
          technician_id: string
          technician_name: string
          total_services: number
        }[]
      }
      technician_update_service: {
        Args: {
          _detected_fault?: string
          _flow_data?: Json
          _flow_step?: string
          _last_status_before_part_request?: string
          _pending_pricing?: boolean
          _service_id: string
          _status?: string
          _work_performed?: string
        }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "dono" | "secretaria" | "tecnico" | "monitor"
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
      app_role: ["dono", "secretaria", "tecnico", "monitor"],
    },
  },
} as const

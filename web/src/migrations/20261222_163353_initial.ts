import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_commodity_categories_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__commodity_categories_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_commodities_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__commodities_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_services_icon" AS ENUM('globe', 'ship', 'box', 'building', 'shield', 'clock', 'tag', 'users', 'handshake', 'target', 'eye', 'heart', 'leaf', 'cube', 'crane', 'factory', 'cart', 'flask', 'certificate', 'scale', 'lock', 'award', 'bolt', 'headset', 'truck', 'plane', 'warehouse');
  CREATE TYPE "public"."enum_services_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__services_v_version_icon" AS ENUM('globe', 'ship', 'box', 'building', 'shield', 'clock', 'tag', 'users', 'handshake', 'target', 'eye', 'heart', 'leaf', 'cube', 'crane', 'factory', 'cart', 'flask', 'certificate', 'scale', 'lock', 'award', 'bolt', 'headset', 'truck', 'plane', 'warehouse');
  CREATE TYPE "public"."enum__services_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_industries_icon" AS ENUM('globe', 'ship', 'box', 'building', 'shield', 'clock', 'tag', 'users', 'handshake', 'target', 'eye', 'heart', 'leaf', 'cube', 'crane', 'factory', 'cart', 'flask', 'certificate', 'scale', 'lock', 'award', 'bolt', 'headset', 'truck', 'plane', 'warehouse');
  CREATE TYPE "public"."enum_industries_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__industries_v_version_icon" AS ENUM('globe', 'ship', 'box', 'building', 'shield', 'clock', 'tag', 'users', 'handshake', 'target', 'eye', 'heart', 'leaf', 'cube', 'crane', 'factory', 'cart', 'flask', 'certificate', 'scale', 'lock', 'award', 'bolt', 'headset', 'truck', 'plane', 'warehouse');
  CREATE TYPE "public"."enum__industries_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_certifications_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__certifications_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_quote_requests_status" AS ENUM('new', 'contacted', 'quoted', 'closed');
  CREATE TYPE "public"."enum_contact_messages_status" AS ENUM('new', 'replied', 'closed');
  CREATE TYPE "public"."enum_site_settings_social_links_platform" AS ENUM('facebook', 'instagram', 'linkedin', 'x', 'youtube', 'whatsapp');
  CREATE TYPE "public"."enum_site_settings_stats_icon" AS ENUM('globe', 'ship', 'box', 'building', 'shield', 'clock', 'tag', 'users', 'handshake', 'target', 'eye', 'heart', 'leaf', 'cube', 'crane', 'factory', 'cart', 'flask', 'certificate', 'scale', 'lock', 'award', 'bolt', 'headset', 'truck', 'plane', 'warehouse');
  CREATE TYPE "public"."enum_site_settings_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__site_settings_v_version_social_links_platform" AS ENUM('facebook', 'instagram', 'linkedin', 'x', 'youtube', 'whatsapp');
  CREATE TYPE "public"."enum__site_settings_v_version_stats_icon" AS ENUM('globe', 'ship', 'box', 'building', 'shield', 'clock', 'tag', 'users', 'handshake', 'target', 'eye', 'heart', 'leaf', 'cube', 'crane', 'factory', 'cart', 'flask', 'certificate', 'scale', 'lock', 'award', 'bolt', 'headset', 'truck', 'plane', 'warehouse');
  CREATE TYPE "public"."enum__site_settings_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_home_page_hero_buttons_variant" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum_home_page_why_partner_features_icon" AS ENUM('globe', 'ship', 'box', 'building', 'shield', 'clock', 'tag', 'users', 'handshake', 'target', 'eye', 'heart', 'leaf', 'cube', 'crane', 'factory', 'cart', 'flask', 'certificate', 'scale', 'lock', 'award', 'bolt', 'headset', 'truck', 'plane', 'warehouse');
  CREATE TYPE "public"."enum_home_page_cta_button_variant" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum_home_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__home_page_v_version_hero_buttons_variant" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum__home_page_v_version_why_partner_features_icon" AS ENUM('globe', 'ship', 'box', 'building', 'shield', 'clock', 'tag', 'users', 'handshake', 'target', 'eye', 'heart', 'leaf', 'cube', 'crane', 'factory', 'cart', 'flask', 'certificate', 'scale', 'lock', 'award', 'bolt', 'headset', 'truck', 'plane', 'warehouse');
  CREATE TYPE "public"."enum__home_page_v_version_cta_button_variant" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum__home_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_about_page_principles_icon" AS ENUM('globe', 'ship', 'box', 'building', 'shield', 'clock', 'tag', 'users', 'handshake', 'target', 'eye', 'heart', 'leaf', 'cube', 'crane', 'factory', 'cart', 'flask', 'certificate', 'scale', 'lock', 'award', 'bolt', 'headset', 'truck', 'plane', 'warehouse');
  CREATE TYPE "public"."enum_about_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__about_page_v_version_principles_icon" AS ENUM('globe', 'ship', 'box', 'building', 'shield', 'clock', 'tag', 'users', 'handshake', 'target', 'eye', 'heart', 'leaf', 'cube', 'crane', 'factory', 'cart', 'flask', 'certificate', 'scale', 'lock', 'award', 'bolt', 'headset', 'truck', 'plane', 'warehouse');
  CREATE TYPE "public"."enum__about_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_services_page_cta_button_variant" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum_services_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__services_page_v_version_cta_button_variant" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum__services_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_commodities_page_cta_button_variant" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum_commodities_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__commodities_page_v_version_cta_button_variant" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum__commodities_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_network_page_stats_icon" AS ENUM('globe', 'ship', 'box', 'building', 'shield', 'clock', 'tag', 'users', 'handshake', 'target', 'eye', 'heart', 'leaf', 'cube', 'crane', 'factory', 'cart', 'flask', 'certificate', 'scale', 'lock', 'award', 'bolt', 'headset', 'truck', 'plane', 'warehouse');
  CREATE TYPE "public"."enum_network_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__network_page_v_version_stats_icon" AS ENUM('globe', 'ship', 'box', 'building', 'shield', 'clock', 'tag', 'users', 'handshake', 'target', 'eye', 'heart', 'leaf', 'cube', 'crane', 'factory', 'cart', 'flask', 'certificate', 'scale', 'lock', 'award', 'bolt', 'headset', 'truck', 'plane', 'warehouse');
  CREATE TYPE "public"."enum__network_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_certifications_page_highlights_icon" AS ENUM('globe', 'ship', 'box', 'building', 'shield', 'clock', 'tag', 'users', 'handshake', 'target', 'eye', 'heart', 'leaf', 'cube', 'crane', 'factory', 'cart', 'flask', 'certificate', 'scale', 'lock', 'award', 'bolt', 'headset', 'truck', 'plane', 'warehouse');
  CREATE TYPE "public"."enum_certifications_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__certifications_page_v_version_highlights_icon" AS ENUM('globe', 'ship', 'box', 'building', 'shield', 'clock', 'tag', 'users', 'handshake', 'target', 'eye', 'heart', 'leaf', 'cube', 'crane', 'factory', 'cart', 'flask', 'certificate', 'scale', 'lock', 'award', 'bolt', 'headset', 'truck', 'plane', 'warehouse');
  CREATE TYPE "public"."enum__certifications_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_contact_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__contact_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_quote_page_highlights_icon" AS ENUM('globe', 'ship', 'box', 'building', 'shield', 'clock', 'tag', 'users', 'handshake', 'target', 'eye', 'heart', 'leaf', 'cube', 'crane', 'factory', 'cart', 'flask', 'certificate', 'scale', 'lock', 'award', 'bolt', 'headset', 'truck', 'plane', 'warehouse');
  CREATE TYPE "public"."enum_quote_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__quote_page_v_version_highlights_icon" AS ENUM('globe', 'ship', 'box', 'building', 'shield', 'clock', 'tag', 'users', 'handshake', 'target', 'eye', 'heart', 'leaf', 'cube', 'crane', 'factory', 'cart', 'flask', 'certificate', 'scale', 'lock', 'award', 'bolt', 'headset', 'truck', 'plane', 'warehouse');
  CREATE TYPE "public"."enum__quote_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "commodity_categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"slug" varchar,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_commodity_categories_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_commodity_categories_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar,
  	"version_slug" varchar,
  	"version_order" numeric DEFAULT 0,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__commodity_categories_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "commodities" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"slug" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"category_id" integer,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_commodities_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_commodities_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar,
  	"version_slug" varchar,
  	"version_description" varchar,
  	"version_image_id" integer,
  	"version_category_id" integer,
  	"version_order" numeric DEFAULT 0,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__commodities_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "services" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"summary" varchar,
  	"description" jsonb,
  	"image_id" integer,
  	"icon" "enum_services_icon",
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_services_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_services_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_summary" varchar,
  	"version_description" jsonb,
  	"version_image_id" integer,
  	"version_icon" "enum__services_v_version_icon",
  	"version_order" numeric DEFAULT 0,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__services_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "industries" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"slug" varchar,
  	"icon" "enum_industries_icon",
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_industries_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_industries_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar,
  	"version_slug" varchar,
  	"version_icon" "enum__industries_v_version_icon",
  	"version_order" numeric DEFAULT 0,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__industries_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "certifications" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"image_id" integer,
  	"document_id" integer,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_certifications_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_certifications_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_image_id" integer,
  	"version_document_id" integer,
  	"version_order" numeric DEFAULT 0,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__certifications_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "quote_requests" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"full_name" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"phone" varchar,
  	"company_name" varchar,
  	"product" varchar,
  	"quantity" varchar,
  	"origin_country" varchar,
  	"destination_country" varchar,
  	"requirements" varchar,
  	"status" "enum_quote_requests_status" DEFAULT 'new',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "contact_messages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"phone" varchar,
  	"subject" varchar,
  	"message" varchar NOT NULL,
  	"status" "enum_contact_messages_status" DEFAULT 'new',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar,
  	"prefix" varchar DEFAULT '',
  	"_objectkey" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"commodity_categories_id" integer,
  	"commodities_id" integer,
  	"services_id" integer,
  	"industries_id" integer,
  	"certifications_id" integer,
  	"quote_requests_id" integer,
  	"contact_messages_id" integer,
  	"media_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "site_settings_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" "enum_site_settings_social_links_platform",
  	"url" varchar
  );
  
  CREATE TABLE "site_settings_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"icon" "enum_site_settings_stats_icon"
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"site_name" varchar,
  	"legal_name" varchar,
  	"tagline" varchar,
  	"logo_id" integer,
  	"email" varchar,
  	"secondary_email" varchar,
  	"phone" varchar,
  	"secondary_phone" varchar,
  	"address" varchar,
  	"working_hours" varchar,
  	"footer_text" varchar,
  	"default_seo_meta_title" varchar,
  	"default_seo_meta_description" varchar,
  	"default_seo_share_image_id" integer,
  	"_status" "enum_site_settings_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_site_settings_v_version_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"platform" "enum__site_settings_v_version_social_links_platform",
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_settings_v_version_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"icon" "enum__site_settings_v_version_stats_icon",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_settings_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_site_name" varchar,
  	"version_legal_name" varchar,
  	"version_tagline" varchar,
  	"version_logo_id" integer,
  	"version_email" varchar,
  	"version_secondary_email" varchar,
  	"version_phone" varchar,
  	"version_secondary_phone" varchar,
  	"version_address" varchar,
  	"version_working_hours" varchar,
  	"version_footer_text" varchar,
  	"version_default_seo_meta_title" varchar,
  	"version_default_seo_meta_description" varchar,
  	"version_default_seo_share_image_id" integer,
  	"version__status" "enum__site_settings_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "home_page_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"variant" "enum_home_page_hero_buttons_variant" DEFAULT 'primary'
  );
  
  CREATE TABLE "home_page_why_partner_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon" "enum_home_page_why_partner_features_icon"
  );
  
  CREATE TABLE "home_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_title" varchar,
  	"hero_accent" varchar,
  	"hero_accent_suffix" varchar,
  	"hero_subtitle" varchar,
  	"hero_image_id" integer,
  	"industries_eyebrow" varchar,
  	"industries_title" varchar,
  	"commodities_eyebrow" varchar,
  	"commodities_title" varchar,
  	"why_partner_title" varchar,
  	"cta_title" varchar,
  	"cta_subtitle" varchar,
  	"cta_button_label" varchar,
  	"cta_button_url" varchar,
  	"cta_button_variant" "enum_home_page_cta_button_variant" DEFAULT 'primary',
  	"cta_background_image_id" integer,
  	"seo_meta_title" varchar,
  	"seo_meta_description" varchar,
  	"seo_share_image_id" integer,
  	"_status" "enum_home_page_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "home_page_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"commodities_id" integer
  );
  
  CREATE TABLE "_home_page_v_version_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"variant" "enum__home_page_v_version_hero_buttons_variant" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_page_v_version_why_partner_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon" "enum__home_page_v_version_why_partner_features_icon",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_title" varchar,
  	"version_hero_accent" varchar,
  	"version_hero_accent_suffix" varchar,
  	"version_hero_subtitle" varchar,
  	"version_hero_image_id" integer,
  	"version_industries_eyebrow" varchar,
  	"version_industries_title" varchar,
  	"version_commodities_eyebrow" varchar,
  	"version_commodities_title" varchar,
  	"version_why_partner_title" varchar,
  	"version_cta_title" varchar,
  	"version_cta_subtitle" varchar,
  	"version_cta_button_label" varchar,
  	"version_cta_button_url" varchar,
  	"version_cta_button_variant" "enum__home_page_v_version_cta_button_variant" DEFAULT 'primary',
  	"version_cta_background_image_id" integer,
  	"version_seo_meta_title" varchar,
  	"version_seo_meta_description" varchar,
  	"version_seo_share_image_id" integer,
  	"version__status" "enum__home_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_home_page_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"commodities_id" integer
  );
  
  CREATE TABLE "about_page_principles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon" "enum_about_page_principles_icon"
  );
  
  CREATE TABLE "about_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_title" varchar,
  	"hero_subtitle" varchar,
  	"hero_background_image_id" integer,
  	"heading" varchar,
  	"body" varchar,
  	"seo_meta_title" varchar,
  	"seo_meta_description" varchar,
  	"seo_share_image_id" integer,
  	"_status" "enum_about_page_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "about_page_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "_about_page_v_version_principles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon" "enum__about_page_v_version_principles_icon",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_about_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_title" varchar,
  	"version_hero_subtitle" varchar,
  	"version_hero_background_image_id" integer,
  	"version_heading" varchar,
  	"version_body" varchar,
  	"version_seo_meta_title" varchar,
  	"version_seo_meta_description" varchar,
  	"version_seo_share_image_id" integer,
  	"version__status" "enum__about_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_about_page_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "services_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_title" varchar,
  	"hero_subtitle" varchar,
  	"hero_background_image_id" integer,
  	"cta_title" varchar,
  	"cta_subtitle" varchar,
  	"cta_button_label" varchar,
  	"cta_button_url" varchar,
  	"cta_button_variant" "enum_services_page_cta_button_variant" DEFAULT 'primary',
  	"cta_background_image_id" integer,
  	"seo_meta_title" varchar,
  	"seo_meta_description" varchar,
  	"seo_share_image_id" integer,
  	"_status" "enum_services_page_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_services_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_title" varchar,
  	"version_hero_subtitle" varchar,
  	"version_hero_background_image_id" integer,
  	"version_cta_title" varchar,
  	"version_cta_subtitle" varchar,
  	"version_cta_button_label" varchar,
  	"version_cta_button_url" varchar,
  	"version_cta_button_variant" "enum__services_page_v_version_cta_button_variant" DEFAULT 'primary',
  	"version_cta_background_image_id" integer,
  	"version_seo_meta_title" varchar,
  	"version_seo_meta_description" varchar,
  	"version_seo_share_image_id" integer,
  	"version__status" "enum__services_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "commodities_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_title" varchar,
  	"hero_subtitle" varchar,
  	"hero_background_image_id" integer,
  	"cta_title" varchar,
  	"cta_subtitle" varchar,
  	"cta_button_label" varchar,
  	"cta_button_url" varchar,
  	"cta_button_variant" "enum_commodities_page_cta_button_variant" DEFAULT 'primary',
  	"cta_background_image_id" integer,
  	"seo_meta_title" varchar,
  	"seo_meta_description" varchar,
  	"seo_share_image_id" integer,
  	"_status" "enum_commodities_page_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_commodities_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_title" varchar,
  	"version_hero_subtitle" varchar,
  	"version_hero_background_image_id" integer,
  	"version_cta_title" varchar,
  	"version_cta_subtitle" varchar,
  	"version_cta_button_label" varchar,
  	"version_cta_button_url" varchar,
  	"version_cta_button_variant" "enum__commodities_page_v_version_cta_button_variant" DEFAULT 'primary',
  	"version_cta_background_image_id" integer,
  	"version_seo_meta_title" varchar,
  	"version_seo_meta_description" varchar,
  	"version_seo_share_image_id" integer,
  	"version__status" "enum__commodities_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "network_page_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"icon" "enum_network_page_stats_icon"
  );
  
  CREATE TABLE "network_page_regions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"countries" varchar
  );
  
  CREATE TABLE "network_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_title" varchar,
  	"hero_subtitle" varchar,
  	"hero_background_image_id" integer,
  	"heading" varchar,
  	"intro" varchar,
  	"map_image_id" integer,
  	"seo_meta_title" varchar,
  	"seo_meta_description" varchar,
  	"seo_share_image_id" integer,
  	"_status" "enum_network_page_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_network_page_v_version_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"icon" "enum__network_page_v_version_stats_icon",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_network_page_v_version_regions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"countries" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_network_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_title" varchar,
  	"version_hero_subtitle" varchar,
  	"version_hero_background_image_id" integer,
  	"version_heading" varchar,
  	"version_intro" varchar,
  	"version_map_image_id" integer,
  	"version_seo_meta_title" varchar,
  	"version_seo_meta_description" varchar,
  	"version_seo_share_image_id" integer,
  	"version__status" "enum__network_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "certifications_page_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon" "enum_certifications_page_highlights_icon"
  );
  
  CREATE TABLE "certifications_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_title" varchar,
  	"hero_subtitle" varchar,
  	"hero_background_image_id" integer,
  	"intro" varchar,
  	"seo_meta_title" varchar,
  	"seo_meta_description" varchar,
  	"seo_share_image_id" integer,
  	"_status" "enum_certifications_page_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_certifications_page_v_version_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon" "enum__certifications_page_v_version_highlights_icon",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_certifications_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_title" varchar,
  	"version_hero_subtitle" varchar,
  	"version_hero_background_image_id" integer,
  	"version_intro" varchar,
  	"version_seo_meta_title" varchar,
  	"version_seo_meta_description" varchar,
  	"version_seo_share_image_id" integer,
  	"version__status" "enum__certifications_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "contact_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_title" varchar,
  	"hero_subtitle" varchar,
  	"hero_background_image_id" integer,
  	"form_title" varchar,
  	"map_embed_url" varchar,
  	"seo_meta_title" varchar,
  	"seo_meta_description" varchar,
  	"seo_share_image_id" integer,
  	"_status" "enum_contact_page_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_contact_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_title" varchar,
  	"version_hero_subtitle" varchar,
  	"version_hero_background_image_id" integer,
  	"version_form_title" varchar,
  	"version_map_embed_url" varchar,
  	"version_seo_meta_title" varchar,
  	"version_seo_meta_description" varchar,
  	"version_seo_share_image_id" integer,
  	"version__status" "enum__contact_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "quote_page_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon" "enum_quote_page_highlights_icon"
  );
  
  CREATE TABLE "quote_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_title" varchar,
  	"hero_subtitle" varchar,
  	"hero_background_image_id" integer,
  	"form_title" varchar,
  	"illustration_id" integer,
  	"seo_meta_title" varchar,
  	"seo_meta_description" varchar,
  	"seo_share_image_id" integer,
  	"_status" "enum_quote_page_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_quote_page_v_version_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon" "enum__quote_page_v_version_highlights_icon",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_quote_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_title" varchar,
  	"version_hero_subtitle" varchar,
  	"version_hero_background_image_id" integer,
  	"version_form_title" varchar,
  	"version_illustration_id" integer,
  	"version_seo_meta_title" varchar,
  	"version_seo_meta_description" varchar,
  	"version_seo_share_image_id" integer,
  	"version__status" "enum__quote_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  ALTER TABLE "_commodity_categories_v" ADD CONSTRAINT "_commodity_categories_v_parent_id_commodity_categories_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."commodity_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "commodities" ADD CONSTRAINT "commodities_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "commodities" ADD CONSTRAINT "commodities_category_id_commodity_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."commodity_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_commodities_v" ADD CONSTRAINT "_commodities_v_parent_id_commodities_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."commodities"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_commodities_v" ADD CONSTRAINT "_commodities_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_commodities_v" ADD CONSTRAINT "_commodities_v_version_category_id_commodity_categories_id_fk" FOREIGN KEY ("version_category_id") REFERENCES "public"."commodity_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services" ADD CONSTRAINT "services_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_parent_id_services_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_industries_v" ADD CONSTRAINT "_industries_v_parent_id_industries_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."industries"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "certifications" ADD CONSTRAINT "certifications_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "certifications" ADD CONSTRAINT "certifications_document_id_media_id_fk" FOREIGN KEY ("document_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_certifications_v" ADD CONSTRAINT "_certifications_v_parent_id_certifications_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."certifications"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_certifications_v" ADD CONSTRAINT "_certifications_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_certifications_v" ADD CONSTRAINT "_certifications_v_version_document_id_media_id_fk" FOREIGN KEY ("version_document_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_commodity_categories_fk" FOREIGN KEY ("commodity_categories_id") REFERENCES "public"."commodity_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_commodities_fk" FOREIGN KEY ("commodities_id") REFERENCES "public"."commodities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_certifications_fk" FOREIGN KEY ("certifications_id") REFERENCES "public"."certifications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_quote_requests_fk" FOREIGN KEY ("quote_requests_id") REFERENCES "public"."quote_requests"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_contact_messages_fk" FOREIGN KEY ("contact_messages_id") REFERENCES "public"."contact_messages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_social_links" ADD CONSTRAINT "site_settings_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_stats" ADD CONSTRAINT "site_settings_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_default_seo_share_image_id_media_id_fk" FOREIGN KEY ("default_seo_share_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_settings_v_version_social_links" ADD CONSTRAINT "_site_settings_v_version_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_settings_v_version_stats" ADD CONSTRAINT "_site_settings_v_version_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_settings_v" ADD CONSTRAINT "_site_settings_v_version_logo_id_media_id_fk" FOREIGN KEY ("version_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_settings_v" ADD CONSTRAINT "_site_settings_v_version_default_seo_share_image_id_media_id_fk" FOREIGN KEY ("version_default_seo_share_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_page_hero_buttons" ADD CONSTRAINT "home_page_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_page_why_partner_features" ADD CONSTRAINT "home_page_why_partner_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_page" ADD CONSTRAINT "home_page_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_page" ADD CONSTRAINT "home_page_cta_background_image_id_media_id_fk" FOREIGN KEY ("cta_background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_page" ADD CONSTRAINT "home_page_seo_share_image_id_media_id_fk" FOREIGN KEY ("seo_share_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_page_rels" ADD CONSTRAINT "home_page_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_page_rels" ADD CONSTRAINT "home_page_rels_commodities_fk" FOREIGN KEY ("commodities_id") REFERENCES "public"."commodities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_page_v_version_hero_buttons" ADD CONSTRAINT "_home_page_v_version_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_page_v_version_why_partner_features" ADD CONSTRAINT "_home_page_v_version_why_partner_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_page_v" ADD CONSTRAINT "_home_page_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_page_v" ADD CONSTRAINT "_home_page_v_version_cta_background_image_id_media_id_fk" FOREIGN KEY ("version_cta_background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_page_v" ADD CONSTRAINT "_home_page_v_version_seo_share_image_id_media_id_fk" FOREIGN KEY ("version_seo_share_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_page_v_rels" ADD CONSTRAINT "_home_page_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_home_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_page_v_rels" ADD CONSTRAINT "_home_page_v_rels_commodities_fk" FOREIGN KEY ("commodities_id") REFERENCES "public"."commodities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_page_principles" ADD CONSTRAINT "about_page_principles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_page" ADD CONSTRAINT "about_page_hero_background_image_id_media_id_fk" FOREIGN KEY ("hero_background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_page" ADD CONSTRAINT "about_page_seo_share_image_id_media_id_fk" FOREIGN KEY ("seo_share_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_page_rels" ADD CONSTRAINT "about_page_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."about_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_page_rels" ADD CONSTRAINT "about_page_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_page_v_version_principles" ADD CONSTRAINT "_about_page_v_version_principles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_page_v" ADD CONSTRAINT "_about_page_v_version_hero_background_image_id_media_id_fk" FOREIGN KEY ("version_hero_background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_about_page_v" ADD CONSTRAINT "_about_page_v_version_seo_share_image_id_media_id_fk" FOREIGN KEY ("version_seo_share_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_about_page_v_rels" ADD CONSTRAINT "_about_page_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_about_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_page_v_rels" ADD CONSTRAINT "_about_page_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_page" ADD CONSTRAINT "services_page_hero_background_image_id_media_id_fk" FOREIGN KEY ("hero_background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_page" ADD CONSTRAINT "services_page_cta_background_image_id_media_id_fk" FOREIGN KEY ("cta_background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_page" ADD CONSTRAINT "services_page_seo_share_image_id_media_id_fk" FOREIGN KEY ("seo_share_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_page_v" ADD CONSTRAINT "_services_page_v_version_hero_background_image_id_media_id_fk" FOREIGN KEY ("version_hero_background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_page_v" ADD CONSTRAINT "_services_page_v_version_cta_background_image_id_media_id_fk" FOREIGN KEY ("version_cta_background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_page_v" ADD CONSTRAINT "_services_page_v_version_seo_share_image_id_media_id_fk" FOREIGN KEY ("version_seo_share_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "commodities_page" ADD CONSTRAINT "commodities_page_hero_background_image_id_media_id_fk" FOREIGN KEY ("hero_background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "commodities_page" ADD CONSTRAINT "commodities_page_cta_background_image_id_media_id_fk" FOREIGN KEY ("cta_background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "commodities_page" ADD CONSTRAINT "commodities_page_seo_share_image_id_media_id_fk" FOREIGN KEY ("seo_share_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_commodities_page_v" ADD CONSTRAINT "_commodities_page_v_version_cta_background_image_id_media_id_fk" FOREIGN KEY ("version_cta_background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_commodities_page_v" ADD CONSTRAINT "_commodities_page_v_version_seo_share_image_id_media_id_fk" FOREIGN KEY ("version_seo_share_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_commodities_page_v" ADD CONSTRAINT "_commodities_page_v_version_hero_background_image_i_427becfa_fk" FOREIGN KEY ("version_hero_background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "network_page_stats" ADD CONSTRAINT "network_page_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."network_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "network_page_regions" ADD CONSTRAINT "network_page_regions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."network_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "network_page" ADD CONSTRAINT "network_page_hero_background_image_id_media_id_fk" FOREIGN KEY ("hero_background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "network_page" ADD CONSTRAINT "network_page_map_image_id_media_id_fk" FOREIGN KEY ("map_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "network_page" ADD CONSTRAINT "network_page_seo_share_image_id_media_id_fk" FOREIGN KEY ("seo_share_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_network_page_v_version_stats" ADD CONSTRAINT "_network_page_v_version_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_network_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_network_page_v_version_regions" ADD CONSTRAINT "_network_page_v_version_regions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_network_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_network_page_v" ADD CONSTRAINT "_network_page_v_version_hero_background_image_id_media_id_fk" FOREIGN KEY ("version_hero_background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_network_page_v" ADD CONSTRAINT "_network_page_v_version_map_image_id_media_id_fk" FOREIGN KEY ("version_map_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_network_page_v" ADD CONSTRAINT "_network_page_v_version_seo_share_image_id_media_id_fk" FOREIGN KEY ("version_seo_share_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "certifications_page_highlights" ADD CONSTRAINT "certifications_page_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."certifications_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "certifications_page" ADD CONSTRAINT "certifications_page_hero_background_image_id_media_id_fk" FOREIGN KEY ("hero_background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "certifications_page" ADD CONSTRAINT "certifications_page_seo_share_image_id_media_id_fk" FOREIGN KEY ("seo_share_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_certifications_page_v_version_highlights" ADD CONSTRAINT "_certifications_page_v_version_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_certifications_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_certifications_page_v" ADD CONSTRAINT "_certifications_page_v_version_seo_share_image_id_media_id_fk" FOREIGN KEY ("version_seo_share_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_certifications_page_v" ADD CONSTRAINT "_certifications_page_v_version_hero_background_imag_82855ccc_fk" FOREIGN KEY ("version_hero_background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contact_page" ADD CONSTRAINT "contact_page_hero_background_image_id_media_id_fk" FOREIGN KEY ("hero_background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contact_page" ADD CONSTRAINT "contact_page_seo_share_image_id_media_id_fk" FOREIGN KEY ("seo_share_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_contact_page_v" ADD CONSTRAINT "_contact_page_v_version_hero_background_image_id_media_id_fk" FOREIGN KEY ("version_hero_background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_contact_page_v" ADD CONSTRAINT "_contact_page_v_version_seo_share_image_id_media_id_fk" FOREIGN KEY ("version_seo_share_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "quote_page_highlights" ADD CONSTRAINT "quote_page_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."quote_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "quote_page" ADD CONSTRAINT "quote_page_hero_background_image_id_media_id_fk" FOREIGN KEY ("hero_background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "quote_page" ADD CONSTRAINT "quote_page_illustration_id_media_id_fk" FOREIGN KEY ("illustration_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "quote_page" ADD CONSTRAINT "quote_page_seo_share_image_id_media_id_fk" FOREIGN KEY ("seo_share_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_quote_page_v_version_highlights" ADD CONSTRAINT "_quote_page_v_version_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_quote_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_quote_page_v" ADD CONSTRAINT "_quote_page_v_version_hero_background_image_id_media_id_fk" FOREIGN KEY ("version_hero_background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_quote_page_v" ADD CONSTRAINT "_quote_page_v_version_illustration_id_media_id_fk" FOREIGN KEY ("version_illustration_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_quote_page_v" ADD CONSTRAINT "_quote_page_v_version_seo_share_image_id_media_id_fk" FOREIGN KEY ("version_seo_share_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE UNIQUE INDEX "commodity_categories_slug_idx" ON "commodity_categories" USING btree ("slug");
  CREATE INDEX "commodity_categories_updated_at_idx" ON "commodity_categories" USING btree ("updated_at");
  CREATE INDEX "commodity_categories_created_at_idx" ON "commodity_categories" USING btree ("created_at");
  CREATE INDEX "commodity_categories__status_idx" ON "commodity_categories" USING btree ("_status");
  CREATE INDEX "_commodity_categories_v_parent_idx" ON "_commodity_categories_v" USING btree ("parent_id");
  CREATE INDEX "_commodity_categories_v_version_version_slug_idx" ON "_commodity_categories_v" USING btree ("version_slug");
  CREATE INDEX "_commodity_categories_v_version_version_updated_at_idx" ON "_commodity_categories_v" USING btree ("version_updated_at");
  CREATE INDEX "_commodity_categories_v_version_version_created_at_idx" ON "_commodity_categories_v" USING btree ("version_created_at");
  CREATE INDEX "_commodity_categories_v_version_version__status_idx" ON "_commodity_categories_v" USING btree ("version__status");
  CREATE INDEX "_commodity_categories_v_created_at_idx" ON "_commodity_categories_v" USING btree ("created_at");
  CREATE INDEX "_commodity_categories_v_updated_at_idx" ON "_commodity_categories_v" USING btree ("updated_at");
  CREATE INDEX "_commodity_categories_v_latest_idx" ON "_commodity_categories_v" USING btree ("latest");
  CREATE UNIQUE INDEX "commodities_slug_idx" ON "commodities" USING btree ("slug");
  CREATE INDEX "commodities_image_idx" ON "commodities" USING btree ("image_id");
  CREATE INDEX "commodities_category_idx" ON "commodities" USING btree ("category_id");
  CREATE INDEX "commodities_updated_at_idx" ON "commodities" USING btree ("updated_at");
  CREATE INDEX "commodities_created_at_idx" ON "commodities" USING btree ("created_at");
  CREATE INDEX "commodities__status_idx" ON "commodities" USING btree ("_status");
  CREATE INDEX "_commodities_v_parent_idx" ON "_commodities_v" USING btree ("parent_id");
  CREATE INDEX "_commodities_v_version_version_slug_idx" ON "_commodities_v" USING btree ("version_slug");
  CREATE INDEX "_commodities_v_version_version_image_idx" ON "_commodities_v" USING btree ("version_image_id");
  CREATE INDEX "_commodities_v_version_version_category_idx" ON "_commodities_v" USING btree ("version_category_id");
  CREATE INDEX "_commodities_v_version_version_updated_at_idx" ON "_commodities_v" USING btree ("version_updated_at");
  CREATE INDEX "_commodities_v_version_version_created_at_idx" ON "_commodities_v" USING btree ("version_created_at");
  CREATE INDEX "_commodities_v_version_version__status_idx" ON "_commodities_v" USING btree ("version__status");
  CREATE INDEX "_commodities_v_created_at_idx" ON "_commodities_v" USING btree ("created_at");
  CREATE INDEX "_commodities_v_updated_at_idx" ON "_commodities_v" USING btree ("updated_at");
  CREATE INDEX "_commodities_v_latest_idx" ON "_commodities_v" USING btree ("latest");
  CREATE UNIQUE INDEX "services_slug_idx" ON "services" USING btree ("slug");
  CREATE INDEX "services_image_idx" ON "services" USING btree ("image_id");
  CREATE INDEX "services_updated_at_idx" ON "services" USING btree ("updated_at");
  CREATE INDEX "services_created_at_idx" ON "services" USING btree ("created_at");
  CREATE INDEX "services__status_idx" ON "services" USING btree ("_status");
  CREATE INDEX "_services_v_parent_idx" ON "_services_v" USING btree ("parent_id");
  CREATE INDEX "_services_v_version_version_slug_idx" ON "_services_v" USING btree ("version_slug");
  CREATE INDEX "_services_v_version_version_image_idx" ON "_services_v" USING btree ("version_image_id");
  CREATE INDEX "_services_v_version_version_updated_at_idx" ON "_services_v" USING btree ("version_updated_at");
  CREATE INDEX "_services_v_version_version_created_at_idx" ON "_services_v" USING btree ("version_created_at");
  CREATE INDEX "_services_v_version_version__status_idx" ON "_services_v" USING btree ("version__status");
  CREATE INDEX "_services_v_created_at_idx" ON "_services_v" USING btree ("created_at");
  CREATE INDEX "_services_v_updated_at_idx" ON "_services_v" USING btree ("updated_at");
  CREATE INDEX "_services_v_latest_idx" ON "_services_v" USING btree ("latest");
  CREATE UNIQUE INDEX "industries_slug_idx" ON "industries" USING btree ("slug");
  CREATE INDEX "industries_updated_at_idx" ON "industries" USING btree ("updated_at");
  CREATE INDEX "industries_created_at_idx" ON "industries" USING btree ("created_at");
  CREATE INDEX "industries__status_idx" ON "industries" USING btree ("_status");
  CREATE INDEX "_industries_v_parent_idx" ON "_industries_v" USING btree ("parent_id");
  CREATE INDEX "_industries_v_version_version_slug_idx" ON "_industries_v" USING btree ("version_slug");
  CREATE INDEX "_industries_v_version_version_updated_at_idx" ON "_industries_v" USING btree ("version_updated_at");
  CREATE INDEX "_industries_v_version_version_created_at_idx" ON "_industries_v" USING btree ("version_created_at");
  CREATE INDEX "_industries_v_version_version__status_idx" ON "_industries_v" USING btree ("version__status");
  CREATE INDEX "_industries_v_created_at_idx" ON "_industries_v" USING btree ("created_at");
  CREATE INDEX "_industries_v_updated_at_idx" ON "_industries_v" USING btree ("updated_at");
  CREATE INDEX "_industries_v_latest_idx" ON "_industries_v" USING btree ("latest");
  CREATE INDEX "certifications_image_idx" ON "certifications" USING btree ("image_id");
  CREATE INDEX "certifications_document_idx" ON "certifications" USING btree ("document_id");
  CREATE INDEX "certifications_updated_at_idx" ON "certifications" USING btree ("updated_at");
  CREATE INDEX "certifications_created_at_idx" ON "certifications" USING btree ("created_at");
  CREATE INDEX "certifications__status_idx" ON "certifications" USING btree ("_status");
  CREATE INDEX "_certifications_v_parent_idx" ON "_certifications_v" USING btree ("parent_id");
  CREATE INDEX "_certifications_v_version_version_image_idx" ON "_certifications_v" USING btree ("version_image_id");
  CREATE INDEX "_certifications_v_version_version_document_idx" ON "_certifications_v" USING btree ("version_document_id");
  CREATE INDEX "_certifications_v_version_version_updated_at_idx" ON "_certifications_v" USING btree ("version_updated_at");
  CREATE INDEX "_certifications_v_version_version_created_at_idx" ON "_certifications_v" USING btree ("version_created_at");
  CREATE INDEX "_certifications_v_version_version__status_idx" ON "_certifications_v" USING btree ("version__status");
  CREATE INDEX "_certifications_v_created_at_idx" ON "_certifications_v" USING btree ("created_at");
  CREATE INDEX "_certifications_v_updated_at_idx" ON "_certifications_v" USING btree ("updated_at");
  CREATE INDEX "_certifications_v_latest_idx" ON "_certifications_v" USING btree ("latest");
  CREATE INDEX "quote_requests_status_idx" ON "quote_requests" USING btree ("status");
  CREATE INDEX "quote_requests_updated_at_idx" ON "quote_requests" USING btree ("updated_at");
  CREATE INDEX "quote_requests_created_at_idx" ON "quote_requests" USING btree ("created_at");
  CREATE INDEX "contact_messages_status_idx" ON "contact_messages" USING btree ("status");
  CREATE INDEX "contact_messages_updated_at_idx" ON "contact_messages" USING btree ("updated_at");
  CREATE INDEX "contact_messages_created_at_idx" ON "contact_messages" USING btree ("created_at");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_commodity_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("commodity_categories_id");
  CREATE INDEX "payload_locked_documents_rels_commodities_id_idx" ON "payload_locked_documents_rels" USING btree ("commodities_id");
  CREATE INDEX "payload_locked_documents_rels_services_id_idx" ON "payload_locked_documents_rels" USING btree ("services_id");
  CREATE INDEX "payload_locked_documents_rels_industries_id_idx" ON "payload_locked_documents_rels" USING btree ("industries_id");
  CREATE INDEX "payload_locked_documents_rels_certifications_id_idx" ON "payload_locked_documents_rels" USING btree ("certifications_id");
  CREATE INDEX "payload_locked_documents_rels_quote_requests_id_idx" ON "payload_locked_documents_rels" USING btree ("quote_requests_id");
  CREATE INDEX "payload_locked_documents_rels_contact_messages_id_idx" ON "payload_locked_documents_rels" USING btree ("contact_messages_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "site_settings_social_links_order_idx" ON "site_settings_social_links" USING btree ("_order");
  CREATE INDEX "site_settings_social_links_parent_id_idx" ON "site_settings_social_links" USING btree ("_parent_id");
  CREATE INDEX "site_settings_stats_order_idx" ON "site_settings_stats" USING btree ("_order");
  CREATE INDEX "site_settings_stats_parent_id_idx" ON "site_settings_stats" USING btree ("_parent_id");
  CREATE INDEX "site_settings_logo_idx" ON "site_settings" USING btree ("logo_id");
  CREATE INDEX "site_settings_default_seo_default_seo_share_image_idx" ON "site_settings" USING btree ("default_seo_share_image_id");
  CREATE INDEX "site_settings__status_idx" ON "site_settings" USING btree ("_status");
  CREATE INDEX "_site_settings_v_version_social_links_order_idx" ON "_site_settings_v_version_social_links" USING btree ("_order");
  CREATE INDEX "_site_settings_v_version_social_links_parent_id_idx" ON "_site_settings_v_version_social_links" USING btree ("_parent_id");
  CREATE INDEX "_site_settings_v_version_stats_order_idx" ON "_site_settings_v_version_stats" USING btree ("_order");
  CREATE INDEX "_site_settings_v_version_stats_parent_id_idx" ON "_site_settings_v_version_stats" USING btree ("_parent_id");
  CREATE INDEX "_site_settings_v_version_version_logo_idx" ON "_site_settings_v" USING btree ("version_logo_id");
  CREATE INDEX "_site_settings_v_version_default_seo_version_default_seo_idx" ON "_site_settings_v" USING btree ("version_default_seo_share_image_id");
  CREATE INDEX "_site_settings_v_version_version__status_idx" ON "_site_settings_v" USING btree ("version__status");
  CREATE INDEX "_site_settings_v_created_at_idx" ON "_site_settings_v" USING btree ("created_at");
  CREATE INDEX "_site_settings_v_updated_at_idx" ON "_site_settings_v" USING btree ("updated_at");
  CREATE INDEX "_site_settings_v_latest_idx" ON "_site_settings_v" USING btree ("latest");
  CREATE INDEX "home_page_hero_buttons_order_idx" ON "home_page_hero_buttons" USING btree ("_order");
  CREATE INDEX "home_page_hero_buttons_parent_id_idx" ON "home_page_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "home_page_why_partner_features_order_idx" ON "home_page_why_partner_features" USING btree ("_order");
  CREATE INDEX "home_page_why_partner_features_parent_id_idx" ON "home_page_why_partner_features" USING btree ("_parent_id");
  CREATE INDEX "home_page_hero_image_idx" ON "home_page" USING btree ("hero_image_id");
  CREATE INDEX "home_page_cta_cta_background_image_idx" ON "home_page" USING btree ("cta_background_image_id");
  CREATE INDEX "home_page_seo_seo_share_image_idx" ON "home_page" USING btree ("seo_share_image_id");
  CREATE INDEX "home_page__status_idx" ON "home_page" USING btree ("_status");
  CREATE INDEX "home_page_rels_order_idx" ON "home_page_rels" USING btree ("order");
  CREATE INDEX "home_page_rels_parent_idx" ON "home_page_rels" USING btree ("parent_id");
  CREATE INDEX "home_page_rels_path_idx" ON "home_page_rels" USING btree ("path");
  CREATE INDEX "home_page_rels_commodities_id_idx" ON "home_page_rels" USING btree ("commodities_id");
  CREATE INDEX "_home_page_v_version_hero_buttons_order_idx" ON "_home_page_v_version_hero_buttons" USING btree ("_order");
  CREATE INDEX "_home_page_v_version_hero_buttons_parent_id_idx" ON "_home_page_v_version_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "_home_page_v_version_why_partner_features_order_idx" ON "_home_page_v_version_why_partner_features" USING btree ("_order");
  CREATE INDEX "_home_page_v_version_why_partner_features_parent_id_idx" ON "_home_page_v_version_why_partner_features" USING btree ("_parent_id");
  CREATE INDEX "_home_page_v_version_version_hero_image_idx" ON "_home_page_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_home_page_v_version_cta_version_cta_background_image_idx" ON "_home_page_v" USING btree ("version_cta_background_image_id");
  CREATE INDEX "_home_page_v_version_seo_version_seo_share_image_idx" ON "_home_page_v" USING btree ("version_seo_share_image_id");
  CREATE INDEX "_home_page_v_version_version__status_idx" ON "_home_page_v" USING btree ("version__status");
  CREATE INDEX "_home_page_v_created_at_idx" ON "_home_page_v" USING btree ("created_at");
  CREATE INDEX "_home_page_v_updated_at_idx" ON "_home_page_v" USING btree ("updated_at");
  CREATE INDEX "_home_page_v_latest_idx" ON "_home_page_v" USING btree ("latest");
  CREATE INDEX "_home_page_v_rels_order_idx" ON "_home_page_v_rels" USING btree ("order");
  CREATE INDEX "_home_page_v_rels_parent_idx" ON "_home_page_v_rels" USING btree ("parent_id");
  CREATE INDEX "_home_page_v_rels_path_idx" ON "_home_page_v_rels" USING btree ("path");
  CREATE INDEX "_home_page_v_rels_commodities_id_idx" ON "_home_page_v_rels" USING btree ("commodities_id");
  CREATE INDEX "about_page_principles_order_idx" ON "about_page_principles" USING btree ("_order");
  CREATE INDEX "about_page_principles_parent_id_idx" ON "about_page_principles" USING btree ("_parent_id");
  CREATE INDEX "about_page_hero_hero_background_image_idx" ON "about_page" USING btree ("hero_background_image_id");
  CREATE INDEX "about_page_seo_seo_share_image_idx" ON "about_page" USING btree ("seo_share_image_id");
  CREATE INDEX "about_page__status_idx" ON "about_page" USING btree ("_status");
  CREATE INDEX "about_page_rels_order_idx" ON "about_page_rels" USING btree ("order");
  CREATE INDEX "about_page_rels_parent_idx" ON "about_page_rels" USING btree ("parent_id");
  CREATE INDEX "about_page_rels_path_idx" ON "about_page_rels" USING btree ("path");
  CREATE INDEX "about_page_rels_media_id_idx" ON "about_page_rels" USING btree ("media_id");
  CREATE INDEX "_about_page_v_version_principles_order_idx" ON "_about_page_v_version_principles" USING btree ("_order");
  CREATE INDEX "_about_page_v_version_principles_parent_id_idx" ON "_about_page_v_version_principles" USING btree ("_parent_id");
  CREATE INDEX "_about_page_v_version_hero_version_hero_background_image_idx" ON "_about_page_v" USING btree ("version_hero_background_image_id");
  CREATE INDEX "_about_page_v_version_seo_version_seo_share_image_idx" ON "_about_page_v" USING btree ("version_seo_share_image_id");
  CREATE INDEX "_about_page_v_version_version__status_idx" ON "_about_page_v" USING btree ("version__status");
  CREATE INDEX "_about_page_v_created_at_idx" ON "_about_page_v" USING btree ("created_at");
  CREATE INDEX "_about_page_v_updated_at_idx" ON "_about_page_v" USING btree ("updated_at");
  CREATE INDEX "_about_page_v_latest_idx" ON "_about_page_v" USING btree ("latest");
  CREATE INDEX "_about_page_v_rels_order_idx" ON "_about_page_v_rels" USING btree ("order");
  CREATE INDEX "_about_page_v_rels_parent_idx" ON "_about_page_v_rels" USING btree ("parent_id");
  CREATE INDEX "_about_page_v_rels_path_idx" ON "_about_page_v_rels" USING btree ("path");
  CREATE INDEX "_about_page_v_rels_media_id_idx" ON "_about_page_v_rels" USING btree ("media_id");
  CREATE INDEX "services_page_hero_hero_background_image_idx" ON "services_page" USING btree ("hero_background_image_id");
  CREATE INDEX "services_page_cta_cta_background_image_idx" ON "services_page" USING btree ("cta_background_image_id");
  CREATE INDEX "services_page_seo_seo_share_image_idx" ON "services_page" USING btree ("seo_share_image_id");
  CREATE INDEX "services_page__status_idx" ON "services_page" USING btree ("_status");
  CREATE INDEX "_services_page_v_version_hero_version_hero_background_im_idx" ON "_services_page_v" USING btree ("version_hero_background_image_id");
  CREATE INDEX "_services_page_v_version_cta_version_cta_background_imag_idx" ON "_services_page_v" USING btree ("version_cta_background_image_id");
  CREATE INDEX "_services_page_v_version_seo_version_seo_share_image_idx" ON "_services_page_v" USING btree ("version_seo_share_image_id");
  CREATE INDEX "_services_page_v_version_version__status_idx" ON "_services_page_v" USING btree ("version__status");
  CREATE INDEX "_services_page_v_created_at_idx" ON "_services_page_v" USING btree ("created_at");
  CREATE INDEX "_services_page_v_updated_at_idx" ON "_services_page_v" USING btree ("updated_at");
  CREATE INDEX "_services_page_v_latest_idx" ON "_services_page_v" USING btree ("latest");
  CREATE INDEX "commodities_page_hero_hero_background_image_idx" ON "commodities_page" USING btree ("hero_background_image_id");
  CREATE INDEX "commodities_page_cta_cta_background_image_idx" ON "commodities_page" USING btree ("cta_background_image_id");
  CREATE INDEX "commodities_page_seo_seo_share_image_idx" ON "commodities_page" USING btree ("seo_share_image_id");
  CREATE INDEX "commodities_page__status_idx" ON "commodities_page" USING btree ("_status");
  CREATE INDEX "_commodities_page_v_version_hero_version_hero_background_idx" ON "_commodities_page_v" USING btree ("version_hero_background_image_id");
  CREATE INDEX "_commodities_page_v_version_cta_version_cta_background_i_idx" ON "_commodities_page_v" USING btree ("version_cta_background_image_id");
  CREATE INDEX "_commodities_page_v_version_seo_version_seo_share_image_idx" ON "_commodities_page_v" USING btree ("version_seo_share_image_id");
  CREATE INDEX "_commodities_page_v_version_version__status_idx" ON "_commodities_page_v" USING btree ("version__status");
  CREATE INDEX "_commodities_page_v_created_at_idx" ON "_commodities_page_v" USING btree ("created_at");
  CREATE INDEX "_commodities_page_v_updated_at_idx" ON "_commodities_page_v" USING btree ("updated_at");
  CREATE INDEX "_commodities_page_v_latest_idx" ON "_commodities_page_v" USING btree ("latest");
  CREATE INDEX "network_page_stats_order_idx" ON "network_page_stats" USING btree ("_order");
  CREATE INDEX "network_page_stats_parent_id_idx" ON "network_page_stats" USING btree ("_parent_id");
  CREATE INDEX "network_page_regions_order_idx" ON "network_page_regions" USING btree ("_order");
  CREATE INDEX "network_page_regions_parent_id_idx" ON "network_page_regions" USING btree ("_parent_id");
  CREATE INDEX "network_page_hero_hero_background_image_idx" ON "network_page" USING btree ("hero_background_image_id");
  CREATE INDEX "network_page_map_image_idx" ON "network_page" USING btree ("map_image_id");
  CREATE INDEX "network_page_seo_seo_share_image_idx" ON "network_page" USING btree ("seo_share_image_id");
  CREATE INDEX "network_page__status_idx" ON "network_page" USING btree ("_status");
  CREATE INDEX "_network_page_v_version_stats_order_idx" ON "_network_page_v_version_stats" USING btree ("_order");
  CREATE INDEX "_network_page_v_version_stats_parent_id_idx" ON "_network_page_v_version_stats" USING btree ("_parent_id");
  CREATE INDEX "_network_page_v_version_regions_order_idx" ON "_network_page_v_version_regions" USING btree ("_order");
  CREATE INDEX "_network_page_v_version_regions_parent_id_idx" ON "_network_page_v_version_regions" USING btree ("_parent_id");
  CREATE INDEX "_network_page_v_version_hero_version_hero_background_ima_idx" ON "_network_page_v" USING btree ("version_hero_background_image_id");
  CREATE INDEX "_network_page_v_version_version_map_image_idx" ON "_network_page_v" USING btree ("version_map_image_id");
  CREATE INDEX "_network_page_v_version_seo_version_seo_share_image_idx" ON "_network_page_v" USING btree ("version_seo_share_image_id");
  CREATE INDEX "_network_page_v_version_version__status_idx" ON "_network_page_v" USING btree ("version__status");
  CREATE INDEX "_network_page_v_created_at_idx" ON "_network_page_v" USING btree ("created_at");
  CREATE INDEX "_network_page_v_updated_at_idx" ON "_network_page_v" USING btree ("updated_at");
  CREATE INDEX "_network_page_v_latest_idx" ON "_network_page_v" USING btree ("latest");
  CREATE INDEX "certifications_page_highlights_order_idx" ON "certifications_page_highlights" USING btree ("_order");
  CREATE INDEX "certifications_page_highlights_parent_id_idx" ON "certifications_page_highlights" USING btree ("_parent_id");
  CREATE INDEX "certifications_page_hero_hero_background_image_idx" ON "certifications_page" USING btree ("hero_background_image_id");
  CREATE INDEX "certifications_page_seo_seo_share_image_idx" ON "certifications_page" USING btree ("seo_share_image_id");
  CREATE INDEX "certifications_page__status_idx" ON "certifications_page" USING btree ("_status");
  CREATE INDEX "_certifications_page_v_version_highlights_order_idx" ON "_certifications_page_v_version_highlights" USING btree ("_order");
  CREATE INDEX "_certifications_page_v_version_highlights_parent_id_idx" ON "_certifications_page_v_version_highlights" USING btree ("_parent_id");
  CREATE INDEX "_certifications_page_v_version_hero_version_hero_backgro_idx" ON "_certifications_page_v" USING btree ("version_hero_background_image_id");
  CREATE INDEX "_certifications_page_v_version_seo_version_seo_share_ima_idx" ON "_certifications_page_v" USING btree ("version_seo_share_image_id");
  CREATE INDEX "_certifications_page_v_version_version__status_idx" ON "_certifications_page_v" USING btree ("version__status");
  CREATE INDEX "_certifications_page_v_created_at_idx" ON "_certifications_page_v" USING btree ("created_at");
  CREATE INDEX "_certifications_page_v_updated_at_idx" ON "_certifications_page_v" USING btree ("updated_at");
  CREATE INDEX "_certifications_page_v_latest_idx" ON "_certifications_page_v" USING btree ("latest");
  CREATE INDEX "contact_page_hero_hero_background_image_idx" ON "contact_page" USING btree ("hero_background_image_id");
  CREATE INDEX "contact_page_seo_seo_share_image_idx" ON "contact_page" USING btree ("seo_share_image_id");
  CREATE INDEX "contact_page__status_idx" ON "contact_page" USING btree ("_status");
  CREATE INDEX "_contact_page_v_version_hero_version_hero_background_ima_idx" ON "_contact_page_v" USING btree ("version_hero_background_image_id");
  CREATE INDEX "_contact_page_v_version_seo_version_seo_share_image_idx" ON "_contact_page_v" USING btree ("version_seo_share_image_id");
  CREATE INDEX "_contact_page_v_version_version__status_idx" ON "_contact_page_v" USING btree ("version__status");
  CREATE INDEX "_contact_page_v_created_at_idx" ON "_contact_page_v" USING btree ("created_at");
  CREATE INDEX "_contact_page_v_updated_at_idx" ON "_contact_page_v" USING btree ("updated_at");
  CREATE INDEX "_contact_page_v_latest_idx" ON "_contact_page_v" USING btree ("latest");
  CREATE INDEX "quote_page_highlights_order_idx" ON "quote_page_highlights" USING btree ("_order");
  CREATE INDEX "quote_page_highlights_parent_id_idx" ON "quote_page_highlights" USING btree ("_parent_id");
  CREATE INDEX "quote_page_hero_hero_background_image_idx" ON "quote_page" USING btree ("hero_background_image_id");
  CREATE INDEX "quote_page_illustration_idx" ON "quote_page" USING btree ("illustration_id");
  CREATE INDEX "quote_page_seo_seo_share_image_idx" ON "quote_page" USING btree ("seo_share_image_id");
  CREATE INDEX "quote_page__status_idx" ON "quote_page" USING btree ("_status");
  CREATE INDEX "_quote_page_v_version_highlights_order_idx" ON "_quote_page_v_version_highlights" USING btree ("_order");
  CREATE INDEX "_quote_page_v_version_highlights_parent_id_idx" ON "_quote_page_v_version_highlights" USING btree ("_parent_id");
  CREATE INDEX "_quote_page_v_version_hero_version_hero_background_image_idx" ON "_quote_page_v" USING btree ("version_hero_background_image_id");
  CREATE INDEX "_quote_page_v_version_version_illustration_idx" ON "_quote_page_v" USING btree ("version_illustration_id");
  CREATE INDEX "_quote_page_v_version_seo_version_seo_share_image_idx" ON "_quote_page_v" USING btree ("version_seo_share_image_id");
  CREATE INDEX "_quote_page_v_version_version__status_idx" ON "_quote_page_v" USING btree ("version__status");
  CREATE INDEX "_quote_page_v_created_at_idx" ON "_quote_page_v" USING btree ("created_at");
  CREATE INDEX "_quote_page_v_updated_at_idx" ON "_quote_page_v" USING btree ("updated_at");
  CREATE INDEX "_quote_page_v_latest_idx" ON "_quote_page_v" USING btree ("latest");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "commodity_categories" CASCADE;
  DROP TABLE "_commodity_categories_v" CASCADE;
  DROP TABLE "commodities" CASCADE;
  DROP TABLE "_commodities_v" CASCADE;
  DROP TABLE "services" CASCADE;
  DROP TABLE "_services_v" CASCADE;
  DROP TABLE "industries" CASCADE;
  DROP TABLE "_industries_v" CASCADE;
  DROP TABLE "certifications" CASCADE;
  DROP TABLE "_certifications_v" CASCADE;
  DROP TABLE "quote_requests" CASCADE;
  DROP TABLE "contact_messages" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "site_settings_social_links" CASCADE;
  DROP TABLE "site_settings_stats" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TABLE "_site_settings_v_version_social_links" CASCADE;
  DROP TABLE "_site_settings_v_version_stats" CASCADE;
  DROP TABLE "_site_settings_v" CASCADE;
  DROP TABLE "home_page_hero_buttons" CASCADE;
  DROP TABLE "home_page_why_partner_features" CASCADE;
  DROP TABLE "home_page" CASCADE;
  DROP TABLE "home_page_rels" CASCADE;
  DROP TABLE "_home_page_v_version_hero_buttons" CASCADE;
  DROP TABLE "_home_page_v_version_why_partner_features" CASCADE;
  DROP TABLE "_home_page_v" CASCADE;
  DROP TABLE "_home_page_v_rels" CASCADE;
  DROP TABLE "about_page_principles" CASCADE;
  DROP TABLE "about_page" CASCADE;
  DROP TABLE "about_page_rels" CASCADE;
  DROP TABLE "_about_page_v_version_principles" CASCADE;
  DROP TABLE "_about_page_v" CASCADE;
  DROP TABLE "_about_page_v_rels" CASCADE;
  DROP TABLE "services_page" CASCADE;
  DROP TABLE "_services_page_v" CASCADE;
  DROP TABLE "commodities_page" CASCADE;
  DROP TABLE "_commodities_page_v" CASCADE;
  DROP TABLE "network_page_stats" CASCADE;
  DROP TABLE "network_page_regions" CASCADE;
  DROP TABLE "network_page" CASCADE;
  DROP TABLE "_network_page_v_version_stats" CASCADE;
  DROP TABLE "_network_page_v_version_regions" CASCADE;
  DROP TABLE "_network_page_v" CASCADE;
  DROP TABLE "certifications_page_highlights" CASCADE;
  DROP TABLE "certifications_page" CASCADE;
  DROP TABLE "_certifications_page_v_version_highlights" CASCADE;
  DROP TABLE "_certifications_page_v" CASCADE;
  DROP TABLE "contact_page" CASCADE;
  DROP TABLE "_contact_page_v" CASCADE;
  DROP TABLE "quote_page_highlights" CASCADE;
  DROP TABLE "quote_page" CASCADE;
  DROP TABLE "_quote_page_v_version_highlights" CASCADE;
  DROP TABLE "_quote_page_v" CASCADE;
  DROP TYPE "public"."enum_commodity_categories_status";
  DROP TYPE "public"."enum__commodity_categories_v_version_status";
  DROP TYPE "public"."enum_commodities_status";
  DROP TYPE "public"."enum__commodities_v_version_status";
  DROP TYPE "public"."enum_services_icon";
  DROP TYPE "public"."enum_services_status";
  DROP TYPE "public"."enum__services_v_version_icon";
  DROP TYPE "public"."enum__services_v_version_status";
  DROP TYPE "public"."enum_industries_icon";
  DROP TYPE "public"."enum_industries_status";
  DROP TYPE "public"."enum__industries_v_version_icon";
  DROP TYPE "public"."enum__industries_v_version_status";
  DROP TYPE "public"."enum_certifications_status";
  DROP TYPE "public"."enum__certifications_v_version_status";
  DROP TYPE "public"."enum_quote_requests_status";
  DROP TYPE "public"."enum_contact_messages_status";
  DROP TYPE "public"."enum_site_settings_social_links_platform";
  DROP TYPE "public"."enum_site_settings_stats_icon";
  DROP TYPE "public"."enum_site_settings_status";
  DROP TYPE "public"."enum__site_settings_v_version_social_links_platform";
  DROP TYPE "public"."enum__site_settings_v_version_stats_icon";
  DROP TYPE "public"."enum__site_settings_v_version_status";
  DROP TYPE "public"."enum_home_page_hero_buttons_variant";
  DROP TYPE "public"."enum_home_page_why_partner_features_icon";
  DROP TYPE "public"."enum_home_page_cta_button_variant";
  DROP TYPE "public"."enum_home_page_status";
  DROP TYPE "public"."enum__home_page_v_version_hero_buttons_variant";
  DROP TYPE "public"."enum__home_page_v_version_why_partner_features_icon";
  DROP TYPE "public"."enum__home_page_v_version_cta_button_variant";
  DROP TYPE "public"."enum__home_page_v_version_status";
  DROP TYPE "public"."enum_about_page_principles_icon";
  DROP TYPE "public"."enum_about_page_status";
  DROP TYPE "public"."enum__about_page_v_version_principles_icon";
  DROP TYPE "public"."enum__about_page_v_version_status";
  DROP TYPE "public"."enum_services_page_cta_button_variant";
  DROP TYPE "public"."enum_services_page_status";
  DROP TYPE "public"."enum__services_page_v_version_cta_button_variant";
  DROP TYPE "public"."enum__services_page_v_version_status";
  DROP TYPE "public"."enum_commodities_page_cta_button_variant";
  DROP TYPE "public"."enum_commodities_page_status";
  DROP TYPE "public"."enum__commodities_page_v_version_cta_button_variant";
  DROP TYPE "public"."enum__commodities_page_v_version_status";
  DROP TYPE "public"."enum_network_page_stats_icon";
  DROP TYPE "public"."enum_network_page_status";
  DROP TYPE "public"."enum__network_page_v_version_stats_icon";
  DROP TYPE "public"."enum__network_page_v_version_status";
  DROP TYPE "public"."enum_certifications_page_highlights_icon";
  DROP TYPE "public"."enum_certifications_page_status";
  DROP TYPE "public"."enum__certifications_page_v_version_highlights_icon";
  DROP TYPE "public"."enum__certifications_page_v_version_status";
  DROP TYPE "public"."enum_contact_page_status";
  DROP TYPE "public"."enum__contact_page_v_version_status";
  DROP TYPE "public"."enum_quote_page_highlights_icon";
  DROP TYPE "public"."enum_quote_page_status";
  DROP TYPE "public"."enum__quote_page_v_version_highlights_icon";
  DROP TYPE "public"."enum__quote_page_v_version_status";`)
}

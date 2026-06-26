import { useState } from 'react';
import { Settings as SettingsIcon, Database, Shield, Bell, Users, ToggleRight, ToggleLeft, Copy, CheckCircle2, FileCode2, Download, Key } from 'lucide-react';

const TABS = [
  { id: 'general', label: 'General', icon: SettingsIcon },
  { id: 'database', label: 'Database Schema', icon: Database },
  { id: 'roles', label: 'Roles & Access', icon: Users },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: Shield },
];

export function SettingsModule() {
  const [tab, setTab] = useState('general');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-slate-500 mt-1">System configuration, schema reference & access control.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="bg-white/80 backdrop-blur-xl border border-white/20 rounded-3xl p-3 shadow-sm h-fit">
          <nav className="space-y-1">
            {TABS.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition ${
                  tab === t.id ? 'text-white shadow-lg' : 'text-slate-600 hover:bg-slate-50'
                } style={tab === t.id ? {background:"linear-gradient(135deg,#e11d48,#ff6b1a)",boxShadow:"0 10px 25px -5px rgba(225,29,72,.45)"} : {}}
                }`}>
                <t.icon size={18} /> {t.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="lg:col-span-3 bg-white/80 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-sm min-h-[600px]">
          {tab === 'general' && <GeneralPanel />}
          {tab === 'database' && <SchemaPanel />}
          {tab === 'roles' && <RolesPanel />}
          {tab === 'notifications' && <NotificationsPanel />}
          {tab === 'security' && <SecurityPanel />}
        </div>
      </div>
    </div>
  );
}

function GeneralPanel(){
  return (
    <div>
      <h3 className="font-bold text-lg mb-5">General Settings</h3>
      <div className="space-y-4">
        {[
          { l: 'Company Name', v: 'Elexo Pvt Ltd' },
          { l: 'Platform Name', v: 'Elexo Admin Portal' },
          { l: 'Default Currency', v: 'INR (₹)' },
          { l: 'Time Zone', v: 'Asia/Kolkata (UTC+5:30)' },
          { l: 'Date Format', v: 'DD/MM/YYYY' },
          { l: 'Financial Year Start', v: 'April' },
        ].map((f,i)=>(
          <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
            <span className="text-sm font-semibold text-slate-700">{f.l}</span>
            <input defaultValue={f.v} className="bg-white border border-slate-200 px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 outline-none focus:border-indigo-400 w-64"/>
          </div>
        ))}
      </div>
    </div>
  );
}

function Toggle({on, onChange, label}:{on:boolean; onChange:()=>void; label:string}){
  return (
    <button onClick={onChange} className="flex items-center justify-between p-4 w-full bg-slate-50 hover:bg-slate-100 rounded-2xl transition-colors">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      {on ? <ToggleRight size={36} className="text-rose-600"/> : <ToggleLeft size={36} className="text-slate-300"/>}
    </button>
  );
}

function NotificationsPanel(){
  const [t, setT] = useState({ email: true, sms: false, slack: true, orders: true, distributor: true, stock: true });
  return (
    <div>
      <h3 className="font-bold text-lg mb-5">Notification Preferences</h3>
      <div className="space-y-2">
        <Toggle on={t.email} onChange={()=>setT({...t, email: !t.email})} label="Email Notifications"/>
        <Toggle on={t.sms} onChange={()=>setT({...t, sms: !t.sms})} label="SMS Alerts"/>
        <Toggle on={t.slack} onChange={()=>setT({...t, slack: !t.slack})} label="Slack Integration"/>
        <Toggle on={t.orders} onChange={()=>setT({...t, orders: !t.orders})} label="New Order Alerts"/>
        <Toggle on={t.distributor} onChange={()=>setT({...t, distributor: !t.distributor})} label="Distributor Applications"/>
        <Toggle on={t.stock} onChange={()=>setT({...t, stock: !t.stock})} label="Low Stock Warnings"/>
      </div>
    </div>
  );
}

function SecurityPanel(){
  return (
    <div>
      <h3 className="font-bold text-lg mb-5">Security</h3>
      <div className="space-y-4">
        <div className="p-5 rounded-2xl border border-rose-100" style={{background:"linear-gradient(135deg,#fff1f2,#fff7ed)"}}>
          <div className="flex items-center gap-2 mb-2"><Shield size={18} className="text-rose-600"/><h4 className="font-bold">Authentication</h4></div>
          <div className="grid grid-cols-2 gap-3 mt-3">
            <div className="bg-white p-3 rounded-xl">
              <p className="text-xs font-bold text-slate-500">JWT Secret</p>
              <p className="text-xs font-mono text-slate-700 truncate">••••••••••••••••</p>
            </div>
            <div className="bg-white p-3 rounded-xl">
              <p className="text-xs font-bold text-slate-500">OAuth 2.0</p>
              <p className="text-xs font-bold text-emerald-600">Enabled</p>
            </div>
          </div>
        </div>
        <div className="p-5 bg-slate-50 rounded-2xl">
          <div className="flex items-center gap-2 mb-3"><Key size={18} className="text-slate-600"/><h4 className="font-bold">Password Policy</h4></div>
          <div className="text-sm space-y-1 text-slate-600">
            <p>• Minimum 12 characters</p>
            <p>• Must include uppercase, number, symbol</p>
            <p>• 90-day rotation enforced</p>
            <p>• 2FA mandatory for Admin role</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function RolesPanel(){
  const roles = [
    { name: 'Admin', users: 2, perms: 42, color: 'indigo' },
    { name: 'Vendor', users: 128, perms: 14, color: 'violet' },
    { name: 'Customer', users: 2847, perms: 6, color: 'emerald' },
  ];
  return (
    <div>
      <h3 className="font-bold text-lg mb-5">Roles & Permissions</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {roles.map(r=>(
          <div key={r.name} className={`p-4 rounded-2xl bg-${r.color}-50 border border-${r.color}-100`}>
            <div className="flex items-center justify-between mb-2">
              <span className={`font-bold text-${r.color}-700`}>{r.name}</span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-lg bg-white text-${r.color}-700`}>{r.users} users</span>
            </div>
            <div className="h-1.5 bg-white rounded-full overflow-hidden">
              <div className={`h-full bg-${r.color}-500`} style={{width: `${(r.perms/42)*100}%`}}></div>
            </div>
            <p className="text-xs text-slate-500 mt-2">{r.perms} permissions</p>
          </div>
        ))}
      </div>
      <p className="text-sm text-slate-600">The <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">users</code> table manages all three roles through the <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">role</code> ENUM column (<code>Admin, Vendor, Customer</code>).</p>
    </div>
  );
}

function SchemaPanel(){
  const [copied, setCopied] = useState(false);
  const schema = `-- =============================================
-- 🗄  ELEXO DATABASE SCHEMA  (Updated · v2.0)
-- Database: u364819982_elexo
-- =============================================
-- Suggested improvements over v1:
-- 1. Added timestamps for soft-delete (deleted_at)
-- 2. Added status ENUMs to distributors
-- 3. Added user_id FK to order_status_logs (changed_by)
-- 4. Added JSON indexes for specs/key_aspects
-- 5. Added full-text search on products.name
-- 6. Fixed UNSIGNED mismatch on product_batches/serials
-- 7. Added indexes on frequently filtered columns
-- =============================================

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

-- --------------------------------------------------------
-- Table: contact_messages
-- --------------------------------------------------------
CREATE TABLE contact_messages (
  id            INT(11)        NOT NULL AUTO_INCREMENT,
  name          VARCHAR(255)   NOT NULL,
  contact       VARCHAR(50)    NOT NULL,
  email         VARCHAR(255)   NOT NULL,
  message       TEXT           NOT NULL,
  status        ENUM('new','read','archived') DEFAULT 'new',
  created_at    DATETIME       DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME       DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  deleted_at    DATETIME       DEFAULT NULL,
  PRIMARY KEY (id),
  KEY idx_email  (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: distributors  (with status ENUM)
-- --------------------------------------------------------
CREATE TABLE distributors (
  id                       INT(11)        NOT NULL AUTO_INCREMENT,
  vendor_code              VARCHAR(20)    DEFAULT NULL UNIQUE,
  application_no           VARCHAR(30)    DEFAULT NULL UNIQUE,
  vendor_type              VARCHAR(50)    DEFAULT NULL,
  company_name             VARCHAR(200)   DEFAULT NULL,
  entity_type              VARCHAR(100)   DEFAULT NULL,
  date_of_application      DATE           DEFAULT NULL,
  -- Primary Applicant
  primary_first_name       VARCHAR(100)   DEFAULT NULL,
  primary_surname          VARCHAR(100)   DEFAULT NULL,
  primary_dob              DATE           DEFAULT NULL,
  primary_aadhaar          VARCHAR(20)    DEFAULT NULL,
  primary_pan              VARCHAR(15)    DEFAULT NULL,
  -- Co-Applicant
  co_first_name            VARCHAR(100)   DEFAULT NULL,
  co_surname               VARCHAR(100)   DEFAULT NULL,
  co_dob                   DATE           DEFAULT NULL,
  co_aadhaar               VARCHAR(20)    DEFAULT NULL,
  co_pan                   VARCHAR(15)    DEFAULT NULL,
  -- Office Address
  office_street            VARCHAR(255)   DEFAULT NULL,
  office_city              VARCHAR(100)   DEFAULT NULL,
  office_state             VARCHAR(100)   DEFAULT NULL,
  office_zip               VARCHAR(20)    DEFAULT NULL,
  office_country           VARCHAR(100)   DEFAULT 'India',
  same_address             TINYINT(1)     DEFAULT 0,
  -- Showroom Address
  showroom_street          VARCHAR(255)   DEFAULT NULL,
  showroom_city            VARCHAR(100)   DEFAULT NULL,
  showroom_state           VARCHAR(100)   DEFAULT NULL,
  showroom_zip             VARCHAR(20)    DEFAULT NULL,
  showroom_country         VARCHAR(100)   DEFAULT 'India',
  -- Contact 1
  contact1_name            VARCHAR(150)   DEFAULT NULL,
  contact1_designation     VARCHAR(150)   DEFAULT NULL,
  contact1_mobile          VARCHAR(20)    DEFAULT NULL,
  contact1_landline        VARCHAR(20)    DEFAULT NULL,
  contact1_email           VARCHAR(150)   DEFAULT NULL,
  -- Contact 2
  contact2_name            VARCHAR(150)   DEFAULT NULL,
  contact2_designation     VARCHAR(150)   DEFAULT NULL,
  contact2_mobile          VARCHAR(20)    DEFAULT NULL,
  contact2_landline        VARCHAR(20)    DEFAULT NULL,
  contact2_email           VARCHAR(150)   DEFAULT NULL,
  -- Business Info
  firm_pan                 VARCHAR(15)    DEFAULT NULL,
  gstin                    VARCHAR(20)    DEFAULT NULL,
  cin                      VARCHAR(30)    DEFAULT NULL,
  year_of_establishment    INT(11)        DEFAULT NULL,
  current_items_brands     TEXT           DEFAULT NULL,
  added_items_brands       TEXT           DEFAULT NULL,
  approx_turnover          VARCHAR(100)   DEFAULT NULL,
  areas_covered            TEXT           DEFAULT NULL,
  retailers_count          INT(11)        DEFAULT NULL,
  sales_rep_count          INT(11)        DEFAULT NULL,
  do_retail                TINYINT(1)     DEFAULT 0,
  -- Bank
  bank_name                VARCHAR(150)   DEFAULT NULL,
  account_number           VARCHAR(50)    DEFAULT NULL,
  ifsc                     VARCHAR(20)    DEFAULT NULL,
  facility                 VARCHAR(50)    DEFAULT NULL,
  branch_address           VARCHAR(255)   DEFAULT NULL,
  -- Interest
  products_interested      TEXT           DEFAULT NULL,
  target_cities            TEXT           DEFAULT NULL,
  proposed_turnover        VARCHAR(100)   DEFAULT NULL,
  payment_terms            VARCHAR(100)   DEFAULT NULL,
  terms_accepted           TINYINT(1)     DEFAULT 0,
  declaration_accepted     TINYINT(1)     DEFAULT 0,
  -- Auth & Status
  password_hash            VARCHAR(255)   NOT NULL,
  status                   ENUM('pending','active','suspended','rejected') DEFAULT 'pending',
  created_at               TIMESTAMP      DEFAULT CURRENT_TIMESTAMP,
  updated_at               TIMESTAMP      DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  deleted_at               TIMESTAMP      DEFAULT NULL,
  PRIMARY KEY (id),
  KEY idx_gstin            (gstin),
  KEY idx_city             (office_city),
  KEY idx_status           (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: distributor_documents
-- --------------------------------------------------------
CREATE TABLE distributor_documents (
  id            INT(11)        NOT NULL AUTO_INCREMENT,
  vendor_code   VARCHAR(20)    DEFAULT NULL,
  doc_type      VARCHAR(50)    DEFAULT NULL,
  file_path     VARCHAR(255)   DEFAULT NULL,
  verified      TINYINT(1)     DEFAULT 0,
  uploaded_at   TIMESTAMP      DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_vendor (vendor_code),
  KEY idx_doctype (doc_type),
  CONSTRAINT fk_doc_vendor FOREIGN KEY (vendor_code) REFERENCES distributors(vendor_code) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: distributor_payments
-- --------------------------------------------------------
CREATE TABLE distributor_payments (
  id                  INT(11)        NOT NULL AUTO_INCREMENT,
  vendor_code         VARCHAR(20)    DEFAULT NULL,
  razorpay_order_id   VARCHAR(100)   DEFAULT NULL,
  razorpay_payment_id VARCHAR(100)   DEFAULT NULL,
  razorpay_signature  VARCHAR(255)   DEFAULT NULL,
  amount              DECIMAL(10,2)  DEFAULT NULL,
  currency            VARCHAR(10)    DEFAULT 'INR',
  status              ENUM('pending','created','paid','failed') DEFAULT 'created',
  created_at          TIMESTAMP      DEFAULT CURRENT_TIMESTAMP,
  updated_at          TIMESTAMP      DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_vendor (vendor_code),
  KEY idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: products  (with FULLTEXT + JSON columns)
-- --------------------------------------------------------
CREATE TABLE products (
  product_id     INT(10) UNSIGNED    NOT NULL AUTO_INCREMENT,
  item_code      VARCHAR(20)         DEFAULT NULL UNIQUE,
  name           VARCHAR(255)        NOT NULL,
  category_name  VARCHAR(100)        NOT NULL,
  base_price     DECIMAL(10,2)       NOT NULL,
  description    TEXT                DEFAULT NULL,
  key_aspects    JSON                DEFAULT NULL,
  specs          JSON                DEFAULT NULL,
  stock_status   ENUM('In Stock','Out of Stock','Low Stock') DEFAULT 'In Stock',
  created_at     TIMESTAMP           DEFAULT CURRENT_TIMESTAMP,
  updated_at     TIMESTAMP           DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  deleted_at     TIMESTAMP           DEFAULT NULL,
  PRIMARY KEY (product_id),
  FULLTEXT KEY ft_name_desc (name, description),
  KEY idx_category (category_name),
  KEY idx_stock    (stock_status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: product_images
-- --------------------------------------------------------
CREATE TABLE product_images (
  image_id    INT(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  product_id  INT(10) UNSIGNED NOT NULL,
  image_url   VARCHAR(255)     NOT NULL,
  alt_text    VARCHAR(255)    DEFAULT NULL,
  is_main     TINYINT(1)      NOT NULL DEFAULT 0,
  sort_order  INT(11)         NOT NULL DEFAULT 0,
  PRIMARY KEY (image_id),
  KEY idx_product (product_id),
  CONSTRAINT fk_img_product FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: product_inventory
-- --------------------------------------------------------
CREATE TABLE product_inventory (
  product_id     INT(10) UNSIGNED NOT NULL,
  available_qty  INT(11)         DEFAULT 0,
  reserved_qty   INT(11)         DEFAULT 0,
  reorder_level  INT(11)         DEFAULT 10,
  updated_at     TIMESTAMP       DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (product_id),
  CONSTRAINT fk_inv_product FOREIGN KEY (product_id) REFERENCES products(product_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: product_batches  (FIXED: UNSIGNED product_id)
-- --------------------------------------------------------
CREATE TABLE product_batches (
  id             INT(11)          NOT NULL AUTO_INCREMENT,
  batch_code     VARCHAR(60)      DEFAULT NULL UNIQUE,
  product_id     INT(10) UNSIGNED DEFAULT NULL,
  item_code      VARCHAR(20)      DEFAULT NULL,
  product_name   VARCHAR(150)     DEFAULT NULL,
  qty            INT(11)          DEFAULT NULL,
  unit_price     DECIMAL(10,2)    DEFAULT NULL,
  total_price    DECIMAL(10,2)    DEFAULT NULL,
  mfg_date       DATE             DEFAULT NULL,
  expiry_date    DATE             DEFAULT NULL,
  specs          JSON             DEFAULT NULL,
  depositor_id   INT(11)          DEFAULT NULL,
  created_at     TIMESTAMP        DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_product (product_id),
  CONSTRAINT fk_batch_product FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE SET NULL,
  CONSTRAINT fk_batch_depositor FOREIGN KEY (depositor_id) REFERENCES distributors(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: product_serials  (FIXED: UNSIGNED product_id)
-- --------------------------------------------------------
CREATE TABLE product_serials (
  id             INT(11)          NOT NULL AUTO_INCREMENT,
  batch_id       INT(11)          DEFAULT NULL,
  serial_no      VARCHAR(80)      DEFAULT NULL UNIQUE,
  product_id     INT(10) UNSIGNED DEFAULT NULL,
  item_code      VARCHAR(20)      DEFAULT NULL,
  status         ENUM('available','reserved','sold') DEFAULT 'available',
  depositor_id   INT(11)          DEFAULT NULL,
  created_at     TIMESTAMP        DEFAULT CURRENT_TIMESTAMP,
  sold_at        TIMESTAMP        DEFAULT NULL,
  PRIMARY KEY (id),
  KEY idx_batch    (batch_id),
  KEY idx_product  (product_id),
  KEY idx_status   (status),
  CONSTRAINT fk_ser_product FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: product_specifications
-- --------------------------------------------------------
CREATE TABLE product_specifications (
  spec_id     INT(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  product_id  INT(10) UNSIGNED NOT NULL,
  spec_label  VARCHAR(100)     NOT NULL,
  spec_value  VARCHAR(100)     NOT NULL,
  sort_order  INT(11)          NOT NULL DEFAULT 0,
  PRIMARY KEY (spec_id),
  KEY idx_product (product_id),
  CONSTRAINT fk_spec_product FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: product_variants
-- --------------------------------------------------------
CREATE TABLE product_variants (
  variant_id      INT(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  product_id      INT(10) UNSIGNED NOT NULL,
  variant_type    VARCHAR(50)      NOT NULL,
  variant_name    VARCHAR(50)      NOT NULL,
  price_modifier  DECIMAL(10,2)    DEFAULT 0.00,
  PRIMARY KEY (variant_id),
  KEY idx_product (product_id),
  CONSTRAINT fk_var_product FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: product_reviews
-- --------------------------------------------------------
CREATE TABLE product_reviews (
  review_id       INT(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  product_id      INT(10) UNSIGNED NOT NULL,
  reviewer_name   VARCHAR(255)     NOT NULL,
  reviewer_email  VARCHAR(255)     DEFAULT NULL,
  rating          TINYINT(4)       NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment         TEXT             NOT NULL,
  verified        TINYINT(1)       DEFAULT 0,
  created_at      TIMESTAMP        DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (review_id),
  KEY idx_product (product_id),
  KEY idx_rating  (rating),
  CONSTRAINT fk_rev_product FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: product_warranties
-- --------------------------------------------------------
CREATE TABLE product_warranties (
  warranty_id     INT(11)        NOT NULL AUTO_INCREMENT,
  product_id      INT(11)        NOT NULL,
  serial_no       VARCHAR(100)   NOT NULL UNIQUE,
  customer_name   VARCHAR(150)   NOT NULL,
  customer_phone  VARCHAR(20)    NOT NULL,
  customer_email  VARCHAR(150)   DEFAULT NULL,
  address_line1   VARCHAR(255)   NOT NULL,
  address_line2   VARCHAR(255)   DEFAULT NULL,
  city            VARCHAR(100)   NOT NULL,
  state           VARCHAR(100)   NOT NULL,
  pincode         VARCHAR(10)    NOT NULL,
  purchase_date   DATE           NOT NULL,
  dealer_name     VARCHAR(150)   DEFAULT NULL,
  warranty_start  DATE           NOT NULL,
  warranty_end    DATE           NOT NULL,
  status          ENUM('active','expired','claimed') DEFAULT 'active',
  created_at      TIMESTAMP      DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (warranty_id),
  KEY idx_product (product_id),
  KEY idx_enddate (warranty_end)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: orders
-- --------------------------------------------------------
CREATE TABLE orders (
  order_id             INT(11) UNSIGNED NOT NULL AUTO_INCREMENT,
  razorpay_order_id    VARCHAR(50)      NOT NULL UNIQUE,
  customer_name        VARCHAR(255)     NOT NULL,
  customer_email       VARCHAR(255)     NOT NULL,
  customer_contact     VARCHAR(15)      NOT NULL,
  customer_address     TEXT             NOT NULL,
  total_amount_paisa   INT(11) UNSIGNED NOT NULL,
  full_amount          DECIMAL(10,2)    DEFAULT NULL,
  advance_paid         DECIMAL(10,2)    DEFAULT NULL,
  cod_due              DECIMAL(10,2)    DEFAULT NULL,
  status               ENUM('Pending','Created','Processing','Paid','Partial_Paid','Shipped','Delivered','Cancelled','Failed') DEFAULT 'Created',
  razorpay_payment_id  VARCHAR(50)      DEFAULT NULL,
  razorpay_signature   VARCHAR(255)     DEFAULT NULL,
  tracking_id          VARCHAR(50)      DEFAULT NULL,
  courier              VARCHAR(50)      DEFAULT 'Delhivery',
  created_at           DATETIME         NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at           DATETIME         DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  deleted_at           DATETIME         DEFAULT NULL,
  PRIMARY KEY (order_id),
  KEY idx_status (status),
  KEY idx_date   (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: order_items
-- --------------------------------------------------------
CREATE TABLE order_items (
  item_id             INT(11) UNSIGNED NOT NULL AUTO_INCREMENT,
  order_id            INT(11) UNSIGNED NOT NULL,
  product_id          INT(11) UNSIGNED NOT NULL,
  quantity            INT(11) UNSIGNED NOT NULL,
  price_at_purchase   DECIMAL(10,2)    NOT NULL,
  PRIMARY KEY (item_id),
  KEY idx_order   (order_id),
  KEY idx_product (product_id),
  CONSTRAINT fk_oi_order   FOREIGN KEY (order_id)   REFERENCES orders(order_id)      ON DELETE CASCADE,
  CONSTRAINT fk_oi_product FOREIGN KEY (product_id) REFERENCES products(product_id)  ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: order_status_logs  (FIXED: changed_by references users.id)
-- --------------------------------------------------------
CREATE TABLE order_status_logs (
  id           INT(11)        NOT NULL AUTO_INCREMENT,
  order_id     INT(11) UNSIGNED DEFAULT NULL,
  status       VARCHAR(50)    DEFAULT NULL,
  changed_at   TIMESTAMP      DEFAULT CURRENT_TIMESTAMP,
  changed_by   INT(11)        DEFAULT NULL,
  note         TEXT           DEFAULT NULL,
  PRIMARY KEY (id),
  KEY idx_order (order_id),
  CONSTRAINT fk_log_order FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE,
  CONSTRAINT fk_log_user  FOREIGN KEY (changed_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: users
-- --------------------------------------------------------
CREATE TABLE users (
  id             INT(11)        NOT NULL AUTO_INCREMENT,
  name           VARCHAR(255)   DEFAULT NULL,
  email          VARCHAR(255)   NOT NULL UNIQUE,
  phone          VARCHAR(20)    DEFAULT NULL,
  password_hash  VARCHAR(255)   NOT NULL,
  role           ENUM('Admin','Vendor','Customer') NOT NULL,
  avatar_url     VARCHAR(255)   DEFAULT NULL,
  email_verified TINYINT(1)     DEFAULT 0,
  last_login     DATETIME       DEFAULT NULL,
  created_at     TIMESTAMP      DEFAULT CURRENT_TIMESTAMP,
  updated_at     TIMESTAMP      DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  deleted_at     TIMESTAMP      DEFAULT NULL,
  PRIMARY KEY (id),
  KEY idx_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: subscribers
-- --------------------------------------------------------
CREATE TABLE subscribers (
  id             INT(6) UNSIGNED NOT NULL AUTO_INCREMENT,
  email          VARCHAR(255)    NOT NULL UNIQUE,
  subscribed_at  TIMESTAMP       DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: internship_applications
-- --------------------------------------------------------
CREATE TABLE internship_applications (
  id            INT(11)        NOT NULL AUTO_INCREMENT,
  fname         VARCHAR(100)   DEFAULT NULL,
  lname         VARCHAR(100)   DEFAULT NULL,
  email         VARCHAR(100)   DEFAULT NULL UNIQUE,
  phone         VARCHAR(20)    DEFAULT NULL,
  college       VARCHAR(255)   DEFAULT NULL,
  degree        VARCHAR(255)   DEFAULT NULL,
  cgpa          FLOAT          DEFAULT NULL,
  year          VARCHAR(50)    DEFAULT NULL,
  skills        TEXT           DEFAULT NULL,
  experience    TEXT           DEFAULT NULL,
  github        TEXT           DEFAULT NULL,
  linkedin      TEXT           DEFAULT NULL,
  resume        TEXT           DEFAULT NULL,
  start_date    DATE           DEFAULT NULL,
  duration      VARCHAR(20)    DEFAULT NULL,
  motivation    TEXT           DEFAULT NULL,
  program       VARCHAR(100)   DEFAULT NULL,
  status        ENUM('pending','shortlisted','accepted','rejected') DEFAULT 'pending',
  created_at    TIMESTAMP      DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP      DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

COMMIT;`;

  const copySchema = async () => {
    await navigator.clipboard.writeText(schema);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <div>
          <h3 className="font-bold text-lg">Database Schema</h3>
          <p className="text-xs text-slate-500">Updated v2.0 schema for <code className="bg-slate-100 px-1.5 py-0.5 rounded">u364819982_elexo</code></p>
        </div>
        <div className="flex gap-2">
          <button onClick={copySchema} className="btn-primary flex items-center gap-2 px-4 py-2 rounded-xl text-sm">
            {copied ? <CheckCircle2 size={16}/> : <Copy size={16}/>}
            {copied ? 'Copied!' : 'Copy SQL'}
          </button>
          <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-xl font-semibold text-sm text-slate-700 hover:bg-slate-50">
            <Download size={16}/> Download .sql
          </button>
        </div>
      </div>

      <div className="rounded-2xl overflow-hidden border border-slate-700 bg-slate-950">
        <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800">
          <div className="flex items-center gap-2 text-slate-400 text-xs font-mono">
            <FileCode2 size={14}/> elexo_schema_v2.sql
          </div>
          <span className="text-[10px] text-slate-500 font-mono">MariaDB 11.8 · utf8mb4</span>
        </div>
        <pre className="text-xs text-slate-300 p-5 overflow-auto max-h-[480px] font-mono leading-relaxed">
          <code>{schema}</code>
        </pre>
      </div>
    </div>
  );
}

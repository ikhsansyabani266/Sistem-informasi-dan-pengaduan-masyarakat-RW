# ERD Database `rw_peduli` (MySQL / MariaDB)

Engine: `InnoDB` · Charset: `utf8mb4` · Collation: `utf8mb4_unicode_ci`

```mermaid
erDiagram
    areas ||--o{ reports : "area_id (ON DELETE RESTRICT, ON UPDATE CASCADE)"
    reports ||--|{ report_updates : "report_id (ON DELETE CASCADE, ON UPDATE CASCADE)"
    admins ||--o{ report_updates : "admin_id (ON DELETE SET NULL, ON UPDATE CASCADE)"
    admins ||--o{ announcements : "created_by (ON DELETE SET NULL, ON UPDATE CASCADE)"

    admins {
        INT_UNSIGNED id PK
        VARCHAR_50 username UK
        VARCHAR_255 password_hash
        VARCHAR_100 full_name
        TIMESTAMP created_at
    }

    areas {
        INT_UNSIGNED id PK
        VARCHAR_50 name UK
    }

    reports {
        BIGINT_UNSIGNED id PK
        VARCHAR_20 code UK
        VARCHAR_100 reporter_name
        INT_UNSIGNED area_id FK
        ENUM category
        VARCHAR_120 title
        VARCHAR_150 location_detail
        DATE incident_date
        TEXT description
        VARCHAR_255 photo_path
        ENUM status
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }

    report_updates {
        BIGINT_UNSIGNED id PK
        BIGINT_UNSIGNED report_id FK
        ENUM status
        TEXT note
        VARCHAR_255 photo_path
        INT_UNSIGNED admin_id FK
        TIMESTAMP created_at
    }

    announcements {
        BIGINT_UNSIGNED id PK
        VARCHAR_150 title
        ENUM category
        TEXT body
        DATE event_date
        DATE expires_at
        TINYINT_1 is_pinned
        VARCHAR_255 photo_path
        INT_UNSIGNED created_by FK
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }

    emergency_contacts {
        INT_UNSIGNED id PK
        VARCHAR_120 name
        VARCHAR_160 role
        VARCHAR_60 phone
        VARCHAR_60 whatsapp
        INT sort_order
        TIMESTAMP created_at
    }
```

## Ringkasan Relasi & Integritas
1. **`areas` → `reports` (`area_id`)**: `ON DELETE RESTRICT ON UPDATE CASCADE` — Wilayah RT tidak dapat dihapus selama masih memiliki laporan terkait.
2. **`reports` → `report_updates` (`report_id`)**: `ON DELETE CASCADE ON UPDATE CASCADE` — Riwayat tindak lanjut otomatis terhapus jika laporan induknya dihapus.
3. **`admins` → `report_updates` (`admin_id`)**: `ON DELETE SET NULL ON UPDATE CASCADE` — Jejak tindak lanjut warga tetap tersimpan jika akun pengurus dihapus.
4. **`admins` → `announcements` (`created_by`)**: `ON DELETE SET NULL ON UPDATE CASCADE` — Pengumuman tetap tersimpan jika akun pengurus pembuatnya dihapus.
5. **`emergency_contacts`**: Tabel direktori layanan darurat mandiri, diurutkan berdasarkan `(sort_order, id)`.

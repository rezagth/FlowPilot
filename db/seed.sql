-- Seed minimal: one tenant, one admin user
INSERT INTO tenants (name, subdomain) VALUES ('Acme Corp', 'acme')
ON CONFLICT (subdomain) DO NOTHING;

WITH t AS (
  SELECT id FROM tenants WHERE subdomain='acme'
)
INSERT INTO users (tenant_id, email, name, role)
SELECT t.id, 'admin@acme.test', 'Admin Acme', 'admin' FROM t
ON CONFLICT DO NOTHING;

-- Default settings
INSERT INTO tenant_settings (tenant_id, consent_policy)
SELECT id, '{"require_confirmation": true}'::jsonb FROM tenants
ON CONFLICT (tenant_id) DO NOTHING;



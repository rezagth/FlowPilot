# Sécurité FlowPilot

- HTTPS via Traefik + Let’s Encrypt en prod
- Chiffrement des tokens OAuth en AES-256-GCM (`lib/crypto.ts`)
- Isolation logique par `tenant_id` (toutes les tables principales)
- Audit logs signés (colonne `signature`), stockage append-only
- Consentement explicite avant actions sensibles (mode "dry-run")
- MinIO: chiffrement côté serveur activable, contrôle d’accès par tenant
- Aucune PII envoyée à des LLM externes sans anonymisation
- Politiques de rotation/refresh des tokens OAuth
- Rôles: admin, compta, user (autorisations au niveau API et UI)

## Checklist rapide
- Variables `.env` solides (secrets, clés, tokens)
- Sauvegardes DB/MinIO chiffrées et testées
- Images Docker à jour, scans de vulnérabilité réguliers
- Limitation de débit (rate limiting) et captchas si nécessaire
- Journalisation des accès et anomalies

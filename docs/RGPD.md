# RGPD FlowPilot

Principes:
- Minimisation des données et anonymisation lorsque possible
- Pas d’envoi de PII vers des services externes sans anonymisation
- Droit d’accès, rectification, effacement (API et processus documentés)
- Pseudonymisation des logs et durée de rétention limitée
- Traçabilité via `audit_logs`

Procédures:
- Export/effacement par `tenant_id`
- Contrats de sous-traitance (si déploiement managé)
- Registre des traitements par tenant
- Notification d’incident de sécurité (SLA interne)

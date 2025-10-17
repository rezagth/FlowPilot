import { NextResponse } from 'next/server'

// Exemple: retourne des factures (mock) avec statut, utilisées par le workflow n8n
export async function GET() {
  const items = [
    { id: 'INV-1001', customer: 'Client A', dueDate: '2025-10-05', amount: 1200, status: 'overdue', email: 'compta@client-a.test' },
    { id: 'INV-1002', customer: 'Client B', dueDate: '2025-10-25', amount: 450, status: 'open', email: 'billing@client-b.test' }
  ]
  return NextResponse.json(items)
}



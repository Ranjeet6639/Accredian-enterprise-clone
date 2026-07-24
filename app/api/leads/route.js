import { NextResponse } from 'next/server'

// In-memory store for demo purposes only.
// In production this would write to a database (e.g. Postgres, MongoDB) or CRM.
const leads = []

export async function POST(request) {
  const body = await request.json()
  const { name, workEmail, company, teamSize } = body || {}

  if (!name || !workEmail || !company) {
    return NextResponse.json(
      { message: 'Name, work email, and company are required.' },
      { status: 400 }
    )
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailPattern.test(workEmail)) {
    return NextResponse.json(
      { message: 'Please enter a valid work email address.' },
      { status: 400 }
    )
  }

  const lead = {
    id: leads.length + 1,
    name,
    workEmail,
    company,
    teamSize: teamSize || null,
    createdAt: new Date().toISOString(),
  }

  leads.push(lead)

  return NextResponse.json({ message: 'Lead captured successfully.', lead }, { status: 201 })
}

export async function GET() {
  return NextResponse.json({ count: leads.length, leads })
}

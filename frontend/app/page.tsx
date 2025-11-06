import Link from 'next/link'

export default function Home() {
  return (
    <div className="container">
      <h1>🚀 User Management Starter</h1>
      <p>Bienvenue dans l&apos;application de gestion des utilisateurs</p>
      <div style={{ marginTop: '2rem' }}>
        <Link href="/admin/users" className="button button-primary">
          Accéder à l&apos;interface admin
        </Link>
      </div>
    </div>
  )
}


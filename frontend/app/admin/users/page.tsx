'use client'

import { useState } from 'react'
import { useUsers, useCreateUser, useDeleteUser, useToggleUserActive } from '@/hooks/useUsers'
import { UserCreate } from '@/lib/api'

export default function UsersAdminPage() {
  const { data, isLoading, error } = useUsers()
  const createUser = useCreateUser()
  const deleteUser = useDeleteUser()
  const toggleActive = useToggleUserActive()

  const [formData, setFormData] = useState<UserCreate>({
    username: '',
    email: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await createUser.mutateAsync(formData)
      setFormData({ username: '', email: '' })
    } catch (err) {
      alert('Erreur lors de la création: ' + (err instanceof Error ? err.message : 'Erreur inconnue'))
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      return
    }
    try {
      await deleteUser.mutateAsync(id)
    } catch (err) {
      alert('Erreur lors de la suppression: ' + (err instanceof Error ? err.message : 'Erreur inconnue'))
    }
  }

  const handleToggleActive = async (id: number) => {
    try {
      await toggleActive.mutateAsync(id)
    } catch (err) {
      alert('Erreur lors de la modification: ' + (err instanceof Error ? err.message : 'Erreur inconnue'))
    }
  }

  if (isLoading) {
    return (
      <div className="container">
        <p>Chargement...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container">
        <p style={{ color: 'red' }}>
          Erreur: {error instanceof Error ? error.message : 'Erreur inconnue'}
        </p>
        <p style={{ marginTop: '1rem', fontSize: '0.9rem' }}>
          Assurez-vous que le backend Django est démarré et que le token API est configuré dans .env.local
        </p>
      </div>
    )
  }

  return (
    <div className="container">
      <h1>👥 Gestion des utilisateurs</h1>

      <div className="card">
        <h2>Créer un nouvel utilisateur</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Nom d&apos;utilisateur</label>
            <input
              id="username"
              type="text"
              className="input"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              className="input"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>
          <button
            type="submit"
            className="button button-primary"
            disabled={createUser.isPending}
          >
            {createUser.isPending ? 'Création...' : 'Créer'}
          </button>
        </form>
      </div>

      <div className="card">
        <h2>Liste des utilisateurs</h2>
        {data && data.results && data.results.length > 0 ? (
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nom d&apos;utilisateur</th>
                <th>Email</th>
                <th>Statut</th>
                <th>Date d&apos;inscription</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.results.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.username}</td>
                  <td>{user.email}</td>
                  <td>
                    <span className={`badge ${user.is_active ? 'badge-active' : 'badge-inactive'}`}>
                      {user.is_active ? 'Actif' : 'Inactif'}
                    </span>
                  </td>
                  <td>{new Date(user.date_joined).toLocaleDateString('fr-FR')}</td>
                  <td>
                    <button
                      onClick={() => handleToggleActive(user.id)}
                      className="button button-secondary"
                      style={{ marginRight: '0.5rem' }}
                      disabled={toggleActive.isPending}
                    >
                      {user.is_active ? 'Désactiver' : 'Activer'}
                    </button>
                    <button
                      onClick={() => handleDelete(user.id)}
                      className="button button-danger"
                      disabled={deleteUser.isPending}
                    >
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>Aucun utilisateur trouvé.</p>
        )}
      </div>
    </div>
  )
}


/*
 * Built-in client profiles — workspaces whose intelligence ships with
 * the app. Nike is the only one: real public sources with illustrative
 * interpretation. Clients onboarded through the admin flow live in the
 * admin store (src/context/AdminStoreProvider.jsx), not here.
 */
import { AS_OF } from './time'

export const clients = [
  {
    id: 'nike',
    name: 'Nike',
    kind: 'live',
    sector: 'Athletic footwear & apparel',
    market: 'Global · Beaverton, Oregon',
    updatedAt: AS_OF,
    notice: {
      title: 'Prototype workspace',
      text: 'Public sources · illustrative interpretation',
    },
  },
]

export const DEFAULT_CLIENT_ID = clients[0].id

export function getClient(id) {
  return clients.find((c) => c.id === id)
}

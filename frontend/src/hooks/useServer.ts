/* eslint-disable @typescript-eslint/no-explicit-any */

import qs from 'querystring'

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL

const useServer = () => {
  const handleResponse = async(response: Response) => {
    if (!response.ok) {
      const err = (await response.json()).error as string || ''
      throw new Error(`Server error: ${err || 'unknown error'}`)
    }
    const data = await response.json()
    return {
      status: response.status,
      data,
    }
  }

  const defaultOptions: RequestInit = {
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    cache: 'no-cache',
  }

  const request = {
    GET: async(path: string, query: Record<string, string> = {}, options: RequestInit = {}) => {
      const hasQuery = Object.keys(query).length > 0
      const queryString = hasQuery ? `?${qs.stringify(query)}` : ''
      const response = await fetch(`${BACKEND_URL}/${path}${queryString}`, {
        method: 'GET',
        ...defaultOptions,
        ...options,
      })
      return await handleResponse(response)
    },
    POST: async(path: string, body: any, options: RequestInit = {}) => {
      const response = await fetch(`${BACKEND_URL}/${path}`, {
        method: 'POST',
        body: JSON.stringify(body),
        ...defaultOptions,
        ...options,
      })
      return await handleResponse(response)
    },
    PUT: async(path: string, body: any, options: RequestInit = {}) => {
      const response = await fetch(`${BACKEND_URL}/${path}`, {
        method: 'PUT',
        body: JSON.stringify(body),
        ...defaultOptions,
        ...options,
      })
      return await handleResponse(response)
    },
    PATCH: async(path: string, body: any, options: RequestInit = {}) => {
      const response = await fetch(`${BACKEND_URL}/${path}`, {
        method: 'PATCH',
        body: JSON.stringify(body),
        ...defaultOptions,
        ...options,
      })
      return await handleResponse(response)
    },
    DELETE: async(path: string, options: RequestInit = {}) => {
      const response = await fetch(`${BACKEND_URL}/${path}`, {
        method: 'PATCH',
        ...defaultOptions,
        ...options,
      })
      return await handleResponse(response)
    },
  }

  return request
}

export default useServer

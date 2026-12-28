export interface Job {
  id: number
  title: string
  department?: string
  location?: string
  status?: string
  employmentType?: string
  createdAt?: string
  [key: string]: unknown
}

export interface Candidate {
  id: number
  name: string
  email?: string
  location?: string
  designation?: string
  experience?: number
  skills?: string[]
  status?: string
  [key: string]: unknown
}

export interface Resume {
  id: number
  fileName: string
  candidateName?: string
  status?: 'Pending' | 'Processing' | 'Processed' | 'Failed'
  uploadedAt?: string
  size?: number
  [key: string]: unknown
}

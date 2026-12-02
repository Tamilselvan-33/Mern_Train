import axios from 'axios'

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api/students'

const studentApi = axios.create({
  baseURL: API_BASE_URL,
})

export const getAllStudents = async () => {
  const response = await studentApi.get('/')
  return response.data
}

export const getStudentById = async (id) => {
  const response = await studentApi.get(`/${id}`)
  return response.data
}

export const createStudent = async (formData) => {
  const response = await studentApi.post('/', formData)
  return response.data
}

export const updateStudent = async (id, formData) => {
  const response = await studentApi.put(`/${id}`, formData)
  return response.data
}

export const patchStudent = async (id, formData) => {
  const response = await studentApi.patch(`/${id}`, formData)
  return response.data
}

export const deleteStudent = async (id) => {
  const response = await studentApi.delete(`/${id}`)
  return response.data
}

export default studentApi

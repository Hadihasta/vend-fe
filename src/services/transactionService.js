import instance from '@/lib/axios'

export const getTransaction = async () => {
  try {
    const res = await instance.get('/transaction/get-transaction')
    return res.data
  } catch (error) {
    throw error
  }
}
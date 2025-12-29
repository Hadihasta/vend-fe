import instance from '@/lib/axios'

export const getProduct = async () => {
  try {
    const res = await instance.get('/product/get-product')
    return res
  } catch (error) {
    throw error
  }
}

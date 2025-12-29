import instance from '@/lib/axios'

export const getProduct = async () => {
  try {
    const res = await instance.get('/product/get-product')
    return res.data
  } catch (error) {
    throw error
  }
}

export const buyProduct = async (body) => {
  try {
    const res = await instance.post('/product/buy-product-stock', body)
    return res.data
  } catch (error) {
    throw error
  }
}

export const updateProductStock = async (body) => {
  try {
    const res = await instance.put('/product/update-product-stock', body)
    return res.data
  } catch (error) {
    throw error
  }
}
